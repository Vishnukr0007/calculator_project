
// 1. DOM Elements
const previousDisplay = document.getElementById("previous");
const currentDisplay = document.getElementById("current");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");

const equalButton = document.querySelector('[data-action="calculate"]');
const clearBtn = document.querySelector('[data-action="clear"]');
const deleteBtn = document.querySelector('[data-action="delete"]');


// 2. Variables
let currentInput = "0";
let previousInput = "";
let operator = "";


// 3. Update Display
function updateDisplay() {
    currentDisplay.textContent = currentInput;
    previousDisplay.textContent = previousInput + " " + operator;
}


// 4. Clear Calculator
function clearDisplay() {
    currentInput = "0";
    previousInput = "";
    operator = "";

    updateDisplay();
}


// 5. Delete Last Number
function deleteNumber() {
    if (currentInput === "Error") {
        currentInput = "0";
    } else {
        currentInput = currentInput.slice(0, -1) || "0";
    }

    updateDisplay();
}


// 6. Number Button Logic
numberButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const number = button.dataset.number;

        if (currentInput === "Error" || currentInput === "0") {
            currentInput = number;
        } else {
            currentInput += number;
        }

        updateDisplay();
    });

});


// 7. Operator Button Logic
operatorButtons.forEach((button) => {

    button.addEventListener("click", () => {

        if (currentInput === "Error") return;

        if (previousInput !== "" && operator !== "") {
            operator = button.dataset.operator;
        } else {
            previousInput = currentInput;
            operator = button.dataset.operator;
            currentInput = "0";
        }

        updateDisplay();
    });

});


// 8. Calculate Result
function calculate() {

    if (previousInput === "" || operator === "") return;
    if (currentInput === "Error") return;

    if (operator === "/" && Number(currentInput) === 0) {
        currentInput = "Error";
    } else {
        const result = eval(previousInput + operator + currentInput);

        currentInput = Number.isFinite(result)
            ? String(Number(result.toFixed(10)))
            : "Error";
    }

    previousInput = "";
    operator = "";

    updateDisplay();
}


// 9. Event Listeners
clearBtn.addEventListener("click", clearDisplay);
deleteBtn.addEventListener("click", deleteNumber);
equalButton.addEventListener("click", calculate);


// 10. Initial Display
updateDisplay();
