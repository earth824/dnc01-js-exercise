(function () {
  // Insert code here
  // const changeToCamelCase = (str) =>
  //   str
  //     .toLowerCase()
  //     .split('-')
  //     .filter(Boolean)
  //     .map((word, index) =>
  //       index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1),
  //     )
  //     .join('');
  // const strings = [
  //   'My-sHort-string',
  //   'another-short-strIng',
  //   'last-one',
  //   'background-color',
  // ];
  // const camelCaseStrings = strings.map(changeToCamelCase);
  // console.log(camelCaseStrings);
})();

function changeToCamelCase2(str) {
  const words = str.toLowerCase().split('-');
  const camelCaseWords = words.map((word, index) => {
    // index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1);
    if (index === 0) {
      return word;
    }
    return word.charAt(0).toUpperCase() + word.slice(1);
  });
  return camelCaseWords.join('');
}
