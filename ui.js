const get=id=>document.getElementById(id)
const menu=get('menu'),nav=get('nav')
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
const motionEasing='cubic-bezier(.2,.8,.2,1)'
let activePage
let contentsLinks=[]
const revealObserver='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  revealObserver.unobserve(target)
  if(reducedMotion.matches)continue
  if(target.matches('.field-figure,.product-stages a,.team-profile')){
   target.classList.add('in-view')
   continue
  }
  target.animate([{opacity:.45,translate:'0 10px'},{opacity:1,translate:'0 0'}],
   {duration:480,easing:motionEasing})
 }
},{rootMargin:'0px 0px -24px 0px'}) : null

function animatePage(page){
 if(page===activePage)return
 activePage?.classList.remove('page-enter','scene-playing')
 activePage=page
 contentsLinks=[...page.querySelectorAll(".contents a")]
 page.classList.add('page-enter','scene-playing')
 revealObserver?.disconnect()
 for(const item of page.querySelectorAll('.reading h2, .steps > a, .tracebox, .diagram, .calc, .project-links a, .field-figure, .product-stages a, .team-profile')){
  item.classList.remove('in-view')
  revealObserver?.observe(item)
 }
}

const backTop=get('back-top')
backTop.onclick=()=>{
 activePage.querySelector('h1').focus({preventScroll:true})
 window.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'})
}

let scrollFrame=0
function updateScrollEffects(){
 if(scrollFrame)return
 scrollFrame=requestAnimationFrame(()=>{
  scrollFrame=0
  const root=document.documentElement
  const distance=root.scrollHeight-root.clientHeight
  root.style.setProperty('--reading-progress',distance>0 ? Math.min(1,Math.max(0,scrollY/distance)) : 0)
  const top=document.querySelector('header').offsetHeight+45
  backTop.hidden=scrollY<600
  const atBottom=distance>0 && scrollY>=distance-2
  const current=atBottom ? contentsLinks.at(-1) : contentsLinks.findLast(link=>get(link.hash.slice(1)).getBoundingClientRect().top<=top)
  for(const link of contentsLinks){
   if(link===current)link.setAttribute('aria-current','location')
   else link.removeAttribute('aria-current')
  }
 })
}
window.addEventListener('scroll',updateScrollEffects,{passive:true})
window.addEventListener('resize',updateScrollEffects)
if('ResizeObserver' in window)new ResizeObserver(updateScrollEffects).observe(get('main'))
function closeMenus(){
 nav.classList.remove('show')
 menu.setAttribute('aria-expanded','false')
}
menu.onclick=()=>{
 const open=nav.classList.toggle('show')
 menu.setAttribute('aria-expanded',open)
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && nav.classList.contains('show')){
  closeMenus()
  menu.focus()
 }
})
document.addEventListener('click',e=>{
 if(!e.target.closest('header')||e.target.closest('a'))closeMenus()
 if(e.target.closest('a')?.hash===location.hash && location.hash)route()
})
document.addEventListener('focusin',e=>{
 if(!e.target.closest('header'))closeMenus()
})
const legacySections={
 'validation-we-read-the-forms':'validation-sampling-form-review',
 'validation-we-asked-the-people-who-do-this':'validation-expert-interviews',
 'validation-can-an-outdoor-faucet-hear-a-toilet':'validation-pressure-detection-model',
 'validation-the-test-flush':'validation-test-flush-calibration',
 'validation-can-we-use-a-cheaper-sensor':'validation-sensor-requirements',
 'validation-from-one-house-to-a-whole-city':'validation-citywide-sampling-model',
 'validation-how-well-prove-it':'validation-validation-plan',
 'business-why-a-utility-would-pay':'business-value-to-utilities',
 'business-where-wed-launch':'business-launch-markets',
 'business-what-each-use-costs-us':'business-unit-economics',
 'business-can-this-make-money':'business-financial-projections',
 'business-who-else-is-out-there':'business-competitive-analysis',
 'impact-100-cities':'impact-citywide-impact',
 'impact-it-hits-big-families-hardest':'impact-household-size-and-risk',
 'impact-making-sure-everyone-can-use-it':'impact-accessibility-and-privacy',
 'impact-less-waste':'impact-environmental-impact',
 'innovation-what-experts-told-us':'innovation-expert-feedback',
 'innovation-flush-the-toilet':'innovation-interactive-model',
 'innovation-inside-verax':'innovation-device-design',

 'validation-research-objectives':'validation',
 'validation-pressure-gauge-experiments':'validation-validation-plan',
 'validation-overnight-monitoring':'validation-simulation-study',
 'validation-sampling-form-audit':'validation-sampling-form-review',
 'validation-customer-discovery':'validation-expert-interviews',
 'validation-v2-testing':'validation-validation-plan',
 'validation-development-progress':'validation-what-changed-because-of-our-research',
 'business-business-overview':'business',
 'business-target-customers':'business-starting-with-the-busiest-homes',
 'business-market-analysis':'business-our-market',
 'business-revenue-and-cost-per-use':'business-unit-economics',
 'business-manufacturing-costs':'business-unit-economics',
 'business-fundraising':'business-what-were-raising',
 'business-break-even-analysis':'business-financial-projections',
 'business-customer-return-on-investment':'business-value-to-utilities',
 'business-equipment-reuse':'business-a-smaller-fleet',
 'business-go-to-market-strategy':'business-launch-markets',
 'business-commercial-roadmap':'business-our-plan',
 'impact-public-health':'impact',
 'impact-accessibility':'impact-accessibility-and-privacy',
 'impact-sustainability':'impact-environmental-impact',
 'impact-sustainable-development-goals':'impact-where-this-fits-in-the-world',

 'innovation-scientific-background':'innovation-how-it-works',
 'innovation-verax-v1':'innovation-device-design',
 'innovation-verax-v2':'innovation-what-comes-next',
 'innovation-detection-algorithm':'innovation-how-it-works',
 'innovation-digital-verification-record':'innovation-interactive-model',
 'innovation-novelty':'innovation-what-makes-verax-different',
 'innovation-intellectual-property':'innovation-protecting-our-work',
 'innovation-product-development':'innovation-what-we-changed-and-why',
 'innovation-interactive-simulator':'innovation-interactive-model',

 problem:'innovation-scientific-background',
 solution:'innovation-verax-v1',
 engineering:'innovation-verax-v1',
 engagement:'validation-customer-discovery',
 roadmap:'business-commercial-roadmap',
 faq:'innovation',
 'home-0':'home-the-problem',
 'home-1':'home-our-solution',
 'home-2':'home-our-products',
 'sources-0':'sources-reference-index',
 'sources-1':'sources-ai-use-disclosure',
}

