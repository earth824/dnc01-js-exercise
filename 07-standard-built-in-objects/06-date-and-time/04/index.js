(function () {
  // Insert code here
  // getLastDayOfMonth(2024, 1); // 29 (leap year, Feb).
  const date = new Date(2024, 1);
  // console.log(getLastDayOfMonth(date));
})();

function getLastDayOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  // const lastDay = new Date(
  //   date.getFullYear(),
  //   date.getMonth() + 1,
  //   0,
  // ).getDate();

  // return lastDay;
}
