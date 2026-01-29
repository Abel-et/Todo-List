export function createTask(title, description, startingDate, priority = "medium", deadLine) {
  const allowed = ["low", "medium", "high"];
  return {
    id: crypto.randomUUID(),
    title,
    description,
    startingDate,
    priority: allowed.includes(priority) ? priority : "medium",
    deadLine
  };
}
