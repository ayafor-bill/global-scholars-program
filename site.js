import './app.js'
import {approve} from './approval.js'
import {programs,search_programs,date,expired} from './catalog.js'
import {boot} from './runtime/index.js'
const $=id=>document.getElementById(id)
const originUrl=new URL('./',import.meta.url).href
let approvedUntil=0, callsLeft=0
let replay=null,configured=false

// Convert requests locally. No original chat text or profile fields are sent.
function intent(text){
 if(/\bpartner\b|practice desk/i.test(text))return 'Ask the fictional partner practice desk for a review reminder'
 const program=programs.find(p=>new RegExp(`\\b${p.id}\\b`,'i').test(text))?.id||(/water/i.test(text)?'oxford':/equity|hks/i.test(text)?'harvard':/technology/i.test(text)?'stanford':'')
 const region=/europe|uk\b/i.test(text)?'Europe':/asia|japan/i.test(text)?'Asia':/\b(usa|united states|home|us programs)\b/i.test(text)?'United States':''
 if(/gaps?|next steps|prioriti[sz]|compare.*(saved|shortlist|application)/i.test(text))return 'Compare gaps across saved programs and propose ordered next steps privately'
 const task=/submit|ghostwrite|write my/i.test(text)?'Explain why you cannot submit or write essays for me':
 /profile|intake/i.test(text)?'Open local profile intake':
 /match|eligib/i.test(text)?'Explain matches on this page':
 /checklist|guide|essay|steps/i.test(text)?'Show the preparation checklist and coaching tips':
 /preparing|ready for review/i.test(text)?'Set local status to '+(/preparing/i.test(text)?'Preparing':'Ready for review'):
 /save|shortlist/i.test(text)?'Save to shortlist':
 /track|progress|status/i.test(text)?'Show my local tracker':'Compare study opportunities, deadlines and funding'
 return [task,program,region].filter(Boolean).join(' · ')
}
function showLocal(text){
 if(!text.startsWith('Compare study'))return
 const [, ...parts]=text.split(' · ')
 const program=programs.find(p=>parts.includes(p.id))
 const region=parts.find(x=>x!==program?.id)
 const results=search_programs({region}).filter(p=>!program||p===program)
 const box=document.createElement('div')
 box.className='ns-msg bot local-result'
 box.textContent=`Local catalog · ${region||'All regions'} · ${results.length} found`
 for(const p of results.slice(0,3)){
  const line=document.createElement('p'),button=document.createElement('button')
  button.textContent='View details'
  button.onclick=()=>dispatchEvent(new CustomEvent('view',{detail:p.id}))
  line.append(`${p.school} · ${p.title} · ${expired(p)?'Closed':'Due'} ${date(p)} `,button)
  box.append(line)
 }
 if(results.length>3)box.append('Showing the first three. See Discover for all results.')
 $('ns-msgs').append(box)
 box.scrollIntoView({block:'nearest'})
}
async function review(e){
 const target=e.target.closest('button,input,select')
 if(!target||target===replay)return
 const stop=()=>{e.preventDefault();e.stopImmediatePropagation()}
 function run(control){
  replay=control
  try{control.click()}finally{replay=null}
 }
 if(target.id==='ns-send'||target.id==='ns-input'&&e.type==='keydown'){
  stop()
  const input=$('ns-input')
  if(!input.value.trim())return
  const safe=intent(input.value)
  if(!configured){
   $('agent-error').textContent='Add an OpenRouter key in AI model settings for AI help. Browsing and tracking work without one.'
   showLocal(safe)
   return
  }
  if(await approve('Ask OpenRouter?',`${safe}\n\nhttps://openrouter.ai · Allow up to 16 free calls for this turn within 90 seconds, with key authentication, public tool results and chat context. Local edits need separate approval.`)){
   $('agent-error').textContent=''
   input.value=safe
   approvedUntil=Date.now()+90000
   callsLeft=16
   run($('ns-send'))
  }else $('agent-error').textContent='No AI request sent.'
  showLocal(safe)
  return
 }
 if(['ns-save-profile','ns-delete-profile','ns-apply'].includes(target.id)){
  stop()
  const model=$('ns-model').value.trim()||'openrouter/free'
  const router=$('ns-router').value.trim()||'https://openrouter.ai/api/v1'
  if(target.id!=='ns-delete-profile'&&(!free(model)||!allowed(router))){
   $('agent-error').textContent='Choose openrouter/free or a model ending in :free. Provider URL must be https://openrouter.ai/api/v1.'
   return
  }
  const question=`${location.origin} · ${target.id==='ns-delete-profile'?'Delete selected setup':`Store the provider key and ${model} settings for ${router}`} in this browser?`
  if(await approve('Review AI settings',question))run(target)
 }
}
const free=model=>model==='openrouter/free'||/^[\w.-]+\/[\w.-]+:free$/.test(model)
const allowed=url=>/^https:\/\/openrouter\.ai\/api\/v1\/?$/.test(url)
$('agent-app').addEventListener('change',async e=>{
 if(e.target.id==='ns-profile'&&replay!==e.target){
  e.stopImmediatePropagation()
  if(!await approve('Switch setup?',`${location.origin} · Change selected setup in this browser?`))return location.reload()
  replay=e.target
  try{e.target.dispatchEvent(new Event('change',{bubbles:true}))}finally{replay=null}
 }
},true)
$('agent-app').addEventListener('click',review,true)
$('agent-app').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)review(e)},true)
$('agent-app').addEventListener('scholars-finished',()=>{approvedUntil=0;callsLeft=0})
$('forget').onclick=async()=>{
 if(!await approve('Delete all AI settings?',`${location.origin} · Delete all saved AI profiles and this tab’s active key? Close other tabs to clear their sessions.`))return
 for(const store of [localStorage,sessionStorage]){
  for(const key of Object.keys(store))if(key.startsWith('scholars-byok-'))store.removeItem(key)
 }
 location.reload()
}
const request=window.fetch.bind(window)
window.fetch=async (url,options={})=>{
 const dest=new URL(url.url||url,location.href)
 const auth=new Headers(options.headers).get('authorization')
 if(auth){
  if(dest.href!=='https://openrouter.ai/api/v1/chat/completions')throw Error('Only OpenRouter chat is enabled.')
  if(options.body&&!free(JSON.parse(options.body).model))throw Error('Only free models are enabled.')
  if(Date.now()>approvedUntil||callsLeft--<=0)throw Error('Turn approval expired. Start a new request.')
  options={...options,redirect:'error',credentials:'omit'}
 }
 return request(url,options)
}
addEventListener('scholars-peer-error',e=>{
 const reasons={cycle:'Repeated network detected.',depth:'Network depth limit reached.',policy:'Origin is not allowed.'}
 $('agent-error').textContent='Partner request stopped. '+(reasons[e.detail]||'Could not verify the partner network.')
})
try{
 const {trace,engine}=await boot('#agent-app',{originUrl,sandboxWorkerUrl:new URL('runtime/sandbox-worker.js',originUrl).href})
 configured=Boolean(engine.byokKey)
 engine.onConsent=async info=>await approve('Contact fictional partner?',`${info.destination||info.peerOrigin}\nLoad the practice desk’s public files. Its agent runs here using the approved provider. No application is sent.\nQuestion: ${info.requestText||''}`)?'allow':'decline'
 trace.addEventListener('event',({detail})=>{
  if(detail.kind==='composition_limit')$('agent-error').textContent='Request stopped at the agent execution limit.'
 })
 $('ns-model-label').textContent='Free model (default: openrouter/free)'
 const note=document.querySelector('.ns-action-status p')
 if(note)note.textContent='Reads run locally. Every plan change requires your confirmation.'
 document.querySelectorAll('.ns-key-help,.ns-start-actions > :not(#ns-apply),.ns-start-actions ~ .ns-hint:not(#ns-profile-hint)').forEach(el=>el.style.display='none')
}catch{
 $('agent-app').textContent='AI guide unavailable. You can still browse and track programs here.'
}
