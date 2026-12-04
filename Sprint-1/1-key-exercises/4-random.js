const minimum = 1;
const maximum = 100;

const num = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;

console.log(num)

// In this exercise, you will need to work out what num represents?
// Try breaking down the expression and using documentation to explain what it means
// It will help to think about the order in which expressions are evaluated
// Try logging the value of num and running the program several times to build an idea of what the program is doing

/* 
step1; the brackets: (maximum - minimum + 1) → 100 - 1 + 1 → 100. Happens first, innermost brackets win. This is just the size of the range we want: 100 possible outcomes.
step2 Math.random(): It hands back random decimal a number from 0 to <1. Always between 0 (included) and 0.999... (never quite reaches 1).
step 3 we multiply the two numbers so the random number * 100 = not a tiny decimal anymore
step4 Math.floor() rounds a number DOWN to the nearest integer (e.g. 72.4 turns into 72)
step5 +minimum: Everything's currently 0–99, but we want 1–100. So we add 1 to slide the whole range up by one: 0 → 1, 99 → 100.

therefore num is a random whole number between 1 and 100, both ends included.

BONUS: this random number generator could also be easily a dice roll instead by changing const maximum = 6; 
*/
