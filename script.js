let editMode = false;
let currentTaskElement = null;

//Recuperons les contenus de nos elements
const inputValue = document.getElementById("todo-input");
const taskList = document.getElementById("todo-list");
const addBtn = document.getElementById("add-Task");

addBtn.addEventListener("click", ()=>{
    if(!editMode){
        AddTaskList();
    }else{
        updateTaskLIst();
    }
});

//la fonction de creation de task 
function AddTaskList(){
    if(inputValue.value.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = inputValue.value;

    //creons notre buttton modifier
    const editBtn = document.createElement("button");
    editBtn.textContent = "Modifier";
    editBtn.className = ("edit-btn");
    editBtn.addEventListener("click", () =>{ 
        editTask(li);
    });

    //creons notre button suprimer
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Supprimer";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function(){
        li.remove();
    }

    //ajoutons notre button a la liste li
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    //ajoutons nos elements li a la page
    taskList.appendChild(li);

    //Remettons la valeur de notre input vide
    inputValue.value = "";
}

//La fonction de modification de notre task
function editTask(taskElement){
    inputValue.value = taskElement.firstChild.textContent; 
    editMode = true;
    currentTaskElement = taskElement;
    addBtn.textContent = "Sauvegarder";
}

//La fonction de mise a jour de la task.
function updateTaskLIst(){
    currentTaskElement.firstChild.textContent = inputValue.value;
    inputValue.value = "";
    editMode = false;
    currentTaskElement = null;
    addBtn.textContent = "Ajouter";
}

   