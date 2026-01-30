export function createTask(title, description, startingDate, priority = "low", deadLine) {
  const allowed = ["low", "medium", "high"];
  return {
    id: crypto.randomUUID(),
    title,
    description,
    startingDate,
    priority,
    deadLine
  };
}

let tasks = JSON.parse(localStorage.getItem('tasks')) || []
export function getTasks(){
  return tasks
}
export function setTasks(newTask){
  tasks = newTask
  localStorage.setItem('tasks', JSON.stringify(tasks))
}