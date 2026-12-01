const taskList = document.querySelector('.task-list__items');
const addBtn = document.querySelector('.task-list__add');
const taskCard = document.querySelector('.task-card');
const cardTitle = document.querySelector('.task-card__title');
const taskForm = document.querySelector('.task-card__form');
const titleInput = document.getElementById('task-title');
const priorityInput = document.querySelector('.task-card__priority-input');
const submitBtn = document.querySelector('.task-card__submit');

let editingItem = null;

function setPriority(item, isPriority) {
    const icon = item.querySelector('.task-item__priority');

    if (isPriority && !icon) {
        const span = document.createElement('span');
        span.className = 'task-item__priority';
        span.textContent = '⚡';
        const text = item.querySelector('.task-item__text');
        item.insertBefore(span, text);
    } else if (!isPriority && icon) {
        icon.remove();
    }
}

function createTask(title, isPriority, isDone) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-item__checkbox';
    checkbox.checked = isDone;

    const text = document.createElement('span');
    text.className = 'task-item__text';
    text.textContent = title;

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'task-item__edit';
    editBtn.textContent = '✎';
    editBtn.title = 'Редактировать';

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'task-item__delete';
    deleteBtn.textContent = '✕';
    deleteBtn.title = 'Удалить';

    li.append(checkbox, text, editBtn, deleteBtn);

    if (isPriority) {
        setPriority(li, true);
    }

    if (isDone) {
        li.classList.add('task-item--done');
        editBtn.disabled = true;
    }

    taskList.append(li);
}

taskList.addEventListener('click', function (event) {
    const item = event.target.closest('.task-item');
    if (!item) {
        return;
    }

    if (event.target.closest('.task-item__delete')) {
        if (editingItem === item) {
            taskForm.reset();
        }
        item.remove();
        return;
    }

    const editBtn = event.target.closest('.task-item__edit');
    if (editBtn && !editBtn.disabled) {
        editingItem = item;
        cardTitle.textContent = 'Редактировать задачу';
        submitBtn.textContent = submitBtn.getAttribute('data-edit-text');
        titleInput.value = item.querySelector('.task-item__text').textContent;
        priorityInput.checked = item.querySelector('.task-item__priority') !== null;
        taskCard.classList.remove('task-card--hidden');
        titleInput.focus();
    }
});

taskList.addEventListener('change', function (event) {
    if (!event.target.classList.contains('task-item__checkbox')) {
        return;
    }

    const item = event.target.closest('.task-item');
    const editBtn = item.querySelector('.task-item__edit');
    const isDone = event.target.checked;

    if (isDone) {
        item.classList.add('task-item--done');
        editBtn.disabled = true;
        if (editingItem === item) {
            taskForm.reset();
        }
    } else {
        item.classList.remove('task-item--done');
        editBtn.disabled = false;
    }
});

addBtn.addEventListener('click', function () {
    taskForm.reset();
    cardTitle.textContent = 'Новая задача';
    taskCard.classList.remove('task-card--hidden');
    titleInput.focus();
});

taskForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    if (!title) {
        return;
    }

    if (editingItem) {
        editingItem.querySelector('.task-item__text').textContent = title;
        setPriority(editingItem, priorityInput.checked);
    } else {
        createTask(title, priorityInput.checked, false);
    }

    taskForm.reset();
});

taskForm.addEventListener('reset', function () {
    editingItem = null;
    submitBtn.textContent = submitBtn.getAttribute('data-add-text');
    taskCard.classList.add('task-card--hidden');
});