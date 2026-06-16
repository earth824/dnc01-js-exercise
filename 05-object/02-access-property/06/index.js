(function () {
  // Insert code here
  const employees = {
    john: {
      salary: 1000,
      address: { district: 'Ratchathewi', province: 'Bangkok' },
    },
    peter: {
      salary: 1500,
      address: { district: 'Pathumwan', province: 'Bangkok' },
    },
    mike: {
      salary: 800,
      address: { district: 'Pakkret', province: 'Nonthaburi' },
    },
    sarah: {
      salary: 2200,
      address: { district: 'Sriraja', province: 'Chonburi' },
    },
  };

  // for (let key in employees) {
  //   if (key === 'john') {
  //     console.log(key, employees[key]);
  //   }
  // }

  // const searchEmployeesName = (employeeName) => {
  //   if (employees[employeeName]) {
  //     console.log(employeeName, employees[employeeName]);
  //   } else {
  //     console.log('Not Found');
  //   }
  // };

  // console.log(searchEmployeesName('john'));

  //clean version

  // const searchEmployeesName = (employeeName) => {
  //   const employee = employees[employeeName];
  //   return employee
  //     ? `Name: ${employeeName}, salary: ${employee.salary}, address: ${employee.address.district}, ${employee.address.province}`
  //     : 'Not Found';
  // };
  // console.log(searchEmployeesName('mike'));
})();
