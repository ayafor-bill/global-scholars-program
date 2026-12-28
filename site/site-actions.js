import {programs,search_programs,expired} from './catalog.js'

export const statuses=['Shortlisted','Preparing','Ready for review','Submitted by me']
const key='scholars.v1'
const initial={profile:{field:'Any',region:'Anywhere',hks:'Unsure'},plans:{}}
export function state(){
  try{
    const saved=JSON.parse(localStorage.getItem(key)||'null')
    return saved||structuredClone(initial)
  }catch{return structuredClone(initial)}
}
const reject=reason=>({ok:false,reason})
export function change(label,apply){
  try{
    const previous=localStorage.getItem(key)
    const next=state()
    const error=apply(next)
    if(error)return reject(error)
    if(!confirm(`${location.origin} · This browser only\n${label}\nConfirm this change? Nothing is sent to a school.`))return reject('Cancelled. Nothing changed.')
    if(previous!==localStorage.getItem(key))return reject('Data changed in another tab. Review and try again.')
    localStorage.setItem(key,JSON.stringify(next))
  }catch{return reject('Browser storage unavailable. No change saved.')}
  dispatchEvent(new Event('plans'))
  return {ok:true}
}
const find=id=>programs.find(p=>p.id===id)
export function save_to_shortlist({id}){
  const p=find(id)
  if(!p)return reject('Unknown program.')
  return change(`Save ${p.title} to My applications`,s=>{
    if(s.plans[id])return 'Already saved.'
    s.plans[id]={status:statuses[0],done:[]}
  })
}
export function update_application_status({id,status}){
  const p=find(id)
  if(!p||!statuses.includes(status))return reject('Invalid program or status.')
  return change(`${p.title} → ${status}. This is a personal record only.`,s=>{
    if(!s.plans[id])return 'Save the program first.'
    s.plans[id].status=status
  })
}
function open(view){
  dispatchEvent(new CustomEvent('view',{detail:view}))
  return {ok:true,opened:view}
}
export function registerActions(actions){
  const id={type:'string',enum:programs.map(p=>p.id)}
  function add(name,description,properties,execute,effect='read',required=Object.keys(properties)){
    actions.register({name,description,effect,inputSchema:{type:'object',properties,required,additionalProperties:false},execute})
  }
  add('search_programs','Search verified public records. Omit region to see all.',{region:{type:'string',enum:['Europe','United States']}},args=>({ok:true,programs:search_programs(args).map(p=>({...p,deadlinePassed:expired(p)}))}),'read',[])
  add('profile_intake','Open the local profile form; no answers returned.',{},()=>open('profile'))
  add('explain_matches','Show private match explanations in the catalog and return only public screening criteria.',{},()=>({...open('matches'),rules:programs.map(({id,rule,url})=>({id,rule,url}))}))
  add('application_guide','Read a public checklist for the chat. Direct the student to View details to start a local plan.',{id},({id})=>({ok:true,program:find(id),deadlinePassed:expired(find(id))}))
  add('show_tracker','Display private saved plans on screen only.',{},()=>open('tracking'))
  add('save_to_shortlist','Save a program in this browser after confirmation.',{id},save_to_shortlist,'write')
  add('update_application_status','Change the local planning stage after confirmation. No school contact.',{id,status:{type:'string',enum:statuses.slice(0,3)}},update_application_status,'write')
}
