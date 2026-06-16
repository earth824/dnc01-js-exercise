(function () {
  // Insert code here
  const arr1 = [1, 2, 3, 4, 5];
  // const squareIndex3 = (arr) => {
  //   const newArray = [...arr];
  //   newArray[3] **= 2;
  //   return newArray;
  // };

  //another version
  const squareIndex3 = (arr) => arr.map((v, i) => (i === 3 ? v ** 2 : v));

  const result = squareIndex3(arr1);
  // console.log(result);
  // console.log(arr1);
})();
