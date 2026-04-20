(function () {
  // Insert code here
  let flattened = [
    [0, 1],
    [2, 3],
    [4, 5],
  ];
  // expected result: [0, 1, 2, 3, 4, 5]
  const flat = flattened.reduce((acc, subArray) => acc.concat(subArray), []);
  // console.log(flat);

  // alternative using spread operator (faster than concat)
  const flat2 = flattened.reduce((acc, subArray) => {
    acc.push(...subArray);
    return acc;
  }, []);
  // console.log(flat2);

  // using built-in flat method (ES2019)
  const flat3 = flattened.flat();
  // console.log(flat3);
})();
