let taskList = document.getElementById("taskList");
let taskToDelete = null; // للحذف
let deleteAll = false; // لحذف الكل

// إضافة مهمة جديدة
function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();
  if (!task) return;

  let now = new Date();
  let timeString = now.toLocaleString();

  let li = document.createElement("li");
  li.innerHTML = `
    <input type="checkbox" onchange="toggleComplete(this)">
    <input type="text" class="edit-input" value="${task}" disabled>
    <span class="task-time">${timeString}</span>
    <div>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="openModal(this)">❌</button>
    </div>
  `;

  taskList.appendChild(li);
  saveTasks();
  input.value = "";
}

// تعديل المهمة Inline
function editTask(button) {
  let li = button.closest("li");
  let input = li.querySelector(".edit-input");

  if (input.disabled) {
    input.disabled = false;
    input.focus();
    button.textContent = "✔️";
  } else {
    input.disabled = true;
    button.textContent = "✏️";
    saveTasks();
  }
}

// تحديد المهمة كمكتملة
function toggleComplete(checkbox) {
  let input = checkbox.nextElementSibling;
  input.style.textDecoration = checkbox.checked ? "line-through" : "none";
  saveTasks();
}

// البحث الفوري
function searchTask() {
  let searchValue = document.getElementById("searchInput").value.toLowerCase();
  let tasks = document.querySelectorAll("#taskList li");
  tasks.forEach(task => {
    let text = task.querySelector(".edit-input").value.toLowerCase();
    task.style.display = text.includes(searchValue) ? "flex" : "none";
  });
}

// Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

// حفظ المهام
function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

// تحميل المهام عند الفتح
function loadTasks() {
  taskList.innerHTML = localStorage.getItem("tasks") || "";
}

loadTasks();

// حذف المهام المكتملة
function deleteCompleted() {
  let tasks = document.querySelectorAll("#taskList li");
  tasks.forEach(task => {
    let checkbox = task.querySelector("input[type='checkbox']");
    if (checkbox.checked) {
      task.remove();
    }
  });
  saveTasks();
}

// حذف المهام (Modal)
function openModal(button) {
  taskToDelete = button.closest("li");
  deleteAll = false;
  document.getElementById("confirmModal").style.display = "block";
}

// حذف الكل (Modal)
function openModalAll() {
  taskToDelete = null;
  deleteAll = true;
  document.getElementById("confirmModal").style.display = "block";
}

// تأكيد الحذف
function confirmDelete() {
  if (deleteAll) {
    taskList.innerHTML = "";
  } else if (taskToDelete) {
    taskToDelete.remove();
  }
  saveTasks();
  closeModal();
}

// إغلاق Modal
function closeModal() {
  document.getElementById("confirmModal").style.display = "none";
  taskToDelete = null;
  deleteAll = false;
}
