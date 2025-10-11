function memoize(fn) {
  let cache = {};
  return function (...args) {
    if (cache[args]) {
      return cache[args];
    }
    cache[args] = fn.apply(this, args);
    return cache[args];
  };
}

module.exports = memoize;
