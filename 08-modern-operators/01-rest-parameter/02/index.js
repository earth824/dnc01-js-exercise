(function () {
  // Insert code here
  const number = [1, 2, 3, 4, 5, 6];
  // console.log(filterOutOdds(number));
})();

function filterOutOdds(array) {
  // return array.map((result) => array % 2 == 0);
  // const result = [];
  // array.forEach((element) => {
  //   if (element % 2 === 0) result.push(element);
  // });
  // return result;

  return array.filter((n) => n % 2 === 0);
}
