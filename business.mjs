const price=45
const bundledCost=18
const initialFunding=85000
const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
const dollars=value=>money.format(value)
const count=value=>value.toLocaleString('en-US')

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

export const businessOverview=`<dl class="business-overview">
 <div><dt>Proposed lease per event</dt><dd>${dollars(price)}</dd></div>
 <div><dt>First-year US market estimate</dt><dd>$20.25M</dd></div>
 <div><dt>Modeled bundled contribution margin</dt><dd>60%</dd></div>
 <div><dt>Rounded funding target</dt><dd>${dollars(initialFunding)}</dd></div>
 </dl>`

export function businessSections(table){
 const base=scenarios[1].slice(1)
 return [
 ['Customers and buyer discovery',`
 <p>Southern California is our starting market. We will focus on utilities that already mail kits, serve homes with lead service lines and have staff who can review monitoring records. Laboratories and kit distributors offer a way to reach more utilities. Smaller systems and state programs are later markets; our initial buyer is the utility, not the homeowner.</p>
 ${table(['Who','What they need','What to test'],['Water utility','Reliable collection information and manageable review time','Interview sampling staff about repeat collection costs and willingness to pay $45.'],['Residents','A simple setup and an accessible return process','Observe installation and recovery without staff help.'],['Labs and distributors','Traceable bottles and compatible shipping','Check kit IDs, packaging, and whether bundling adds freight.'],['Regulators and communities','Clear records and dependable monitoring','Document coverage and limits. Authorities retain responsibility for sampling decisions.'])}
 <p>Our forms audit, interviews and usability tests address different parts of the same business question. The audit examines existing documentation, interviews establish what staff need, and a pilot measures whether residents return devices and whether staff use the records.</p>`],
 ['Competition and positioning',`
 ${table(['Capability','Paper sampling kit','Household water monitor','Verax V1','Verax V2'],['Residential lead sampling','Yes','Not its primary use','Designed for the kit workflow','Designed for the kit workflow'],['Independent monitoring','Resident reports are typical','Varies by device','Proposed pressure record','Would build on V1'],['Sample-linked record','Varies by program','Not typical','Proposed kit ID match','Proposed kit ID and bottle sequence'],['Sequential collection','Manual','No','Manual','Proposed automated platform'])}
 <p>Conventional kits are inexpensive and familiar. Verax builds on that strength by adding a pressure record to the existing kit rather than replacing it. This is the distinction between our product and a general-purpose water monitor: we designed it for the sampling workflow.</p>`],
 ['Business model and market forces',`
 ${table(['Business model element','V1 plan'],['Customers and value','Utilities would lease a reusable logger and get an independent pressure record tied to the sampling kit.'],['Channels and relationships','Start with direct utility pilots and training. Test distribution with labs that already ship sampling kits.'],['Activities and resources','Build and calibrate loggers, maintain firmware and records, support staff, and manage returns.'],['Partners','Potential utility, laboratory, component, and manufacturing partners.'],['Revenue and costs','$45 per event, with possible recurring agreements. Main costs include parts, handling, freight, loss, and support.'])}
 <details class="section-more"><summary>SWOT, PESTLE, and Porter’s Five Forces</summary>
 ${table(['SWOT','What matters'],['Strengths','Spigot installation, reusable hardware, and a kit-linked record.'],['Weaknesses','Detection across homes and willingness to pay are unproven.'],['Opportunities','Updated monitoring requirements and existing kit distribution networks.'],['Threats','Slow procurement, substitutes, and limited budgets.'])}
 ${table(['PESTLE factor','What to track'],['Political','Lead service line replacement programs and infrastructure funding.'],['Economic','Utility budgets, recollection costs, and equipment prices.'],['Social','Resident accessibility and trust in the sampling process.'],['Technological','Sensor sensitivity, data continuity, and software integration.'],['Legal','Sampling rules, product liability, and data privacy.'],['Environmental','Reuse, packaging, shipping, and end-of-life electronics.'])}
 ${table(['Competitive force','How it affects Verax'],['Buyer power','Utilities can compare Verax with their current workflow and control procurement.'],['Supplier power','Sensor and enclosure costs depend on quotes and qualified alternatives.'],['New entrants','Standard components lower entry barriers. Validated field performance takes time.'],['Substitutes','Paper forms, staff collection, and existing meters may meet a utility’s needs.'],['Rivalry','Water-monitoring and sampling firms already serve some of the same buyers.'])}
 </details>`],
 ['Three-year financial scenarios',`
 <p>We modeled three adoption scenarios at ${dollars(price)} per event. The base case uses the bundled cost of ${dollars(bundledCost)} and shows contribution before fixed expenses. The scenarios describe potential sales, not existing contracts.</p>
 ${table(['Annual revenue scenario','Year 1','Year 2','Year 3'],...scenarios.map(([name,...events])=>[name,...events.map(n=>dollars(n*price))]))}
 ${bars('Year 3 annual revenue by adoption scenario',scenarios.map(([name,,,events])=>[name,events*price]))}
 ${table(['Base case','Year 1','Year 2','Year 3'],['Events',...base.map(count)],['Revenue',...base.map(n=>dollars(n*price))],['Variable expenses',...base.map(n=>dollars(n*bundledCost))],['Contribution before fixed expenses',...base.map(n=>dollars(n*(price-bundledCost)))],['Contribution margin',...base.map(()=> '60%')])}`],
 ['Break-even analysis',`<p>Use the calculator to explore how price, cost, sales volume and fixed expenses affect the number of sampling events we need to cover our operating costs.</p>
 ${model('break-even',[
 field('break-price','Price per event ($)',price,0,10000,.01),
 field('break-cost','Variable cost per event ($)',bundledCost,0,10000,.01),
 field('break-fixed','Annual fixed expenses ($)',29500,0,10000000),
 field('break-volume','Annual events',1800,0,1000000)
 ],'The $29,500 default is an illustrative assumption inferred from an earlier break-even estimate. It is not an approved budget.')}`],
 ['Utility return on investment',`<p>Verax gives staff more information about when to follow up. Some issues may be resolved before a sample is collected, while others may require additional investigation. The calculator illustrates the value a utility would need to recover its lease cost. Our initial scenario shows why targeted deployment and measuring staff time matter.</p>
 ${model('roi',[
 field('roi-volume','Annual events',1000,0,1000000),
 field('roi-rate','Avoidable repeat rate (%)',15,0,100,.1),
 field('roi-repeat','Cost of one repeat ($)',150,0,10000,.01),
 field('roi-prevent','Avoidable repeats prevented (%)',70,0,100,.1),
 field('roi-other','Other annual benefits ($)',0,0,10000000),
 field('roi-lease','Verax lease per event ($)',price,0,10000,.01)
 ],'All savings inputs are hypothetical. Count other benefits only if a pilot measures them without double-counting repeat savings.')}`],
 ['Circular operations and fleet size',`
 <p>Each logger travels with a sampling kit, records the monitoring window and returns for inspection. Staff match the kit ID, retrieve the record, clean the unit, check its calibration and prepare it for the next household. We will track returns and the number of deployments each device survives.</p>
 ${model('fleet',[
 field('fleet-volume','Annual events',1800,0,1000000),
 field('fleet-cycle','Days per deployment and return',10,1,365),
 field('fleet-use','Fleet utilization (%)',75,1,100,.1),
 field('fleet-unit','Component cost per logger ($)',156,0,10000,.01)
 ],'The calculator uses the notes’ rounded $156 parts estimate and assumes evenly distributed demand. Seasonal peaks, failed devices, and spares could require a larger fleet.')}`],
 ['Market entry and milestones',`
 ${table(['Proposed window','Work','What would justify proceeding'],['Months 0–3','Pressure trials, forms audit, and discovery','Demonstrate measurable pressure responses.'],['Months 3–6','Functional logger and timestamped records','Demonstrate continuous monitoring and readable records.'],['Months 6–12','Multi-household, durability, and usability testing','Meet predefined performance targets.'],['Months 12–18','Southern California utility pilots','Measure recovery, usability, staff value, and willingness to pay.'],['Months 18–24','Recurring agreements and lab distribution','Show repeatable operations and viable costs.'],['Months 24–36','V2 mechanical development','Validate sequential collection and sample integrity.'])}
 <p>The timing is a proposed sequence. Each stage depends on the prior milestone and available partners.</p>`],
 ['How we might use the funding',`
 <p>Our staged funding plan totals $84,600. The following $85,000 breakdown is an alternative way to group the same funding target by purpose. It is a planning allocation for team review, not an additional funding request.</p>
 ${bars('Proposed funding by purpose',funding.map(([name,value])=>[name,value]))}
 ${table(['Use','Proposed amount','Expected deliverable'],...funding.map(([name,value,outcome])=>[name,dollars(value),outcome]),['Total',dollars(initialFunding),'Subject to team review'])}`],
 ['Risks and impact measures',`
 ${table(['Risk','Response to test'],['Inconsistent detection','Calibrate by home and measure missed events and false flags.'],['Low willingness to pay','Test targeted use and record measured utility savings.'],['Slow procurement','Start with pilots and explore lab distribution.'],['Equipment loss and cost','Track returns and get supplier quotes before expanding.'],['Installation errors','Observe resident setup and make assisted routes available.'],['Record integrity','Test device identification and how reviewers can tell if records were changed.'],['V2 collection errors','Measure bottle volume and spill independently.'])}
 <p>We will measure complete records, independent resident setup, uses per device, return rates, packaging and shipping per event, and utility retention after pilots. These give us concrete ways to evaluate our contributions to health, clean water, infrastructure and responsible consumption.</p>`]
 ]
}
