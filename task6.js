// Sample 1
function divideNumbers(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}

try {
  console.log(divideNumbers(10, 2));
  console.log(divideNumbers(10, 0));
} catch (err) {
  console.error("Error:", err.message);
}

// Sample 2
function safeDivide(a, b) {
  try {
    if (b === 0) throw "Division by zero!";
    return a / b;
  } catch (e) {
    console.log(e)
    return `Error: ${e}`;
  }
}

console.log(safeDivide(20, 5));
console.log(safeDivide(20, 0));
