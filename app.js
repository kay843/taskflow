// TaskFlow – app.js
// Demonstrates: DOM manipulation, event handling, localStorage, filtering

const taskInput    = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const addBtn       = document.getElementById('add-btn');
const taskList     = document.getElementById('task-list');
const taskCount    = document.getElementById('task-count');
const clearBtn     = document.getElementById('clear-btn');
const filterBtns   = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// ── Save & Render ──────────────────────────────────────────────────────────────

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';

  const filtered = tasks.filter(task => {
    if (currentFilter === 'active')    return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  if (filtered.length === 0) {
    taskList.innerHTML = '<li style="text-align:center;color:#bbb;padding:24px 0;font-size:14px;">No tasks here yet!</li>';
  }

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.dataset.id = task.id;

    li.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''} aria-label="Complete task"/>
      <span class="task-text">${escapeHTML(task.text)}</span>
      <span class="priority-badge priority-${task.priority}">${task.priority}</span>
      <button class="delete-btn" aria-label="Delete task">&#215;</button>
    `;

    li.querySelector('input[type="checkbox"]').addEventListener('change', () => toggleTask(task.id));
    li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));

    taskList.appendChild(li);
  });

  updateCount();
}

function updateCount() {
  const remaining = tasks.filter(t => !t.completed).length;
  taskCount.textContent = `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
}

// ── Task Operations ────────────────────────────────────────────────────────────

function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    taskInput.style.borderColor = '#e53935';
    setTimeout(() => taskInput.style.borderColor = '', 800);
    return;
  }

  const task = {
    id: Date.now(),
    text,
    priority: prioritySelect.value,
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.unshift(task);
  saveTasks();
  renderTasks();

  taskInput.value = '';
  taskInput.focus();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  renderTasks();
}

// ── Utilities ──────────────────────────────────────────────────────────────────

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

// ── Event Listeners ────────────────────────────────────────────────────────────

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

clearBtn.addEventListener('click', clearCompleted);

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// ── Init ───────────────────────────────────────────────────────────────────────

renderTasks();
