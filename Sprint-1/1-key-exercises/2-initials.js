let firstName = "Creola";
let middleName = "Katherine";
let lastName = "Johnson";

// Declare a variable called initials that stores the first character of each string.
// This should produce the string "CKJ", but you must not write the characters C, K, or J in the code of your solution.

firstName[0]    // → "C", the first character of the first string
middleName[0]   // → "K", the first character of the second string
lastName[0]   // → "J", the first character of the third string

let initials = `${firstName[0]}${middleName[0]}${lastName[0]}`;

console.log(`Initials are: ${initials}`)

// https://www.google.com/search?q=get+first+character+of+string+mdn