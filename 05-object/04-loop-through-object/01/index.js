(function () {
  // Insert code here
  // const product1 = {
  //   name: 'Water',
  //   distributor: {
  //     name: 'Giraffe Water Company',
  //     address: {
  //       street: 'Phetchaburi',
  //       subdistrict: 'Thanonphetchaburi',
  //       district: 'Ratchathewi',
  //       province: 'Bangkok',
  //     },
  //   },
  // };
  // const product2 = {};

  // const result = getObjectOrNull(product1) ?? 'Empty object';
  // const result2 = getObjectOrNull(product2) ?? 'Empty object';
  // console.log(result);
  // console.log(result2);
})();

function getObjectOrNull(obj) {
  return Object.keys(obj).length === 0 ? null : obj;
}

// handle error version
// function getObjectOrNull(obj) {
//   if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
//     return null;
//   }
//   return Object.keys(obj).length === 0 ? null : obj;
// }
