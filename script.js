// State Management
let tasks = JSON.parse(localStorage.getItem('kanban_tasks')) || [
  { id: '1', title: 'Sample Task 1', status: 'todo', priority: 'High' },
  { id: '2', title: 'Sample Task 2', status: 'inprogress', priority: 'Medium' },
  { id: '3', title: 'Sample Task 3', status: 'done', priority: 'Low' }
];

let searchQuery = '';

// Save to LocalStorage
function saveTasks() {
  localStorage.setItem('kanban_tasks', JSON.stringify(tasks));
}

// Render Tasks to DOM
function render() {
  const lists = {
    todo: document.getElementById('list-todo'),
    inprogress: document.getElementById('list-inprogress'),
    done: document.getElementById('list-done')
  };

  // Clear lists
  Object.values(lists).forEach(list => (list.innerHTML = ''));

  // Filter tasks based on search input
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  filteredTasks.forEach(task => {
    const card = createTaskCardElement(task);
    if (lists[task.status]) {
      lists[task.status].appendChild(card);
    }
  });
}

// Create Card Element with UI logic
function createTaskCardElement(task) {
  const card = document.createElement('div');
  card.className = `task-card priority-${task.priority.toLowerCase()}`;
  card.draggable = true;
  card.dataset.id = task.id;

  // Title container (supports inline editing)
  const titleEl = document.createElement('div');
  titleEl.className = 'task-title';
  titleEl.textContent = task.title;

  // Inline Editing (Phase 2)
  titleEl.addEventListener('dblclick', () => {
    const input = document.createElement('input');
    input.type = 'text';
    input.value = task.title;
    card.replaceChild(input, titleEl);
    input.focus();

    const handleSave = () => {
      const newTitle = input.value.trim();
      if (newTitle) {
        task.title = newTitle;
        saveTasks();
      }
      render();
    };

    input.addEventListener('blur', handleSave);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSave();
    });
  });

  // Action Buttons (Move & Delete)
  const actionsEl = document.createElement('div');
  actionsEl.className = 'task-actions';

  if (task.status !== 'todo') {
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '←';
    prevBtn.addEventListener('click', () => moveTask(task.id, -1));
    actionsEl.appendChild(prevBtn);
  }

  if (task.status !== 'done') {
    const nextBtn = document.createElement('button');
    nextBtn.textContent = '→';
    nextBtn.addEventListener('click', () => moveTask(task.id, 1));
    actionsEl.appendChild(nextBtn);
  }

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => deleteTask(task.id));
  actionsEl.appendChild(deleteBtn);

  card.appendChild(titleEl);
  card.appendChild(actionsEl);

  // Drag-and-Drop Events (Phase 3)
  card.addEventListener('dragstart', (e) => {
    card.classList.add('dragging');
    e.dataTransfer.setData('text/plain', task.id);
  });

  card.addEventListener('dragend', () => {
    card.classList.remove('dragging');
  });

  return card;
}

// Task Handlers
function addTask(title, priority) {
  const newTask = {
    id: Date.now().toString(),
    title,
    status: 'todo',
    priority
  };
  tasks.push(newTask);
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

function moveTask(id, direction) {
  const statusOrder = ['todo', 'inprogress', 'done'];
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  const currentIndex = statusOrder.indexOf(task.status);
  const newIndex = currentIndex + direction;

  if (newIndex >= 0 && newIndex < statusOrder.length) {
    task.status = statusOrder[newIndex];
    saveTasks();
    render();
  }
}

// Global Drag & Drop Setup for Columns
document.querySelectorAll('.column').forEach(column => {
  column.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  column.addEventListener('drop', (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    const targetStatus = column.dataset.status;

    const task = tasks.find(t => t.id === taskId);
    if (task && task.status !== targetStatus) {
      task.status = targetStatus;
      saveTasks();
      render();
    }
  });
});

// Event Listeners
document.getElementById('task-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('task-input');
  const prioritySelect = document.getElementById('priority-select');

  if (input.value.trim()) {
    addTask(input.value.trim(), prioritySelect.value);
    input.value = '';
  }
});

document.getElementById('search-input').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  render();
});

// Initial Render
render();