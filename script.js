
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// This is to Add a task right here
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    alert('Gbanyan Sumo Is asking that, you Please enter a task!');
    return;
  }

  // This is to Create task
  const taskItem = document.createElement('div');
  taskItem.classList.add('task-item');

  // This is to Task text
  const taskSpan = document.createElement('span');
  taskSpan.textContent = taskText;
  taskItem.appendChild(taskSpan);

  // This is to Complete button
  const completeBtn = document.createElement('button');
  completeBtn.textContent = 'Complete';
  completeBtn.classList.add('complete');
  completeBtn.onclick = () => {
    taskSpan.classList.add('completed');
    completeBtn.style.display = 'none';
    undoBtn.style.display = 'inline-block';
  };

  // This is to Undo your completion
  const undoBtn = document.createElement('button');
  undoBtn.textContent = 'Undo';
  undoBtn.classList.add('undo');
  undoBtn.style.display = 'none';
  undoBtn.onclick = () => {
    taskSpan.classList.remove('completed');
    undoBtn.style.display = 'none';
    completeBtn.style.display = 'inline-block';
  };

  //This is to  Edit your task 
  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.classList.add('edit');
  editBtn.onclick = () => {
    const newTask = prompt('Edit your task :', taskSpan.textContent);
    if (newTask !== null && newTask.trim() !== '') {
      taskSpan.textContent = newTask;
    }
  };

  // This is to Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete');
  deleteBtn.onclick = () => {
    const newTask = prompt('Do You want to delete this !!!! : ', taskSpan.textContent);
    if(newTask !== null && newTask.trim() !== '') {
        taskSpan.textContent = newTask;
    }
    taskList.removeChild(taskItem);
  };

  // This is to Append buttons (Push at the end)
  taskItem.appendChild(completeBtn);
  taskItem.appendChild(undoBtn);
  taskItem.appendChild(editBtn);
  taskItem.appendChild(deleteBtn);

  // This is to Add task to your tasks list
  taskList.appendChild(taskItem);

  taskInput.value = '';
}

// This is to Remove All added Tasks here
function RemoveAllTasks() {
  if (confirm('Are you really sure of removing all of your tasks, from the list? Remember this can not be undo!')) {
    taskList.innerHTML = '';
  }
}
