import { getPlan,setPlan } from "./planing";
import { creatingForm } from "./editplan";
import { createPlanPage } from "./createPlan";
import { forEditing } from "./home";
const planPlace = document.getElementById('planHistory')
const planShowCase = document.getElementById('planDiv')



export function createPlanningCard(plans) {
  planPlace.innerHTML = ''
  // main card
  plans.forEach(plan=>{
      const planningCard = document.createElement("div");
  planningCard.classList.add("planingCard");

  /* ---------- Header ---------- */
  const planHeader = document.createElement("div");
  planHeader.classList.add("planHeader1");

  const leftHeader = document.createElement("div");
  leftHeader.classList.add("leftHeader");

  const whatPlan = document.createElement("span");
  whatPlan.classList.add("whatPlan");
  whatPlan.textContent =plan.what;

  leftHeader.appendChild(whatPlan);

  const rightHeader = document.createElement("div");
  rightHeader.classList.add("rightHeader");

  const planDeadline = document.createElement("span");
  planDeadline.classList.add("planDeadline");
  planDeadline.textContent = plan.end;

  const completeCheckbox = document.createElement("input");
  completeCheckbox.type = "checkbox";
  completeCheckbox.name = "complete";

  rightHeader.append(planDeadline, completeCheckbox);
  planHeader.append(leftHeader, rightHeader);

  /* ---------- Middle ---------- */
  const midCard = document.createElement("div");
  midCard.classList.add("midCard");

  const goal = document.createElement("div");
  goal.id = "goal";

  const because = document.createElement("span");
  because.textContent = "Because:  "+plan.why;
  const location = document.createElement('span')
  location.textContent = "Location:" + plan.where

  goal.appendChild(because);
  goal.appendChild(location)
  midCard.appendChild(goal);

  /* ---------- Body ---------- */
  const cardBody = document.createElement("div");
  cardBody.classList.add("cardBody");
 

  const howText = document.createElement("span");
  howText.textContent ="How : \n"
const planDescription = document.createTextNode(plan.how);

  cardBody.appendChild(howText);
  cardBody.appendChild(planDescription);
/*-------------------buttons -------------*/ 
const planButtons = document.createElement('div')
  const editPlan = document.createElement('button')
  const deletePlan = document.createElement('button')
  editPlan.textContent = 'Edit'
  deletePlan.textContent ="Delete"
  editPlan.classList.add('editPlan')
  deletePlan.classList.add('deletePlan')
  planButtons.classList.add("planButtons")
  planButtons.append(editPlan,deletePlan)


  editPlan.addEventListener("click",()=>{
    editThePlan(plan.id)
  })
  deletePlan.addEventListener('click',()=>{
    deleteThePlan(plan.id)
  })

  /* ---------- Assemble ---------- */
  planningCard.append(planHeader, midCard, cardBody,planButtons);
  planPlace.append(planningCard)
  planShowCase.append(planPlace)
  })
}


function deleteThePlan(planId){
  const plans = getPlan().filter(plan =>plan.id != planId)
  setPlan(plans)
  createPlanningCard(plans)

}
export function editThePlan(planId){
  const plans = getPlan()
  const plan = plans.find(p => p.id === planId)
  if(!plan) return
  forEditing(plan)
}
