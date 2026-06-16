(function () {
  // Insert code here
  // isEvenArray([66, 12, 78, 4]); // return true
  // isEvenArray([90, 42, 33, 74, 52]); // return false
  // const array = [66, 12, 78, 4];
  // const array2 = [90, 42, 33, 74, 52];
  // console.log(isEvenArray(array));
  // console.log(isEvenArray(array2));
})();

function isEvenArray(arr) {
  // return arr.find((value) => value % 2 !== 0) ? false : true;
  return arr.every((value) => value % 2 === 0);
}
