// --- Directions
// Given an array and chunk size, divide the array into many subarrays
// where each subarray is of length size
// --- Examples
// chunk([1, 2, 3, 4], 2) --> [[ 1, 2], [3, 4]]
// chunk([1, 2, 3, 4, 5], 2) --> [[ 1, 2], [3, 4], [5]]
// chunk([1, 2, 3, 4, 5, 6, 7, 8], 3) --> [[ 1, 2, 3], [4, 5, 6], [7, 8]]
// chunk([1, 2, 3, 4, 5], 4) --> [[ 1, 2, 3, 4], [5]]
// chunk([1, 2, 3, 4, 5], 10) --> [[ 1, 2, 3, 4, 5]]

function chunk(array, size) {
  //   solution 2 //
  //
  //   const chunkedArr = [];
  //   for (let item of array) {
  //   // find the last element and check if exists
  //   // or last element size === chunksize
  //     const last = chunkedArr[chunkedArr.length - 1];
  //     if (!last || last.length === size) {
  //   // push to the chunk if condition true
  //       chunkedArr.push([item]);
  //     } else {
  //   // else push to the array
  //       last.push(item);
  //     }
  //   }
  //   return chunkedArr;
  //
  //   solution 3 //
  //
  //   return array.reduce((acc, curr) => {
  //     const last = acc[acc.length - 1];
  //     if (!last || last.length === size) {
  //       acc.push([curr]);
  //     } else {
  //       last.push(curr);
  //     }
  //     return acc;
  //   }, []);
}

// function chunk(arr, size) {
//   const chunked = [];
//   let idx = 0;
//   while (idx < arr.length) {
//     chunked.push(arr.slice(idx, idx + size));
//     idx += size;
//   }

//   return chunked;
// }

/********* PREFERRED *********/

function chunk(arr, size) {
  const result = [];

  arr.forEach((el) => {
    // Get the last chunk
    let lastChunk = result[result.length - 1];

    // If there's no last chunk or it's full, start a new one
    if (!lastChunk || lastChunk.length === size) {
      result.push([el]);
    } else {
      // Otherwise, add to the existing chunk
      lastChunk.push(el);
    }
  });

  return result;
}

module.exports = chunk;
