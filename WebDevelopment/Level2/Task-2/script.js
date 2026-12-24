const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

// Load saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Add a new task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        text: text,
        completed: false,
        addedAt: new Date().toLocaleString(),
        completedAt: null
    };

    tasks.push(task);

    taskInput.value = "";

    saveTasks();
    displayTasks();
}

// Display pending and completed tasks
function displayTasks() {
    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    const pendingTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);

    pendingCount.textContent = `${pendingTasks.length} pending`;
    completedCount.textContent = `${completedTasks.length} completed`;

    if (pendingTasks.length === 0) {
        pendingList.innerHTML =
            '<li class="empty-message">No pending tasks. Add a new task!</li>';
    }

    if (completedTasks.length === 0) {
        completedList.innerHTML =
            '<li class="empty-message">No completed tasks yet.</li>';
    }

    pendingTasks.forEach(task => {
        pendingList.appendChild(createTaskElement(task));
    });

    completedTasks.forEach(task => {
        completedList.appendChild(createTaskElement(task));
    });
}

// Create individual task elements
function createTaskElement(task) {
    const li = document.createElement("li");
    li.className = "task-item";

    if (task.completed) {
        li.classList.add("completed");
    }

    const taskText = document.createElement("p");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const time = document.createElement("small");
    time.className = "task-time";
    time.textContent = `Added: ${task.addedAt}`;

    li.appendChild(taskText);
    li.appendChild(time);

    if (task.completed && task.completedAt) {
        const completedTime = document.createElement("small");
        completedTime.className = "task-time";
        completedTime.textContent = `Completed: ${task.completedAt}`;
        li.appendChild(completedTime);
    }

    const actions = document.createElement("div");
    actions.className = "task-actions";

    // Complete / Undo button
    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.textContent = task.completed
        ? "Undo"
        : "Mark Complete";

    completeBtn.addEventListener("click", () => {
        task.completed = !task.completed;

        task.completedAt = task.completed
            ? new Date().toLocaleString()
            : null;

        saveTasks();
        displayTasks();
    });

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", () => {
        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText === null) return;

        if (updatedText.trim() === "") {
            alert("Task cannot be empty!");
            return;
        }

        task.text = updatedText.trim();

        saveTasks();
        displayTasks();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmDelete) {
            tasks = tasks.filter(item => item.id !== task.id);

            saveTasks();
            displayTasks();
        }
    });

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(actions);

    return li;
}

// Add button click event
addBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Display saved tasks when page loads
displayTasks();