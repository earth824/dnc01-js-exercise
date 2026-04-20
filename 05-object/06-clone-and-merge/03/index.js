(function () {
  // Insert code here
  const permission1 = { canView: false, canDelete: false };
  const permission2 = { canUpdate: true, canCreate: true };
  const permission3 = { canCreate: false, canDelete: true };
  const permission4 = { canView: true };

  // const permissions = {
  //   permission1,
  //   permission2,
  //   permission3,
  //   permission4,
  // };

  const permission = mergeObject(
    permission1,
    permission2,
    permission3,
    permission4,
  );
  // console.log(permission);
})();

// function getObjectName(container, target) {
//   return Object.keys(container).find((key) => container[key] === target);
// }

function getValidObject(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return null;
  }

  return Object.keys(obj).length === 0 ? null : obj;
}

// function objectNameCompare(obj1, obj2) {}

function mergeObject(...objects) {
  const result = {};

  for (const obj of objects) {
    const validateObject = getValidObject(obj);
    if (validateObject === null) continue;

    for (const key in validateObject) {
      // if (!(key in result)) {
      //   result[key] = validateObject[key];
      // }
      result[key] = validateObject[key];
    }
  }
  return result;
}
