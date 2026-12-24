
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: taskText,
        completed: false
    });

    input.value = "";
    saveTasks();
    displayTasks();
}

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function displayTasks() {
    const pendingList = document.getElementById("pendingList");
    const completedList = document.getElementById("completedList");

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    const pending = tasks.filter(task => !task.completed);
    const completed = tasks.filter(task => task.completed);

    document.getElementById("pendingCount").textContent =
        pending.length + " pending";

    document.getElementById("completedCount").textContent =
        completed.length + " completed";

    pending.forEach(task => {
        pendingList.appendChild(createTaskElement(task));
    });

    completed.forEach(task => {
        completedList.appendChild(createTaskElement(task));
    });
}

function createTaskElement(task) {
    const li = document.createElement("li");
    li.className = "task-item";

    if (task.completed) {
        li.classList.add("completed");
    }

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = task.completed ? "Undo" : "Complete";

    completeBtn.onclick = function () {
        task.completed = !task.completed;
        saveTasks();
        displayTasks();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.onclick = function () {
        const newText = prompt("Edit your task:", task.text);

        if (newText !== null && newText.trim() !== "") {
            task.text = newText.trim();
            saveTasks();
            displayTasks();
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        if (confirm("Delete this task?")) {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            displayTasks();
        }
    };

    li.append(span);

const actions = document.createElement("div");
actions.className = "task-actions";

actions.append(editBtn, completeBtn, deleteBtn);
li.append(actions);

    return li;
}

document.getElementById("taskInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

displayTasks();
