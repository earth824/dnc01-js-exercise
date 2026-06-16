(function () {
  // Insert code here
  const user = {
    name: 'John Smith',
    age: 35,
    sayHi() {
      console.log(`Hi ${this.name}`);
    },
  };
  const jsonString = JSON.stringify(user);

  const parseUser = JSON.parse(jsonString);

  // console.log(jsonString);
  // console.log(parseUser);

  // console.log(user === parseUser); //false : refer differance object
  // console.log(jsonString === parseUser); //false
  // console.log(JSON.stringify(user) === JSON.stringify(parseUser)); // true : functions are ignored during stringify.
})();
