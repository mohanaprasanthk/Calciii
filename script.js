function calculate(operation) {
  let a = parseFloat(document.getElementById("num1").value);
  let b = parseFloat(document.getElementById("num2").value);
  let result;
  if (operation === "add") result = a + b;
  else if (operation === "subtract") result = a - b;
  else if (operation === "multiply") result = a * b;
  else if (operation === "divide") {
    if (b === 0) {
      document.getElementById("result").innerText = "Cannot divide by zero!";
      return;
    } else {
      result = a / b;
    }
  }
  document.getElementById("result").innerText = "Result: " + result;
  document.getElementById("clearBtn").style.display = "inline-block";
}
function clearHistory() {
  document.getElementById("result").innerText = "";
  document.getElementById("clearBtn").style.display = "none";
}
