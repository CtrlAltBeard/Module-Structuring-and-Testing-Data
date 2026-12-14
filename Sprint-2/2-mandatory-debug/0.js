// Predict and explain first...
// =============> write your prediction here
/* The function prints a * b inside itself with console.log, but never returns anything. 
So when it is called, the console.log inside runs first and prints 320 to the terminal,
 and then the function ends without a return, so the machine puts undefined where the result should be. */

/*function multiply(a, b) {
  console.log(a * b);
}

console.log(`The result of multiplying 10 and 32 is ${multiply(10, 32)}`); */

// =============> write your explanation here
/* The culprit was console.log(a * b) inside the function. 
console.log prints to the terminal but does not hand a value back, only return does that. 
A function that ends without a return hands back undefined, which is why the sentence printed undefined where the result should have been. 
The fix was to change the console.log to return a * b;. 
Now the function hands the result when called, and the sentence prints correctly.*/
// Finally, correct the code to fix the problem
//  =============> write your new code here

function multiply(a, b) {
  return a * b;
}

console.log(`The result of multiplying 10 and 32 is ${multiply(10, 32)}`);