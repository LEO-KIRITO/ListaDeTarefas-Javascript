const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

console.log(taskInput, addTaskBtn, taskList);


// 1 - Alterei tasks
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// 2 - Função para salvar no navegador
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}


addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Digite uma tarefa!');
    return;
  }


  // Passo 3
  tasks.push({
    text: taskText,
    completed: false
  });

  saveTasks();
  taskInput.value = '';
  renderTasks();
});


function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task.text;

    if (task.completed) {
      li.classList.add('completed');
    }

    const completeBtn = document.createElement('button');
    completeBtn.textContent = 'Concluir';

    completeBtn.addEventListener('click', () => {
      toggleCompleteTask(index);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Excluir';

    deleteBtn.addEventListener('click', () => {
      removeTask(index);
    });

    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Passo 4
function toggleCompleteTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Passo 5
function removeTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

renderTasks();