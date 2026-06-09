// date må ha +1 i måned
// application for "Storage" på Google chrome

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const listContainer = document.getElementById("list-container");
const showCompletedButton = document.getElementById("show-completed");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filters = { showCompleted: false };

const saveToLocalStorage = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

showCompletedButton.addEventListener("change", (e) => {
  filters.showCompleted = e.target.checked;
  renderPage();
});

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(taskForm);
  const userInput = formData.get("task-input").trim();

  if (userInput.length === 0) {
    return alert("Task cannot be empty.");
  }

  tasks.push({
    timestamp: new Date(),
    text: userInput,
    completed: false,
  });

  saveToLocalStorage();
  renderPage();
});

const completeTaskInput = (task) => {
  const taskInputEl = document.createElement("input");
  taskInputEl.type = "checkbox";
  taskInputEl.checked = task.completed;

  taskInputEl.addEventListener("change", (e) => {
    task.completed = e.target.checked;
    saveToLocalStorage();
    renderPage();
  });
  return taskInputEl;
};

const editTaskButton = (task, textElement) => {
  const editBtn = document.createElement("button");
  editBtn.classList.add("edit-btn");
  editBtn.textContent = "Endre";

  editBtn.addEventListener("click", (e) => {
    task.text = textElement.value;
    textElement.readOnly = !textElement.readOnly;
    editBtn.textContent = textElement.readOnly ? "Endre" : "Lagre";
    saveToLocalStorage();
  });
  return editBtn;
};

const deleteTaskButton = (task) => {
  const deleteTaskBtn = document.createElement("button");
  deleteTaskBtn.classList.add("delete-button");
  deleteTaskBtn.textContent = "Delete";

  deleteTaskBtn.addEventListener("click", () => {
    const taskIndex = tasks.indexOf(task);
    if (taskIndex >= 0) {
      tasks.splice(taskIndex, 1);
      saveToLocalStorage();
      renderPage();
    }
  });

  return deleteTaskBtn;
};

const buildPage = (tasksArr) => {
  listContainer.replaceChildren();

  tasksArr.forEach((task) => {
    const taskContainer = document.createElement("div");
    taskContainer.classList.add("task-container");

    const textElement = document.createElement("input");
    textElement.classList.add("user-input");
    textElement.value = task.text;
    textElement.readOnly = true;

    // buttons
    const completeTaskBtn = completeTaskInput(task);

    taskContainer.append(
      textElement,
      completeTaskBtn,
      editTaskButton(task, textElement),
      deleteTaskButton(task),
    );
    listContainer.append(taskContainer);
  });
};

const filterTasks = (tasksArr) => {
  return tasksArr.filter((task) => filters.showCompleted || !task.completed);
};

const renderPage = () => {
  buildPage(filterTasks(tasks));
};

renderPage();
