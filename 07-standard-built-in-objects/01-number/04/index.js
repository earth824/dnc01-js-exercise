(function () {
  // Insert code here
  // console.log(convertToDecimal(10));
  // console.log(convertToDecimal(3.778235));
  // console.log(convertToDecimal('5'));
  // console.log(convertToDecimal('abc'));
  // console.log(convertToDecimal(null));
})();

function convertToDecimal(num) {
  const decimal = validateNumber(num);
  const digits = 2;
  const factor = 10 ** digits;

  const truncated = Math.trunc(decimal * factor) / factor;
  return truncated.toFixed(digits);
  // return decimal === null
  //   ? null
  //   : (Math.trunc(decimal * factor) / factor).toFixed(digits);
}

function validateNumber(value) {
  if (value === null) return null;

  let num = Number(value);
  if (Number.isNaN(num)) return null;
  return num;
}
