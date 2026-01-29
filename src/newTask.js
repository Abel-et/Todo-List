import { createTask } from "./task";

export const allTasks = [];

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

export function taskCreator() {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const title = formData.get("title");
    const description = formData.get("description");
    const startingDate = formData.get("startingData");
    const priority = formData.get("priority");
    const deadLine = formData.get("deadLine");

    // ✅ create task here
    const task = createTask(title, description, startingDate, priority, deadLine);

    allTasks.push(task);
    taskDialog.close();
    form.reset();

    // ✅ optional: trigger event or log task
    console.log("New Task:", task);
  });
}

// ✅ getter for current task
export const currentTask = () => allTasks.at(-1);
