// --- Directions
// Implement bubbleSort, selectionSort, and mergeSort

let array = [9, 6, 7, 1, 11, 8, 2];

// pseudocode bubbleSort
/*
1. Take the first element in the array.
2. Compare it to the next element.
3. If the first is greater than the second, swap them.
4. Continue this process for each pair of adjacent elements to the end of the array.
5. Repeat the process for the remaining unsorted elements.
6. Continue until no swaps are needed.
*/

function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      console.log(arr[j], arr[j + 1]); // to see comparisons
      if (arr[j] > arr[j + 1]) {
        // swap
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

bubbleSort(array);

function selectionSort(arr) {}

function mergeSort(arr) {}

function merge(left, right) {}

module.exports = { bubbleSort, selectionSort, mergeSort, merge };
