// n is divisible by 1 and itself
// 2, 3, 5, 7, 11, 13

// 5 (1,5)
// 6 (1,6) (2,3)
// 8 (1,8) (2,4)
// 9 (1,9) (3,9)
// 13 (1, 13)
// 14 (1, 14) (2, 7)
// 36 (1,36) (2,18) (3,12) (4,9) (6,6)

function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

isPrime(4);
