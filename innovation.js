(()=>{
 const fixtures=[
  {name:'Toilet',predicted:{low:1.49,mid:2.71,high:4.36},measured:[]},
  {name:'Shower',predicted:{low:1.10,mid:1.94,high:3.01},measured:[]},
  {name:'Kitchen faucet',predicted:{low:.99,mid:1.74,high:2.63},measured:[]},
  {name:'Bathroom, low flow',predicted:{low:.21,mid:.44,high:.82},measured:[]},
  {name:'Fridge dispenser',predicted:{low:.19,mid:.37,high:.62},measured:[]},
 ]
 const noRegulator={
  'Toilet':[.44,1.51,4.86],'Shower':[.26,.89,2.73],'Kitchen faucet':[.22,.73,2.23],
  'Bathroom, low flow':[.02,.07,.28],'Fridge dispenser':[.01,.05,.18],
 }
 const draws={toilet:[2.7,1500],shower:[1.9,2500],kitchen:[1.7,1200],fridge:[.4,600]}
 const $=id=>document.getElementById(id)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const rangeChart=$('innovation-ranges')
 const tests=fixtures.flatMap(({name,predicted,measured})=>measured.map(({psi,regulator})=>{
  const [low,,high]=regulator===false ? noRegulator[name] : [predicted.low,predicted.mid,predicted.high]
  return psi>=low && psi<=high
 }))
 if(tests.length) rangeChart.closest('section').querySelector('h2').textContent='Predicted vs. Measured'
 const scale=Math.max(5,...fixtures.flatMap(({measured})=>measured.map(({psi})=>psi)))
 const percent=psi=>100*psi/scale+'%'
 rangeChart.innerHTML=`<p><strong>Simulated data.</strong> Blue bars show predicted ranges and ticks mark medians.${tests.length?' Dots show measurements.':''}</p>
 <ul class="innovation-ranges" role="list">${fixtures.map(({name,predicted:{low,mid,high},measured})=>`<li><strong>${name}</strong><span>${low.toFixed(2)}–${high.toFixed(2)} psi · median ${mid.toFixed(2)}${measured.length?' · measured: '+measured.map(({psi})=>psi).join(', ')+' psi':''}</span>
 <div class="innovation-range-track" aria-hidden="true"><i style="left:${percent(low)};width:${percent(high-low)}"></i><b style="left:${percent(mid)}"></b>${measured.map(({psi})=>`<em style="left:${percent(psi)}"></em>`).join('')}</div>
 </li>`).join('')}</ul>${tests.length?`<p>${tests.filter(Boolean).length} of ${tests.length} measurements fell inside our predicted range.</p>`:''}`

 const partButtons=[...document.querySelectorAll('.cutaway-parts button')]
 const partPanel=$('innovation-part-description')
 partButtons.forEach(button=>button.addEventListener('click',()=>{
  partButtons.forEach(part=>part.setAttribute('aria-pressed',String(part===button)))
  partPanel.querySelector('h3').textContent=button.dataset.name
  partPanel.querySelector('p').textContent=button.dataset.description
 }))

 const clip=$('innovation-concept')
 const video=$('innovation-prototype')
 const playback=$('innovation-playback')
 let playing=!motion.matches, clipTime=0, clipVisible=false
 const stages=[['House at night','Counting'],['A light turns on','Counting'],['Toilet flushes','Counting'],['Pressure drops','Restart']]
 function showStage(index){
  if(!clip)return
  clip.dataset.stage=index
  $('concept-event').textContent=stages[index][0]
  $('concept-status').textContent=stages[index][1]
 }
 function updatePlayback(){
  if(video){
   if(playing && clipVisible) video.play().catch(()=>{playing=false;updatePlayback()})
   else video.pause()
  }
  playback.textContent=playing ? (video?'Pause video':'Pause animation') : (video?'Play video':'Play animation')
 }
 playback.addEventListener('click',()=>{
  playing=!playing
  if(playing && clip && motion.matches){clipTime=0;showStage(0)}
  updatePlayback()
  $('innovation-playback-status').textContent=playing?'Playback started.':'Playback paused.'
 })
 motion.addEventListener('change',()=>{
  playing=!motion.matches
  if(motion.matches)showStage(3)
  updatePlayback()
 })
 if(motion.matches)showStage(3)
 updatePlayback()

 const demo=$('innovation-demo')
 const trace=$('innovation-pressure'), marker=$('innovation-marker')
 const clock=$('innovation-clock'), ring=$('innovation-ring')
 const status=$('innovation-status'), record=$('innovation-record')
 const fill=$('innovation-fill')
 const drawButtons=[...demo.querySelectorAll('[data-draw]')]
 let demoVisible=false, elapsed=0, watched=0, restarts=0, ready=false, complete=false
 let dip=null, graphTime=0, sampleTime=0, peak=null
 const steady=()=>Array.from({length:97},()=>56)
 let samples=steady()
 const format=minutes=>Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0')
 const minutes=()=>Math.min(360,Math.floor(elapsed*360/12000))
 function say(message){if(status.textContent!==message)status.textContent=message}
 function render(){
  clock.textContent=format(minutes())
  ring.style.setProperty('--progress',Math.min(100,elapsed/120)+'%')
  demo.dataset.state=complete?'complete':ready?'ready':dip?.detected?'restart':'counting'
  drawButtons.forEach(button=>button.setAttribute('aria-disabled',String(!!dip || complete)))
  fill.hidden=!ready || complete
  const y=pressure=>30+(56-pressure)*31
  const x=index=>64+index*4
  trace.setAttribute('d',samples.map((sample,i)=>(i?'L':'M')+x(i)+' '+y(sample).toFixed(2)).join(''))
  const peakIndex=peak ? 96-(sampleTime-peak.sample) : -1
  marker.style.display=peakIndex<0?'none':''
  if(peakIndex>=0){
   marker.setAttribute('transform',`translate(${x(peakIndex)} ${y(peak.pressure)})`)
   marker.querySelector('text').setAttribute('text-anchor',peakIndex>83?'end':'middle')
   marker.querySelector('text').textContent=peak.time
  }
 }
 function reset(){
  elapsed=watched=restarts=graphTime=sampleTime=0
  ready=complete=false
  dip=peak=null
  samples=steady()
  record.hidden=true
  record.textContent=''
  say('Counting. No water use detected.')
  render()
 }
 function addSample(pressure){
  samples.shift()
  samples.push(pressure)
  sampleTime++
 }
 drawButtons.forEach(button=>button.addEventListener('click',()=>{
  if(dip || complete)return
  const [drop,hold]=draws[button.dataset.draw]
  const detected=drop>=1, time=format(minutes())
  dip={drop,hold,detected,time,age:0}
  if(detected){
   ready=false
   restarts++
   say('Restart. Water was used at '+time+'.')
  }else{
   say('Too small to trigger an alert. Small draws like this hide much less lead.')
  }
  if(motion.matches){
   samples.splice(65,20,...Array(20).fill(56-drop))
   if(detected)peak={sample:sampleTime-22,pressure:56-drop,time}
  }
  render()
 }))
 $('innovation-reset').addEventListener('click',reset)
 fill.addEventListener('click',()=>{
  if(!ready || complete)return
  complete=true
  record.hidden=false
  record.textContent=`Kit ID VX-0042 · Hours watched: ${format(Math.floor(watched*360/12000))} · Restarts: ${restarts} · Status: Complete`
  say('Complete.')
  render()
  record.tabIndex=-1
  record.focus()
 })

 function tickDemo(delta){
  if(complete)return
  watched+=delta
  if(!dip?.detected && !ready)elapsed=Math.min(12000,elapsed+delta)
  let pressure=56
  if(dip){
   dip.age+=delta
   const pulse=Math.max(0,Math.min(dip.age/150,1,1-(dip.age-150-dip.hold)/450))
   pressure-=dip.drop*pulse*pulse*(3-2*pulse)
   if(dip.age>=dip.hold+600){
    if(dip.detected){elapsed=0;say('Counting. No water use detected.')}
    else if(ready)say('Ready. Take your sample.')
    dip=null
   }
  }
  graphTime+=delta
  if(graphTime>=60 && !motion.matches){
   graphTime%=60
   addSample(pressure+(Math.random()-.5)*.3)
   if(dip?.detected && pressure<=56-dip.drop+.01 && peak?.event!==dip){
    peak={event:dip,sample:sampleTime,pressure,time:dip.time}
   }
  }
  if(!ready && !dip?.detected && elapsed>=12000){
   ready=true
   say('Ready. Take your sample.')
  }
  render()
 }
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(target===demo)demoVisible=isIntersecting
   else {clipVisible=isIntersecting;updatePlayback()}
  }
 })
 observer.observe(demo)
 observer.observe(clip || video)
 let previous=performance.now()
 function tick(now){
  const delta=Math.min(100,now-previous)
  previous=now
  if(demoVisible)tickDemo(delta)
  if(clip && clipVisible && playing){
   clipTime=(clipTime+delta)%10000
   const stage=clipTime<2200?0:clipTime<4400?1:clipTime<5900?2:3
   if(clip.dataset.stage!==String(stage))showStage(stage)
  }
  requestAnimationFrame(tick)
 }
 reset()
 requestAnimationFrame(tick)
})()
