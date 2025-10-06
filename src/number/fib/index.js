// --- Directions
// Print out the n-th entry in the fibonacci series.
// The fibonacci series is an ordering of numbers where
// each number is the sum of the preceeding two.
// For example, the sequence
//  [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
// forms the first ten entries of the fibonacci series.
// Example:
//   fib(4) === 3

// 0,1,1,2,3,5,8,13,21,34,55,89

// fib(n) = fib(n-2) + fib(n-1)

function fib(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  let previous = 0;
  let current = 1;

  for (let i = 1; i < n; i++) {
    let next = previous + current;
    previous = current;
    current = next;
    console.log({ next, previous, current });
  }
  return current;
}

fib(10);

// recursive fibonacci

// function fib(n) {
// //base case

//   if(n === 0) return 0
//   if(n === 1) return 1

//   return fib(n - 2) + fib(n - 1)
// }

// fib(8)

module.exports = fib;
