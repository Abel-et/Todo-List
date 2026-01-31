import taskImage from "./assets/creatingTask.png";
import planImage from './assets/creatingPlan.png'
import "./showCase.css";

export const showCase = document.createElement("showCase");
const dynamicPage = document.getElementById('dynamicPage')


export function intro() {

  showCase.classList.add("showCase");

  // Create grid containers
  const grid1 = document.createElement("div");
  const grid2 = document.createElement("div");
  const grid3 = document.createElement("div");
  const grid4 = document.createElement("div");

  grid1.classList.add("grid1");
  grid2.classList.add("grid2");
  grid3.classList.add("grid3");
  grid4.classList.add("grid4");

  showCase.append(grid1, grid2, grid3, grid4);

  // Grid1: Image
  const createTaskImage = document.createElement("img");
  createTaskImage.src = taskImage;
  createTaskImage.alt = "Creating Task Illustration";
  grid1.appendChild(createTaskImage);

  // Grid2: Description text
  const taskCreateInfo = document.createElement("p");
  taskCreateInfo.textContent =
    "To create a task, start by entering a clear and meaningful title that helps you quickly identify what needs to be done. Use the description field to add important details or notes about the task. Select a starting date to indicate when you plan to begin working on it, then choose a priority level to show how important or urgent the task is. Finally, set a deadline to define when the task should be completed. Once all fields are filled, submit the form to save the task and have it appear in your task list for easy tracking.";
  grid2.appendChild(taskCreateInfo);

  // Grid3 & Grid4 placeholders (for future content)
 
  const planCreateInfo = document.createElement('p')
  planCreateInfo.textContent = "To create a plan, start by entering your goal in the “What?” field. Specify the start and end dates to set your timeframe and stay on track. Use the “Where?” field to indicate the location or context, and describe your steps or strategies in the “How?” textarea. Once all fields are complete, click Create Plan to save it. This helps you organize your ideas, define actionable steps, and achieve your goals effectively."
 
 
  grid3.appendChild(planCreateInfo)
   const planImg = document.createElement('img')
  planImg.src = planImage
   grid4.appendChild(planImg)

  return showCase
}
