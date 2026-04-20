(function () {
  // Insert code here
  // console.log(extractCurrencyValue('$120', 30));
})();

function extractCurrencyValue(string, rate) {
  const value = parseFloat(string.replace(/[^0-9.-]+/g, ''));

  return `THB${value * rate}`;
}
