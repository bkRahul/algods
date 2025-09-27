// --- Directions
// Write a function that accepts a positive number N.
// The function should console log a step shape
// with N levels using the # character.  Make sure the
// step has spaces on the right hand side!
// --- Examples
//   steps(2)
//       '# '
//       '##'
//   steps(3)
//       '#  '
//       '## '
//       '###'
//   steps(4)
//       '#   '
//       '##  '
//       '### '
//       '####'

// ******** pseudocode iterative ********

// iterate through row from 0 to n
// create empty string stair
// iterate through col from 0 to n
// if current col <= current row
//   add # to stair
// else
//   add " " to stair
// console log stair

// function steps(n) {
//   for (let row = 0; row < n; row++) {
//     let stair = "";
//     for (let col = 0; col < n; col++) {
//       if (col <= row) {
//         stair += "#";
//       } else {
//         stair += " ";
//       }
//     }
//     console.log(stair);
//   }
// }

// ******** pseudocode recursive ********

// provide a base case if row === n
// if row === n return
// if stair.length === n
//  end of string
//  continue with next row
// if stair.length <= n
//   add "#"
// else
//   add " "

function steps(n, row = 0, stair = "") {
  if (n === row) return;
  if (n === stair.length) {
    console.log(stair);
    return steps(n, row + 1);
  }
  if (stair.length <= row) {
    stair += "#";
  } else {
    stair += " ";
  }
  steps(n, row, stair);
}

module.exports = steps;
