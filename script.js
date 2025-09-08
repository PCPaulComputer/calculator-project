// ===================================================================
// DO NOT MODIFY THE CODE BELOW - Call or reference them in your code as needed
// ===================================================================

// Takes in a number and updates the readonly display input
function updateDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(parseFloat(value));
}

// Gets the value from the readonly display input
// Returns a number
// Doesn't need to be used but can help you verify
// the current value on the display
function getDisplay() {
  const display = document.getElementById("display");
  //parseFloat changes the string into a number we can use
  return display.value;
}

//Set up display to show zero when starting
updateDisplay(0);

console.log("Initial value of display: ", getDisplay());

// ===================================================================
// DO NOT MODIFY THE CODE Above - Call or reference them in your code as needed
// ===================================================================

/**
 * Main input handler called from HTML buttons
 * This function receives ALL button clicks and routes them to the appropriate handler
 * @param {string} input - The input value from button clicks
 */
function handleInput(input) {
  if(!isNaN(input)){
    handleNumber(input);
  } else if (input === '+' || input === '-' || input === '*' || input === '/'){
    handleOperator(input);
  } else if ( input === 'C'){
    resetCalculator(input);
  } else if(input === 'CE'){
    clearEntry();
  }else if(input === '='){
    executeOperation();
  }
  updateDisplay(getDisplay());
}



// Initial state of the display 
let currentDisplay = document.getElementById("display").value;

// Basic arithmetic operations
const add = (first,second) => {
  console.log(`Sum = ${first} + ${second}`)
  return first + second;
}

const subtract = (first,second) => {
  console.log(`Difference = ${first} - ${second}`)
  return first - second;
}

const multiply = (first,second) => {
  console.log(`Product = ${first} * ${second}`)
  return first * second;
}

const divide = (first,second) => {
  if (second !== 0) {
    console.log(`Quotient = ${first} / ${second}`)
    return first / second;
  } else {
    console.log(`Division by zero error`);
    return "Error";
  }
  
}
let firstOperand = null;
let operator = null;
let shouldResetDisplay = false;
/**
 * Handles number input (0-9)
 * @param {string} number - The number that was clicked
 */
function handleNumber(number) {
  let currentDisplay = getDisplay();
  if (shouldResetDisplay){
    updateDisplay(number);
    shouldResetDisplay = false;
    console.log(`Number clicked: ${number}`);
  } else {
    currentDisplay === "0" ? updateDisplay(number) : updateDisplay(currentDisplay + number);
    console.log(`Number clicked: ${number}`);
  }
}

/**
 * Handles decimal point input
 */
function handleDecimal() {
  let currentDisplay = getDisplay();
  if (shouldResetDisplay){
    updateDisplay("0.");
    shouldResetDisplay = false;
    console.log(`Decimal clicked: .`);
  } else if (!currentDisplay.includes(".")){
    updateDisplay(currentDisplay + ".");
    console.log(`Decimal clicked: .`);
  }
}

/**
 * Handles operator input (+, -, *, /)
 * @param {string} nextOperator - The operator that was clicked
 */
function handleOperator(nextOperator) {
  // Store the operator
  // Store the first number
  const currentValue = getDisplay();
  if(firstOperand === null){
    firstOperand = parseFloat(getDisplay());
  } else if (operator){
    let result = executeOperation();
    result === "Error" ? firstOperand = null : firstOperand = result; // Prepare for the second number input
  }
  operator = nextOperator;
  shouldResetDisplay = true;  
  firstOperand = parseFloat(firstOperand);
  console.log(`Operator selected: ${nextOperator} and first operand: ${firstOperand}`);

}

/**
 * Executes the calculation when = is pressed
 */
function executeOperation() {
  const secondOperand = parseFloat(getDisplay());
  let result;
  // if input has a number and arithmetic operator, perform the operation
  if(firstOperand !== null || operator !== null){
    switch(operator) {
      case '+': result = add(firstOperand, secondOperand); break;
      case '-': result = subtract(firstOperand, secondOperand); break;
      case '*': result = multiply(firstOperand, secondOperand); break;
      case '/': result = divide(firstOperand, secondOperand); break;
      default: console.log("No valid operator selected"); return;
    }
    if (result === "Error") {
      updateDisplay("Error");
      firstOperand = null;
      resetCalculator();
      console.error("There is an error in the calculation.");
      return "Error";
    }
  } else {
    console.warn("No operation to execute. Try again.");
    result = "Error";
  }
  updateDisplay(result);
  firstOperand = null;
  operator = null;
  shouldResetDisplay = true;
  console.log(`Operation complete. Result: ${result}`);
  return result;
}

/**
 * Resets the display in the calculator (C button)
 * back to initial state (0)
 */
function resetCalculator() {
  // Reset all state variables and display
  firstOperand = null;
  operator = null;
  shouldResetDisplay = false;
  updateDisplay(0);
  console.warn("Calculator has been reset");
}
/**
 * Only clear the current entry (most recent entry) (CE button)
 */
function clearEntry() {
  updateDisplay(0);
  console.warn("Current entry cleared");
}


