const firstInput = document.querySelector("#firstNumber");
const secondInput = document.querySelector("#secondNumber");
const resultElement = document.querySelector("#result");

function readNumbers() {
  if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
    resultElement.textContent = "Please enter both numbers.";
    return null;
  }
  return { first: Number(firstInput.value), second: Number(secondInput.value) };
}

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

function showResult(operation) {
  const numbers = readNumbers();
  if (numbers === null) return;

  const { first, second } = numbers;
  if (operation === "divide" && second === 0) {
    resultElement.textContent = "Division by zero is not allowed.";
    return;
  }

  let answer;
  switch (operation) {
    case "add": answer = add(first, second); break;
    case "subtract": answer = subtract(first, second); break;
    case "multiply": answer = multiply(first, second); break;
    case "divide": answer = divide(first, second); break;
    default: resultElement.textContent = "Unknown operation."; return;
  }
  resultElement.textContent = "Result: " + answer;
}

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => showResult(button.dataset.operation));
});