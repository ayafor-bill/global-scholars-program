import {programs,search_programs,match,date,expired} from './catalog.js'
import {state,change,statuses,save_to_shortlist,update_application_status} from './site-actions.js'
const $=id=>document.getElementById(id)
const paths={
 person:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a8 6 0 0 1 16 0v2',
 arrow:'M4 12h16m-7-7 7 7-7 7',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 save:'M6 3h12v18l-6-4-6 4z',
 calendar:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',
 funding:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8',
 oxford:'M2 21h20M4 20V9h16v11M3 9h18L12 3zM8 12v6m4-6v6m4-6v6',
 harvard:'M2 21h20M4 21V10h5m6 0h5v11M9 21V6l3-4 3 4v15M12 8v2m0 4v7M6 13v3m12-3v3',
 stanford:'M2 21h20M3 21V10h18v11M6 10a6 6 0 0 1 12 0M12 2v2M7 21v-5a2.5 3 0 0 1 5 0v5m0-5a2.5 3 0 0 1 5 0v5'
}
function icon(name,size=19,cls=''){
 return `<svg aria-hidden="true" class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${cls?1.4:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
let tracking=false, region='', explaining=false
const options=(items,selected)=>items.map(x=>`<option ${selected===x?'selected':''}>${x}</option>`).join('')
const sheet=$('sheet')
function panel(html){
 $('panel').innerHTML=html+'<p role="status" id="feedback"></p>'
 sheet.showModal()
 sheet.scrollTop=0
}
function result(r,done){
 if(!r.ok)$(sheet.open?'feedback':'notice').textContent=r.reason
 else done?.()
}
function profile(){
 const {profile:p}=state()
 panel(`<h2 id="sheetTitle">Your study goals</h2><p>These choices stay on this device. US is home for the fictional demo student.</p>
 <label>Area of interest<select id="field">${options(['Any',...programs.map(p=>p.field)],p.field)}</select></label>
 <label>Preferred region<select id="region">${options(['Anywhere','United States','Europe'],p.region)}</select></label>
 <label>Applied for HKS master’s admission by December 1, 2026, noon EST?<select id="hks">${options(['Unsure','Yes','No'],p.hks)}</select></label>
 <div class="actions"><button id="apply" class="primary">Show my matches</button><button class="outline" id="demo">Use demo choices</button><button id="reset">Clear local plans & profile</button></div>`)
 $('demo').onclick=()=>{$('field').value='Public policy';$('region').value='United States';$('hks').value='Yes'}
 $('apply').onclick=()=>{
  const profile={field:$('field').value,region:$('region').value,hks:$('hks').value}
  result(change(`Save profile: ${profile.field}, ${profile.region}, HKS applied: ${profile.hks}`,s=>{s.profile=profile}),()=>view('matches'))
 }
 $('reset').onclick=()=>result(change('Erase all program plans and reset study preferences',s=>{s.profile={field:'Any',region:'Anywhere',hks:'Unsure'};s.plans={}}),()=>{explaining=false;view('discover')})
}
function toggle(p){
 return state().plans[p.id]?change(`Remove ${p.title} and its checklist`,s=>{delete s.plans[p.id]}):save_to_shortlist(p)
}
function details(p){
 const s=state(),plan=s.plans[p.id]
 const source=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
 panel(`<div class="over">${p.school}</div><h2 id="sheetTitle">${p.title}</h2>
 <b>${expired(p)?'Deadline passed':'Deadline'} · ${date(p)}, ${p.deadline.slice(11,16)} ${p.zone}</b>
 <p>${p.details}</p><h3>Why this match?</h3><p>${match(p,s.profile).reason} Eligibility is unverified.</p>
 ${source(p.url,'Official source')} ${p.requirements?source(p.requirements,'Requirements'):''} · Checked ${p.checked}
 <h3>Preparation checklist</h3><p>${plan?'Mark each task as you finish.':'Save to My applications to track these suggested steps.'}</p>
 ${p.steps.map((text,i)=>`<label class="check"><input type="checkbox" ${plan?'':'disabled'} ${plan?.done.includes(i)?'checked':''}>${text}</label>`).join('')}
 <p>Writing tip: Which specific experience shaped your goals? Describe your role and what you learned in your own words.</p>
 ${plan?`<label>My status<select id="stage">${options(statuses,plan.status)}</select></label>`:''}
 <div class="actions">${plan?'<button id="update" class="primary">Update status</button><button id="remove">Remove plan</button>':'<button id="save" class="primary">Save to shortlist</button>'}</div>
 <p>Only you can submit on the official site. This plan does not send anything.</p>`)
 if(!plan){$('save').onclick=()=>result(save_to_shortlist(p),()=>view('tracking'));return}
 $('remove').onclick=()=>result(toggle(p),()=>sheet.close())
 $('update').onclick=()=>result(update_application_status({id:p.id,status:$('stage').value}),()=>view('tracking'))
 document.querySelectorAll('.check input').forEach((box,i)=>box.onchange=()=>{
  const r=change(`${p.title}: ${box.checked?'Complete':'Reopen'} “${p.steps[i]}”`,s=>{
   const plan=s.plans[p.id]
   if(!plan)return 'Plan removed. Reopen the catalog.'
   plan.done=plan.done.filter(v=>v!==i)
   if(box.checked)plan.done.push(i)
  })
  if(!r.ok)box.checked=!box.checked
  $('feedback').textContent=r.ok?'Progress saved.':r.reason
 })
}
function render(){
 const {profile,plans}=state()
 $('count').textContent=Object.keys(plans).length
 $('notice').textContent=''
 $('title').textContent=explaining?'Your matches':'Opportunities'
 $('browse').hidden=tracking
 $('trackhead').hidden=!tracking
 $('tracking').classList.toggle('active',tracking)
 $('discover').classList.toggle('active',!tracking)
 const list=tracking?programs.filter(p=>plans[p.id]):search_programs({region,query:$('search').value})
 const score=p=>match(p,profile).score
 list.sort((a,b)=>tracking||$('sort').value==='Deadline'?Date.parse(a.deadline)-Date.parse(b.deadline):$('sort').value==='University'?a.school.localeCompare(b.school):score(b)-score(a))
 $('cards').replaceChildren()
 for(const p of list){
  const el=document.createElement('article'),plan=plans[p.id]
  el.innerHTML=`<div class="cardtop"><div class="school">${icon(p.id,48,'building '+p.id)}<div>${p.school}<small>${p.place}</small></div></div>
   <button class="save" aria-label="${plan?'Remove':'Save'} ${p.school}" aria-pressed="${!!plan}">${icon('save',22)}</button></div>
   <span class="tag">${tracking?plan.status:p.kind}</span><h3>${p.title}</h3>
   <div class="meta">${icon('funding')}${p.funding}</div>
   <div class="meta ${expired(p)?'alert':''}">${icon('calendar')}${expired(p)?'Passed':p.id==='harvard'?'Aid deadline':'Deadline'} · ${date(p)}</div>
   ${p.id==='harvard'?'<p class="alert">Requires a prior HKS admission application.</p>':''}
   ${tracking?`<progress aria-label="Checklist progress" value="${plan.done.length}" max="${p.steps.length}"></progress>${plan.done.length} of ${p.steps.length} steps complete`:explaining?`<p>${match(p,profile).reason}</p>`:''}
   <button class="detail">${tracking?'Manage application':'View details'} ${icon('arrow')}</button>`
  el.querySelector('.save').onclick=()=>result(toggle(p))
  el.querySelector('.detail').onclick=()=>details(p)
  $('cards').append(el)
 }
 if(!list.length){
  $('cards').innerHTML=`<div><p>${tracking?'Save an opportunity to start tracking it.':'No results for this search.'}</p><button class="primary">Show all programs</button></div>`
  $('cards').querySelector('button').onclick=()=>view('discover')
 }
}
function view(name){
 sheet.close()
 if(name==='profile')return profile()
 const p=programs.find(p=>p.id===name)
 if(p)return details(p)
 tracking=name==='tracking'
 if(name==='matches'){explaining=true;$('sort').selectedIndex=0}
 $('search').value=''
 region=''
 for(const b of $('regions').children)b.setAttribute('aria-pressed',b===b.parentElement.firstElementChild)
 render()
 if(name==='matches')$('title').scrollIntoView({block:'start'})
 else scrollTo(0,0)
}
for(const id of ['tracking','discover','profile'])$(id).onclick=()=>view(id)
$('close').onclick=()=>sheet.close()
$('start').onclick=profile
$('search').oninput=$('sort').onchange=render
for(const b of $('regions').children)b.onclick=()=>{
 region=b===b.parentElement.firstElementChild?'':b.textContent
 for(const other of b.parentElement.children)other.setAttribute('aria-pressed',other===b)
 render()
}
addEventListener('view',e=>view(e.detail))
addEventListener('plans',render)
addEventListener('storage',()=>{sheet.close();render()})
render()
