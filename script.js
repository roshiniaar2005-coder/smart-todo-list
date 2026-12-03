
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

// Store tasks in an array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";
    let completed = tasks.filter(task => task.completed).length;
let pending = tasks.length - completed;

document.getElementById("completedCount").textContent =
    "Completed: " + completed;

document.getElementById("pendingCount").textContent =
    "Pending: " + pending;

    tasks.forEach(function(task, index) { 
        if (currentFilter === "pending" && task.completed) {
    return;
}

if (currentFilter === "completed" && !task.completed) {
    return;
}
        let li = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.textContent = task.name;

        if (task.completed) {
            taskText.classList.add("completed");
        }

        let completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Done";

        completeBtn.addEventListener("click", function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        });
// Edit button
let editBtn = document.createElement("button");
editBtn.textContent = "Edit";

editBtn.addEventListener("click", function() {
    let updatedTask = prompt("Edit your task:", task.name);

    if (updatedTask !== null && updatedTask.trim() !== "") {
        tasks[index].name = updatedTask.trim();
        saveTasks();
        displayTasks();
    }
});
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(taskText);
li.appendChild(editBtn);
li.appendChild(completeBtn);
li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// Add a task
function addTask() {
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: task,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

// Load saved tasks when page opens
displayTasks();
function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}