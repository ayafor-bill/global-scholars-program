import './app.js'
import {boot} from './runtime/index.js'
const $=id=>document.getElementById(id)
const originUrl=new URL('./',import.meta.url).href
let approvedUntil=0, callsLeft=0

// Convert requests locally. No original chat text or profile fields are sent.
function intent(text){
 const program=/oxford|water/i.test(text)?'Oxford':/harvard|equity|hks/i.test(text)?'Harvard':/stanford|technology/i.test(text)?'Stanford':''
 const region=/europe|uk\b/i.test(text)?'Europe':/\b(us|usa|united states|home)\b/i.test(text)?'United States':''
 const task=/submit|ghostwrite|write my/i.test(text)?'Explain why you cannot submit or write essays for me':
 /profile|intake/i.test(text)?'Open local profile intake':
 /match|eligib/i.test(text)?'Explain matches on this page':
 /checklist|guide|essay|steps/i.test(text)?'Show the preparation checklist and coaching tips':
 /preparing|ready for review/i.test(text)?'Set local status to '+(/preparing/i.test(text)?'Preparing':'Ready for review'):
 /save|shortlist/i.test(text)?'Save to shortlist':
 /track|progress|status/i.test(text)?'Show my local tracker':'Compare study opportunities, deadlines and funding'
 return [task,program,region].filter(Boolean).join(' · ')
}
function review(e){
 const target=e.target.closest('button,input,select')
 if(!target)return
 let question
 if(target.id==='ns-send'||target.id==='ns-input'&&e.type==='keydown'){
  const input=$('ns-input')
  if(!input.value.trim())return
  const safe=intent(input.value)
  if(confirm(`Allow https://openrouter.ai to process this question?\n${safe}\nApprove up to 16 free model requests for this turn within 2 minutes. Includes your authorization header, public tool results and chat context. Local edits require separate approval.`)){
   input.value=safe
   approvedUntil=Date.now()+120000
   callsLeft=16
   return
  }
  e.preventDefault();e.stopImmediatePropagation();return
 }
 if(['ns-save-profile','ns-delete-profile','ns-apply'].includes(target.id)){
  const model=$('ns-model').value.trim()||'openrouter/free'
  const router=$('ns-router').value.trim()||'https://openrouter.ai/api/v1'
  if(target.id!=='ns-delete-profile'&&(!free(model)||!allowed(router))){
   e.stopImmediatePropagation()
   alert('Choose openrouter/free or an OpenRouter model ending in :free. Provider URL must be https://openrouter.ai/api/v1.')
   return
  }
  question=`${location.origin} · ${target.id==='ns-delete-profile'?'Delete selected setup':`Save ${model} settings for ${router}`} in this browser?`
 }
 if(question&&!confirm(question)){e.preventDefault();e.stopImmediatePropagation()}
}
const free=model=>model==='openrouter/free'||/^[\w.-]+\/[\w.-]+:free$/.test(model)
const allowed=url=>/^https:\/\/openrouter\.ai\/api\/v1\/?$/.test(url)
$('agent-app').addEventListener('change',e=>{
 if(e.target.id==='ns-profile'&&!confirm(`${location.origin} · Change selected setup in this browser?`)){
  e.stopImmediatePropagation()
  location.reload()
 }
},true)
$('agent-app').addEventListener('click',review,true)
$('agent-app').addEventListener('keydown',e=>{if(e.key==='Enter')review(e)},true)
$('forget').onclick=()=>{
 if(!confirm(`${location.origin} · Delete all saved AI profiles and this tab’s active key? Close other tabs to clear their sessions.`))return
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
  if(!/^https:\/\/openrouter\.ai\/api\/v1\/(models|chat\/completions)$/.test(dest.href))throw Error('Only OpenRouter is enabled.')
  if(options.body&&!free(JSON.parse(options.body).model))throw Error('Only free models are enabled.')
  if(dest.pathname.endsWith('/models')){
   if(!confirm(`Check available models at ${dest.origin}? Your provider key will be sent in the authorization header.`))throw Error('Provider request declined.')
  }else if(Date.now()>approvedUntil||callsLeft--<=0)throw Error('Turn approval expired. Start a new request.')
  options={...options,redirect:'error',credentials:'omit'}
 }
 return request(url,options)
}
addEventListener('scholars-peer-error',e=>{
 const reasons={cycle:'Repeated network detected.',depth:'Network depth limit reached.',policy:'Origin is not allowed.'}
 $('agent-error').textContent='Partner request stopped. '+(reasons[e.detail]||'Could not verify the partner network.')
})
try{
 const {trace}=await boot('#agent-app',{originUrl,sandboxWorkerUrl:new URL('runtime/sandbox-worker.js',originUrl).href})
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
