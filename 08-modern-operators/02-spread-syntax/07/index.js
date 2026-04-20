(function () {
  // Insert code here
  const originalObject = {
    name: 'Bobby',
    address: {
      city: 'Bangkok',
    },
  };

  const copyObject = cloneObject(originalObject);

  const num = 255;
  num.toString(2);
  console.log(num);
  console.log(num.toString(2));

  // console.log(originalObject);
  // console.log(copyObject);
})();

function cloneObject(obj) {
  // return { ...obj };
  return structuredClone(obj);
}
