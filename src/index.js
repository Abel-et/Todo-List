import "./styles.css";
import { taskCreator, currentTask } from "./newTask";

taskCreator();

// you cannot log immediately — current task is undefined until form submit
// Instead, log inside submit handler or use getter
