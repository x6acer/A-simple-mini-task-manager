const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const thecounter = document.getElementById("counter");
const editmode = document.getElementById("edit-mode");
const overlay = document.getElementById("overlay");
const closeEdit = document.getElementById("close-edit");
const editform = document.getElementById("edit-form");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateCounter() {
    const remaining = tasks.filter((task) => !task.done).length;
    thecounter.textContent = `${remaining} task${remaining !== 1 ? "s" : ""} left`;
}
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const taskDiv = document.createElement("div");
        taskDiv.className = "task";
        if (task.done) taskDiv.classList.add("done");

        taskDiv.innerHTML = `
          <strong>${task.title}</strong>
          <p>${task.description}</p>
          <p><b>Start Date:</b> ${task.start || "N/A"} | <b>Due date:</b> ${task.due}</p>
          <p><b>Reminder:</b> ${task.reminder || "N/A"} | <b>Priority:</b> ${task.priority}</p>
          <p><b>Status:</b> ${task.stat || "N/A"} | <b>Assignee:</b> ${task.assign}</p>
          <p><b>Recurring:</b> ${task.rec || "N/A"} | <b>Task Type:</b> ${task.type}</p>
          <div class="actions">
            <input type="checkbox" ${task.done ? "checked" : ""} data-action="toggle" data-index="${index}"> Done
            <button data-action="edit" data-index="${index}">Edit</button>
            <button data-action="delete" data-index="${index}">Delete</button>
          </div>
        `;
        taskList.appendChild(taskDiv);
    });
    updateCounter();
}

taskForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const task = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        start: document.getElementById("start").value,
        due: document.getElementById("due").value,
        reminder: document.getElementById("reminder").value,
        priority: document.getElementById("priority").value,
        stat: document.getElementById("stat").value,
        assign: document.getElementById("assign").value,
        rec: document.getElementById("rec").value,
        type: document.getElementById("type").value,
        done: false
    };
    tasks.push(task);
    saveTasks();
    renderTasks();
    taskForm.reset();
});

taskList.addEventListener("click", function (e) {
    const action = e.target.dataset.action;
    const index = e.target.dataset.index;

    if (action === "delete") {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    } else if (action === "edit") {
        openEditModal(index);
    }
});

taskList.addEventListener("change", function (e) {
    if (e.target.dataset.action === "toggle") {
        const index = e.target.dataset.index;
        tasks[index].done = e.target.checked;
        saveTasks();
        renderTasks();
    }
});

function openEditModal(index) {
    const task = tasks[index];
    document.getElementById("edit-index").value = index;
    document.getElementById("e-title").value = task.title;
    document.getElementById("e-description").value = task.description;
    document.getElementById("e-dueDate").value = task.due;
    document.getElementById("e-priority").value = task.priority;

    editmode.classList.add("active");
    overlay.classList.add("active");
}

closeEdit.addEventListener("click", () => {
    editmode.classList.remove("active");
    overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
    editmode.classList.remove("active");
    overlay.classList.remove("active");
});

editform.addEventListener("submit", function (e) {
    e.preventDefault();
    const index = document.getElementById("edit-index").value;
    tasks[index] = {
        ...tasks[index],
        title: document.getElementById("e-title").value,
        description: document.getElementById("e-description").value,
        due: document.getElementById("e-dueDate").value,
        priority: document.getElementById("e-priority").value
    };
    saveTasks();
    renderTasks();
    editmode.classList.remove("active");
    overlay.classList.remove("active");
});

renderTasks();
