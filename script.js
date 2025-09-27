class TaskManager {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    this.initializeElements();
    this.bindEvents();
    this.renderTasks();
    this.updateStats();
  }

  initializeElements() {
    this.taskTitleInput = document.getElementById('task-title');
    this.taskDateInput = document.getElementById('task-date');
    this.addTaskBtn = document.getElementById('add-task-btn');
    this.tasksContainer = document.getElementById('tasks-container');
    this.totalTasksEl = document.getElementById('total-tasks');
    this.completedTasksEl = document.getElementById('completed-tasks');
    this.pendingTasksEl = document.getElementById('pending-tasks');
  }

  bindEvents() {
    this.addTaskBtn.addEventListener('click', () => this.addTask());
    
    
    this.taskTitleInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.addTask();
      }
    });

   
    this.taskDateInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.addTask();
      }
    });
  }

  addTask() {
    const title = this.taskTitleInput.value.trim();
    const date = this.taskDateInput.value;

    if (title && date) {
      const newTask = {
        id: Date.now().toString(),
        title: title,
        date: date,
        completed: false
      };

      this.tasks.push(newTask);
      this.saveTasks();
      this.renderTasks();
      this.updateStats();
      
      this.taskTitleInput.value = '';
      this.taskDateInput.value = '';
    } else {
      alert('Por favor, completa el título y la fecha de la tarea.');
    }
  }

  toggleTaskCompletion(id) {
    this.tasks = this.tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.saveTasks();
    this.renderTasks();
    this.updateStats();
  }

  deleteTask(id) {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      this.tasks = this.tasks.filter(task => task.id !== id);
      this.saveTasks();
      this.renderTasks();
      this.updateStats();
    }
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  renderTasks() {
    if (this.tasks.length === 0) {
      this.tasksContainer.innerHTML = `
        <div class="text-center py-8 text-gray-500">
          <p>No hay tareas pendientes. ¡Añade tu primera tarea!</p>
        </div>
      `;
      return;
    }

    this.tasksContainer.innerHTML = this.tasks.map(task => `
      <div class="task-item flex items-center justify-between p-4 rounded-lg border border-gray-200 ${task.completed ? 'task-completed' : 'bg-white'}">
        <div class="flex-1">
          <h3 class="font-medium ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900'}">
            ${this.escapeHtml(task.title)}
          </h3>
          <p class="text-sm text-gray-600">
            ${this.formatDate(task.date)}
          </p>
        </div>
        
        <div class="flex items-center space-x-2 ml-4">
          <button
            onclick="taskManager.toggleTaskCompletion('${task.id}')"
            class="p-2 rounded-md ${task.completed ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' : 'bg-green-500 text-white hover:bg-green-600'} transition-colors"
            aria-label="${task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}"
            title="${task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </button>
          
          <button
            onclick="taskManager.deleteTask('${task.id}')"
            class="p-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
            aria-label="Eliminar tarea"
            title="Eliminar tarea"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    `).join('');
  }

  updateStats() {
    this.totalTasksEl.textContent = this.tasks.length;
    this.completedTasksEl.textContent = this.tasks.filter(task => task.completed).length;
    this.pendingTasksEl.textContent = this.tasks.filter(task => !task.completed).length;
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

let taskManager;

document.addEventListener('DOMContentLoaded', () => {
  taskManager = new TaskManager();
});
