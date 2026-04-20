(function () {
  // Insert code here
  const products = [
    { id: 1, name: 'Crystal' },
    { id: 4, name: 'Namthip' },
    { id: 5, name: 'Nestle' },
  ];
  // { 1: { name: 'Crystal' }, 4: { name: 'Namthip' }, 5: { name: 'Nestle' } };
  const productById = products.reduce((acc, product) => {
    acc[product.id] = { name: product.name };
    return acc;
  }, {});
  // console.log(productById);

  // Using destructuring
  const productById2 = products.reduce((acc, { id, name }) => {
    acc[id] = { name };
    return acc;
  }, {});
  // console.log(productById2);
})();
