let array = [1, 4, 3, -55, 0, -4, 8, 64];

function findMinMax(arr) {
  let max = arr[0];
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    // console.log(arr[i])
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return [min, max];
}

findMinMax(array);