const movedSections={
 problem:['innovation-scientific-background','innovation-scientific-background','innovation-scientific-background','innovation-scientific-background','home-the-problem'],
 solution:['innovation-verax-v1','innovation-verax-v1','innovation-digital-verification-record','innovation-verax-v2','innovation-digital-verification-record','innovation-verax-v2','innovation-verax-videos'],
 demo:['demo-six-hours-at-the-spigot','demo-sample-record'],
 engineering:['innovation-verax-v1','innovation-verax-v1','innovation-detection-algorithm','innovation-detection-algorithm','innovation-verax-v1','innovation-detection-algorithm'],
 innovation:['innovation-novelty','innovation-digital-verification-record','innovation-intellectual-property'],
 validation:['validation-pressure-gauge-experiments','validation-overnight-monitoring','validation-v2-testing','validation-development-progress','validation-pressure-gauge-experiments','validation-v2-testing'],
 engagement:['validation-sampling-form-audit','validation-customer-discovery','validation-sampling-form-audit'],
 business:['business-target-customers','business-market-analysis','business-revenue-and-cost-per-use','business-manufacturing-costs','business-fundraising','business-target-customers','business-competitive-analysis','business-business-model-canvas','business-financial-projections','business-break-even-analysis','business-customer-return-on-investment','business-equipment-reuse','business-go-to-market-strategy','business-fundraising','business-risk-management','business-competitive-analysis'],
 impact:['impact-accessibility','impact-public-health','impact-sustainability'],
 roadmap:['business-commercial-roadmap','validation-overnight-monitoring','business-go-to-market-strategy','business-manufacturing-costs','innovation-verax-v2'],
 team:['team-our-story','team-meet-our-team'],
}
for(const [page,sections] of Object.entries(movedSections)){
 sections.forEach((section,index)=>{legacySections[page+'-'+index]=section})
}

