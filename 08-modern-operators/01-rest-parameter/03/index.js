(function () {
  // Insert code here
  const obj1 = { a: 1, b: 2 };
  const obj2 = { b: 3, c: 4 };
  const obj3 = { d: 5, a: 9 };

  const merge = mergeObjects(obj1, obj2, obj3);
  // console.log(merge);

  //Another clean version
  const mergeKeepFirst = (...objs) =>
    objs.reduce((result, obj) => {
      Object.entries(obj).forEach(([key, value]) => {
        if (!Object.hasOwn(result, key)) {
          result[key] = value;
        }
      });
      return result;
    }, {});

  // console.log(mergeKeepFirst(obj1, obj2, obj3));
})();

//merge object by keepfirst exists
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
