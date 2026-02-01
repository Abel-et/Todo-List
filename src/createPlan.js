import "./planning.css"
import {getPlan,setPlan ,planing} from "./planing";
import { createPlanningCard } from "./planContainer";
import { homePage } from "./home";

let editPlan = null
const planTask =document.getElementById("planTask")

export function createPlanPage() {
  // 1️⃣ Parent container
  const container = document.createElement("div");
  container.classList.add("planContainer");

  // 2️⃣ Header
  const header = document.createElement("h2");
  header.textContent = "What is your plan?";
  header.classList.add("planHeader");
  container.appendChild(header);

  // 3️⃣ Form
  const form = document.createElement("form");
  form.classList.add("planForm");

  // Helper function to create a label + input
  function createInput(labelText, type = "text", name) {
    const wrapper = document.createElement("div");
    wrapper.classList.add("inputWrapper");

    const label = document.createElement("label");
    label.textContent = labelText;
    label.setAttribute("for", name);

    const input = document.createElement("input");
    input.type = type;
    input.name = name;
    input.id = name;
    input.required = true;

    wrapper.appendChild(label);
    wrapper.appendChild(input);
    return wrapper;
  }

  // Create inputs
  const whatInput = createInput("What?", "text", "what");
  const whyInput = createInput('Why? (Goal)',"text", "why")
  const startInput = createInput("Start Date", "date", "start");
  const endInput = createInput("End Date", "date", "end");
  const whereInput = createInput("Where?", "text", "where");

  // How textarea
  const howWrapper = document.createElement("div");
  howWrapper.classList.add("inputWrapper");

  const howLabel = document.createElement("label");
  howLabel.textContent = "How?";
  howLabel.setAttribute("for", "how");

  const howTextarea = document.createElement("textarea");
  howTextarea.name = "how";
  howTextarea.id = "how";
  howTextarea.rows = 5;
  howTextarea.placeholder = "Describe how you will accomplish your plan...";

  howWrapper.appendChild(howLabel);
  howWrapper.appendChild(howTextarea);

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Create Plan";
  submitBtn.classList.add("submitBtn");

  // Append all inputs to form
  form.append(whatInput, whyInput,startInput, endInput, whereInput, howWrapper, submitBtn);

  // Handle form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
  const completed = false


    const plans = getPlan()
    let  plan 
    if (editPlan){
      plan = plans.find(p => p.id === editPlan)
      if(!plan) return
      form.what.value = plan.what
      editPlan = null
    }else{
      plan = planing(form.what.value ,  form.why.value, form.start.value , form.end.value , form.where.value,form.how.value, completed )

    }
     
      plans.push(plan)
     setPlan(plans)
     createPlanningCard(plans)


    // Optional: clear form
    form.remove();
    header.textContent = " Successfully Create"
    planTask.scrollIntoView({ 
      behavior: 'smooth', // Makes it glide smoothly
      block: 'start'      // Aligns the top of the div to the top of the screen
    });
  });

  // Append form to container
  container.appendChild(form);

  return container;
}

