// --- Directions
// Given a string, return a new string with the reversed
// order of characters
// --- Examples
//   reverse('apple') === 'leppa'
//   reverse('hello') === 'olleh'
//   reverse('Greetings!') === '!sgniteerG'

function reverse(str) {
  let reverse = "";

  for (const character of str) {
    reverse = character + reverse;
  }

  return reverse;

  // return str.split('').reverse().join('')

  // return str
  //   .split("")
  //   .reduce((accumulator, currentValue) => currentValue + accumulator, "");
}

reverse("apple");

module.exports = reverse;
