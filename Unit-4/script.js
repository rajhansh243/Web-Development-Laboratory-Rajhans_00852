// Get the input boxes and result heading.
let firstNumber = document.getElementById("num1");
let secondNumber = document.getElementById("num2");
let result = document.getElementById("result");

// This function performs the selected calculation.
function calculate(operation) {
  let a = Number(firstNumber.value);
  let b = Number(secondNumber.value);
  let answer;

  if (firstNumber.value === "" || secondNumber.value === "") {
    result.innerHTML = "Please enter both numbers.";
    return;
  }

  if (operation === "add") {
    answer = a + b;
  } else if (operation === "subtract") {
    answer = a - b;
  } else if (operation === "multiply") {
    answer = a * b;
  } else if (operation === "divide") {
    if (b === 0) {
      result.innerHTML = "Cannot divide by zero.";
      return;
    }
    answer = a / b;
  }

  result.innerHTML = "Result: " + answer;
}