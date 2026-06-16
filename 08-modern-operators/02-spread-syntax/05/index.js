(function () {
  // Insert code here
  const array = [1, 2, 3, 4, 5];
  const result = removeRandom(array);
  // console.log(result);
})();

function removeRandom(arr) {
  const rnd = Math.floor(Math.random() * arr.length);
  // const removeArr = arr.splice(rnd, 1);
  return arr.filter((_, index) => index !== rnd);
}
