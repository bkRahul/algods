// --- Directions
// Write a function that returns the number of vowels
// used in a string.  Vowels are the characters 'a', 'e'
// 'i', 'o', and 'u'.
// --- Examples
//   vowels('Hi There!') --> 3
//   vowels('Why do you ask?') --> 4
//   vowels('Why?') --> 0

// ******** iterative ********

// function vowels(str) {
//   const vowelsList = ["a", "e", "i", "o", "u"];
//   let count = 0;
//   for (let char of str.toLowerCase()) {
//     if (vowelsList.includes(char)) {
//       count++;
//     }
//   }
//   return count;
// }

// ******** recursive ********

// Base case: when idx reaches the end of string
//   if idx === str.length
// Check if current character is a vowel
//   if vowelsList.includes(str[idx].toLowerCase())
//     increment count
// Recurse to the next character

function vowels(str, idx = 0, count = 0) {
  const vowelsList = ["a", "e", "i", "o", "u"];

  if (idx === str.length) {
    return count;
  }
  if (idx < str.length) {
    if (vowelsList.includes(str[idx].toLowerCase())) {
      count++;
    }
  }

  return vowels(str, idx + 1, count);
}

module.exports = vowels;
