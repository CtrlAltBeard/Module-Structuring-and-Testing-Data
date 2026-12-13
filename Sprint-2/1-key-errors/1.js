// Predict and explain first...

// Why will an error occur when this program runs?
// =============> write your prediction here
// The identifier decimalNumber is already declared and the value is being reassigned shortly after. Another name is needed for the const variable

// Try playing computer with the example to work out what is going on

/* function convertToPercentage(decimalNumber) {
  const decimalNumber = 0.5;
  const percentage = `${decimalNumber * 100}%`;

  return percentage;
} */

// console.log(decimalNumber);

// =============> write your explanation here
/* The parameter `decimalNumber` was declared once in the parentheses, and then const decimalNumber declared the same name again, which mde the two declaration conflict with one another.
So it threw a SyntaxError because a name can only be declared once in the same scope, and then once that was fixed, `console.log(decimalNumber)` on the outside threw a ReferenceError because decimalNumber was not the correct function name that could have been printed
I fixed it by removing the hardcoded line, because the parameter already existed, and by printing the call instead of the parameter. */

// Finally, correct the code to fix the problem
// =============> write your new code here
function convertToPercentage(decimalNumber) {
  const percentage = `${decimalNumber*100}%`;

  return percentage;
}

console.log(convertToPercentage(0.50));

