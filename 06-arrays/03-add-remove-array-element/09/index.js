(function () {
  // Insert code here
  const sports = ['football', 'volleyball', 'tennis', 'basketball', 'judo'];

  // method 1 - using array literal
  const newArray = [sports[1], sports[3]];

  // method 2 - using filter
  const newArray2 = sports.filter((_, index) => index === 1 || index === 3);

  // method 3 - using a helper function
  const newArray3 = pick(sports, [1, 3]);

  // console.log(newArray);
  // console.log(newArray2);
  // console.log(newArray3);
})();

function pick(arr, indexes) {
  return indexes.map((index) => arr[index]);
}
