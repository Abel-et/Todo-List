import "./styles.css";
import { taskCreator, currentTask } from "./newTask";
import { getTasks } from "./task";
import { renderTasks } from "./taskContainer";
import { getPlan } from "./planing";
import { createPlanningCard } from "./planContainer";
import { homePage } from "./home";


console.log(document.getElementById("showCase"));



document.addEventListener("DOMContentLoaded", () => {
  taskCreator();
  const plans = getPlan()
  createPlanningCard(plans)
  homePage()
  const tasks = getTasks();
  renderTasks(tasks);

});

