// Состояние калькулятора

let currentValue = '0';
let previousValue = '';
let operator = null;
let shouldResetScreen = false;

const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');

// Обновление экрана

function updateDisplay() {
    currentDisplay.textContent = currentValue;

    if (operator) {
        const symbols = { '+': '+', '-': '\u2212', '*': '\u00d7', '/': '\u00f7', '%': '%' };
        previousDisplay.textContent = previousValue + ' ' + symbols[operator];
    } else {
        previousDisplay.textContent = '';
    }
}

// Ввод цифры

function appendNumber(num) {
    if (currentValue === '0' || shouldResetScreen) {
        currentValue = num;
        shouldResetScreen = false;
    } else {
        if (currentValue.length >= 12) return;
        currentValue += num;
    }
    updateDisplay();
}

// Ввод точки

function appendDot() {
    if (shouldResetScreen) {
        currentValue = '0';
        shouldResetScreen = false;
    }
    if (currentValue.includes('.')) return;
    currentValue += '.';
    updateDisplay();
}

// Выбор оператора

function setOperator(op) {
    if (operator && !shouldResetScreen) {
        calculate();
    }
    previousValue = currentValue;
    operator = op;
    shouldResetScreen = true;
    updateDisplay();
}

// Вычисление результата

function calculate() {
    if (!operator || shouldResetScreen) return;

    const prev = parseFloat(previousValue);
    const curr = parseFloat(currentValue);
    let result;

    switch (operator) {
        case '+': result = prev + curr; break;
        case '-': result = prev - curr; break;
        case '*': result = prev * curr; break;
        case '/':
            if (curr === 0) {
                showError();
                return;
            }
            result = prev / curr;
            break;
        case '%': result = prev % curr; break;
    }

    currentValue = formatResult(result);
    operator = null;
    previousValue = '';
    shouldResetScreen = true;
    updateDisplay();
}

// Форматирование результата

function formatResult(result) {
    if (result.toString().length > 12) {
        return parseFloat(result.toPrecision(10)).toString();
    }
    return result.toString();
}

// Показать ошибку деления на ноль

function showError() {
    currentValue = '\u041e\u0448\u0438\u0431\u043a\u0430';
    operator = null;
    previousValue = '';
    updateDisplay();
    setTimeout(function () {
        currentValue = '0';
        updateDisplay();
    }, 1500);
}

// Очистить всё

function clearAll() {
    currentValue = '0';
    previousValue = '';
    operator = null;
    shouldResetScreen = false;
    updateDisplay();
}

// Удалить последний символ

function deleteLast() {
    if (shouldResetScreen) return;
    currentValue = currentValue.slice(0, -1) || '0';
    updateDisplay();
}

// Обработка кликов по кнопкам

document.querySelector('.buttons').addEventListener('click', function (e) {
    const btn = e.target.closest('.btn');
    if (!btn) return;

    if (btn.dataset.number !== undefined) {
        appendNumber(btn.dataset.number);
    } else if (btn.dataset.operator) {
        setOperator(btn.dataset.operator);
    } else if (btn.dataset.action === 'clear') {
        clearAll();
    } else if (btn.dataset.action === 'delete') {
        deleteLast();
    } else if (btn.dataset.action === 'dot') {
        appendDot();
    } else if (btn.dataset.action === 'calculate') {
        calculate();
    }
});

// Обработка клавиатуры

document.addEventListener('keydown', function (e) {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    else if (e.key === '.') appendDot();
    else if (e.key === '+') setOperator('+');
    else if (e.key === '-') setOperator('-');
    else if (e.key === '*') setOperator('*');
    else if (e.key === '/') { e.preventDefault(); setOperator('/'); }
    else if (e.key === '%') setOperator('%');
    else if (e.key === 'Enter' || e.key === '=') calculate();
    else if (e.key === 'Escape') clearAll();
    else if (e.key === 'Backspace') deleteLast();
});
