(function () {
  // Insert code here
  // const result = squareArr(1, 2, 3, 4, 'd', -6, ' ');
  // console.log(result);
})();

function parseNumber(value) {
  if (value === null || value === undefined) return null;

  if (typeof value === 'string' && value.trim() === '') return null;

  const num = Number(value);

  return Number.isNaN(num) ? null : num;
}

function squareArr(...arr) {
  const result = [];
  for (const [index, num] of arr.entries()) {
    const parsedNum = parseNumber(num);
    if (parsedNum === null) {
      alert(`Invalid number: ${num} , index : ${index}`);
      continue;
    }

    result.push(parsedNum * parsedNum);
  }
  return result;
}
