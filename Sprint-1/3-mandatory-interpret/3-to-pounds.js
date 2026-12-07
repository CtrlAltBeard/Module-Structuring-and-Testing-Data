const penceString = "399p";

const penceStringWithoutTrailingP = penceString.substring(
  0,
  penceString.length - 1
);

const paddedPenceNumberString = penceStringWithoutTrailingP.padStart(3, "0");
const pounds = paddedPenceNumberString.substring(
  0,
  paddedPenceNumberString.length - 2
);

const pence = paddedPenceNumberString
  .substring(paddedPenceNumberString.length - 2)
  .padEnd(2, "0");

console.log(`£${pounds}.${pence}`);

// This program takes a string representing a price in pence
// The program then builds up a string representing the price in pounds

// You need to do a step-by-step breakdown of each line in this program
// Try and describe the purpose / rationale behind each step

// To begin, we can start with
// 1. const penceString = "399p": initialises a string variable with the value "399p"
// 2. penceStringWithoutTrailingP removes the "p" at the end of the penceString.
// 3. the number we obtained is then  padded at the front with the number "0". 
// In case for example the above number results in "12" for example, the result at the end would print "0.12"
// this happens only in case the value has less than 3 characters.
// 4. here the last two characters are the pence (subString .. -2)
// the pounds string keeps everything up to and not including the last two characters.
// 5. finally the two different values are printed into one prefix template 