// Unit 4: Interactive Simple Calculator
// Separate functions perform each math operation, and addEventListener handles clicks.

function addNumbers(a, b) {
  return a + b;
}

function subtractNumbers(a, b) {
  return a - b;
}

function multiplyNumbers(a, b) {
  return a * b;
}

function divideNumbers(a, b) {
  return a / b;
}

const firstNumber = document.getElementById("num1");
const secondNumber = document.getElementById("num2");
const result = document.getElementById("result");

function readNumbers() {
  if (firstNumber.value.trim() === "" || secondNumber.value.trim() === "") {
    result.textContent = "Please enter both numbers.";
    return null;
  }

  const a = Number(firstNumber.value);
  const b = Number(secondNumber.value);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    result.textContent = "Please enter valid numbers.";
    return null;
  }

  return { a: a, b: b };
}

document.getElementById("addBtn").addEventListener("click", function () {
  const values = readNumbers();
  if (values === null) {
    return;
  }
  result.textContent = "Result: " + addNumbers(values.a, values.b);
});

document.getElementById("subBtn").addEventListener("click", function () {
  const values = readNumbers();
  if (values === null) {
    return;
  }
  result.textContent = "Result: " + subtractNumbers(values.a, values.b);
});

document.getElementById("mulBtn").addEventListener("click", function () {
  const values = readNumbers();
  if (values === null) {
    return;
  }
  result.textContent = "Result: " + multiplyNumbers(values.a, values.b);
});

document.getElementById("divBtn").addEventListener("click", function () {
  const values = readNumbers();
  if (values === null) {
    return;
  }

  // Conditional statement prevents division by zero
  if (values.b === 0) {
    result.textContent = "Cannot divide by zero.";
    return;
  }

  result.textContent = "Result: " + divideNumbers(values.a, values.b);
});
