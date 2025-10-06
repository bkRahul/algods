let arr = [1, 4, 3, 2, 6, 5];

function reverseArray(array) {
  let reversed = [];
  // for (let i = array.length - 1; i >=0; i--) {
  //   reversed[i] = array[array.length]
  // }

  for (let i = 0; i <= array.length - 1; i++) {
    console.log({ i, n: array.length - i - 1 });
    reversed[i] = array[array.length - i - 1];
  }

  return reversed;
}

reverseArray(arr);
