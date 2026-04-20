(function () {
  // Insert code here
  const originalArray = [1, 2, 3, 4, 5];
  const copyArray = cloneArray(originalArray);

  copyArray.pop();
  // console.log(originalArray);
  // console.log(copyArray);
})();

function cloneArray(arr) {
  return [...arr];
}
