// Buscando elementos com DOM

// Entrada de tarefa
const taskInput = document.getElementById('taskInput');
// Botão para adicionar tarefa
const addTaskBtn = document.getElementById('addTaskBtn');
// Lista de tarefas 
const taskList = document.getElementById('taskList');

console.log(taskInput, addTaskBtn, taskList);

// Essa variável vai armazenar todas as tarefas 
let tasks = [];

// Adicionando com push (empurrar)
tasks.push('Estudando JS');
console.log(tasks);

// Capturando o click no botão
 addTaskBtn.addEventListener ('click', () =>{
    console.log('Botão clicado');
 });

 // Comentar: CTRL + K + C
 // Descomentar: CTRL + K + U

 // Ler o valor do input (Entrada da tarefa)
    addTaskBtn.addEventListener('click', () =>{
        //forma01
        const taskText = taskInput.value.trim();
         if (taskText === ''){
            alert(' Digite uma tarefa');
            return;
         }
         tasks.push (taskText);

         // Chamar o Render(ver) das tarefas 
         taskInput.value = '';
         renderTasks ();
        } );

    // função para aparecer as tarefas na tela
    function renderTasks(){
        taskList.innerHTML = '';

        tasks.forEach((task,index) => {      
            const li = document.createElement ('li');
            li.textContent = task;


            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Excluir';
            
            deleteBtn.addEventListener('click', () => {
                removetask (index); 

            });

            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        })
    }

    function removetask(index){
        // vai no array (lista de tarefas) e remove a tarefa
        tasks.splice(index, 1);
        // depois mostra a lista, mas
        // sem a tarefa que foi removida
        renderTasks();
    }