// --- Directions
// Check to see if two provided strings are anagrams of eachother.
// One string is an anagram of another if it uses the same characters
// in the same quantity. Only consider characters, not spaces
// or punctuation.  Consider capital letters to be the same as lower case
// --- Examples
//   anagrams('rail safety', 'fairy tales') --> True
//   anagrams('RAIL! SAFETY!', 'fairy tales') --> True
//   anagrams('Hi there', 'Bye there') --> False

// function cleanString(str) {
//   return str.replace(/[^\w]/g, "").toLowerCase();
// }

// function anagrams(stringA, stringB) {
//   return (
//     cleanString(stringA).split("").sort().join("") ===
//     cleanString(stringB).split("").sort().join("")
//   );
// }

/********* PREFERRED *********/

function buildCharMap(str) {
  const obj = {};
  for (let char of str.replace(/[^\w]/g, "").toLowerCase()) {
    obj[char] = obj[char] + 1 || 1;
  }
  return obj;
}

function anagrams(stringA, stringB) {
  let charMapStringA = buildCharMap(stringA);
  let charMapStringB = buildCharMap(stringB);

  if (Object.keys(charMapStringA).length !== Object.keys(charMapStringB).length)
    return false;
  for (let char in charMapStringA) {
    if (charMapStringA[char] !== charMapStringB[char]) {
      return false;
    }
  }
  return { charMapStringA, charMapStringB };
}

anagrams("rail safety", "fairy tales");

module.exports = anagrams;
