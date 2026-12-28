export function approve(title,text){
 if(document.getElementById('approval'))return Promise.resolve(false)
 const box=document.getElementById('approvalTemplate').content.firstElementChild.cloneNode(true)
 document.body.append(box)
 document.getElementById('approvalTitle').textContent=title
 document.getElementById('approvalText').textContent=text
 return new Promise(resolve=>{
  const focus=document.activeElement
  const finish=ok=>{
   box.close()
   box.remove()
   focus?.focus({preventScroll:true})
   resolve(ok)
  }
  box.oncancel=e=>{e.preventDefault();finish(false)}
  document.getElementById('allow').onclick=()=>finish(true)
  document.getElementById('decline').onclick=()=>finish(false)
  box.showModal()
 })
}
