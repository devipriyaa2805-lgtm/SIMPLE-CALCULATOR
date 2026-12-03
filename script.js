
const previousDisplay = document.getElementById("previous");
const currentDisplay = document.getElementById("current");

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldReset = false;

function updateDisplay() {
    currentDisplay.textContent = currentInput;
    previousDisplay.textContent = operator
        ? previousInput + " " + operator
        : "";
}

function appendNumber(number) {
    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    }

    if (number === "." && currentInput.includes(".")) {
        return;
    }

    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentInput === "Error") return;

    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    shouldReset = true;

    updateDisplay();
}

function calculate() {
    if (operator === null || shouldReset) return;

    const firstNumber = parseFloat(previousInput);
    const secondNumber = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentInput = "Error";
                previousInput = "";
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = firstNumber / secondNumber;
            break;
    }

    currentInput = String(
        Number(result.toPrecision(12))
    );

    previousInput = "";
    operator = null;
    shouldReset = true;

    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldReset = false;

    updateDisplay();
}

function deleteNumber() {
    if (shouldReset || currentInput === "Error") {
        currentInput = "0";
        shouldReset = false;
    } else if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = "0";
    }

    updateDisplay();
}

updateDisplay();
