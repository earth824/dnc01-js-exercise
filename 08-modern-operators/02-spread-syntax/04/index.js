(function () {
  // Insert code here
  doubleAndReturnArgs([1, 2, 3], 4, 4);
  // expexted result: [1, 2, 3, 8, 8]
  doubleAndReturnArgs([2], 10, 4);
  // expexted result: [2, 20, 8]

  // console.log(doubleAndReturnArgs([1, 2, 3], 4, 4));
  // console.log(doubleAndReturnArgs([2], 10, 4));
})();

function doubleAndReturnArgs(arr, ...nums) {
  const doubled = nums.map((n) => n * 2);

  return [...arr, ...doubled];
}
