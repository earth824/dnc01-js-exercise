(function () {
  // Insert code here
  const str1 = "What I'd like to tell on this topic is:"; // What I'd like to te…
  const str2 = 'Hi everyone!';
  const result = truncate(str1, 20);
  const result2 = truncate(str2, 50);
  // console.log(result);
  // console.log(result2);
})();

function truncate(str, maxlength) {
  if (str.length > maxlength) {
    return str.slice(0, maxlength - 1) + '…';
  }
  return str;
}
