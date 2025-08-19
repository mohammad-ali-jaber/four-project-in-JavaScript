let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

showTasks();

function addTask() {
  let text = taskInput.value.trim();
  if (text === "") return;

  let task = {
    id: Date.now(),
    text: text,
    done: false
  };

  tasks.push(task);
  saveData();
  showTasks();
  taskInput.value = "";
}

function markDone(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].done = !tasks[i].done;
      break;
    }
  }
  saveData();
  showTasks();
}

function deleteTask(id) {
  let newTasks = [];
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== id) {
      newTasks.push(tasks[i]);
    }
  }
  tasks = newTasks;
  saveData();
  showTasks();
}

function saveData() {
  localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function showTasks() {
  taskList.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    let task = tasks[i];
    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    if (task.done) li.classList.add("completed");

    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button class="btn btn-sm btn-outline-success me-2" onclick="markDone(${task.id})">
          <i class="bi bi-check-lg"></i>
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">
          <i>Remove</i>
        </button>
      </div>
    `;

    taskList.appendChild(li);
  }
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});
