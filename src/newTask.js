import { createTask } from "./task";
import { renderTasks } from "./taskContainer";
import { setTasks,getTasks } from "./task";
import './taskContainer.css'

// export const allTasks = [];

document.addEventListener("DOMContentLoaded", () => {
  const tasks = getTasks();
  renderTasks(tasks);
});

let editingTaskId = null;
const taskDialog = document.getElementById("dialog");
const newTaskBtn = document.getElementById("newTask");
const closeBtn = document.getElementById("closeBtn");
const form = document.getElementById("dataForm");

newTaskBtn.addEventListener("click", () => {
  taskDialog.showModal();
});

closeBtn.addEventListener("click", () => {
  taskDialog.close();
});

// responsible for creating dialog receive input form user plus create object 
export function taskCreator() {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);
     const priorityValue = document.querySelector('input[name="priority"]:checked')?.value;

    const title = formData.get("title");
    const description = formData.get("description");
    const startingDate = formData.get("startingData");
    const priority = priorityValue;
    const deadLine = formData.get("deadLine");
       const tasks = getTasks()
       let task 

    if(editingTaskId){
       task = tasks.find(t =>t.id === editingTaskId)
      if(!task) return

       task.title = title;
      task.description = description;
      task.startingDate = startingDate;
      task.priority = priority;
      task.deadline = deadLine;

      editingTaskId = null;
    }

    // ✅ create task here
    else{
        task = createTask(title, description, startingDate, priority, deadLine);
       tasks.push(task)
    
    }

    setTasks(tasks)
    renderTasks(tasks)
    taskDialog.close(); 
    form.reset();

    // ✅ optional: trigger event or log task
    console.log("New Task:", task);
  
  });
}


export function openEditDialog(task){
  editingTaskId = task.id
  form.elements["title"].value = task.title;
  form.elements["description"].value = task.description;
  form.elements["startingData"].value = task.startingDate;
  form.elements["priority"].value = task.priority;
  form.elements["deadLine"].value = task.deadline;

  taskDialog.showModal();

}