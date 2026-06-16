(function () {
  // Insert code here

  const tasks = [
    { id: 1, name: 'Fishing' },
    { id: 2, name: 'Shopping' },
    { id: 3, name: 'Swimming' },
  ];

  const deleteTask = (id) => {
    const task = tasks.find((task) => task.id === id);
    if (!task) {
      console.log(`Task with id ${id} not found.`);
      return;
    }
    tasks.splice(tasks.indexOf(task), 1);
  };

  // deleteTask(1);
  // console.log(tasks);
})();
