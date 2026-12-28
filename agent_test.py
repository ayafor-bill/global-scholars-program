"""Drive the real browser runtime using intercepted streaming responses, never a live provider."""
import sys,json,secrets
sys.path.insert(0,'.deps')
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8293/'
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel='chrome')
 page=browser.new_page()
 page.set_default_timeout(7000)
 key=secrets.token_hex(22)
 canary=secrets.token_hex(16)
 calls=[]
 errors=[]
 def route(r):
  req=r.request
  assert key not in req.url and canary not in req.url
  if req.url.startswith(url):
   assert not req.headers.get('authorization')
   return r.continue_()
  assert req.url.startswith('https://openrouter.ai/api/v1/')
  assert req.headers.get('authorization')=='Bearer '+key
  if req.url.endswith('/models'):return r.fulfill(json={'data':[{'id':'openrouter/free'}]})
  assert key not in req.post_data and canary not in req.post_data
  body=req.post_data_json
  assert body['model']=='openrouter/free'
  n=len(calls)
  calls.append(body)
  if n<2:
   name,args=(agent,{'request':prompt}) if n==0 else ('website_'+action,params)
   assert name in [t['function']['name'] for t in body['tools']],name
   delta={'tool_calls':[{'index':0,'id':f'call_{n}','type':'function','function':{'name':name,'arguments':json.dumps(args)}}]}
  else:
   delta={'content':'specialist response' if n==2 else 'Turn complete'}
  chunk={'model':'openrouter/free','choices':[{'index':0,'delta':delta,'finish_reason':'tool_calls' if n<2 else 'stop'}]}
  r.fulfill(content_type='text/event-stream',body='data: '+json.dumps(chunk)+'\n\ndata: [DONE]\n\n')
 page.route('**/*',route)
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:d.dismiss() if decline and 'Confirm this change' in d.message else d.accept())
 decline=False
 page.goto(url)
 page.fill('#ns-key',key)
 page.evaluate('document.querySelectorAll(".ns-settings details").forEach(d=>d.open=true)')
 page.fill('#ns-model','openrouter/free')
 with page.expect_navigation():page.click('#ns-apply')
 for agent,action,prompt,params,decline in [
  ('intake','profile_intake','Open profile',{},False),
  ('finder','search_programs','Compare Oxford',{},False),
  ('matcher','explain_matches','Show matches',{},False),
  ('coach','application_guide','Show Oxford checklist',{'id':'oxford'},False),
  ('tracker','save_to_shortlist','Save Oxford',{'id':'oxford'},True),
  ('tracker','save_to_shortlist','Save Oxford',{'id':'oxford'},False),
  ('tracker','update_application_status','Oxford preparing',{'id':'oxford','status':'Preparing'},False),
  ('tracker','show_tracker','Show tracker',{},False)]:
  calls.clear()
  page.wait_for_selector('#ns-input')
  if agent!='intake':page.reload()
  page.fill('#ns-input',prompt+' '+canary)
  page.press('#ns-input','Enter')
  page.wait_for_function("document.querySelector('#agent-app').innerText.includes('Turn complete')")
  assert len(calls)==4
  if action=='profile_intake':assert page.is_visible('#field')
  if action=='search_programs':assert 'Oxford' in json.dumps(calls[2]['messages'][-1])
  if action=='explain_matches':assert page.inner_text('#title')=='Your matches'
  if action=='save_to_shortlist':assert page.inner_text('#count')==('0' if decline else '1')
  if action=='show_tracker':assert 'PREPARING' in page.inner_text('#cards').upper()
  print(action,'cancelled' if decline else 'passed')
 assert not errors,errors
 browser.close()
