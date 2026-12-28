import {programs,match,expired,date,waiverOpen} from './catalog.js'
import {approve} from './approval.js'

export function comparePlans({profile,plans}){
 return programs.filter(p=>plans[p.id]).map(p=>{
  const plan=plans[p.id]
  const {blocks,gaps}=match(p,profile)
  const remaining=p.steps.filter((_,i)=>!plan.done.includes(i))
  const submitted=plan.status==='Submitted by me'
  const waiver=profile.waiver==='Yes'&&waiverOpen(p)
  const tasks=submitted?['Check your submission receipt.']:blocks.length?blocks:
   [...(waiver?['Review the fee waiver before paying. '+p.waiver]:[]),
    ...gaps.map(g=>'Check: '+g),...remaining,'Review your final materials on the official site. Only you submit.']
  return {p,tasks,remaining:remaining.length,priority:submitted||expired(p)?2:blocks.length?1:0}
 }).sort((a,b)=>a.priority-b.priority||Date.parse(a.p.deadline)-Date.parse(b.p.deadline))
}

const stamp=value=>new Date(value).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z')
function fold(line){
 let part='',size=0
 for(const char of line){
  const bytes=new TextEncoder().encode(char).length
  if(size+bytes>75){part+='\r\n ';size=1}
  part+=char
  size+=bytes
 }
 return part
}
export function calendar(items){
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Global Scholars//Planner//EN']
 for(const p of items.filter(p=>!expired(p))){
  const title=`Deadline: ${p.school} — ${p.title}`.replace(/([\\;,])/g,'\\$1')
  lines.push('BEGIN:VEVENT',`UID:${p.id}-${stamp(p.deadline)}@global-scholars.invalid`,
   `DTSTAMP:${stamp(Date.now())}`,`DTSTART:${stamp(p.deadline)}`,`SUMMARY:${title}`,`URL:${p.url}`,'END:VEVENT')
 }
 return [...lines,'END:VCALENDAR',''].map(fold).join('\r\n')
}
export async function download(items){
 const active=items.filter(p=>!expired(p))
 if(!active.length){document.getElementById('notice').textContent='No upcoming deadlines to export.';return}
 if(!await approve('Download calendar file?',`Save public dates and official links on this device. No calendar service is contacted.\n\n${active.map(p=>p.school+' · '+date(p)).join('\n')}`))return
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([calendar(active)],{type:'text/calendar;charset=utf-8'}))
 a.download='scholars-deadlines.ics'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
