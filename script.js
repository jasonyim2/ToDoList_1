document.addEventListener('DOMContentLoaded', () => {
    // Set today's date
    const dateDisplay = document.getElementById('date-display');
    const options = { month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('ko-KR', options);
    dateDisplay.textContent = today;

    const taskInput = document.getElementById('task-input');
    const todoList = document.getElementById('todo-list');

    // Simple state management
    let tasks = [];

    // Render initial state
    renderTasks();

    // Event listener for Enter key
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const text = taskInput.value.trim();
            if (text) {
                addTask(text);
                taskInput.value = '';
            }
        }
    });

    function addTask(text) {
        const newTask = {
            id: Date.now().toString(),
            text: text,
            completed: false
        };
        tasks.push(newTask);

        // Remove empty message if it exists
        const emptyMsg = todoList.querySelector('.empty-message');
        if (emptyMsg) {
            emptyMsg.remove();
        }

        // Create and append the new DOM element with animation
        const li = createTaskElement(newTask);
        li.classList.add('animate-in');
        todoList.appendChild(li);

        // Remove animation class after it plays to clean up DOM
        setTimeout(() => {
            li.classList.remove('animate-in');
        }, 400);
    }

    function toggleTask(id) {
        const taskIndex = tasks.findIndex(t => t.id === id);
        if (taskIndex > -1) {
            tasks[taskIndex].completed = !tasks[taskIndex].completed;
            const li = document.getElementById(`task-${id}`);
            if (li) {
                li.classList.toggle('completed', tasks[taskIndex].completed);
            }
        }
    }

    function deleteTask(id) {
        // Find DOM element
        const li = document.getElementById(`task-${id}`);
        if (!li) return;

        // Add out animation
        li.style.animation = 'slideOut 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards';

        // Wait for animation to finish before removing from array and DOM
        setTimeout(() => {
            tasks = tasks.filter(t => t.id !== id);
            li.remove();

            // Check if list is empty
            if (tasks.length === 0) {
                renderEmptyMessage();
            }
        }, 400);
    }

    function createTaskElement(task) {
        const li = document.createElement('li');
        li.id = `task-${task.id}`;
        if (task.completed) {
            li.classList.add('completed');
        }

        // Custom checkbox wrapper
        const checkboxWrapper = document.createElement('div');
        checkboxWrapper.className = 'checkbox-wrapper';

        const checkboxVisual = document.createElement('div');
        checkboxVisual.className = 'checkbox-visual';
        checkboxWrapper.appendChild(checkboxVisual);

        // Click on checkbox toggles completion
        checkboxWrapper.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleTask(task.id);
        });

        // Task text spans the available space
        const taskText = document.createElement('div');
        taskText.className = 'task-text';
        taskText.textContent = task.text;

        // Click on text also toggles completion
        taskText.addEventListener('click', () => {
            toggleTask(task.id);
        });

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        `;
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteTask(task.id);
        });

        li.appendChild(checkboxWrapper);
        li.appendChild(taskText);
        li.appendChild(deleteBtn);

        return li;
    }

    function renderEmptyMessage() {
        todoList.innerHTML = '';
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-message';
        emptyState.textContent = "아직 등록된 할 일이 없습니다.";
        todoList.appendChild(emptyState);
    }

    function renderTasks() {
        todoList.innerHTML = '';
        if (tasks.length === 0) {
            renderEmptyMessage();
            return;
        }

        tasks.forEach(task => {
            const li = createTaskElement(task);
            todoList.appendChild(li);
        });
    }
});
