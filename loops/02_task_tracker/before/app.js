// Приложение — каталог товаров с фильтрами
// Задача: фильтр по категории, поиск, сортировка, пагинация, кнопка сброса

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

// ===== Фильтр по категории =====
// Этот работает нормально, был сделан первым

let selectedCategory = 'all';

function filterByCategory(category) {
    selectedCategory = category;
    renderProducts();
}

function getFilteredByCategory(items) {
    if (selectedCategory === 'all') return items;
    return items.filter(p => p.category === selectedCategory);
}

// ===== Поиск (первая версия) =====
// Агент начал делать поиск по подстроке

let searchQuery = '';

function searchProducts(query) {
    searchQuery = query.toLowerCase();
    renderProducts();
}

function getSearchResults(items) {
    if (!searchQuery) return items;
    return items.filter(p => p.name.toLowerCase().includes(searchQuery));
}

// ===== Поиск (вторая версия) =====
// Контекст сжался, агент забыл что уже сделал поиск выше
// и реализовал его заново, по-другому

function performSearch(items, term) {
    if (!term || term.length === 0) return items;
    const normalizedTerm = term.trim().toLowerCase();
    return items.filter(function(product) {
        const nameMatch = product.name.toLowerCase().indexOf(normalizedTerm) !== -1;
        const categoryMatch = product.category.toLowerCase().indexOf(normalizedTerm) !== -1;
        return nameMatch || categoryMatch;
    });
}

// ===== Сортировка =====
// Функция есть, но к интерфейсу не привязана

let sortField = 'date';
let sortDirection = 'desc';

function sortProducts(items) {
    return [...items].sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];

        if (sortField === 'date') {
            valA = new Date(valA);
            valB = new Date(valB);
        }

        if (sortDirection === 'asc') {
            return valA > valB ? 1 : -1;
        } else {
            return valA < valB ? 1 : -1;
        }
    });
}

// Это должна была быть функция для переключения сортировки,
// но агент её не доделал — нет вызова из UI
function toggleSort(field) {
    if (sortField === field) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        sortField = field;
        sortDirection = 'asc';
    }
    // renderProducts(); ← закомментировано, потому что "потом доделаю"
}

// ===== Пагинация =====
// Не реализована вообще. Агент к этому моменту уже забыл про неё.

// ===== Кнопка сброса =====
// Тоже не реализована. План из чата давно потерян.

// ===== Рендер =====

function renderProducts() {
    let result = [...products];

    // Применяем фильтр по категории
    result = getFilteredByCategory(result);

    // Какой поиск использовать? Оба существуют, вызывается первый
    result = getSearchResults(result);

    // Сортировка применяется, но переключить её из интерфейса нельзя
    result = sortProducts(result);

    // Просто выводим в консоль — UI тоже не доделан
    console.log('Отфильтровано товаров:', result.length);
    result.forEach(p => {
        console.log(`  ${p.name} — ${p.price} руб. [${p.category}]`);
    });
}

// Первый рендер
renderProducts();
