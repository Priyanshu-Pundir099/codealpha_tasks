const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let operator = '';
let previousInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');

        if (value === 'C') {
            currentInput = '';
            previousInput = '';
            operator = '';
            display.value = '';
        } else if (value === '=') {
            if (previousInput && operator && currentInput) {
                currentInput = calculate(previousInput, operator, currentInput);
                display.value = currentInput;
                previousInput = '';
                operator = '';
            }
        } else if (['+', '-', '*', '/'].includes(value)) {
            if (currentInput) {
                previousInput = currentInput;
                currentInput = '';
                operator = value;
            }
        } else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});

function calculate(a, op, b) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (op) {
        case '+': return (a + b).toString();
        case '-': return (a - b).toString();
        case '*': return (a * b).toString();
        case '/': return (b !== 0) ? (a / b).toString() : 'Error';
        default: return '';
    }
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9.]/.test(key)) {
        currentInput += key;
        display.value = currentInput;
    } else if (['+', '-', '*', '/'].includes(key)) {
        if (currentInput) {
            previousInput = currentInput;
            currentInput = '';
            operator = key;
        }
    } else if (key === 'Enter' || key === '=') {
        if (previousInput && operator && currentInput) {
            currentInput = calculate(previousInput, operator, currentInput);
            display.value = currentInput;
            previousInput = '';
            operator = '';
        }
    } else if (key === 'Backspace' || key === 'c' || key === 'C') {
        currentInput = '';
        previousInput = '';
        operator = '';
        display.value = '';
    }
});