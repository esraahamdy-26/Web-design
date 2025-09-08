// Get DOM elements
let taskForm = document.querySelector('.task-form');
let navLink = document.querySelector('.navbar a');
let addBtn = document.querySelector('.add-list');

let taskName = document.getElementById('taskname');
let describtion = document.getElementById('describtion');
let deudate = document.getElementById('deudate');
let selectitem = document.getElementById('selectitem');

// Show form when clicking navbar link
navLink.addEventListener('click', (e) => {
  e.preventDefault(); // prevent navigation
  taskForm.style.display = 'block';
  taskForm.scrollIntoView({ behavior: 'smooth' });
});

// Handle add button click
addBtn.addEventListener('click', function (e) {
  e.preventDefault(); // prevent form submission

  const task = taskName.value.trim();
  const desc = describtion.value.trim();
  const date = deudate.value;
  const category = selectitem.value;

  if (!task || !desc || !date) {
    alert('Please fill out all fields.');
    return;
  }

  // Create task card
  const taskBox = document.createElement('div');
  taskBox.className = `${category}-box`;
  taskBox.innerHTML = `
    <div class="task-header">
      <input type="checkbox" class="B-item">
      <img src="study.jpeg" alt="img" height="150vh" width="250vw" style="border-radius: 1rem; padding-top: 0;">
    </div>
    <p>Task: ${task}</p>
    <p>Describtion: ${desc}</p>
    <p>Deudate: ${date}</p>
    <div class="task-footer">
      <button onclick="editTask(this)">Edit</button>
      <button onclick="deleteTask(this)">Delete</button>
    </div>
  `;

  // Append to a task container
  const container = document.createElement('div');
  container.className = 'task-container';
  container.appendChild(taskBox);

  document.body.appendChild(container); // You can modify this to insert in specific sections if needed

  // Clear the form
  taskName.value = '';
  describtion.value = '';
  deudate.value = '';
  selectitem.selectedIndex = 0;
});

// Optional: Edit & Delete handlers
function deleteTask(btn) {
  btn.closest('.task-container').remove();
}

function editTask(btn) {
  const card = btn.closest('.task-container');
  const texts = card.querySelectorAll('p');
  taskName.value = texts[0].textContent.replace('Task: ', '');
  describtion.value = texts[1].textContent.replace('Describtion: ', '');
  deudate.value = texts[2].textContent.replace('Deudate: ', '');
  taskForm.style.display = 'block';
  card.remove();
}
