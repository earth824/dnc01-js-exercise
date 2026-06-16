(function () {
  // Insert code here
  const user = { username: 'john', password: '1234', birthDate: '18/71/2000' };

  // try {
  //   objectValidate(user);
  //   console.log('Valid user');
  // } catch (error) {
  //   console.log(error.message);
  // }

  // try {
  //   const result = objectValidate(user);
  //   if (!result) {
  //     throw new Error('Invalid value');
  //   }
  //   // console.log(result)
  // } catch (error) {
  //   console.log(error.message);
  // }
})();

function objectValidate(obj) {
  const passwordCheck = passwordValidate(obj.password);
  const birthDateCheck = birthDateValidate(obj.birthDate);

  if (!passwordCheck || !birthDateCheck) return false;

  return true;
}

function passwordValidate(password) {
  if (
    password === null ||
    typeof password !== 'string' ||
    password.trim().length < 5
  ) {
    throw new Error('Password must be at least 5 charactors');
  }
  // return false;

  return true;
}

//handle weird value (2025-99-99)
function birthDateValidate(birthDate) {
  // const regex = /^\d{4}-d{2}-\d{2}$/;
  const regex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;
  if (!regex.test(birthDate))
    throw new Error('Birthdate format must be YYYY-MM-DD');

  if (!isRealDate(birthDate)) throw new Error('Invalid calendar date');

  if (new Date(birthDate) > new Date())
    throw new Error('Birthdate cannot be in the future');
  // if (!regex.test(birthDate)) return false;

  // if (!isRealDate(birthDate)) return false;

  // const birth = new Date(birthDate);
  // const today = new Date();

  // if (birth > today) return false;

  return true;
}

//handle case (2025-02-31) JavaScript will auto-correct to March 3
function isRealDate(value) {
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(value);

  return (
    date.getFullYear() === y &&
    date.getMonth() + 1 === m &&
    date.getDate() === d
  );
}
