(function () {
  // Insert code here
  // mutating method - sort
  const arr = [11, 17, 23, 13, 7, 19];
  const result = arr.sort((a, b) => b - a);
  // console.log(result);

  // non-mutating method - spread operator + sort
  const result2 = [...arr].sort((a, b) => b - a);
  // console.log(result2);
})();
