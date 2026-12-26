document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const dateDisplay = document.getElementById('date-display');
    const itemsLeft = document.getElementById('items-left');
    const clearCompletedBtn = document.getElementById('clear-completed');
    const filterTabs = document.querySelectorAll('.filter-tab');

    // State
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let currentFilter = 'all';

    // Initialize
    function init() {
        displayDate();
        renderTodos();
        lucide.createIcons(); // Initialize Lucide Icons
    }

    // Display Current Date
    function displayDate() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateDisplay.textContent = now.toLocaleDateString('ko-KR', options);
    }

    // Render Todos
    function renderTodos() {
        todoList.innerHTML = '';
        
        const filteredTodos = todos.filter(todo => {
            if (currentFilter === 'active') return !todo.completed;
            if (currentFilter === 'completed') return todo.completed;
            return true;
        });

        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.dataset.id = todo.id;

            li.innerHTML = `
                <div class="checkbox-container">
                    <i data-lucide="${todo.completed ? 'check-circle-2' : 'circle'}" 
                       class="${todo.completed ? 'text-success' : ''}"></i>
                </div>
                <span class="todo-text"></span>
                <button class="delete-btn">
                    <i data-lucide="trash-2"></i>
                </button>
            `;

            // 사용자 입력은 HTML로 해석되지 않도록 textContent로 넣는다 (XSS 방지)
            li.querySelector('.todo-text').textContent = todo.text;

            // Toggle Complete
            li.querySelector('.checkbox-container').addEventListener('click', () => toggleTodo(todo.id));
            
            // Delete Todo
            li.querySelector('.delete-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                deleteTodo(todo.id);
            });

            todoList.appendChild(li);
        });

        updateStats();
        saveTodos();
        lucide.createIcons(); // Re-render icons for new elements
    }

    // Add Todo
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            const newTodo = {
                id: Date.now(),
                text: text,
                completed: false
            };
            todos.push(newTodo);
            todoInput.value = '';
            renderTodos();
        }
    });

    // Toggle Todo
    function toggleTodo(id) {
        todos = todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        renderTodos();
    }

    // Delete Todo
    function deleteTodo(id) {
        todos = todos.filter(todo => todo.id !== id);
        renderTodos();
    }

    // Update Stats
    function updateStats() {
        const activeCount = todos.filter(todo => !todo.completed).length;
        itemsLeft.textContent = `${activeCount}개 남음`;
    }

    // Save to LocalStorage
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // Filter Functionality
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            renderTodos();
        });
    });

    // Clear Completed
    clearCompletedBtn.addEventListener('click', () => {
        todos = todos.filter(todo => !todo.completed);
        renderTodos();
    });

    init();
});
