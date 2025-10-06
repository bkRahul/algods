// 3 -> 3*2*1
// 4 -> 4*3*2*1

// function iterativeFactorial(n) {
//   let product = 1
//   for(let i=1;i<n;i++) {
//     product = n * i;
//   }
//   return product
// }

// iterativeFactorial(3)

// recursive factorial

function recursiveFactorial(n) {
  // base case
  if (n === 0) return 1;

  return n * recursiveFactorial(n - 1);
}

recursiveFactorial(4);
