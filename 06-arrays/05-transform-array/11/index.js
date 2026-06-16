(function () {
  // Insert code here

  let str = 'I live in Thailand';
  // expected result: {i: 4, l: 2, v: 1, e:1, n: 2, t: 1, h:1, a:2, d:1}
  const charCount = [...str.toLowerCase()].reduce((acc, char) => {
    if (char !== ' ') {
      acc[char] = (acc[char] || 0) + 1;
    }
    return acc;
  }, {});

  // console.log(charCount);
})();
