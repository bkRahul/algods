// --- Directions
// Given a array, return a array of two indices which make up the given sum
// --- Examples
// findTwoSum([2,5,7,9], 14) ===> [1,4]
// findTwoSum([3,4,6,10], 10) ===> [1,2]

function findTwoSum(arr, sum) {
  for (let p1 = 0; p1 < arr.length; p1++) {
    console.log({ p1, value: arr[p1] });

    const numberToFind = sum - arr[p1];
    console.log({ numberToFind });
    for (let p2 = p1 + 1; p2 < arr.length; p2++) {
      console.log({ p2, value: arr[p2] });

      if (numberToFind === arr[p2]) {
        return [p1, p2];
      }
    }
  }
  return null;
}

findTwoSum([1, 3, 7, 9, 2], 11);

module.exports = findTwoSum;
