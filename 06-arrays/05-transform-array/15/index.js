(function () {
  // Insert code here
  let john = { name: 'John', age: 27 };
  let jo = { name: 'Jo', age: 21 };
  let jin = { name: 'Jin', age: 25 };

  let arr = [john, jo, jin];

  // console.log(getAverageAge(arr).toFixed(2)); // (27 + 21 + 25) / 3 = 24.33
})();

function getAverageAge(users) {
  return users.reduce((sum, user) => sum + user.age, 0) / users.length;
}
