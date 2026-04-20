(function () {
  // Insert code here
  let names = ['Jack', 'John', 'Bill', 'John', 'Rick', 'Bill', 'John'];
  // expected result: {Jack: 1, John: 3, Bill: 2, Rick: 1}

  // const nameCount = names.map((name) => ({ [name]: 1 })).reduce((acc, obj) => {
  //   const key = Object.keys(obj)[0];
  //   acc[key] = (acc[key] || 0) + obj[key];
  //   return acc;
  // }, {});
  const nameCount = names.reduce((acc, name) => {
    acc[name] = (acc[name] || 0) + 1;
    return acc;
  }, {});
  // console.log(nameCount);
})();
