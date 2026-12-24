// This statement loads the getCardValue function you wrote in the implement directory.
// We will use the same function, but write tests for it using Jest in this file.
const getCardValue = require("../implement/3-get-card-value");

test("should return 11 for Ace of Spades", () => {
  const aceofSpades = getCardValue("A♠");
  expect(aceofSpades).toEqual(11);
});

// Case 2: Handle Number Cards (2-10):
test("should return 2 for the two of hearts", () => {
  expect(getCardValue("2♥")).toBe(2);
});
test("should return 5 for the five of hearts", () => {
  expect(getCardValue("5♥")).toBe(5);
});
test("should return 7 for the seven of clubs", () => {
  expect(getCardValue("7♣")).toBe(7);
});
test("should return 9 for the nine of hearts", () => {
  expect(getCardValue("9♥")).toBe(9);
});

// Case 3: Handle Face Cards (J, Q, K):
test("should return 10 for the ten of diamonds", () => {
  expect(getCardValue("10♦")).toBe(10);
});
test("should return 10 for the jack of diamonds", () => {
  expect(getCardValue("J♦")).toBe(10);
});
test("should return 10 for the queen of diamonds", () => {
  expect(getCardValue("Q♦")).toBe(10);
});
test("should return 10 for the king of diamonds", () => {
  expect(getCardValue("K♦")).toBe(10);
});

// Case 4: Handle Ace (A):
// see above

// Case 5: Handle Invalid Cards:
test("should throw an error for an invalid rank", () => {
  expect(() => getCardValue("X♠")).toThrow("Invalid card rank.");
});
