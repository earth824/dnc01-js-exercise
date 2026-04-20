(function () {
  // Insert code here
  const alphabets = ['a', 'b', 'a', 'c', 'a', 'd'];

  const indexOfA = [];
  for (let i = 0; i < alphabets.length; i++) {
    if (alphabets[i] === 'a') {
      indexOfA.push(i);
    }
  }
  // console.log(indexOfA);

  // Using the function
  // console.log(findAllIndexes(alphabets, 'a'));
})();

function findAllIndexes(array, value) {
  return array.flatMap((item, index) => (item === value ? index : []));
}
