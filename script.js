const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const taskCount = document.getElementById("task-count");
const addBtn = document.getElementById("add-btn");

// Add task
function addTask() {
  const task = inputBox.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.textContent = task;

  const span = document.createElement("span");
  span.textContent = "×";

  li.appendChild(span);
  listContainer.appendChild(li);

  inputBox.value = "";
  saveData();
  updateCount();
}

// Click events (check / delete)
listContainer.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
  } 
  else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
  }
  saveData();
  updateCount();
});

// Button click
addBtn.addEventListener("click", addTask);

// Enter key support
inputBox.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

// Local storage
function saveData() {
  localStorage.setItem("tasks", listContainer.innerHTML);
}

function showTasks() {
  listContainer.innerHTML = localStorage.getItem("tasks") || "";
  updateCount();
}

function updateCount() {
  const total = listContainer.querySelectorAll("li").length;
  taskCount.textContent = `Total Tasks: ${total}`;
}

showTasks();
