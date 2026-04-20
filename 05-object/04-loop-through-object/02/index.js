(function () {
  // Insert code here
  // let salaries = {
  //   John: 100,
  //   Ann: 160,
  //   Pete: 130,
  // };
  // let salaries2 = {};
  // const result = getTotalSalaries(salaries);
  // const result2 = getTotalSalaries(salaries2);
  // console.log(result);
  // console.log(result2);
})();

function getObjectOrNull(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return null;
  }
  return Object.keys(obj).length === 0 ? null : obj;
}

function getTotalSalaries(obj) {
  const objChecking = getObjectOrNull(obj);
  let totalSalaries = 0;
  if (objChecking) {
    for (let key in objChecking) {
      totalSalaries += objChecking[key];
    }
  }
  return totalSalaries;
}
