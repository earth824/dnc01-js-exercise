(function () {
  // Insert code here
  function Accumulator(startingValue = 0) {
    this.currentValue = startingValue;

    Accumulator.prototype.read = function () {
      const num = Number(prompt('Enter number : '));
      this.currentValue += num;
    };

    Accumulator.prototype.show = function () {
      alert(this.currentValue);
    };
  }

  // let result = new Accumulator(1);
  // console.log(result.read());
  // console.log(result.show());
})();
