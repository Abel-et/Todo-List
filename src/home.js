import { intro } from "./showcase"
import { createPlanPage } from "./createPlan"
import { creatingForm } from "./editplan";

const dynamicPage = document.getElementById('dynamicPage')
const page = document.getElementById("page")
const insideThePage =document.getElementById('inside')
const newPlan = document.getElementById('newPlan')
const title1 = document.getElementById('tittle1')
const introContent = intro();



export function homePage(){
  dynamicPage.appendChild(introContent)
  newPlan.addEventListener('click',()=>{
    dynamicPage.replaceChildren()
    dynamicPage.appendChild(createPlanPage());
   page.innerHTML = " "
  })
  title1.addEventListener('click',()=>{
    page.appendChild(insideThePage)
    dynamicPage.replaceChildren()
    dynamicPage.appendChild(introContent)
  })
  document.getElementById('history').addEventListener('click',()=>{

})
}

export function forEditing(plan){
  const form = creatingForm(plan)
 dynamicPage.replaceChildren()
    dynamicPage.appendChild(form)
  }
