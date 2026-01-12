// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const taskInput = document.getElementById('taskInput');
const sectionSelector = document.getElementById('sectionSelector');
const searchInput = document.getElementById('searchInput');
const taskDate = document.getElementById('taskDate');
const themePicker = document.getElementById('themePicker');
const sections = {
  work: document.getElementById('workTasks'),
  personal: document.getElementById('personalTasks'),
  others: document.getElementById('othersTasks'),
};
const counters = {
  work: document.getElementById('workCount'),
  personal: document.getElementById('personalCount'),
  others: document.getElementById('othersCount'),
};

// Add Task
function addTask() {
  const taskText = taskInput.value.trim(); // Remove extra spaces
  const section = sectionSelector.value; // Get selected section
  const dueDate = taskDate.value; // Get selected date

  if (taskText === '') {
    alert('Please enter a task!'); // Show alert if input is empty
    return;
  }

  // Create task element
  const taskItem = document.createElement('li');
  taskItem.className = 'task';
  taskItem.draggable = true; // Enable drag-and-drop
  taskItem.innerHTML = `
    <span onclick="editTask(this)">${taskText} ${dueDate ? ` (Due: ${dueDate})` : ''}</span>
    <div class="buttons">
      <button onclick="markComplete(this)">Complete</button>
      <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    </div>
  `;

  // Append to selected section
  sections[section].appendChild(taskItem);

  // Add drag-and-drop event listeners
  addDragAndDrop(taskItem);

  // Clear input fields
  taskInput.value = '';
  taskDate.value = '';

  // Update counters
  updateCounters();
}

// Edit Task
function editTask(taskSpan) {
  const [currentTask, currentDueDate] = taskSpan.innerText.split(' (Due: ');
  const newText = prompt('Edit Task:', currentTask);
  const newDueDate = prompt('Edit Due Date (YYYY-MM-DD):', currentDueDate ? currentDueDate.slice(0, -1) : '');

  if (newText && newText.trim() !== '') {
    taskSpan.innerText = `${newText.trim()} ${newDueDate ? `(Due: ${newDueDate})` : ''}`;
  }
}

// Mark Task as Complete
function markComplete(button) {
  const taskItem = button.parentElement.parentElement; // Access the task <li>
  taskItem.classList.toggle('completed'); // Toggle the 'completed' class
  updateCounters();
}

// Delete Task
function deleteTask(button) {
  const taskItem = button.parentElement.parentElement; // Access the task <li>
  const section = taskItem.parentElement.id.replace('Tasks', ''); // Get section name
  sections[section].removeChild(taskItem); // Remove task from section
  updateCounters(); // Update counters
}

// Search Tasks
function searchTasks(event) {
  if (event && event.keyCode !== 13) return; // Trigger only on Enter key

  const searchTerm = searchInput.value.toLowerCase(); // Convert search input to lowercase
  Object.values(sections).forEach(section => {
    Array.from(section.children).forEach(task => {
      const taskText = task.textContent.toLowerCase(); // Get task text
      task.style.display = taskText.includes(searchTerm) ? '' : 'none'; // Show/hide tasks
    });
  });
}

// Update Counters
function updateCounters() {
  Object.keys(sections).forEach(section => {
    const totalTasks = sections[section].children.length; // Count all tasks
    const completedTasks = Array.from(sections[section].children).filter(task => task.classList.contains('completed')).length; // Count completed tasks
    counters[section].innerText = `${completedTasks}/${totalTasks}`; // Update counters
  });
}

// Toggle Dark Mode
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode'); // Toggle dark mode for body
  document.querySelector('.container').classList.toggle('dark-mode'); // Toggle container styling
  Object.values(sections).forEach(section => {
    Array.from(section.children).forEach(task => {
      task.classList.toggle('dark-mode'); // Toggle dark mode for tasks
    });
    section.classList.toggle('dark-mode'); // Toggle dark mode for sections
  });
});

// Update Theme
function updateTheme() {
  const selectedTheme = themePicker.value; // Get the selected theme from dropdown

  // Remove any previously applied theme classes
  document.body.classList.remove('default', 'blue', 'green', 'purple');

  // Add the selected theme as a class to the body
  if (selectedTheme !== 'default') {
    document.body.classList.add(selectedTheme); // Add selected theme class
  }
}

// Drag-and-Drop Functions
function addDragAndDrop(taskItem) {
  taskItem.addEventListener('dragstart', dragStart);
  taskItem.addEventListener('dragover', dragOver);
  taskItem.addEventListener('drop', drop);
}

function dragStart(event) {
  event.dataTransfer.setData('text/plain', event.target.id);
  event.target.classList.add('dragging');
}

function dragOver(event) {
  event.preventDefault();
  const dragging = document.querySelector('.dragging');
  const dropZone = event.target.closest('ul');
  if (dropZone && dragging) {
    dropZone.appendChild(dragging);
  }
}

function drop(event) {
  event.preventDefault();
  const taskId = event.dataTransfer.getData('text/plain');
  const taskItem = document.getElementById(taskId);
  const dropZone = event.target.closest('ul');
  if (dropZone && taskItem) {
    dropZone.appendChild(taskItem);
    taskItem.classList.remove('dragging');
  }
}