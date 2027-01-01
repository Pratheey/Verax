(()=>{
 const detector=document.getElementById('research-detector')
 const detectorStatus=document.getElementById('detector-status')
 function toggle(group,selector,select){
  const buttons=[...group.querySelectorAll(selector)]
  buttons.forEach(button=>button.addEventListener('click',()=>{
   buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)))
   select(button.dataset)
  }))
 }
 toggle(detector,'[data-detector]',({detector:mode})=>{
  detector.dataset.mode=mode
  detectorStatus.textContent=mode==='test'
   ? 'The setup flush sets the alert level. The detector catches the sharp toilet flush and ignores the slow dip.'
   : 'The fixed alert is below the toilet flush. It misses the draw.'
 })

 const risks=[['3.5%','0.2%'],['6.8%','0.4%'],['10.0%','0.6%'],['13.2%','0.8%'],['16.1%','0.9%']]
 const without=document.getElementById('family-without'),withVerax=document.getElementById('family-with')
 toggle(document.getElementById('impact-family-risk'),'[data-household]',({household})=>{
  const [before,after]=risks[Number(household)]
  without.textContent=before
  withVerax.textContent=after
 })

 const cities=document.getElementById('impact-city-comparison')
 const cells=[...cities.querySelectorAll('.impact-city-grid span')]
 toggle(cities,'[data-city-count]',({cityCount})=>{
  cells.forEach((cell,index)=>{
   const missed=index<Number(cityCount)
   cell.classList.toggle('city-missed',missed)
   cell.textContent=missed?'·':''
  })
  document.getElementById('city-count').querySelector('strong').textContent=cityCount+' of 100 cities'
 })
})()
