(function () {
  // Insert code here
  // let fruitNameInput = askForName('Enter fruit name : ');
  // const quantityChecking = askForQuantity('Enter amount of fruit : ');
  // // if (quantityChecking > 1) {
  // //   fruitNameInput = fruitNameInput + 's';
  // // }
  // let fruit = {
  //   fruitName: pluralize(fruitNameInput, quantityChecking),
  //   quantity: quantityChecking,
  // };
  // console.log(fruit);
})();

function validateValue(value) {
  if (value === null || value.trim() === '') {
    return null;
  }
  return value;
}

function askForName(label) {
  let value;

  do {
    value = validateValue(prompt(label));
    if (!validateValue(value)) {
      alert('Invalid input');
    }
  } while (!value);

  return value;
}

function askForQuantity(label) {
  let value;
  let num;
  do {
    value = validateValue(prompt(label));

    num = Number(value);
    if (Number.isNaN(num) || num <= 0) {
      alert('Quantity must greater than 0');
    }
  } while (Number.isNaN(num) || num <= 0); //while (value <= 0 || value === null || !isNumber);

  return num;
}

function pluralize(word, quantity) {
  return quantity > 1 ? word + 's' : word;
}
