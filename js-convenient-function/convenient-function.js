// 1. Create a function `validateValue` that takes a single argument `value` and performs the following checks:
//    - If `value` is `null`, return `null`.
//    - Convert `value` to a number using the `Number` constructor. If the result is `NaN`, return `null`.
//    - Otherwise, return the converted number.
function validateNumber(value) {
  if (value === null) return null;

  let num = Number(value);
  if (Number.isNaN(num)) return null;
  return num;
}

// 2. Create a function `getObjectOrNull` that takes a single argument `obj` and performs the following checks:
//    - If `obj` is falsy, not an object, or an array, return `null`.
//    - If `obj` is an empty object (i.e., has no own properties), return `null`.
//    - Otherwise, return the original object.
function getObjectOrNull(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return null;
  }
  return Object.keys(obj).length === 0 ? null : obj;
}

// 3. Create a function `mergeObject` that takes any number of objects as arguments and merges them into a single object. The function should perform the following:
//    - For each object, use the `getObjectOrNull` function to validate it. If the validation returns `null`, skip that object.
//    - If an object is valid, merge its properties into the result object. If there are duplicate keys, the value from the last valid object should overwrite previous values.
//    - Return the merged result object.
function mergeObject(...objects) {
  const result = {};

  for (const obj of objects) {
    const validateObject = getObjectOrNull(obj);
    if (validateObject === null) continue;

    for (const key in validateObject) {
      result[key] = validateObject[key];
    }
  }
  return result;
}

// 4. Create a function `askForName` that takes a single argument `label` and performs the following:
//    - Prompt the user with the provided `label` and validate the input using a loop until a valid name is entered. A valid name is defined as a non-empty string that is not just whitespace.
//    - If the input is invalid, display an alert with the message "Invalid input" and prompt again.
//    - Once a valid name is entered, return it.
function validateValue(value) {
  if (value === null || value.trim() === '') {
    return null;
  }
  return value;
}

// 5. Create a function `askForName` that takes a single argument `label` and performs the following:
//    - Prompt the user with the provided `label` and validate the input using a loop until a valid name is entered. A valid name is defined as a non-empty string that is not just whitespace.
//    - If the input is invalid, display an alert with the message "Invalid input" and prompt again.
//    - Once a valid name is entered, return it.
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

// 6. Create a function `askForQuantity` that takes a single argument `label` and performs the following:
//    - Prompt the user with the provided `label` and validate the input using a loop until a valid quantity is entered. A valid quantity is defined as a number greater than 0.
//    - If the input is invalid (i.e., not a number or less than or equal to 0), display an alert with the message "Quantity must greater than 0" and prompt again.
//    - Once a valid quantity is entered, return it as a number.
function askForQuantity(label) {
  let value;
  let num;
  do {
    value = validateValue(prompt(label));

    num = Number(value);
    if (Number.isNaN(num) || num <= 0) {
      alert('Quantity must greater than 0');
    }
  } while (Number.isNaN(num) || num <= 0);
  return num;
}

// 7. Create a function `isPrimeNumber` that takes a single argument `num` and performs the following:
//    - Check if `num` is a prime number. A prime number is a natural number greater than 1 that cannot be formed by multiplying two smaller natural numbers.
//    - If `num` is a prime number, return `true`. Otherwise, return `false`.
function isPrimeNumber(num) {
  for (let i = 2; i <= num; i++) {
    let isPrime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) {
      console.log(i + ' ');
    }
  }
}

// 8. Create a function `max` that takes an array of numbers as an argument and returns the maximum value in the array. The function should perform the following:
//    - If the input is not a valid array of numbers (i.e., not an array, empty array, or contains non-numeric values), return `null`.
//    - Otherwise, iterate through the array and find the maximum value, then return it.
function max(value) {
  let maxValue = value[0];

  for (let i = 1; i < value.length; i++) {
    if (value[i] > maxValue) {
      maxValue = value[i];
    }
  }
  return maxValue;
}

function findAllIndexes(array, value) {
  return array.flatMap((item, index) => (item === value ? index : []));
}

//9.merge object by keepfirst exists
function mergeObjects(...objs) {
  const result = {};

  objs.forEach((item) => {
    for (const key in item) {
      if (!Object.hasOwn(result, key)) {
        result[key] = item[key];
      }
    }
  });
  return result;
}

//Another clean version of merge object by keepfirst exists
const mergeKeepFirst = (...objs) =>
  objs.reduce((result, obj) => {
    Object.entries(obj).forEach(([key, value]) => {
      if (!Object.hasOwn(result, key)) {
        result[key] = value;
      }
    });
    return result;
  }, {});
