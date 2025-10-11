// --- Directions
// Given a array, return a array of two indices which make up the given sum
// --- Examples
// findTwoSum([2,5,7,9], 14) ===> [1,4]
// findTwoSum([3,4,6,10], 10) ===> [1,2]

/*--------------- pseudocode ---------------
1. Consider two pointers p1 and p2
2. Loop through each element in the array with index p1 fixed for each iteration.
3. Calculate the number which needs to be found from each loop using numberToFind = sum - arr[p1];
4. Return [arr[p1], arr[p2]] if found else return null;

Complexity : O(n2)
*/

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

/*--------------- pseudocode using hashmap ---------------
1. create a object to store the looped values
2. Loop through each element in the array with index p1.
3. Calculate the number which needs to be found from each loop using numberToFind = sum - arr[p1];
4. If hash[numberToFind] is present in the object return the Return return [numberToFind, arr[p1]]
5. else add the number inside the hashmap
6. else return null

Complexity : O(n)
*/

function getSum(arr, sum) {
  let hash = {};
  for (let p1 = 0; p1 < array.length; p1++) {
    const numberToFind = sum - arr[p1];
    if (hash[numberToFind] !== undefined) {
      return [numberToFind, arr[p1]];
    }
    hash[arr[p1]] = arr[p1];
  }
  return null;
}

findTwoSum([1, 3, 7, 9, 2], 11);

module.exports = findTwoSum;
