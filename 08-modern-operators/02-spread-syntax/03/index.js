(function () {
  // Insert code here
  const result = getPersonDetail(
    'John',
    'Jad',
    'play video game',
    'jokking',
    'watch movies',
  );
  // console.log(result);
})();

function getPersonDetail(firstName = '', lastName = '', ...hobbies) {
  // const personDetail = {
  //   firstName,
  //   lastName,
  //   hobbies,
  // };

  // return personDetail;

  return { firstName, lastName, hobbies };
}
