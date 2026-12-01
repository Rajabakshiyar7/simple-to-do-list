const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const taskCount = document.getElementById("taskCount");

// Check if list is empty and show/hide message
function updateEmptyMessage() {
  if (taskList.children.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
}

// Add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");

  // Create span for task text
  const span = document.createElement("span");
  span.textContent = taskText;

  // Create toggle switch
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "checkbox";

  checkbox.addEventListener("change", function () {
    span.classList.toggle("completed");
  });

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "deleteBtn";

  deleteBtn.addEventListener("click", function () {
    li.remove();
    updateEmptyMessage();
    taskCount.textContent = taskList.children.length;
  });

  // Add elements to the list item
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // Add list item to the task list
  taskList.appendChild(li);

  // Update task count
  taskCount.textContent = taskList.children.length;

  // Clear input field
  taskInput.value = "";

  // Update empty message
  updateEmptyMessage();
}

// Add task when button is clicked
addBtn.addEventListener("click", addTask);

// Add task when Enter key is pressed
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// Show empty message and task count on page load
updateEmptyMessage();
taskCount.textContent = taskList.children.length;
