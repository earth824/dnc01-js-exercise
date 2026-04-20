(function () {
  // Insert code here
  let arr = [3.24, 2.78, 3.86, 1.37, 0.52];

  // Using Math.max and Math.min with spread operator
  const maxValue = Math.max(...arr);
  const minValue = Math.min(...arr);
  // console.log(`Max value: ${maxValue}, Min value: ${minValue}`);

  // Using reduce to find max and min values
  const maxValue2 = arr.reduce(
    (max, num) => (num > max ? num : max),
    -Infinity,
  );
  const minValue2 = arr.reduce((min, num) => (num < min ? num : min), Infinity);
  // console.log(`Max value: ${maxValue2}, Min value: ${minValue2}`);
})();
