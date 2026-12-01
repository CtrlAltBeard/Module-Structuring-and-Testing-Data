const decimalNumber = 0.3;

function convertToPercentage() {
  const percentage = `${decimalNumber * 100}%`;
  return percentage;
}

console.log(`Percentage is ${convertToPercentage()}`);