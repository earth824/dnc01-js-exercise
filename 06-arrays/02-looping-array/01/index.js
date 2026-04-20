(function () {
  // Insert code here
  // const input = createNumberArray('Enter a number: ');
  // if (input.length === 0) {
  //   alert('Invalid input or user cancelled the prompt');
  //   return;
  // }
  // console.log(input);
  // const result = sum(...input);
  // console.log(result);
})();

function parseNumber(value) {
  if (value === null || value === '') return null;

  const num = Number(value);

  return Number.isNaN(num) ? null : num;
}

function createNumberArray(label) {
  // let value;
  //let numArray = [];
  // do {
  //   value = validateValue(prompt(label));

  //   if (value !== null) {
  //     numArray.push(value);
  //   }
  // } while (value);
  let numArray = [];

  while (true) {
    const value = parseNumber(prompt(label));
    if (value === null) {
      break;
    }
    numArray.push(value);
  }
  return numArray;
}

function sum(...values) {
  let sum = 0;
  for (const value of values) {
    sum += value;
  }
  return sum;
}
