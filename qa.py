import os
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
 t=b.new_page(reduced_motion='reduce')
 errors=[]
 t.on("pageerror",lambda e:errors.append(str(e)))
 t.on('requestfailed',lambda r:errors.append(r.url[:80]))
 t.route('https://www.youtube-nocookie.com/**', lambda route: route.fulfill(body=''))
 target=sys.argv[1] if len(sys.argv)>1 else 'dist/index.html'
 t.goto(target if target.startswith(('http://','https://')) else Path(target).resolve().as_uri())
 t.add_script_tag(path='node_modules/axe-core/axe.min.js')
 ids=t.locator('article').evaluate_all('(a)=>a.map(x=>x.id)')
 print(ids,flush=True)
 assert not t.evaluate("Array.from(document.links).filter(a=>a.hash&&!document.getElementById(a.hash.slice(1))&&!document.getElementById(legacySections[a.hash.slice(1)])).map(x=>x.hash)")
 assert t.evaluate("new Set(Array.from(document.querySelectorAll('[id]'),x=>x.id)).size===document.querySelectorAll('[id]').length")
 def visit(i):
  t.evaluate('(i)=>location.hash=i',i)
  t.wait_for_selector('article#'+i,state='visible',timeout=2000)
 for w in (1440,375,768,320,1024):
  t.set_viewport_size({'width':w,'height':900})
  for i in ids:
   visit(i)
   if i=='home' or (w==375 and i=='demo'):t.screenshot(path=f'/tmp/{i}{w}.png')
   if t.evaluate("document.documentElement.scrollWidth>innerWidth"): errors.append(('overflow',w,i))
   if w in (1440,375):
    issues=t.evaluate("async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target).slice(0,3)])")
    if issues:errors.append((i,issues))
   if i=='demo':
    for n,s in enumerate(['No event','Review pressure','Incomplete']):
     t.locator('#scenarios button').nth(n).click()
     assert s in t.inner_text('#result')
    t.locator('#cursor').press('Home')
    assert '00:00' in t.inner_text('#reading')
   if i=='business':
    assert '$19,100.00' in t.inner_text('.business-model output')
    t.locator('#break-volume').fill('0')
    assert '$0.00' in t.inner_text('.business-model output')
    t.locator('.business-model button').press('Enter')
    t.wait_for_function("document.querySelector('.business-model output').textContent.includes('$19,100.00')")
   if i=='innovation':
    for part in t.locator('.cutaway-parts button').all():
     part.press('Enter')
     assert part.get_attribute('aria-pressed')=='true'
     assert t.locator('#innovation-part-description h3').inner_text()==part.get_attribute('data-name')
  if w<=875:t.click('#menu')
  t.locator('#nav a[href="#innovation"]').click()
  t.wait_for_selector('#innovation',state='visible')
  t.locator('#innovation sup a[href="#sources-ref-2"]').first.click()
  t.wait_for_selector('#sources-ref-2',state='visible')
 print(errors,flush=True)
 assert not errors
 assert t.locator('.plan-figure').count()==36
 assert t.locator('#validation-simulation-study figure').count()==6
 assert t.locator('iframe').count()==3
 assert t.locator('.business-model').count()==1
 t.evaluate("location.hash='solution-6'")
 t.wait_for_selector('#innovation-verax-videos',state='visible')
 t.set_viewport_size({'width':1280,'height':850})
 visit('home')
 t.locator('header a[href="#demo"]').click()
 t.wait_for_selector('#demo',state='visible')
 t.go_back()
 t.wait_for_selector('#home',state='visible')
 assert not errors
