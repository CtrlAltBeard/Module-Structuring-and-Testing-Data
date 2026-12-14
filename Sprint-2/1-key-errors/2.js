
// Predict and explain first BEFORE you run any code...

// this function should square any number but instead we're going to get an error

// =============> write your prediction of the error here

/* function square(3) {
    return num * num;
}
*/
// =============> write the error message here
// SyntaxError: Unexpected number
// =============> explain this error message here
/* "The error occurred because the parameter slot (the parentheses) must contain a name, not a value. 
The 3 is a value, so the machine refused to even start the program. 
The fix was to replace the 3 with the name num — which is also the name the body uses in num * num, and then call the function with console.log and giving it a value. */
// Finally, correct the code to fix the problem

// =============> write your new code here
function square(num) {
    return num * num;
}

console.log(square(5)); 