(function () {
  // Insert code here
  const arr = [1, 2, 3];
  const obj = { a: 1, b: 2, c: 3 };
  const emptyObj = {};

  const checkEmptyObject = (obj) =>
    obj !== null &&
    typeof obj === 'object' &&
    !Array.isArray(obj) &&
    Object.keys(obj).length === 0;

  // console.log(checkEmptyObject(arr)); // false
  // console.log(checkEmptyObject(obj)); // false
  // console.log(checkEmptyObject(emptyObj)); // true
})();
