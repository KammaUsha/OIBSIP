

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

    // Complete / Undo Button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = task.completed ? "Undo" : "Complete";

    completeBtn.onclick = function () {
        const wasCompleted = task.completed;

        task.completed = !task.completed;
        saveTasks();
        displayTasks();

        if (wasCompleted) {
            showSuccessPopup("Successfully moved your task to Pending!");
        } else {
            showSuccessPopup("Successfully moved your task to Completed!");
        }
    };

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.onclick = function () {
        showEditPopup(task.id);
    };

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        showDeletePopup(task.id);
    };

    li.append(span);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    actions.append(editBtn, completeBtn, deleteBtn);
    li.append(actions);

    return li;
}

// Custom Edit Popup
function showEditPopup(taskId) {
    const task = tasks.find(item => item.id === taskId);

    if (!task) return;

    const overlay = document.createElement("div");
    overlay.className = "delete-overlay";

    overlay.innerHTML = `
        <div class="delete-popup">
            <p>Edit your task:</p>
            <input type="text" class="edit-input">
            <div class="popup-buttons">
                <button class="cancel-btn">Cancel</button>
                <button class="confirm-delete-btn">Save</button>
            </div>
        </div>
    `;

    const input = overlay.querySelector(".edit-input");
    input.value = task.text;

    document.body.appendChild(overlay);
    input.focus();

    overlay.querySelector(".cancel-btn").onclick = function () {
        overlay.remove();
    };

    overlay.querySelector(".confirm-delete-btn").onclick = function () {
        if (input.value.trim() !== "") {
            const section = task.completed ? "completed" : "pending";

            task.text = input.value.trim();
            saveTasks();
            displayTasks();
            overlay.remove();

            showSuccessPopup(
                `Successfully edited your ${section} task!`
            );
        }
    };
}

// Custom Delete Popup
function showDeletePopup(taskId) {
    const overlay = document.createElement("div");
    overlay.className = "delete-overlay";

    overlay.innerHTML = `
        <div class="delete-popup">
            <p>Delete this task?</p>
            <div class="popup-buttons">
                <button class="cancel-btn">Cancel</button>
                <button class="confirm-delete-btn">Delete</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector(".cancel-btn").onclick = function () {
        overlay.remove();
    };

    overlay.querySelector(".confirm-delete-btn").onclick = function () {
        const task = tasks.find(item => item.id === taskId);

        if (!task) return;

        const section = task.completed ? "completed" : "pending";

        tasks = tasks.filter(item => item.id !== taskId);
        saveTasks();
        displayTasks();
        overlay.remove();

        showSuccessPopup(
            `Successfully deleted your ${section} task!`
        );
    };
}

// Custom Success Popup
function showSuccessPopup(message) {
    const overlay = document.createElement("div");
    overlay.className = "delete-overlay";

    overlay.innerHTML = `
        <div class="delete-popup success-popup">
            <p>${message}</p>
            <button class="success-ok-btn">OK</button>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector(".success-ok-btn").onclick = function () {
        overlay.remove();
    };
}

// Enter key to add task
document.getElementById("taskInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

displayTasks();
