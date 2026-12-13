// Predict and explain first...
//  =============> I think the first (str) is going to conflict with the let = str 

// call the function capitalise with a string input
// interpret the error message and figure out why an error is occurring

/*function capitalise(str) {
  let str = `${str[0].toUpperCase()}${str.slice(1)}`;
  return str;
} */

// =============> Same value was used twice. therefore by renaming the variable something different like capitalised the two don't conflict anymore. 
// =============> write your new code here
  function capitalise(str) {
  const capitalised = `${str[0].toUpperCase()}${str.slice(1)}`;
  return capitalised;
} 

console.log(capitalise("hello"));