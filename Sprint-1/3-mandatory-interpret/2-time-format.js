const movieLength = 8784; // length of movie in seconds

const remainingSeconds = movieLength % 60;
const totalMinutes = (movieLength - remainingSeconds) / 60;

const remainingMinutes = totalMinutes % 60;
const totalHours = (totalMinutes - remainingMinutes) / 60;

const result = `${totalHours}:${remainingMinutes}:${remainingSeconds}`;
console.log(result);

// For the piece of code above, read the code and then answer the following questions

// a) How many variable declarations are there in this program?
// 6

// b) How many function calls are there?
// 1 - console.log

// c) Using documentation, explain what the expression movieLength % 60 represents
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Arithmetic_Operators
// this expression is used to determine the remaining seconds that are not enough to make a minute (minor than 60s)

// d) Interpret line 4, what does the expression assigned to totalMinutes mean?
// this expression is used to calculate the actual full minutes that remain taking out the seconds we just obtained. in this case it's 146 minutes.

// e) What do you think the variable result represents? Can you think of a better name for this variable?
//  result represent the time of the movie. in this case it's 2 hours 26minutes 24 seconds (2:26:24)
// a better name for it could be "formattedDuration" or "movieLenghtFormatted"

// f) Try experimenting with different values of movieLength. Will this code work for all values of movieLength? Explain your answer
// The current expression doesn't think about data validation. It's possible to currently insert letters and symbols in the value. It's also possible to insert negative numbers (which make no sense for a movie duration)
// Furthermore, as we experiment with other numbers we realize that the "0" padding is also missing producing results for example like "1:1:1" instead of "01:01:01"