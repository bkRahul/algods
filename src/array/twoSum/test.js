const findTwoSum = require("./index");

test("Reverse function exists", () => {
  expect(findTwoSum).toBeDefined();
});

test("findTwoSum returns a array", () => {
  expect(findTwoSum([2, 5, 7, 9], 14)).toEqual([1, 3]);
});

test("findTwoSum returns a array of indices", () => {
  expect(findTwoSum([3, 4, 6, 10], 10)).toEqual([1, 2]);
});

test("findTwoSum returns an array of indices", () => {
  const result = findTwoSum([3, 4, 6, 10], 10);
  expect(result).toEqual([1, 2]);
  expect(result).toHaveLength(2); // ✅ checks length is 2
});

test("findTwoSum returns empty array if no two numbers sum to target", () => {
  expect(findTwoSum([1, 2, 3], 10)).toEqual(null);
});

test("findTwoSum works with duplicate values", () => {
  expect(findTwoSum([3, 3, 4], 6)).toEqual([0, 1]); // or [1, 0] depending on logic
});

test("findTwoSum works with negative numbers", () => {
  expect(findTwoSum([-3, 4, 1, 2], 1)).toEqual([0, 1]);
});
