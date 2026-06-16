function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}













let firstNumber = "";
let operator = "";
let secondNumber = "";
let shouldResetDisplay = false;
const display = document.querySelector('#display');

function updateDisplay(value) {
  display.textContent = value;
}
const digitButtons = document.querySelectorAll('.digit');

digitButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    
    if (operator === "") {
      firstNumber += button.textContent;
      updateDisplay(firstNumber);
    } else {
      secondNumber += button.textContent;
      updateDisplay(secondNumber);
    }

  });
});

const operatorButtons = document.querySelectorAll('.operator');

operatorButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    
    if (firstNumber === "") return;
    
    operator = button.textContent;
    updateDisplay(operator);

  });
});const equalsButton = document.querySelector('#equals');

equalsButton.addEventListener('click', function() {
  
  if (firstNumber === "" || operator === "" || secondNumber === "") return;
  
  const result = operate(parseFloat(firstNumber), parseFloat(secondNumber), operator);
  
  updateDisplay(Math.round(result * 1000) / 1000);
  
  firstNumber = String(result);
  operator = "";
  secondNumber = "";

});const clearButton = document.querySelector('#clear');

clearButton.addEventListener('click', function() {
  firstNumber = "";
  operator = "";
  secondNumber = "";
  updateDisplay("0");
});function operate(a, b, operator) {
    switch (operator) {
        case '+':
            return add(a, b);
        case '−':
            return subtract(a, b);
        case '×':
            return multiply(a, b);
        case '÷':
            return divide(a, b);
    }
}