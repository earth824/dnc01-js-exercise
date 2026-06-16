(function () {
  // Insert code here
  // const sales = [
  //   { price: 1000, discount: 0.1 },
  //   { price: 500, discount: 0.05 },
  //   { price: 100 },
  // ];
  // const summary = calculateNetPrices(sales);
  // console.log(summary);
})();

function netPrice(price, discount = 0) {
  return price * (1 - discount);
}

function calculateNetPrices(elements) {
  // const summary = [];
  // for (const element of elements) {
  //   summary.push(netPrice(element.price, element.discount ?? 0));
  // }
  // return summary;

  //clean version
  return elements.map((e) => netPrice(e.price, e.discount ?? 0));
}
