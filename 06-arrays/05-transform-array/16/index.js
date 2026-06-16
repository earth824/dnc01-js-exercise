(function () {
  // Insert code here
  const persons = [
    { name: 'John', sex: 'M' },
    { name: 'Jody', sex: 'M' },
    { name: 'Susan', sex: 'F' },
    { name: 'Kate', sex: 'F' },
    { name: 'Sid', sex: 'M' },
  ];
  // expexted result: { M: ['John', 'Jody', 'Sid'], F: ['Susan', 'Kate'] }
  const groupBySex = persons.reduce((acc, { sex, name }) => {
    if (!acc[sex]) {
      acc[sex] = [];
    }
    acc[sex].push(name);
    return acc;
  }, {});
  // console.log(groupBySex);

  //using logical OR assignment operator
  const groupBySex2 = persons.reduce((acc, { sex, name }) => {
    (acc[sex] ||= []).push(name); //If the group doesn't exist yet, create it. Then, add the name to the appropriate group.
    return acc;
  }, {});
  // console.log(groupBySex2);
})();
