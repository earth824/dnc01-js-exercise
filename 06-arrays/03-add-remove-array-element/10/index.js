(function () {
  // Insert code here
  const cars = ['volvo', 'toyota', 'honda', 'ford'];

  const newBrands = ['mazda', 'bmw', 'nissan'];

  cars.splice(3, 0, ...newBrands);

  // cars.splice(3,0, newBrands) result is ['volvo', 'toyota', 'honda', ['mazda', 'bmw', 'nissan'], 'ford']

  // console.log(cars);
})();
