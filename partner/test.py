"""Create a temporary copy of the caller with one loopback-only partner link."""
import sys,shutil,tempfile,json,secrets,subprocess
from pathlib import Path
sys.path.insert(0,'.deps')
from playwright.sync_api import sync_playwright
node=sys.argv[1] if len(sys.argv)>1 else 'node'
server='upstream/skills/agentify-website/scripts/serve_site.mjs'
peer='http://localhost:8295'
caller='http://127.0.0.1:8294'
with tempfile.TemporaryDirectory() as tmp:
 root=Path(tmp)/'caller'
 shutil.copytree('site',root)
 def edit(file,fn):
  path=root/file
  data=json.loads(path.read_text(encoding='utf8'))
  fn(data)
  path.write_text(json.dumps(data),encoding='utf8')
 edit('agent-manifest.json',lambda d:d.update(allowed_peers=[peer]))
 def localize(d):
  old=next(iter(d['link_labels']))
  d['link_labels'][peer+'/practice']=d['link_labels'].pop(old)
  tools=d['tools'][0]['tools']
  tools[tools.index(old)]=peer+'/practice'
 edit('scholars.network.json',localize)
 processes=[subprocess.Popen([node,server,path,'--port',port],stdout=subprocess.DEVNULL) for path,port in [(root,'8294'),('partner','8295')]]
 try:
  with sync_playwright() as pw:
   browser=pw.chromium.launch(channel='chrome')
   for mode in ['deny','approve','wrong-name','negative']:
    page=browser.new_page()
    page.set_default_timeout(7000)
    incoming=[]
    models=[]
    key=secrets.token_hex(20)
    secret=secrets.token_hex(20)
    def route(r):
     req=r.request
     assert key not in req.url and secret not in req.url
     if req.url.startswith(peer):
      assert not req.headers.get('authorization') and not req.headers.get('cookie')
      incoming.append(req.url)
      if mode=='wrong-name' and req.url.endswith('agent-manifest.json'):
       body=json.loads(Path('partner/agent-manifest.json').read_text())
       body['networks'][0]['name']='other'
       return r.fulfill(json=body,headers={'Access-Control-Allow-Origin':'*'})
      return r.continue_()
     if req.url.startswith(caller):
      if mode=='negative' and req.url.endswith('/scholars.network.json'):
       doc=json.loads((root/'scholars.network.json').read_text(encoding='utf8'))
       if case=='duplicate':doc['tools'].append(doc['tools'][1])
       if case=='missing':doc['tools'][0]['tools'].append('missing')
       if case=='front':doc['tools'][0]['name']='other'
       if case=='malformed':return r.fulfill(body='{')
       return r.fulfill(json=doc)
      return r.continue_()
     assert req.url=='https://openrouter.ai/api/v1/chat/completions'
     assert req.headers['authorization']=='Bearer '+key
     assert secret not in req.post_data and key not in req.post_data
     assert req.post_data_json['model']=='openrouter/free'
     models.append(req.post_data)
     delta={'content':'Practice reminder'} if len(models)>1 else {'tool_calls':[{'index':0,'id':'peer_call','type':'function','function':{'name':'practice','arguments':'{"request":"Review reminder"}'}}]}
     r.fulfill(content_type='text/event-stream',body='data: '+json.dumps({'choices':[{'delta':delta,'finish_reason':'stop' if len(models)>1 else 'tool_calls'}]})+'\n\ndata: [DONE]\n\n')
    page.route('**/*',route)
    page.goto(caller+'/agent-manifest.json')
    if mode=='negative':
     for case in ['duplicate','missing','front','malformed']:
      page.goto(caller+'/')
      page.get_by_text('AI guide unavailable.',exact=False).wait_for()
      assert not models
     case='valid'
     page.goto(caller+'/')
     page.wait_for_selector('#ns-input')
     outcomes=page.evaluate("""async ()=>{
       const {Engine,ActionRegistry}=await import('/runtime/index.js')
       const engine=new Engine({originUrl:location.origin})
       await engine.loadTop()
       const ref='http://localhost:8295/practice'
       const errors=[]
       for(const [url,chain] of [['https://denied.invalid/practice',[]],[ref,['http://localhost:8295::practice']],[ref,Array(40).fill('previous')]]){
         try{await engine.resolveRemote(url,chain,null,engine.top.manifest)}
         catch(e){errors.push([e.message,document.querySelector('#agent-error').innerText])}
       }
       const registry=new ActionRegistry()
       let attempts=0
       const action=registry.register({base:location.origin,network:'test'},{name:'pending',description:'Synthetic timeout',effect:'write',inputSchema:{type:'object',properties:{}},timeoutMs:100,execute(){attempts++;return new Promise(()=>{})}})
       const receipts=await registry.execute([{entry:registry.entries.get(action),args:{}}],async()=>true,'test')
       return [errors,receipts[0].status,attempts]
     }""")
     errors,status,attempts=outcomes
     assert len(errors)==3 and 'Policy' in errors[0][0] and 'cycle' in errors[1][0] and 'depth limit' in errors[2][0],errors
     assert 'not allowed' in errors[0][1] and 'Repeated network' in errors[1][1] and 'depth limit' in errors[2][1]
     assert page.is_visible('#agent-error')
     assert not incoming and status=='unknown' and attempts==1
     print('Invalid network, policy denial, cycle, budget and timeout PASS')
     continue
    def consent(dialog):
     assert not incoming and peer in dialog.message
     dialog.dismiss() if mode=='deny' else dialog.accept()
    page.on('dialog',consent)
    result=page.evaluate("""async ([key,secret])=>{
     const {Engine}=await import('/runtime/engine.js')
     const engine=new Engine({originUrl:location.origin,byokKey:key,modelOverride:'openrouter/free'})
     engine.onConsent=async info=>confirm('Run the practice desk at http://localhost:8295?')?'allow':'decline'
     const result=await engine.runTurn('Review reminder',{slyData:{privateNote:secret}})
     return result.text
    }""",[key,secret])
    assert result=='Practice reminder'
    if mode=='deny':assert not incoming and len(models)==2 and 'declin' in models[-1].lower()
    if mode=='approve':assert len(models)==3 and 'fictional practice desk' in models[1] and any('practice.network.json' in u for u in incoming)
    if mode=='wrong-name':assert len(models)==2 and 'No published network' in models[-1]
    print(mode,'PASS')
    page.close()
 finally:
  for p in processes:p.terminate();p.wait()
