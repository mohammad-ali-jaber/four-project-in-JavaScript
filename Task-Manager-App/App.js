class Task {
  constructor(text, done = false) {
    this.id = Date.now(); 
    this.text = text;
    this.done = done;
  }
}

let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
showTasks();

addTaskBtn.onclick = function() {
  let text = taskInput.value.trim();
  if (text === "") return;

  let task = new Task(text);
  tasks.push(task);
  saveTasks();
  showTasks();
  taskInput.value = "";
};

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
        <button class="btn btn-sm btn-primary me-2" onclick="markDone(${task.id})">
          <i>Done</i>
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">
          <i>Remove</i>
        </button>
      </div>
    `;
    taskList.appendChild(li);
  }
}

function markDone(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].done = !tasks[i].done;
      break;
    }
  }
  saveTasks();
  showTasks();
}

function deleteTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks.splice(i, 1);
      break;
    }
  }
  saveTasks();
  showTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
