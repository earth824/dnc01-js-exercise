(function () {
  // Insert code here
  let date = new Date(2025, 11, 2); // tuesday 2 Dec 2025
  // console.log(getLocalDay(date)); // tuesday, should show 2
})();

function getLocalDay(date) {
  return date.getDay();
}
