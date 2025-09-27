// --- Directions
// Write a function that accepts a positive number N.
// The function should console log a pyramid shape
// with N levels using the # character.  Make sure the
// pyramid has spaces on both the left *and* right hand sides
// --- Examples
//   pyramid(1)
//       '#'
//   pyramid(2)
//       ' # '
//       '###'
//   pyramid(3)
//       '  #  '
//       ' ### '
//       '#####'

// ******** pseudocode iterative ********

// iterate through row from 0 to n
// create empty string level
// find the midpoint using Math.floor((2 * n - 1) / 2)
// find the col by multipying the row 2 * n - 1
// iterate through col from 0 to n
// if midpoint - row <= col && midpoint + row >= col
//   add # to level
// else
//   add " " to level
// console log level

// function pyramid(n) {
//   const midpoint = Math.floor((2 * n - 1) / 2);
//   for (let row = 0; row < n; row++) {
//     let level = "";
//     for (let col = 0; col < n * 2 - 1; col++) {
//       if (midpoint - row <= col && midpoint + row >= col) {
//         level += "#";
//       } else {
//         level += " ";
//       }
//     }
//     console.log(level);
//   }
// }

// ******** pseudocode recursive ********

// provide a base case if row === n
// if row === n return
// find the end of level string using n * 2 - 1 where n
// if level.length === n * 2 - 1
//   end of string
//   continue with next row
// find the midpoint using Math.floor((2 * n - 1) / 2)
//   if midpoint - row <= level.length && midpoint + row >= level.length
//   add "#"
// else
//   add " "

function pyramid(n, row = 0, level = "") {
  const midpoint = Math.floor((n * 2 - 1) / 2);
  if (n === row) return;
  if (level.length === n * 2 - 1) {
    console.log(level);
    return pyramid(n, row + 1);
  }
  let add;
  if (midpoint - row <= level.length && midpoint + row >= level.length) {
    add = "#";
  } else {
    add = " ";
  }
  pyramid(n, row, level + add);
}

module.exports = pyramid;
