(function () {
  // Insert code here
  isSubset([1, 2, 3, 4, 5, 6, 7], [5, 7, 6]); // true
  isSubset([1, 2, 3, 4, 5, 6, 7], [5, 8, 7]); // false
  const array1 = [1, 2, 3, 4, 5, 6, 7];
  const array2 = [5, 7, 6];
  const array3 = [5, 8, 7];
  // console.log(isSubset(array1, array2));
  // console.log(isSubset(array1, array3));
})();

function isSubset(arr1, arr2) {
  return arr2.every((value) => arr1.includes(value));
}
