import { openEditDialog } from "./newTask";
import { getTasks,setTasks } from "./task";



const taskContainer = document.getElementById("taskContainer");



export function renderTasks(tasks) {
  taskContainer.innerHTML = "";

  tasks.forEach(task => {
    const card = document.createElement("div");
    card.className = "task-card";

    // Header
    const header = document.createElement("div");
    header.className = "task-header";

    const left = document.createElement("div");
    const priorityDot = document.createElement("span");
    priorityDot.className = `priority-dot priority-${task.priority.toLowerCase()}`;
    left.appendChild(priorityDot);
    const title = document.createElement("span");
    title.textContent = task.title;
    left.appendChild(title);

    const right = document.createElement("div");
    right.textContent = task.deadline;
    const expandBtn = document.createElement("button");
    expandBtn.textContent = "⬇";
    expandBtn.style.marginLeft = "10px";
    right.appendChild(expandBtn);

    header.appendChild(left);
    header.appendChild(right);
    card.appendChild(header);

    // Subtasks
    const subUl = document.createElement("p");
    subUl.className = "subtasks";
    subUl.textContent = task.description
    const starting = document.createElement('div')
    starting.textContent = " since started  :" +task.startingDate 
    subUl.appendChild(starting)
    
    card.appendChild(subUl);

    // Toggle subtasks
    expandBtn.addEventListener("click", () => {
      subUl.classList.toggle("visible");
      expandBtn.textContent = subUl.classList.contains("visible") ? "⬆" : "⬇";
    });

    // Actions
    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => editTask(task.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    card.appendChild(actions);

    taskContainer.appendChild(card);
  });
}

// Delete task
function deleteTask(taskId){
  const updated = getTasks().filter(task => task.id != taskId)
  setTasks(updated)
  renderTasks(updated)

}

function editTask(taskId){
  const tasks = getTasks()
  const task = tasks.find(t =>t.id === taskId)
  if(!task) return
  openEditDialog(task)
}
