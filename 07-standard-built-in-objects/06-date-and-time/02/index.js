(function () {
  // Insert code here
  const date = new Date(2025, 11, 1); // monday 1 december 2025
  // console.log(getWeekDay(date)); // MO
  // console.log(getWeekDay(date));
})();

function getWeekDay(date) {
  const days = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  return days[date.getDay()];
}
