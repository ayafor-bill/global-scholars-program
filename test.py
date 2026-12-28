import sys, pathlib, secrets
sys.path.insert(0,'.deps')
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8293/'
pathlib.Path('evidence').mkdir(exist_ok=True)
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel='chrome')
 for width in [1366,390,320]:
  page=browser.new_page(viewport={'width':width,'height':880})
  page.set_default_timeout(5000)
  errors=[]
  accept=True
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('dialog',lambda d:d.accept() if accept else d.dismiss())
  page.route('https://**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
  page.goto(url)
  page.wait_for_selector('#ns-key',state='attached')
  def check(name):
   page.screenshot(path=f'evidence/{name}-{width}.png')
   size=page.evaluate('document.documentElement.scrollWidth')
   if size>width:print(page.evaluate('[...document.querySelectorAll("*")].filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>[e.tagName,e.id,e.className]).slice(0,10)'))
   assert size<=width,(size,width)
  check('discover')
  page.click('#start')
  page.click('#demo')
  accept=False
  page.click('#apply')
  assert page.is_visible('dialog')
  accept=True
  page.click('#apply')
  assert 'Equity Fellowship' in page.locator('article').first.inner_text()
  page.locator('.detail').first.click()
  check('guide')
  accept=False
  page.click('#save')
  assert page.inner_text('#count')=='0'
  accept=True
  page.click('#save')
  page.click('.detail')
  page.locator('.check input').first.check()
  page.select_option('#stage',label='Preparing')
  page.click('#update')
  page.reload()
  page.click('#tracking')
  assert '1 of 4' in page.inner_text('#cards') and 'PREPARING' in page.inner_text('#cards').upper()
  check('tracker')
  page.click('#discover')
  page.fill('#search','Oxford')
  assert page.locator('article').count()==1
  page.fill('#search','nothingfound')
  page.click('#cards button')
  assert page.locator('article').count()==3
  page.click('#profile')
  page.click('#reset')
  assert page.inner_text('#count')=='0'
  page.wait_for_selector('#ns-key',state='attached')
  page.evaluate('document.querySelector(".ns-settings").open=true')
  key=secrets.token_hex(18)
  page.fill('#ns-key',key)
  page.evaluate('document.querySelectorAll(".ns-settings details").forEach(d=>d.open=true)')
  page.fill('#ns-model','openrouter/free')
  with page.expect_navigation():page.click('#ns-apply')
  page.wait_for_selector('#ns-send')
  assert page.evaluate('k=>JSON.stringify(localStorage).includes(k)',key)
  assert not page.context.cookies()
  with page.expect_navigation():page.click('#forget')
  assert not page.evaluate('k=>(JSON.stringify(localStorage)+JSON.stringify(sessionStorage)).includes(k)',key)
  assert not errors,errors
  print(width,'PASS')
  page.close()
