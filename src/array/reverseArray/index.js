let arr = [1, 4, 3, 2, 6, 5];

function reverseArray(array) {
  let reversed = [];
  // for (let i = array.length - 1; i >=0; i--) {
  //   reversed[i] = array[array.length]
  // }

  for (let i = 0; i <= array.length - 1; i++) {
    reversed[i] = array[array.length - i - 1];
  }

  return reversed;
}

reverseArray(arr);

function reverseArrayInPlace(arr) {
  if (arr.length === 0) return [];
  if (arr.length) {
    const last = arr[arr.length - 1];
    return [last, ...reverseArrayInPlace(arr.slice(0, -1))];
  }
}

reverseArrayInPlace(arr);
