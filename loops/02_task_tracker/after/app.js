// Приложение — каталог товаров с фильтрами
// План: task_tracker/todo/add-filters/PLAN.md

const products = [
    { id: 1, name: 'Беспроводные наушники', category: 'electronics', price: 2500, date: '2026-03-15' },
    { id: 2, name: 'Книга "Думай медленно"', category: 'books', price: 800, date: '2026-02-20' },
    { id: 3, name: 'Кроссовки для бега', category: 'sports', price: 5400, date: '2026-04-01' },
    { id: 4, name: 'USB-C хаб', category: 'electronics', price: 1800, date: '2026-01-10' },
    { id: 5, name: 'Йога-коврик', category: 'sports', price: 1200, date: '2026-03-28' },
    { id: 6, name: 'Книга "Atomic Habits"', category: 'books', price: 950, date: '2026-04-05' },
    { id: 7, name: 'Bluetooth колонка', category: 'electronics', price: 3200, date: '2026-02-14' },
    { id: 8, name: 'Гантели 5 кг', category: 'sports', price: 2100, date: '2026-01-22' },
];

// Шаг 1: Фильтр по категории

let selectedCategory = 'all';

function filterByCategory(category) {
    selectedCategory = category;
    renderProducts();
}

function applyCategory(items) {
    if (selectedCategory === 'all') return items;
    return items.filter(p => p.category === selectedCategory);
}

// Шаг 2: Поиск по названию

let searchQuery = '';

function search(query) {
    searchQuery = query.toLowerCase().trim();
    currentPage = 1;
    renderProducts();
}

function applySearch(items) {
    if (!searchQuery) return items;
    return items.filter(p => p.name.toLowerCase().includes(searchQuery));
}

// Шаг 3: Сортировка по дате и цене

let sortField = 'date';
let sortDirection = 'desc';

function toggleSort(field) {
    if (sortField === field) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        sortField = field;
        sortDirection = 'asc';
    }
    renderProducts();
}

function applySort(items) {
    return [...items].sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];

        if (sortField === 'date') {
            valA = new Date(valA);
            valB = new Date(valB);
        }

        return sortDirection === 'asc'
            ? (valA > valB ? 1 : -1)
            : (valA < valB ? 1 : -1);
    });
}

// Шаг 4: Пагинация

const PAGE_SIZE = 4;
let currentPage = 1;

function goToPage(page) {
    currentPage = page;
    renderProducts();
}

function applyPagination(items) {
    const start = (currentPage - 1) * PAGE_SIZE;
    const totalPages = Math.ceil(items.length / PAGE_SIZE);
    return {
        items: items.slice(start, start + PAGE_SIZE),
        totalPages: totalPages,
        currentPage: currentPage,
    };
}

// Шаг 5: Кнопка сброса

function resetAll() {
    selectedCategory = 'all';
    searchQuery = '';
    sortField = 'date';
    sortDirection = 'desc';
    currentPage = 1;
    renderProducts();
}

// Рендер

function renderProducts() {
    let result = [...products];

    result = applyCategory(result);
    result = applySearch(result);
    result = applySort(result);

    const paginated = applyPagination(result);

    console.log(`--- Страница ${paginated.currentPage} из ${paginated.totalPages} ---`);
    console.log(`Фильтр: ${selectedCategory} | Поиск: "${searchQuery}" | Сортировка: ${sortField} ${sortDirection}`);
    console.log('');
    paginated.items.forEach(p => {
        console.log(`  ${p.name} — ${p.price} руб. [${p.category}] (${p.date})`);
    });
    console.log(`\nВсего найдено: ${result.length} товаров`);
}

// Первый рендер
renderProducts();
