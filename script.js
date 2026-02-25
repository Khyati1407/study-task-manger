const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const taskList = document.getElementById('task-list');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-stats');

// 1. Load data from LocalStorage
let tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];

function saveAndRender() {
    localStorage.setItem('studyTasks', JSON.stringify(tasks));
    render();
}

function render() {
    taskList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
            <span style="flex:1; margin-left:10px">${task.text}</span>
            <button onclick="deleteTask(${index})" style="background:none; color:#ff4d4d; border:none; font-size:18px">×</button>
        `;
        taskList.appendChild(li);
    });

    updateProgress();
}

function updateProgress() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    
    progressBar.style.width = `${percent}%`;
    progressText.innerText = `${percent}% complete (${completed}/${total} tasks)`;
}

// 2. Add Task
form.addEventListener('submit', (e) => {
    e.preventDefault();
    tasks.push({ text: input.value, completed: false });
    input.value = '';
    saveAndRender();
});

// 3. Toggle/Delete
window.toggleTask = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
};

window.deleteTask = (index) => {
    tasks.splice(index, 1);
    saveAndRender();
};


// Initial Load
render();