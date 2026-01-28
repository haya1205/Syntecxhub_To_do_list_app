const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = [];

window.onload = function () {
  const savedTasks = localStorage.getItem("tasks");
  if (savedTasks) {
    tasks = JSON.parse(savedTasks);
    showTasks();
  }
};

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Khali task add nahi ho sakta");
    return;
  }

  tasks.push({ text: text, completed: false });
  saveAndShow();
  taskInput.value = "";
}

function showTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    span.onclick = function () {
      tasks[index].completed = !tasks[index].completed;
      saveAndShow();
    };

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.className = "btn btn-danger btn-sm";

    btn.onclick = function () {
      tasks.splice(index, 1);
      saveAndShow();
    };

    li.appendChild(span);
    li.appendChild(btn);
    taskList.appendChild(li);
  });
}

function saveAndShow() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}
