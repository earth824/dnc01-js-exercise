(function () {
  // Insert code here
  // function Calculator(num1 = 0, num2 = 0) {
  //   this.num1 = num1;
  //   this.num2 = num2;

  //   // this.read = function () {
  //   //   this.num1 = Number(prompt('Enter first value : '));
  //   //   this.num2 = Number(prompt('Enter second value :'));
  //   // };
  //   Calculator.prototype.read = function () {
  //     this.num1 = Number(prompt('Enter first value : '));
  //     this.num2 = Number(prompt('Enter second value :'));
  //   };

  //   // this.sum = function () {
  //   //   return this.num1 + this.num2;
  //   // };
  //   Calculator.prototype.sum = function () {
  //     return this.num1 + this.num2;
  //   };

  //   // this.mul = function () {
  //   //   return this.num1 * this.num2;
  //   // };
  //   Calculator.prototype.mul = function () {
  //     return this.num1 * this.num2;
  //   };
  // }

  function Calculator() {
    this.num1 = 0;
    this.num2 = 0;

    Calculator.prototype.read = function () {
      this.num1 = Number(prompt('Enter first value : '));
      this.num2 = Number(prompt('Enter second value :'));
    };

    Calculator.prototype.sum = function () {
      return this.num1 + this.num2;
    };

    Calculator.prototype.mul = function () {
      return this.num1 * this.num2;
    };
  }

  // let calculator = new Calculator();
  // console.log(calculator.read());
  // console.log(calculator.sum());
  // console.log(calculator.mul());
})();
