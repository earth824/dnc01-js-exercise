(function () {
  // Insert code here

  // console.log(generateArray(5, 10)); // [10, 11, 12, 13, 14]
  // console.log(generateArray(3, 0)); // [0, 1, 2]
  // console.log(generateArray(4, -2)); // [-2, -1, 0, 1]
  // console.log(generateArray(0, 10));

  // use Array.from() method
  const generateArray2 = (n, start) =>
    Array.from({ length: n }, (_, i) => start + i);
  // console.log(generateArray2(3, 20));
})();

function generateArray(n, start) {
  const result = [];
  for (let i = 0; i < n; i++) {
    result.push(start + i);
  }
  return result;
}
