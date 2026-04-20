(function () {
  // Insert code here
  // const inputValue = {
  //   key: ask('Guess the Key : '),
  //   value: ask('Guess the value : '),
  // };
  // console.log(inputValue);
})();

function validateInput(value) {
  if (value === null || value.trim() === '') {
    alert('Invalid input');
    return null;
  }
  return value;
}

function ask(label) {
  let value;

  do {
    value = validateInput(prompt(label));
  } while (value !== 'stop');

  return value;
}