function route(){
 let hash=location.hash.slice(1)
 if(Object.hasOwn(legacySections,hash))hash=legacySections[hash]
 const target=get(hash) || (Object.hasOwn(legacySections,hash) ? get(legacySections[hash]) : null) || get('home')
 if(target.id==='validation-computer-models'){
  target.querySelector('details').open=true
 }
 if(target.matches('#business-analysis-details details'))target.open=true
 if(target===get('main')){target.focus();window.scrollTo(0,0);return}
 const page=target.closest('article')||get('home')
 document.querySelectorAll('article').forEach(a=>a.hidden=a!==page)
 document.querySelectorAll('header a').forEach(a=>{
  if(a.hash==='#'+page.id)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 })
 document.title='Verax | '+page.querySelector('h1').innerText.replaceAll('\n',' ')
 closeMenus()
 const heading=page.querySelector('h1')
 heading.tabIndex=-1
 const focus=target===page?heading:target
 focus.tabIndex=-1
 focus.focus({preventScroll:true})
 if(page===target)window.scrollTo(0,0)
 else target.scrollIntoView()
 animatePage(page)
 updateScrollEffects()
}
window.addEventListener('hashchange',route)
function options(id,select,initial=0){
 const buttons=[...get(id).querySelectorAll('button')]
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
  select(i)
 })
 buttons[initial].click()
}
const time=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
function pressure(t,mode){
 const d=Math.abs(t-180)
 if(mode===2&&d<=20)return null
 return 56+0.35*Math.sin(t*.7)+.24*Math.sin(t*2.35)+.32*Math.cos(t*.14)-(mode===1?10*Math.exp(-d/4):0)
}
function trace(mode,position){
 let path='',pen=false
 for(let t=0;t<=360;t++){
  const p=pressure(t,mode)
  if(p===null){pen=false;continue}
  path+=(pen?'L':'M')+(20+t*1.5)+' '+(55+(56-p)*10).toFixed(1)
  pen=true
 }
 const x=20+position*1.5
 return '<svg class="trace" viewBox="0 0 580 215" role="img" aria-label="'+['Steady near 56 psi','Pressure falls around 03:00','Missing readings around 03:00'][mode]+'">'+
 [55,105,155].map(y=>'<path stroke="var(--rule)" stroke-dasharray="5 5" d="M20 '+y+'h540"/>').join('')+
 (mode===2?'<rect x="260" width="60" y="32" height="140" fill="var(--rule)"/>':'')+
 '<path class="trace-line" pathLength="1" d="'+path+'" fill="none" stroke="var(--ink)" stroke-width="3"/>'+
 (mode===1?'<circle cx="290" cy="155" r="7" stroke="var(--canvas)" fill="var(--event)"/>':'')+
 (position!==undefined?'<path d="M'+x+' 26v148" stroke="var(--cobalt)" stroke-width="2"/>':'')+
 '<g fill="var(--muted)" font-size="18"><text x="20" y="21">56 psi</text><text x="20" y="201">00:00</text><text x="290" y="201" text-anchor="middle">03:00</text><text x="560" y="201" text-anchor="end">06:00</text></g></svg>'
}
const cursor=get('cursor')
options('scenarios',i=>{
 cursor.value=180
 cursor.oninput=()=>{
  const t=Number(cursor.value),p=pressure(t,i)
  get('plot').innerHTML=trace(i,t)
  get('reading').textContent=time(t)+'  /  '+(p===null?'No reading':p.toFixed(1)+' psi')
  cursor.setAttribute('aria-valuetext',get('reading').textContent)
 }
 cursor.oninput()
 get('plot').querySelector('.trace-line').classList.add('trace-enter')
 get('result').innerHTML='<h3>'+['No event flagged','Review pressure change','Incomplete coverage'][i]+'</h3>00:00 to 06:00 · '+(i===2?'320':'361')+' of 361 readings<p>'+[
 'Pressure remains near 56 psi throughout the displayed interval. The record shows no detected interruption; small draws may fall below the detector’s sensitivity.',
 'At 03:00, pressure drops by about 10 psi. The utility now has a specific event to compare with the resident’s account and possible supply fluctuations. The cause is not identified by the trace alone.',
 'The record is missing 41 one-minute readings between 02:40 and 03:20, inclusive. The utility can identify the gap and check the logger’s power and attachment.'
 ][i]+'</p>Lab result pending · Custody unconfirmed · Unsigned demo'
},1)
const modelCurrency=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2})
const modelCount=new Intl.NumberFormat('en-US')
const businessCalculations={
 'break-even':([price,cost,fixed,events])=>{
  const contributionCents=Math.round(price*100)-Math.round(cost*100)
  const breakEven=contributionCents>0 ? modelCount.format(Math.ceil(fixed*100/contributionCents))+' events' : 'No break-even at this price'
  return [
   ['Break-even volume',breakEven],
   ['Annual operating result',modelCurrency.format(events*contributionCents/100-fixed)],
   ['Annual revenue',modelCurrency.format(events*price)],
   ['Annual expenses',modelCurrency.format(events*cost+fixed)]
  ]
 },
}
document.querySelectorAll('.business-model').forEach(form=>{
 const inputs=[...form.querySelectorAll('input')]
 const output=form.querySelector('output')
 const render=()=>{
  if(inputs.some(input=>!input.validity.valid)){
   output.textContent='Enter a number within the allowed range for each field.'
   return
  }
  const values=businessCalculations[form.dataset.model](inputs.map(input=>input.valueAsNumber))
  output.innerHTML='<dl>'+values.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>'
 }
 form.addEventListener('submit',event=>event.preventDefault())
 form.addEventListener('input',render)
 form.addEventListener('reset',()=>requestAnimationFrame(render))
 render()
})
route()
