(function () {
  // Insert code here
  const str = 'diJohn';
  // console.log(ucFirst(str)); // John
})();

function ucFirst(str) {
  return str.toUpperCase().charAt(0) + str.slice(1);
}
