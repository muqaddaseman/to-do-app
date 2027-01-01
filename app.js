
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const dueDate = document.getElementById('dueDate');
const priority = document.getElementById('priority');
const taskList = document.getElementById('taskList');
const filterButtons = document.querySelectorAll('.filter-btn');

// Sample tasks
let tasks = [
    {
        id: 1,
        title: 'Complete JavaScript Project',
        date: '2027-01-03',
        priority: 'High',
        completed: false
    },
    {
        id: 2,
        title: 'Update Resume',
        date: '2027-01-04',
        priority: 'Medium',
        completed: false
    },
    {
        id: 3,
        title: 'Read a Book',
        date: '2027-01-05',
        priority: 'Low',
        completed: true
    },
    {
        id: 4,
        title: 'Practice React Components',
        date: '2027-01-06',
        priority: 'High',
        completed: false
    },
    {
        id: 5,
        title: 'Organize Study Notes',
        date: '2027-01-07',
        priority: 'Medium',
        completed: false
    }
];

let currentFilter = 'all';

// Display tasks when page loads
renderTasks();


// ADD TASK
taskForm.addEventListener('submit', function(e) {

    e.preventDefault();

    const title = taskInput.value.trim();
    const date = dueDate.value;
    const taskPriority = priority.value;

    if (title === '' || date === '' || taskPriority === '') {
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        date: date,
        priority: taskPriority,
        completed: false
    };

    tasks.push(newTask);

    taskForm.reset();

    renderTasks();

    taskInput.focus();

});


// DISPLAY TASKS
function renderTasks() {

    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(function(task) {

        if (currentFilter === 'active') {
            return !task.completed;
        }

        if (currentFilter === 'completed') {
            return task.completed;
        }

        return true;

    });

    filteredTasks.forEach(function(task) {

        const taskItem = document.createElement('li');

        taskItem.className = 'task-item';

        if (task.completed) {
            taskItem.classList.add('completed');
        }

        taskItem.dataset.id = task.id;


        // Checkbox
        const checkbox = document.createElement('input');

        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;


        // Task details
        const taskDetails = document.createElement('div');

        taskDetails.className = 'task-details';

        const taskTitle = document.createElement('h3');

        taskTitle.textContent = task.title;


        // Priority
        const priorityLabel = document.createElement('span');

        priorityLabel.className =
            'priority ' + task.priority.toLowerCase();

        priorityLabel.textContent = task.priority + ' Priority';


        // Due date
        const taskDate = document.createElement('p');

        taskDate.textContent = 'Due Date: ' + task.date;


        taskDetails.appendChild(taskTitle);
        taskDetails.appendChild(priorityLabel);
        taskDetails.appendChild(taskDate);


        // Edit and Delete buttons
        const taskActions = document.createElement('div');

        taskActions.className = 'task-actions';

        const editBtn = document.createElement('button');

        editBtn.textContent = 'Edit';
        editBtn.className = 'edit-btn';
        editBtn.dataset.action = 'edit';


        const deleteBtn = document.createElement('button');

        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.dataset.action = 'delete';


        taskActions.appendChild(editBtn);
        taskActions.appendChild(deleteBtn);


        // Add elements to task item
        taskItem.appendChild(checkbox);
        taskItem.appendChild(taskDetails);
        taskItem.appendChild(taskActions);

        taskList.appendChild(taskItem);

    });

}


// COMPLETE TASK
taskList.addEventListener('change', function(e) {

    if (e.target.classList.contains('task-checkbox')) {

        const taskItem = e.target.closest('.task-item');

        const taskId = Number(taskItem.dataset.id);

        const task = tasks.find(function(task) {
            return task.id === taskId;
        });

        if (task) {
            task.completed = e.target.checked;
            renderTasks();
        }

    }

});


// EDIT AND DELETE TASK
taskList.addEventListener('click', function(e) {

    const taskItem = e.target.closest('.task-item');

    if (!taskItem) return;

    const taskId = Number(taskItem.dataset.id);

    const task = tasks.find(function(task) {
        return task.id === taskId;
    });

    if (!task) return;


    // EDIT TASK
    if (e.target.dataset.action === 'edit') {

        const newTitle = prompt('Edit task title:', task.title);

        if (newTitle === null || newTitle.trim() === '') {
            return;
        }

        const newDate = prompt(
            'Edit due date (YYYY-MM-DD):',
            task.date
        );

        if (newDate === null || !/^\d{4}-\d{2}-\d{2}$/.test(newDate)) {
            return;
        }

        const newPriority = prompt(
            'Enter priority: Low, Medium, or High',
            task.priority
        );

        if (newPriority === null) {
            return;
        }

        const validPriority = ['Low', 'Medium', 'High'];

        const selectedPriority = validPriority.find(function(value) {
            return value.toLowerCase() === newPriority.trim().toLowerCase();
        });

        if (!selectedPriority) {
            alert('Please enter Low, Medium, or High.');
            return;
        }

        task.title = newTitle.trim();
        task.date = newDate;
        task.priority = selectedPriority;

        renderTasks();

    }


    // DELETE TASK
    if (e.target.dataset.action === 'delete') {

        const confirmDelete = confirm(
            'Are you sure you want to delete this task?'
        );

        if (confirmDelete) {

            tasks = tasks.filter(function(task) {
                return task.id !== taskId;
            });

            renderTasks();

        }

    }

});


// FILTER TASKS
filterButtons.forEach(function(button) {

    button.addEventListener('click', function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        renderTasks();

    });

});
