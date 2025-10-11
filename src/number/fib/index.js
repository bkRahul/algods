const memoize = require("./memoize");

// --- Directions
// Print out the n-th entry in the fibonacci series.
// The fibonacci series is an ordering of numbers where
// each number is the sum of the preceeding two.
// For example, the sequence
//  [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
// forms the first ten entries of the fibonacci series.
// Example:
//   fib(4) === 3

// fib(n) = fib(n-2) + fib(n-1)

/* ******** pseudocode iterative ******** */
/* ******** iterative solution 1 ******** */

/* consider the 1st and 2nd element of the series as [0, 1] assign them as previous and current
 if(n===0) return previous
 loop until i <= n
 create value next = previous + current
 reassign previous and current
 return current
*/

// function fib(n) {
//   let previous = 0;
//   let current = 1;
//   if (n == 0) return previous;

//   for (let i = 2; i <= n; i++) {
//     const next = previous + current;
//     previous = current;
//     current = next;
//   }
//   return current;
// }

/* ******** iterative solution 2 ******** */

/* create a array with 1st and 2nd element of the series as [0, 1]
loop until i<= n
calculate next = result[result.length - 2] + result[result.length - 1] and push to the result array
return current
*/

// function fib(n) {
//   const result = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     result.push(result[result.length - 2] + result[result.length - 1]);
//   }
//   return result[n];
// }

// fib(10);

/* ******** recursive fibonacci memoized ******** */

function slowFib(n) {
  //base case
  if (n < 2) return n;

  return fib(n - 2) + fib(n - 1);
}

const fib = memoize(slowFib);
fib(5);

module.exports = fib;
