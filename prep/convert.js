function convertToPercentage(decimalNumber) {
  const percentage = `${decimalNumber * 100}%`;
  return percentage;
}

console.log(convertToPercentage(0.5));
console.log(convertToPercentage(0.231));

console.log(convertToPercentage(1));
console.log(convertToPercentage(0.0625));