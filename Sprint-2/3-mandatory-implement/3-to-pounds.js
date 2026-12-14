// In Sprint-1, there is a program written in interpret/to-pounds.js

// You will need to take this code and turn it into a reusable block of code.
// You will need to declare a function called toPounds with an appropriately named parameter.

// You should call this function a number of times to check it works for different inputs

function toPounds(penceString) {
  const penceStringWithoutTrailingP = penceString.substring(
    0,
    penceString.length - 1
  );

  const penceNumber = Number(penceStringWithoutTrailingP);
  if (Number.isNaN(penceNumber) || penceNumber < 0) {
    return "Invalid input";
  }

  const paddedPenceNumberString = penceStringWithoutTrailingP.padStart(3, "0");
  const pounds = paddedPenceNumberString.substring(
    0,
    paddedPenceNumberString.length - 2
  );

  const pence = paddedPenceNumberString
    .substring(paddedPenceNumberString.length - 2)
    .padEnd(2, "0");

  return `£${pounds}.${pence}`;
}

console.log(toPounds("59p"));
console.log(toPounds("399p"));
console.log(toPounds("1850p"));
console.log(toPounds("200000p"));
console.log(toPounds("19p"));
console.log(toPounds("0p"));
console.log(toPounds("-1p"));
console.log(toPounds("twentyp"));
