(function () {
  // Insert code here
  const nums1 = [1, -2, 3, 4];
  const nums2 = [8, 3, -8, 1];
  const num3 = [5];
  const num4 = [-6, -1];
  const mergeArray = { ...nums1, ...nums2 }; // output is object not array then num2 override exists key
  // console.log(mergeArray); // output : {0: 8, 1: 3, 2: -8, 3: 1}

  const result = [...num3, ...nums1, ...num4, ...nums2];
  // console.log(result);
})();
