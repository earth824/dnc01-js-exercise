(function () {
  // Insert code here
  const tasks = [
    { id: 1, name: 'Fishing' },
    { id: 2, name: 'Shopping' },
    { id: 3, name: 'Swimming' },
  ];

  // update the name of the task with id 2 to 'Travelling'
  const updateTask = (id, newName) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index !== -1) {
      // tasks[index].name = newName;
      tasks[index] = { ...tasks[index], name: newName };
    } else {
      console.log(`Task with id ${id} not found.`);
    }
  };

  // another way to update the task name without using the index
  const updateTask2 = (id, newName) => {
    const task = tasks.find((task) => task.id === id);
    if (!task) {
      console.log(`Task with id ${id} not found.`);
      return;
    }
    task.name = newName;
  };

  // updateTask2(4, 'Travelling');
  // updateTask(2, 'Travelling');
  // console.log(tasks);
})();
