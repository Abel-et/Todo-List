import taskImage from "./assets/creatingTask.png"
import './showCase.css'

const showCase = document.getElementById('showCase')
const taskImg = document.createElement('img')
taskImg.src = taskImage
taskImg.className = "taskImage"
const text = document.createElement('p')
text.textContent ="hey there"



export function intro(){
  const showCase = document.getElementById('showCase')
const text = document.createElement('p')

text.textContent ="hey there"
showCase.appendChild(taskImg)
showCase.appendChild(text)
}