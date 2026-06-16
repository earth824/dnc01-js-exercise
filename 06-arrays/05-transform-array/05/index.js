(function () {
  // Insert code here
  const arr = [
    { name: 'John', age: 25 },
    { name: 'Leon', age: 26 },
    { name: 'Mick', age: 29 },
    { name: 'Pete', age: 30 },
    { name: 'Mary', age: 28 },
  ];

  // const result = arr.map((item) => item.age).sort((a, b) => a - b);
  const result = arr.toSorted((a, b) => a.age - b.age);
  const result2 = arr.toSorted((a, b) => a.age - b.age).map((item) => item.age);

  // console.log(result);
  // console.log(result2);
})();
