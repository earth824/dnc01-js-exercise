(function () {
  // Insert code here
  // console.log(first([7, 9, 0, -2])); // 7
  // console.log(first([], 3)); // []
  // console.log(first([7, 9, 0, -2], 3)); // [7, 9 ,0]
  // console.log(first([1, 2, 3, 4, 5, 3], 3));
})();

function first(arr, n) {
  if (!Array.isArray(arr) || arr.length === 0) return [];

  if (n === undefined) return arr[0];

  if (typeof n !== 'number' || n <= 0) return [];

  return arr.slice(0, n);
}
