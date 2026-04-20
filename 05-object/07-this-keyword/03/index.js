(function () {
  // Insert code here
  let calculator = {
    read: function () {
      this.input1 = Number(prompt('Enter first value : '));
      this.input2 = Number(prompt('Enter second value :'));
    },
    sum: function () {
      return this.input1 + this.input2;
    },
    mul: function () {
      return this.input1 * this.input2;
    },
  };
  // calculator.read();
  // alert(calculator.sum());
  // alert(calculator.mul());
})();
