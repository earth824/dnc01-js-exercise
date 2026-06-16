(function () {
  // Insert code here
  let str = '31 45 12 67 34 86 23 37 19 41';

  const result = str.split(' ').reduce((acc, num) => {
    const n = Number(num);
    if (n < 40) {
      acc += n;
    }
    return acc;
  }, 0);

  // console.log(result);
})();
