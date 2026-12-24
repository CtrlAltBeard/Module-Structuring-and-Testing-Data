// This statement loads the isProperFraction function you wrote in the implement directory.
// We will use the same function, but write tests for it using Jest in this file.
const isProperFraction = require("../implement/2-is-proper-fraction");

test("should return true for a proper fraction", () => {
  expect(isProperFraction(2, 3)).toBe(true);
});

// Case 2: Identify Improper Fractions:
test("should return false for an improper fraction", () => {
  expect(isProperFraction(5, 2)).toBe(false);
});

// Case 3: Identify Negative Fractions:
test("should return true for a negative proper fraction", () => {
  expect(isProperFraction(-4, 7)).toBe(true);
});

// Case 4: Identify Equal Numerator and Denominator:
test("should return false for an Equal Numerator and Denominator fraction", () => {
  expect(isProperFraction(3, 3)).toBe(false);
});

// Case 5: Negative and improper fraction
test("should return false for a negative numerator and positive denominator", () => {
  expect(isProperFraction(-7, 4)).toBe(false);
});