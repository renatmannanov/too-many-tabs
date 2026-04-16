# Трекер привычек — СЛОМАННАЯ версия
# Агент "немного переписал" логику — и всё перестало работать.
# Попробуй найти что сломалось, сравнивая с app.py глазами.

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

    # БАГ: агент убрал проверку на дубликат, теперь можно отмечать
    # одну привычку несколько раз в день, и статистика ломается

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

        # БАГ: агент переписал условие — теперь серия считается неправильно,
        # всегда возвращает 0 или 1
        if entry_date != expected_date:
            break
        streak += 1

    return streak


def show_stats():
    """Показать статистику по всем привычкам."""
    data = load_habits()

    print("\n--- Статистика привычек ---\n")

    for habit in data["habits"]:
        # БАГ: агент убрал проверку active — теперь показывает и паузнутые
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
