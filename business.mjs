const price=45
const bundledCost=18
const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
const dollars=value=>money.format(value)

const bars=(label,rows,format=dollars)=>`<figure class="business-chart" aria-label="${label}">
 <figcaption>${label}</figcaption>
 <ul role="list">${rows.map(([name,value])=>`<li><span>${name}</span><span class="business-bar" aria-hidden="true"><i style="--bar:${value/Math.max(...rows.map(row=>row[1]))*100}%"></i></span><strong>${format(value)}</strong></li>`).join('')}</ul>
 </figure>`
const field=(id,label,value,min,max,step=1)=>`<label for="${id}">${label}<input type="number" id="${id}" name="${id}" value="${value}" min="${min}" max="${max}" step="${step}" required></label>`
const model=(name,fields,caption)=>`<form class="calc business-model" data-model="${name}">
<div class="model-inputs">${fields.join('')}</div>
<output aria-live="polite"></output>
<button type="reset" class="outline">Reset assumptions</button>
<p>${caption}</p>
</form>`
const scenarios=[
 ['Low adoption',100,350,900],
 ['Base case',250,800,1800],
 ['High adoption',500,1500,3500]
]
const funding=[
 ['Hardware engineering',25000,'Functional logger'],
 ['Software development',15000,'Detection and sample-record software'],
 ['Testing and validation',15000,'Multi-household performance data'],
 ['Pilot deployments',12000,'Usability, recovery, and utility feedback'],
 ['Operations and compliance',10000,'Manufacturing and maintenance procedures'],
 ['Contingency',8000,'Unplanned development costs']
]

export const calculators = {
 'break-even': model('break-even',[
 field('break-price','Price per event ($)',price,0,10000,.01),
 field('break-cost','Variable cost per event ($)',bundledCost,0,10000,.01),
 field('break-fixed','Annual fixed expenses ($)',29500,0,10000000),
 field('break-volume','Annual events',1800,0,1000000)
 ],'The $29,500 default is an illustrative assumption inferred from an earlier break-even estimate. It is not an approved budget.'),
 'roi': model('roi',[
 field('roi-volume','Annual events',1000,0,1000000),
 field('roi-rate','Avoidable repeat rate (%)',15,0,100,.1),
 field('roi-repeat','Cost of one repeat ($)',150,0,10000,.01),
 field('roi-prevent','Avoidable repeats prevented (%)',70,0,100,.1),
 field('roi-other','Other annual benefits ($)',0,0,10000000),
 field('roi-lease','Verax lease per event ($)',price,0,10000,.01)
 ],'All savings inputs are hypothetical. Count other benefits only if a pilot measures them without double-counting repeat savings.'),
 'fleet': model('fleet',[
 field('fleet-volume','Annual events',1800,0,1000000),
 field('fleet-cycle','Days per deployment and return',10,1,365),
 field('fleet-use','Fleet utilization (%)',75,1,100,.1),
 field('fleet-unit','Component cost per logger ($)',156,0,10000,.01)
 ],'The calculator uses the notes’ rounded $156 parts estimate and assumes evenly distributed demand. Seasonal peaks, failed devices, and spares could require a larger fleet.'),
}

export const businessCharts = {
 revenue: bars('Year 3 annual revenue by adoption scenario',scenarios.map(([name,,,events])=>[name,events*price])),
 funding: bars('Proposed funding by purpose',funding.map(([name,value])=>[name,value])),
}
