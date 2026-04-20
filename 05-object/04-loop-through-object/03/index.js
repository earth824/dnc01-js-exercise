(function () {
  // Insert code here
  // let menu = {
  //   width: 200,
  //   height: 300,
  //   title: 'My menu',
  // };
  // const result = multiplyNumeric(menu, 2);
  // console.log(result);
})();

function getValidObject(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return null;
  }

  return Object.keys(obj).length === 0 ? null : obj;
}

function multiplyNumeric(obj, num) {
  if (!getValidObject(obj)) return null;

  for (let key in obj) {
    const value = obj[key];

    if (typeof value === 'number') {
      obj[key] = value * num;
    }
  }
  // const objectChecking = getValidObject(obj);
  // if (objectChecking) {
  //   for (let key in objectChecking) {
  //     let value = objectChecking[key];
  //     if (typeof value === 'number') {
  //       objectChecking[key] = objectChecking[key] * num;
  //     }
  //   }
  // }
  return obj;
}
