import { intro } from "./showcase"
import { createPlanPage } from "./createPlan"
import { creatingForm } from "./editplan";
import './template.html'

const dynamicPage = document.getElementById('dynamicPage')
const page = document.getElementById("page")
const insideThePage =document.getElementById('inside')
const newPlan = document.getElementById('newPlan')
const title1 = document.getElementById('tittle1')
const home = document.getElementById('home')
const introContent = intro();

const storage = document.getElementById('history')

newPlan.addEventListener('click',()=>{
    page.replaceChildren()
    dynamicPage.replaceChildren()
    dynamicPage.appendChild(createPlanPage());
   
  })


export function homePage(){
  dynamicPage.appendChild(introContent)
   page.appendChild(insideThePage)
    dynamicPage.replaceChildren()
    dynamicPage.appendChild(introContent)
}

  
  
  title1.addEventListener('click',()=>{
    homePage()
  })
  home.addEventListener('click',()=>{
   homePage()
  })



export function forEditing(plan){
  const form = creatingForm(plan)
 dynamicPage.replaceChildren()
 page.innerHTML = " "
    dynamicPage.appendChild(form)
  }
