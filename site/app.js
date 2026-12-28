import {programs,search_programs,match,date,expired,regions,levels,citizenship,waiverText} from './catalog.js'
import {comparePlans,download} from './planner.js'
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
 return `<svg aria-hidden="true" class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${cls?1.4:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.oxford}"/></svg>`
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
async function result(value,done){
 const r=await value
 if(!r.ok)$(sheet.open?'feedback':'notice').textContent=r.reason
 else done?.()
}
function profile(){
 const {profile:p}=state()
 const optional=['Skip','Yes','No']
 const fields=[
  ['level','Study level or opportunity',['Any',...levels]],
  ['field','Area of interest',['Any',...new Set(programs.map(p=>p.field))]],
  ['region','Preferred region',['Anywhere',...regions]],
  ['need','Significant unmet financial need?',optional],
  ['status','US citizenship or residency',['Skip',...citizenship]],
  ['waiver','Prioritize application fee waivers?',optional],
  ...programs.filter(p=>p.prerequisite&&!expired(p)).map(({prerequisite:q})=>[q.key,q.label,optional])
 ]
 const inputs=fields.map(([id,label,choices])=>`<label>${label}<select id="${id}">${options(choices,p[id])}</select></label>`)
 panel(`<h2 id="sheetTitle">Your study goals</h2><p>All answers are optional. Stored in this browser only, never shared with the model. US is home for the fictional demo student.</p>
 <button class="outline" id="demo">Use demo choices</button>
 <div class="choices">${inputs.slice(0,6).join('')}</div>
 <details id="requirements"><summary>Check program prerequisites</summary>${inputs.slice(6).join('')}</details>
 <div class="actions"><button id="apply" class="primary">Show my matches</button><button id="clearProfile">Delete profile only</button><button id="reset">Clear local plans & profile</button></div>`)
 $('demo').onclick=()=>{
  for(const [id] of fields)$(id).selectedIndex=0
  $('field').value='Environment';$('region').value='United States';$('level').value='Undergraduate'
 }
 $('apply').onclick=()=>{
  const selected=fields.filter(([id])=>$(id).selectedIndex>0)
  const profile=Object.fromEntries(selected.map(([id])=>[id,$(id).value]))
  const summary=selected.map(([id,label])=>`${label} ${profile[id]}`).join('\n')
  result(change(`Replace your profile with these choices:\n${summary||'No preferences'}`,s=>{s.profile=profile}),()=>view('matches'))
 }
 $('clearProfile').onclick=()=>result(change('Delete saved preferences and prerequisite answers. Keep your plans.',s=>{s.profile={}}),()=>{explaining=false;view('discover')})
 $('reset').onclick=()=>result(change('Erase all program plans and reset study preferences',s=>{s.profile={};s.plans={}}),()=>{explaining=false;view('discover')})
}
function toggle(p){
 return state().plans[p.id]?change(`Remove ${p.title} and its checklist`,s=>{delete s.plans[p.id]}):save_to_shortlist(p)
}
function details(p){
 const s=state(),plan=s.plans[p.id]
 const source=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
 panel(`<div class="over">${p.school}</div><h2 id="sheetTitle">${p.title}</h2>
  <b>${expired(p)?'Closed · deadline passed':'Deadline'} · ${date(p)}, ${p.deadline.slice(11,16)} ${p.zone}</b>
 <p>${p.details}</p><h3>Why this match?</h3><p>${match(p,s.profile).reason} Eligibility is unverified.</p>
  <p>${waiverText(p)} ${p.waiverURL?source(p.waiverURL,'Waiver policy'):''}</p>
   ${source(p.url,'Official source')} ${p.requirements?source(p.requirements,'More information'):''} ${p.timing?source(p.timing,'Deadline time zone'):''} · Checked ${p.checked}
  ${expired(p)&&!plan?'':`
  <h3>Preparation checklist</h3><p>${plan?'Mark each task as you finish.':'Save to My applications to track these suggested steps.'}</p>
 ${p.steps.map((text,i)=>`<label class="check"><input type="checkbox" ${plan?'':'disabled'} ${plan?.done.includes(i)?'checked':''}>${text}</label>`).join('')}
 <p>Writing tip: Which specific experience shaped your goals? Describe your role and what you learned in your own words.</p>
 ${plan?`<label>My status<select id="stage">${options(statuses,plan.status)}</select></label>`:''}
 <div class="actions">${plan?'<button id="update" class="primary">Update status</button><button id="remove">Remove plan</button>':'<button id="save" class="primary">Save to shortlist</button>'}</div>
  <p>Only you can submit on the official site. This plan does not send anything.</p>`}
  ${expired(p)?'':'<button class="outline" id="exportOne">Add to calendar (.ics)</button>'}`)
 if($('exportOne'))$('exportOne').onclick=()=>download([p])
 if(expired(p)&&!plan)return
 if(!plan){$('save').onclick=()=>result(save_to_shortlist(p),()=>view('tracking'));return}
 $('remove').onclick=()=>result(toggle(p),()=>sheet.close())
 $('update').onclick=()=>result(update_application_status({id:p.id,status:$('stage').value}),()=>view('tracking'))
 document.querySelectorAll('.check input').forEach((box,i)=>box.onchange=async()=>{
  const r=await change(`${p.title}: ${box.checked?'Complete':'Reopen'} “${p.steps[i]}”`,s=>{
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
 const list=tracking?programs.filter(p=>plans[p.id]):search_programs({region,query:$('search').value}).filter(p=>!$('levelFilter').selectedIndex||p.levels.includes($('levelFilter').value))
 const score=p=>match(p,profile).score
 list.sort((a,b)=>Number(expired(a))-Number(expired(b))||(tracking||$('sort').value==='Deadline'?Date.parse(a.deadline)-Date.parse(b.deadline):$('sort').value==='University'?a.school.localeCompare(b.school):score(b)-score(a)))
 $('cards').replaceChildren()
 for(const p of list){
  const el=document.createElement('article'),plan=plans[p.id]
  el.dataset.program=p.id
  el.innerHTML=`<div class="cardtop"><div class="school">${icon(p.id,48,'building '+p.id)}<div>${p.school}<small>${p.place}</small></div></div>
   <button class="save" ${expired(p)&&!plan?'hidden disabled':''} aria-label="${plan?'Remove':'Save'} ${p.school}" aria-pressed="${!!plan}">${icon('save',22)}</button></div>
   <span class="tag">${tracking?plan.status:p.kind}</span><h3>${p.title}</h3>
   <div class="meta">${icon('funding')}${p.funding}</div>
   <div class="meta ${expired(p)?'alert':''}">${icon('calendar')}${expired(p)?'Closed':p.prerequisite?'Check prerequisites · Due':'Deadline'} · ${date(p)}</div>
   ${p.opens&&Date.now()<Date.parse(p.opens)?`<p>Opens ${p.opens}</p>`:''}
   ${p.prerequisite?`<p class="alert">${p.prerequisite.note}</p>`:''}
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
function compare(){
 const rows=comparePlans(state())
 const active=rows.filter(r=>!r.priority)
 const overview=active.length?`<h3>What to do first</h3><ol>${active.map(({p,tasks})=>`<li><b>${date(p)} · ${p.school}</b><br>${tasks[0]}</li>`).join('')}</ol>`:''
 panel(`<h2 id="sheetTitle">Gaps & next steps</h2><p>Private comparison · Active plans first, earliest deadlines first within each group. Resolve unknowns before preparing documents.</p>${overview}
 ${rows.length?rows.map(({p,tasks,remaining,priority})=>`<section><h3>${p.school}</h3><b>${['Next steps','Check blocker','Past or submitted'][priority]} · ${date(p)} · ${remaining} unchecked</b><ol>${tasks.map(t=>`<li>${t}</li>`).join('')}</ol><button class="outline" data-open="${p.id}">Review ${p.school}</button></section>`).join(''):'Save programs to compare them.'}`)
 for(const b of $('panel').querySelectorAll('[data-open]'))b.onclick=()=>view(b.dataset.open)
}
function view(name){
 sheet.close()
 $('panel').replaceChildren()
 if(name==='compare')return compare()
 if(name==='profile')return profile()
 const p=programs.find(p=>p.id===name)
 if(p)return details(p)
 tracking=name==='tracking'
 if(name==='matches'){explaining=true;$('sort').selectedIndex=0}
 $('search').value=''
 $('levelFilter').selectedIndex=0
 region=''
 for(const b of $('regions').children)b.setAttribute('aria-pressed',b===b.parentElement.firstElementChild)
 render()
 if(name==='matches')$('title').scrollIntoView({block:'start'})
 else scrollTo(0,0)
}
for(const id of ['tracking','discover','profile'])$(id).onclick=()=>view(id)
$('close').onclick=()=>sheet.close()
sheet.addEventListener('close',()=>{if(!sheet.open)$('panel').replaceChildren()})
$('compare').onclick=compare
$('calendar').onclick=()=>download(programs.filter(p=>state().plans[p.id]))
$('levelFilter').insertAdjacentHTML('beforeend',options(levels))
$('levelFilter').onchange=render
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
