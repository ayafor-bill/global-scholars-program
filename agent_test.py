"""Drive the real browser runtime using intercepted streaming responses, never a live provider."""
import sys,json,secrets
sys.path.insert(0,'.deps')
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8293/'
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel='chrome')
 page=browser.new_page(viewport={'width':int(sys.argv[2]) if len(sys.argv)>2 else 1366,'height':900})
 page.set_default_timeout(7000)
 key=secrets.token_hex(22)
 canary=secrets.token_hex(16)
 calls=[]
 errors=[]
 peer_calls=[]
 permit=False
 def route(r):
  req=r.request
  assert key not in req.url and canary not in req.url
  peer='https://ayafor-bill.github.io/global-scholars-program/partner/'
  if req.url.startswith(peer):
   assert permit and not req.headers.get('authorization') and not req.headers.get('cookie')
   filename=req.url.removeprefix(peer)
   assert filename in ['agent-manifest.json','links.json','practice.network.json']
   peer_calls.append(filename)
   if url.startswith('https:'):return r.continue_()
   return r.fulfill(path='site/partner/'+filename,headers={'Access-Control-Allow-Origin':'*'})
  if req.url.startswith(url):
   assert not req.headers.get('authorization')
   return r.continue_()
  assert req.url.startswith('https://openrouter.ai/api/v1/')
  assert req.headers.get('authorization')=='Bearer '+key
  assert req.url.endswith('/chat/completions')
  assert key not in req.post_data and canary not in req.post_data
  body=req.post_data_json
  assert body['model']=='openrouter/free'
  n=len(calls)
  calls.append(body)
  if agent=='partner':
   if not n:
    tool='global_scholars_program_partner_practice'
    assert tool in [t['function']['name'] for t in body['tools']]
    delta={'tool_calls':[{'index':0,'id':'practice_call','type':'function','function':{'name':tool,'arguments':'{"request":"Review reminder"}'}}]}
   else:delta={'content':'Practice reply' if permit and n==1 else 'Turn complete'}
  elif n<2:
   name,args=(agent,{'request':prompt}) if n==0 else ('website_'+action,params)
   assert name in [t['function']['name'] for t in body['tools']],name
   delta={'tool_calls':[{'index':0,'id':f'call_{n}','type':'function','function':{'name':name,'arguments':json.dumps(args)}}]}
  else:
   delta={'content':'specialist response' if n==2 else 'Turn complete'}
  chunk={'model':'openrouter/free','choices':[{'index':0,'delta':delta,'finish_reason':'tool_calls' if n<2 else 'stop'}]}
  r.fulfill(content_type='text/event-stream',body='data: '+json.dumps(chunk)+'\n\ndata: [DONE]\n\n')
 page.route('**/*',route)
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:(errors.append('Unexpected browser dialog'),d.dismiss()))
 decline=False
 page.goto(url)
 page.fill('#ns-key',key)
 page.evaluate('document.querySelectorAll(".ns-settings details").forEach(d=>d.open=true)')
 page.fill('#ns-model','openrouter/free')
 page.click('#ns-apply')
 with page.expect_navigation():page.click('#allow')
 page.wait_for_selector('#ns-input')
 page.evaluate("""v=>localStorage.setItem('scholars.v1',JSON.stringify({profile:{need:v,status:v},plans:{}}))""",canary)
 page.fill('#ns-input','Find programs in Europe')
 page.click('#ns-send')
 page.click('#decline')
 assert not calls and 'Oxford' in page.inner_text('.local-result')
 for agent,action,prompt,params,decline in [
  ('intake','profile_intake','Open profile',{},False),
  ('finder','search_programs','Compare Oxford',{},False),
  ('matcher','explain_matches','Show matches',{},False),
  ('coach','application_guide','Show Oxford checklist',{'id':'oxford'},False),
  ('tracker','save_to_shortlist','Save Oxford',{'id':'oxford'},True),
  ('tracker','save_to_shortlist','Save Oxford',{'id':'oxford'},False),
  ('tracker','update_application_status','Oxford preparing',{'id':'oxford','status':'Preparing'},False),
  ('tracker','compare_shortlist','Compare gaps across my shortlist',{},False),
  ('tracker','show_tracker','Show tracker',{},False)]:
  calls.clear()
  page.wait_for_selector('#ns-input')
  if agent!='intake':page.reload()
  page.fill('#ns-input',prompt+' '+canary)
  page.press('#ns-input','Enter')
  page.click('#allow')
  if action in ['save_to_shortlist','update_application_status']:
   page.click('#decline' if decline else '#allow')
  page.wait_for_function("document.querySelector('#agent-app').innerText.includes('Turn complete')")
  assert len(calls)==4
  if action=='profile_intake':assert page.is_visible('#field')
  if action=='search_programs':assert 'Oxford' in json.dumps(calls[2]['messages'][-1])
  if action=='explain_matches':assert page.inner_text('#title')=='Your matches'
  if action=='save_to_shortlist':assert page.inner_text('#count')==('0' if decline else '1')
  if action=='show_tracker':assert 'PREPARING' in page.inner_text('#cards').upper()
  if action=='compare_shortlist':
   assert 'ordered next steps' in json.dumps(calls[0])
   assert 'University of Oxford' in page.inner_text('#panel')
   assert 'University of Oxford' not in json.dumps(calls[2]['messages'][-1])
  print(action,'cancelled' if decline else 'passed')
 agent='partner'
 for allow in [False,True]:
  page.reload()
  calls.clear()
  page.fill('#ns-input','fictional partner reminder')
  page.click('#ns-send')
  page.click('#allow')
  page.get_by_role('heading',name='Contact fictional partner?').wait_for()
  assert not peer_calls
  permit=allow
  page.click('#allow' if allow else '#decline')
  page.locator('#ns-msgs').get_by_text('Turn complete').wait_for()
  assert bool(peer_calls)==allow
  if allow:assert len(calls)==3 and 'fictional practice desk' in json.dumps(calls[1])
  print('partner consent',allow,'passed')
 assert not errors,errors
 browser.close()
