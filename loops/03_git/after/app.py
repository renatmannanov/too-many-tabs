# Трекер привычек — рабочая версия
# Записывает привычки, отмечает выполнение, показывает статистику

import json
from datetime import datetime, timedelta

DATA_FILE = "habits.json"


def load_habits():
    """Загрузить привычки из файла."""
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return {"habits": [], "log": []}


def save_habits(data):
    """Сохранить привычки в файл."""
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def add_habit(name, frequency="daily"):
    """Добавить новую привычку."""
    data = load_habits()

    habit = {
        "id": len(data["habits"]) + 1,
        "name": name,
        "frequency": frequency,
        "created": datetime.now().isoformat(),
        "active": True,
    }

    data["habits"].append(habit)
    save_habits(data)
    print(f"Привычка добавлена: {name} ({frequency})")
    return habit


def complete_habit(habit_id):
    """Отметить привычку как выполненную сегодня."""
    data = load_habits()

    habit = next((h for h in data["habits"] if h["id"] == habit_id), None)
    if not habit:
        print(f"Привычка #{habit_id} не найдена")
        return

    today = datetime.now().strftime("%Y-%m-%d")

    already_done = any(
        entry["habit_id"] == habit_id and entry["date"] == today
        for entry in data["log"]
    )

    if already_done:
        print(f"'{habit['name']}' уже отмечена сегодня")
        return

    entry = {
        "habit_id": habit_id,
        "date": today,
        "time": datetime.now().strftime("%H:%M"),
    }

    data["log"].append(entry)
    save_habits(data)
    print(f"'{habit['name']}' выполнено!")


def get_streak(habit_id):
    """Посчитать текущую серию дней для привычки."""
    data = load_habits()

    dates = sorted(
        [
            entry["date"]
            for entry in data["log"]
            if entry["habit_id"] == habit_id
        ],
        reverse=True,
    )

    if not dates:
        return 0

    streak = 0
    current_date = datetime.now().date()

    for date_str in dates:
        entry_date = datetime.strptime(date_str, "%Y-%m-%d").date()
        expected_date = current_date - timedelta(days=streak)

        if entry_date == expected_date:
            streak += 1
        elif entry_date == expected_date - timedelta(days=1):
            streak += 1
            current_date = entry_date + timedelta(days=streak - 1)
        else:
            break

    return streak


def show_stats():
    """Показать статистику по всем привычкам."""
    data = load_habits()

    print("\n--- Статистика привычек ---\n")

    for habit in data["habits"]:
        if not habit["active"]:
            continue

        streak = get_streak(habit["id"])
        total = sum(
            1 for entry in data["log"] if entry["habit_id"] == habit["id"]
        )

        today = datetime.now().strftime("%Y-%m-%d")
        done_today = any(
            entry["habit_id"] == habit["id"] and entry["date"] == today
            for entry in data["log"]
        )

        status = "done" if done_today else "---"
        print(f"  [{status}] {habit['name']}")
        print(f"         Серия: {streak} дней | Всего: {total} раз")
        print()


def list_habits():
    """Показать список всех привычек."""
    data = load_habits()

    print("\n--- Мои привычки ---\n")
    for habit in data["habits"]:
        status = "active" if habit["active"] else "paused"
        print(f"  #{habit['id']} {habit['name']} ({habit['frequency']}) [{status}]")
    print()


if __name__ == "__main__":
    print("Трекер привычек")
    print("Команды: add, done, stats, list")
