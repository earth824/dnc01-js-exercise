(function () {
  // Insert code here
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const result = multiply(...numbers);
  // console.log(result);
})();

function multiply(...nums) {
  return nums.reduce((result, n) => result * n, 1);
}
