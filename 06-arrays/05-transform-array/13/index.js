(function () {
  // Insert code here

  let alphabets = ['a', 'b', 'a', 'b', 'c', 'e', 'e', 'c', 'd', 'd', 'd', 'd'];
  // expected result: ['a', 'b', 'c', 'e', 'd']
  const uniqueAlphabets = [...new Set(alphabets)];
  // console.log(uniqueAlphabets);
})();
