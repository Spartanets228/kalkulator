let display = document.getElementById('display');

function input(value) {
    if (display.textContent === '0' || display.textContent === 'Ошибка') {
    display.textContent = value;
    }
    else {
        display.textContent += value;
      }
    }

function clearDisplay() {
    display.textContent = '0';
}

function backspace() {
    display.textContent = display.textContent.slice(0, -1) || '0';
}

function calculate() {
    try {
        display.textContent = eval(display.textContent.replace(/÷/g, '/').replace(/×/g, '*'));
    } 
    catch {
        display.textContent = 'Ошибка';
      }
    }

function squareRoot() {
    try {
        display.textContent = Math.sqrt(eval(display.textContent));
    } 
    catch {
        display.textContent = 'Ошибка';
      }
    }

function square() {
    try {
        let val = eval(display.textContent);
        display.textContent = val * val;
    } 
    catch {
        display.textContent = 'Ошибка';
      }
    }

function reciprocal() {
    try {
        let val = eval(display.textContent);
        display.textContent = val !== 0 ? 1 / val : 'Ошибка';
    } 
    catch {
        display.textContent = 'Ошибка';
      }
    }

function toggleSign() {
    try {
        let val = eval(display.textContent);
        display.textContent = -val;
    } 
        catch {
        display.textContent = 'Ошибка';
      }
    }