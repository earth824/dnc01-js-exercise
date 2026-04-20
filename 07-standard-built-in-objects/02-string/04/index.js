(function () {
  // Insert code here
  const wordChecking = isSensitiveWord('porN');
  // console.log(wordChecking); // true
})();

function isSensitiveWord(word) {
  const sensitiveWords = ['xxx', 'sex', 'porn'];
  // const lowerCaseWord = word.toLowerCase();
  return sensitiveWords.includes(word.toLowerCase());
}
