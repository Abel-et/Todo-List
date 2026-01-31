export function planing(what,why , start,end , where , how,completed=false ){
  return{
    id:crypto.randomUUID(),
    what ,
    why, 
    start, 
    end,
    where, 
    how,
    completed
  }
}

let plan = JSON.parse(localStorage.getItem('plan'))||[]

export function getPlan(){
  return plan
}
export function setPlan(newPlan){
  plan = newPlan
  localStorage.setItem('plan',JSON.stringify(plan))
}