(function () {
  // Insert code here
  // console.log(getSecondToTomorrow());
  // console.log(getSecondToTomorrow2());
})();

function getSecondToTomorrow() {
  let now = new Date();

  const secondsPerMinute = 60;
  const secondsPerHour = 60 * secondsPerMinute;
  const secondsPerDay = 24 * secondsPerHour;

  let totalSecondsCurrent =
    now.getHours() * secondsPerHour +
    now.getMinutes() * secondsPerMinute +
    now.getSeconds();

  return secondsPerDay - totalSecondsCurrent;
}

//Clean version
function getSecondToTomorrow2() {
  const now = new Date();

  const tomorrow = new Date(now);
  tomorrow.setHours(24, 0, 0, 0); // next midnight

  return Math.floor((tomorrow - now) / 1000);
}
