import "./editplan.css"
import { getPlan, setPlan } from "./planing"; // your storage functions

const dynamicPage = document.getElementById('dynamicPage');

export function creatingForm(plan) {
  // 1️⃣ Container
  const container = document.createElement("div");
  container.classList.add("planContainer");

  // 2️⃣ Header
  const header = document.createElement("h2");
  header.textContent = plan ? "Edit Plan" : "Create Plan";
  header.classList.add("planHeader");
  container.appendChild(header);

  // 3️⃣ Form
  const form = document.createElement("form");
  form.classList.add("planForm");

  // --- WHAT ---
  const whatLabel = document.createElement("label");
  whatLabel.textContent = "What?";
  whatLabel.htmlFor = "what";
  const whatInput = document.createElement("input");
  whatInput.type = "text";
  whatInput.id = "what";
  whatInput.name = "what";
  whatInput.required = true;
  form.append(whatLabel, whatInput);

  // --- WHY ---
  const whyLabel = document.createElement("label");
  whyLabel.textContent = "Why? (Goal)";
  whyLabel.htmlFor = "why";
  const whyInput = document.createElement("input");
  whyInput.type = "text";
  whyInput.id = "why";
  whyInput.name = "why";
  whyInput.required = true;
  form.append(whyLabel, whyInput);

  // --- START DATE ---
  const startLabel = document.createElement("label");
  startLabel.textContent = "Start Date";
  startLabel.htmlFor = "start";
  const startInput = document.createElement("input");
  startInput.type = "date";
  startInput.id = "start";
  startInput.name = "start";
  startInput.required = true;
  form.append(startLabel, startInput);

  // --- END DATE ---
  const endLabel = document.createElement("label");
  endLabel.textContent = "End Date";
  endLabel.htmlFor = "end";
  const endInput = document.createElement("input");
  endInput.type = "date";
  endInput.id = "end";
  endInput.name = "end";
  endInput.required = true;
  form.append(endLabel, endInput);

  // --- WHERE ---
  const whereLabel = document.createElement("label");
  whereLabel.textContent = "Where?";
  whereLabel.htmlFor = "where";
  const whereInput = document.createElement("input");
  whereInput.type = "text";
  whereInput.id = "where";
  whereInput.name = "where";
  whereInput.required = true;
  form.append(whereLabel, whereInput);

  // --- HOW ---
  const howLabel = document.createElement("label");
  howLabel.textContent = "How?";
  howLabel.htmlFor = "how";
  const howTextarea = document.createElement("textarea");
  howTextarea.id = "how";
  howTextarea.name = "how";
  howTextarea.rows = 5;
  howTextarea.placeholder = "Describe how you will accomplish your plan...";
  form.append(howLabel, howTextarea);

  // --- SUBMIT BUTTON ---
  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = plan ? "Update Plan" : "Create Plan";
  submitBtn.classList.add("submitBtn");
  form.appendChild(submitBtn);

  // --- PRE-FILL INPUTS IF EDIT ---
  if (plan) {
    whatInput.value = plan.what ?? "";
    whyInput.value = plan.why ?? "";
    startInput.value = plan.start ?? "";
    endInput.value = plan.end ?? "";
    whereInput.value = plan.where ?? "";
    howTextarea.value = plan.how ?? "";
  }

  // --- FORM SUBMIT HANDLER ---
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const plans = getPlan(); // get all plans from storage

    if (plan) {
      // Edit existing plan
      const index = plans.findIndex(p => p.id === plan.id);
      if (index !== -1) {
        plans[index].what = whatInput.value;
        plans[index].why = whyInput.value;
        plans[index].start = startInput.value;
        plans[index].end = endInput.value;
        plans[index].where = whereInput.value;
        plans[index].how = howTextarea.value;
      }
    } 

    setPlan(plans); // save back to storage
    
    form.reset();
    dynamicPage.innerHTML = ""; // clear form after submit
  });

  container.appendChild(form);

  return container
}
