import { planFigures } from "./plan-figures.mjs"
import { businessOverview, businessSections } from "./business.mjs"
import { cadRender, cadPair, cadAlternate } from "./cad-renders.mjs"
import { pressurePath, electronics, sampler, sampleLink, trialSetup } from "./technical.mjs"
import { illustration } from "./illustrations.mjs"
import {panel as figure} from "./evidence.mjs"
export const mark='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 38"><path fill="#244DB5" d="M0 1h11l10 17-5.5 9zM33 1h11L22 38l-5-9z"/></svg>'
const groups={
 Project:['problem','solution','innovation','faq'],
 Testing:['engineering','validation','sources'],
 Deployment:['engagement','business','impact','roadmap']
}
const names={home:'Overview',problem:'The Problem',solution:'How it works',innovation:'Innovation',engineering:'Engineering',validation:'Testing & validation',engagement:'Stakeholder engagement',sources:'References',faq:'FAQ',business:'Business model',impact:'Impact & sustainability',roadmap:'Roadmap',team:'Team',demo:'Sample simulator'}
const link=(id,title=names[id],cls='')=>`<a class="${cls}" href="#${id}">${title}</a>`
export const nav=`<header><div class="wrap">
<a class="brand" href="#home"><img width="40" height="36" src="assets/mark.svg" alt="">Verax</a>
<nav id="nav" aria-label="Main">${link('home')}${Object.entries(groups).map(([label,ids])=>`<details><summary>${label}</summary><div>${ids.map(id=>link(id)).join('')}</div></details>`).join('')}${link('team')}</nav>
${link('demo','Try simulation <span aria-hidden="true"><svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 15L15 3M4 3h11v11"/></svg></span>','outline')}<button id="menu" aria-expanded="false" aria-controls="nav">Menu</button></div></header>`
const refs=[
 ['EPA · Lead in drinking water','Exposure, plumbing and children’s health','https://www.epa.gov/lead/lead-drinking-water'],
 ['40 CFR § 141.86 · Tap monitoring','Subsections (b), (c), (d) and (f) cover collection, schedules and invalidation','https://www.law.cornell.edu/cfr/text/40/141.86'],
 ['California State Water Board · LCRI','Federal compliance date and California rulemaking','https://waterboards.ca.gov/lead-copper-rule/ca-lcri-regs.html'],
 ['Profile sampling to characterize particulate lead risks in potable water','Environmental Science & Technology, 2014 · sequential sampling','https://pubmed.ncbi.nlm.nih.gov/24865841/'],
 ['HydroSense · University of Washington','Froehlich et al., 2009 · pressure sensing at a single point','https://ubicomplab.cs.washington.edu/pdfs/hydrosense.pdf'],
 ['Flume · Water monitor','Manufacturer description of meter monitoring','https://flumewater.com/product/'],
 ['Moen · Flo','Manufacturer description of leak monitoring and shutoff','https://shop.moen.com/products/900-001'],
 ['EPA · Lead Exposure Assessment Device','Faucet exposure sampling','https://www.epa.gov/system/files/documents/2023-08/Lead%20Exposure%20Assessment%20Device%20AUG%202022.pdf'],
 ...[8457908,9939299,11493371].map(n=>['US '+n+' B2','Sensing events affecting liquid flow in a liquid distribution system','https://patents.google.com/patent/US'+n+'B2/en']),
 ['EPA · Economic analysis of the final LCRI','2024 · system counts and monitoring assumptions, exhibits 3-2, 3-10, 3-39 and 3-40','https://www.epa.gov/system/files/documents/2024-10/508_lcri_final_ea_10-21-2024.pdf'],
 ['Team Verax · Design and validation plan','Innovation Brief V3.1, December 2026. Proposed architecture, experiments and targets are team work in progress.'],
 ['Team Verax · Commercial model','December 2026 planning estimates. See the market scenarios and cost assumptions in our business model.'],
 ['Conrad Challenge · 2026–2027 Student Guide','Website requirements and scoring, pp. 12–13','https://conrad.spacecenter.org/wp-content/uploads/2026/08/2026-2027-Conrad-Challenge-Student-Guide-Official.pdf']
]
const cite=(...ids)=>ids.map(n=>` <sup><a href="#sources-ref-${n}" aria-label="Reference ${n}">[${n}]</a></sup>`).join('')
const label=t=>`<div class="label">${t}</div>`
const action=(id,t)=>link(id,t+' <span>→</span>','action')
const table=(heads,...rows)=>`<div class="scroll"><table><thead><tr>${heads.map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(([h,...r])=>'<tr><th scope="row">'+h+'</th>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
const contents=(id,sections)=>`<nav class="contents" aria-label="On this page"><h2>On this page</h2><ol>
${sections.map(([h],i)=>`<li>${link(id+'-'+i,h)}</li>`).join('')}</ol></nav>`
const illustrationSection={problem:2,solution:-1,engineering:-1,innovation:-1,engagement:0,business:2,impact:2,roadmap:2,team:0,faq:3}
const technicalSections={
 engineering:{
  0:cadRender('section-labeled')+cadAlternate('section','See the unlabeled section')+pressurePath,
  1:cadRender('exploded-labeled')+cadAlternate('exploded','See the unlabeled exploded view')+electronics,
  4:cadPair('top','side')
 },
 solution:{0:cadPair('front','back'),1:cadRender('spigot')+cadRender('states'),3:sampler},
 business:{2:cadRender('kit')},
 innovation:{1:sampleLink},
 validation:{0:trialSetup}
}
const sectionArt=(id,index)=>technicalSections[id]?.[index] ?? (
 id!=='home' && index===(illustrationSection[id] ?? 1) ? illustration(id,1,'reading-art') : ''
)
const chapter=(id,sections,next)=>`<div class="wrap body"><div class="reading">
${sections.map(([h,c],i)=>`<section id="${id}-${i}"><h2>${h}</h2><div class="section-content">${c}${planFigures(id,h)}${sectionArt(id,i)}</div></section>`).join('')}
${next?`<div class="chapter-next">${action(next,'Next · '+names[next])}</div>`:''}</div></div>`
const videoIds=['qFbyP5zd8VU','EWrx_7wa5bg','BSZM3HeR4yk']
const projectVideos=`<div class="video-grid">
${videoIds.map((id,index)=>`<div class="video-card">
<div class="video-frame"><iframe title="Verax video ${index+1}" src="https://www.youtube-nocookie.com/embed/${id}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
<a href="https://youtu.be/${id}">Watch video ${index+1} on YouTube</a>
</div>`).join('')}
</div>`
const additionalSections={
 problem:[
  ['Why utilities sample at the tap',`<p>Lead can enter water after it leaves the treatment plant. Sampling at the kitchen tap allows a utility to account for the service line and plumbing between the distribution system and the resident.${cite(1,4)}</p>`],
  ['What 10 ppb means',`<p>The Lead and Copper Rule Improvements lower the action level to 10 parts per billion under the new implementation timeline. This is a threshold that triggers regulatory requirements for a water system, not a threshold for safe lead exposure.${cite(1,2,3)}</p>`]
 ],
 solution:[
  ['What goes in the record',`<p>Every record is designed around a kit ID and logger ID. It includes the monitoring window, baseline pressure, potential events and missing readings. V2 extends this record to the order, time and measured volume of each bottle.</p>
  ${table(['Record status','What it means'],['No detected interruption','The recorder covered the monitoring window and found no event.'],['Review pressure','A pressure change is worth checking against the collection record.'],['Incomplete','Missing readings or another recording issue prevent a full assessment.'])}`],
  ['The plan for five bottles',`<p>Once the resident opens the faucet, the platform moves each bottle into position. The load cells subtract the empty bottle’s mass to estimate how much water has entered. Our initial target is within 2% of one liter. We will also measure water lost during each transition and confirm bottle identification.${cite(13)}</p>`],
  ['Verax videos',projectVideos]
 ],
 engineering:[
  ['Preliminary hardware specifications',`<p>The following specifications guide our first electronic prototype. Sampling frequency and record transfer will be finalized through testing.${cite(13)}</p>
  ${table(['Part or requirement','Proposed design'],['Faucet connection','3/4-inch female garden hose thread'],['Sensor range','0–100 psi'],['Power and endurance','Battery, with an engineering target of at least eight hours'],['Time and storage','Real-time clock and local storage'],['Interface','Activation button, LED, and unique device and session IDs'])}`],
  ['How pressure becomes a flag',`<ol><li>Estimate normal pressure and its spread during a quiet period.</li><li>Reduce measurement noise while keeping brief changes visible.</li><li>Compare the size, onset, duration, and recovery of each change with that home’s baseline.</li><li>Record events and gaps with timestamps for a utility reviewer.</li></ol><p>Both household water use and changes in supply pressure can affect a gauge. Independent event logs will help us determine which patterns consistently correspond to water use across homes.</p>`]
 ],
 validation:[
  ['Planned gauge trials',`<p>The gauge study starts with a ten-minute baseline. For each trial, we plan to log the starting and lowest pressure and check whether the activity produced a change we can distinguish. The counts below are planned repetitions.</p>
  ${table(['Fixture or activity','Planned trials'],['Toilet flush','5'],['Kitchen faucet, fully open','5'],['Bathroom faucet, low flow','5'],['Shower','3'],['Refrigerator dispenser or equivalent','3'],['Total','21'])}`],
  ['Testing the collected sample',`<p>For V2, we plan to measure the water lost during bottle changes, compare volume estimates against a calibrated reference, and check timestamps against video. A lab comparison would help us find out whether the collection method changes the sample itself.${cite(13)}</p>`]
 ],
 engagement:[
  ['How we’ll report the audit',`<p>For each form, we’ll keep the source and publication details alongside the instructions we coded. We’ll report how many forms ask for six hours, record start and end times, rely on resident certification, or describe an independent check. We’ll publish the number of completed reviews and how often reviewers agreed.</p>`]
 ],
 business:[
  ['Alternatives a utility can use',`<p>Utilities can already use mail-out kits, staff visits or existing household monitoring data. Verax brings a reusable pressure logger and a sample-specific record into that established process. Our pilot will compare its usefulness and cost with the alternatives.</p>`]
 ],
 sources:[
  ['What’s ready to share',`<p>Our simulator demonstrates the intended record interface. Equipment drawings show the design, and our experimental protocols and financial model guide the next stages of development. We will publish measured results with methods, sample counts and sources as they become available.</p>`]
 ]
}
const bannerLine=' <div class="banner-line" aria-hidden="true"><span></span><img src="assets/mark.svg" width="44" height="38" alt=""></div>'
const coverArt={innovation:cadRender("desk","cover-art"),solution:cadRender("hero","cover-art"),demo:cadRender("night","cover-art")}
const page=(id,lead,sections,next)=>{
 const allSections=[...sections,...(additionalSections[id] ?? [])]
 return `<article id="${id}" class="wiki-chapter" hidden>
<div class="chapter-rail">${contents(id,allSections)}</div>
<div class="chapter-main">
<div class="chapter-banner intro">

<div class="wrap banner-inner"><div class="banner-copy">
<h1>${names[id]}</h1>${bannerLine}<p>${lead}</p>
</div>${coverArt[id] ?? illustration(id,0,'cover-art')}</div>
</div>
${chapter(id,allSections,next)}</div></article>`
}
const productStory=`<div class="product-story">
${illustration('home',1,'product-drawing')}
<div class="product-stages">
${[['solution','Attach it','The closed sensor connects to a compatible outdoor faucet.'],
['engineering','Record the night','The logger records pressure and time during the sampling window.'],
['demo','Review the record','The utility can match the trace and any gaps to the kit ID.']].map(([id,title,description])=>link(id,`<strong>${title}</strong><span>${description}</span>`)).join('')}
</div></div>`
const teamProfiles=[
 ['Zaid Anees','zaid-anees','Research & writing','Zaid develops the scientific rationale, reviews lead sampling forms, and brings the team’s findings into the Innovation Brief.'],
 ['Pratheek Danam','pratheek-danam','Business & website','Pratheek works on the market estimates and cost model, plans the website, and helps write the presentation script.'],
 ['Ismail Churaev','ismail-churaev','Testing & utility research','Ismail works on the pressure gauge studies, explores what utilities need from the logger, and helps review sampling forms.'],
 ['Anish Madishetty','anish-madishetty','CAD & animation','Anish develops the CAD illustrations and creates animations and videos that explain how Verax is designed to work.']
]
const teamGrid=`<ul class="team-grid" role="list">
${teamProfiles.map(([name,portrait,role,bio])=>`<li class="team-profile">
<div class="team-profile-heading"><h3>${name}</h3><p>${role}</p></div>
<div class="team-profile-body">
<img class="team-profile-photo" src="assets/team-${portrait}.webp" loading="lazy" alt="">
<p>${bio}</p>
</div></li>`).join('')}
</ul>`
export const pages=`
<article id="home">
<div class="chapter-banner hero">
<div class="wrap banner-inner"><div class="banner-copy">
<h1>Verax</h1>${bannerLine}
<p>A lab can tell a utility how much lead is in a bottle of water. Verax gives the utility a record of what happened before that bottle was filled. Our reusable logger monitors water pressure at an outdoor faucet during the hours leading up to residential lead sampling.</p>
<div class="actions">${action('solution','See how it works')}${link('demo','<b>▷</b> Run simulation','play')}</div>
</div>
<figure class="hero-render">
<img src="assets/logger-drawing.webp" width="1536" height="1024" fetchpriority="high" alt="Illustrated Verax pressure logger connected to an outdoor faucet">
<span class="hero-indicator" aria-hidden="true"></span>
</figure>
</div></div>
${chapter('home',[
['Water use before sampling',`<div class="home-columns"><div>${illustration('home',0,'night-art')}<p>Imagine a resident who plans to collect a sample at six in the morning. They stop using water the night before, but someone else in the house flushes a toilet at three. The resident might never know. By morning, some of the water in the plumbing may have moved. The laboratory can still measure the lead in the bottle, but it cannot reconstruct the night from that result alone.${cite(2)}</p>${link('problem','Why stagnation matters →','more')}</div>
<div class="tracebox">${label('Illustrative pressure trace')}<div id="mini"></div><p>A change in pressure gives the utility a specific time to investigate. The reading alone does not identify the pipe or fixture involved.</p></div></div>`],
['A pressure record for each sample',`<p>We designed V1 to fit into the sampling process utilities already use. Residents fill the same bottles, and Verax adds a timestamped pressure record to the kit ID.</p>
${productStory}${link('solution-6','Watch the videos','more')}`],
['Reusing the logger',`<p>A utility does not need a separate Verax logger for every home it samples. Once a resident returns the device, it can be prepared for another household. Sending it alongside the existing bottles also gives us a way to reduce distribution costs.</p>${link('business','Explore the economics →','more')} &nbsp; ${link('impact','What we’ll measure →','more')}`]
])}
<section class="project-map wrap" aria-labelledby="project-map-title">
<h2 id="project-map-title">Explore the project</h2>
<div class="project-links">
${[['problem','Why the timing of a lead sample matters.'],['engineering','Inside the logger, from sensor to firmware.'],['validation','How we plan to check what the logger can detect.'],['business','What it could cost a utility to run.'],['demo','Explore three fictional nights.'],['team','Meet the students building Verax.']].map(([id,description])=>link(id,`<strong>${names[id]}</strong><span>${description}</span><span aria-hidden="true">↗</span>`)).join('')}
</div></section></article>
`+
page('problem',`Two bottles filled from the same faucet can contain different concentrations of lead. To understand why, we need to consider where the water was sitting before it reached the tap.${cite(4)}`,[
['How lead enters tap water',`<p>Lead can enter water through service lines, solder and fixtures. This is particularly concerning for children, whose nervous systems are still developing. Exposure can affect learning, behavior and development.${cite(1)}</p><p>As water sits in a pipe, lead can dissolve into it. Small particles containing lead can also break away from plumbing materials. Opening a faucet changes which water reaches the tap. The effect on lead concentration depends on the plumbing, flow and location of the lead source.${cite(1,4)}</p>`],
['Why six hours?',`<p>The residential sampling protocol we are studying requires water to remain stagnant for at least six hours. It is fairly easy to remember when you last used a faucet. Keeping track of when everyone else in your house used water is a different matter.</p><details class="section-more"><summary>Keep reading</summary><p>Sampling forms document what residents report. Verax adds a separate observation: a record of pressure throughout the night. That record helps identify possible interruptions, although it cannot establish movement through every individual pipe.${cite(2,5)}</p></details>`],
['Which bottles get tested',`<p>Under the federal Lead and Copper Rule Improvements, the general compliance date is November 1, 2027. At applicable Tier 1 and Tier 2 sites served by lead service lines, residents collect five consecutive one-liter bottles without flushing first, keeping the flow constant. The first and fifth liters are analyzed for lead.${cite(2,3)}</p>
<div class="bottles">${[1,2,3,4,5].map(n=>`<div class="${n===1||n===5?'test':''}">${n} L</div>`).join('')}</div><p>The first liter captures water closer to the tap, while the fifth can draw water from farther upstream. Since pipe lengths and diameters differ between homes, the fifth liter alone cannot pinpoint the source of lead.${cite(4)}</p><p>Residents should follow their utility’s current sampling instructions. Verax provides evidence for review; sample invalidation remains subject to the state’s authority and the conditions in § 141.86(f).${cite(2)}</p>`]
],'solution')+
page('solution',`One of our first design decisions was to keep the logger away from the kitchen sample stream. Residents can continue filling the laboratory’s bottles directly from the tap while Verax records pressure elsewhere in the home.${cite(13)}`,[
['Explore the logger',`<p>Select a part to follow the reading from the sensor to the sample record.</p>
<div class="diagram"><svg viewBox="0 0 620 260" role="img" aria-label="Concept schematic from threaded adapter through pressure sensor and controller to timestamped record">
<g stroke="var(--cobalt)" stroke-width="2" fill="var(--canvas)"><path d="M38 110h60v40H38zM50 98h33v64H50z"/><path d="M98 130H550" stroke-dasharray="5 6"/>
<rect x="125" y="36" width="347" height="188" rx="15" fill="none" stroke="var(--muted)"/>
<g id="part0"><path d="M146 112h24V94h57v72h-57v-18h-24z"/><path d="M186 101v58m10-58v58"/></g>
<g id="part1"><rect x="278" y="69" width="147" height="122" rx="6"/><path d="M300 93h56v56h-56zM356 110h43m-43 13h43m-43 13h43m-94 29h92"/></g>
<g id="part2"><path d="M509 72h50l27 27v88h-77zM559 72v27h27M525 122h44m-44 16h44m-44 16h31"/></g></g>
<g fill="var(--ink)" font-size="18" text-anchor="middle"><text x="190" y="61">01</text><text x="350" y="61">02</text><text x="548" y="61">03</text></g></svg>
<div class="choices" id="parts"><button>01 Sensor</button><button>02 Controller</button><button>03 Record</button></div><p aria-live="polite" id="explain"></p></div>`],
['Setting up the logger',`<p>Before distribution, the utility pairs a logger with a sampling kit ID. The resident attaches the device to a compatible outdoor spigot. A closed chamber transfers pressure to the sensor without continuously drawing water. We begin with a short baseline to establish how pressure normally behaves at that home.</p><p>The controller stores each reading with its time. Our detection method examines how large a pressure change is, how quickly it occurs and how long it lasts. Missing readings are recorded separately so that a loss of power cannot be mistaken for an uninterrupted night.</p>`],
['Collection and return',`<p>In V1, residents collect water using their utility’s instructions and document the collection time. The laboratory receives the bottles as usual. Utility staff can then match the kit ID and collection time to the overnight pressure record.</p><p>We plan to use digital signatures so staff can detect changes to a finished record. This complements existing chain-of-custody documentation, which still accounts for who collected and handled the bottles. After return, each logger is inspected, cleaned, checked against a reference and recharged.</p>${action('demo','Open a sample record')}`],
['A future sampler',`<p>For V2, we decided to move the bottles instead of redirecting the water. A motorized platform positions five bottles under a running faucet, and load cells measure the mass collected in each. This keeps additional tubing and valves out of the sample stream. Our next mechanical challenge is maintaining continuous collection while the bottles switch. We will measure spill and carryover before validating the sequence. V2 is a separate development stage.${cite(2,13)}</p>`]
],'engineering')+
page('demo','Explore three possible nights before a 6 a.m. collection. The pressure readings and sample IDs are simulated to demonstrate how Verax presents a record.',[
['Six hours at the spigot',`<div id="scenarios" class="choices"><button>Quiet night</button><button>Pressure drop</button><button>Data gap</button></div><div class="tracebox"><div id="plot"></div><label for="cursor">Inspect a reading</label><input type="range" id="cursor" min="0" max="360" value="180"><output id="reading" for="cursor"></output></div>`],
['Sample record',`<div class="record">${label('Simulation &nbsp; / &nbsp; VX-0042')}<div id="result" aria-live="polite"></div></div><p>This demonstration uses scripted events at one-minute display intervals. It illustrates the record interface, not measured algorithm performance or an authenticated sampling decision.${cite(2,13)}</p>`]
],'validation')+
page('engineering',`A toilet refill and a glass of water from the refrigerator are very different events. We designed our pressure monitoring system to investigate both, starting with how each changes pressure at the outdoor faucet.${cite(13)}`,[
['01 · Pressure path',`<p>Drawing water continuously would defeat the purpose of monitoring stagnation. We chose a closed connection instead. A hose-thread adapter connects the outdoor spigot to a pressure transducer, allowing us to measure pressure without sending water through the logger. Its wetted components still connect to the drinking water system.</p><p>Our candidate sensor covers 0–100 psi. We will evaluate its ability to resolve small changes, withstand pressure spikes and operate without leaks. Before residential deployment, we will also check the fittings, wetted materials and backflow requirements. Homes without a suitable connection will need an alternative.</p>`],
['02 · Electronics and firmware',`${table(['Candidate part','Why we chose it','Check before assembly'],['Analog sensor + ADS1115','Digitize small voltage changes.','Match input limits and supply rails.'],['ESP32 Feather V2','Buffer readings locally outdoors.','Measure power draw and storage with timestamps.'],['PCF8523 clock','Keep time during an outage.','Measure drift against a reference.'],['Battery + enclosure','Target eight hours without mains power.','Test seals, temperature, charging and strain relief.'])}
<p>Our enclosure design measures 100 × 68 × 36 mm. The next step is to confirm that the board, wiring, batteries and fittings fit together physically. We will choose a sampling rate by comparing short pressure events at different rates, balancing detection with storage and battery life.${cite(13,14)}</p>`],
['03 · Event detection',`<p>Two houses can have very different water pressures. A fixed threshold could work well in one and miss events in another. Our approach begins by measuring each home’s baseline and normal variation, then examining the magnitude, duration and slope of changes relative to that baseline.</p><p>The firmware will check timestamps, sensor range and continuity before grouping nearby changes into events. We will develop thresholds using one set of homes and test them on different homes without retuning them. This gives us a way to measure both missed events and false alarms.</p>`],
['04 · Sources of false flags',`${table(['Failure','Consequence','Proposed response'],['Supply fluctuation','Looks like a draw','Check quiet controls and reviewer notes.'],['Isolated branch','Missed water use','Confirm coupling with a test draw before the window.'],['Disconnect or clock reset','Unobserved interval','Mark coverage incomplete and retain partial data.'],['Kit mismatch','Wrong trace attached','Require matching IDs at activation and receipt.'])}<p>We are considering Bluetooth and a printed kit code for transferring records. Local retrieval after return would also allow residents without smartphones to participate. Our software design includes record signing, device identification and secure key management; these features must be implemented and tested before field use.</p>`]
],'validation')+
page('validation',`Our validation plan begins with a simple question: can we observe indoor water use from an outdoor faucet? From there, we will evaluate detection accuracy, overnight monitoring and the usefulness of the resulting record.${cite(13)}`,[
['Gauge study',`<p>We begin with a mechanical pressure gauge at an outdoor faucet and a ten-minute baseline with no intentional water use. We then activate five types of household fixtures and compare the pressure immediately before each draw with the lowest observed reading.</p><p>We include quiet intervals of comparable length and document other activity. A mechanical gauge may not capture brief pressure changes, which is why the gauge study is a first step toward electronic monitoring rather than a complete test of the algorithm.</p>${figure('bench','Gauge setup photo, trial counts and pressure drops by fixture (psi)')}`],
['Overnight validation',`<p>For overnight testing, we will compare the logger’s timestamps with an independently recorded household activity log. We will define a matching interval in advance, match each draw only once and count unmatched flags per monitored hour. Results will be separated by home and fixture, with incomplete sessions reported separately. Timed, observed draws provide controls for events a resident might forget to log.</p>
${table(['Measure','Design target','Observed'],['Continuous run','At least 8 hours','Pending'],['Matched draws / defined draws','At least 95% under controlled conditions','Pending'],['False alarms per hour','Set with utility staff','Pending'],['Complete records / attempts','Report all attempts','Pending'])}
${figure('trial','Observed trace, independently timed draws and detection rates with denominators')}`],
['Collection tests for V2',`<p>We will compare the collected mass with a calibrated reference at different flow rates and with different bottle shapes. Water lost during transitions will be measured separately, and video will help us verify the sequence and timing. Laboratory blanks and paired sample comparisons will address sample integrity.</p>`],
['Field readiness',`<p>Before a utility pilot, we want to establish two things: that the logger can distinguish small draws from ordinary pressure fluctuations in new homes, and that utility staff can interpret the record without unnecessary follow-up.</p>${figure('film','Prototype demonstration video with captions and transcript')}`]
],'engagement')+
page('innovation',`Existing water monitors can identify activity at three in the morning. Verax connects that observation to a specific lead sample, giving utility staff a record of the hours that matter for that collection.`,[
['Existing water monitors',`${table(['Approach','Evidence it provides','What we would add'],['Resident form or staff visit','A recollection of the night or a witness at collection.','An independent pressure history leading up to collection.'],['HydroSense'+cite(5),'Research on recognizing household use from pressure at one point.','A defined observation window and checks for missing readings.'],['Flume and Flo'+cite(6,7),'Meter monitoring or a plumbed monitor with shutoff for leaks.','A temporary device sent with a returnable kit.'],['EPA L.E.A.D.'+cite(8),'A faucet device for assessing exposure over time.','A record of conditions before a scheduled draw.'])}<p>Our comparison focuses on the purpose and design of each technology. We have not yet conducted a head-to-head accuracy study. Existing meter data may also be useful where a utility can associate sufficiently detailed readings with a sample.</p>`],
['Matching pressure data to a sample',`<p>The logger records pressure and monitoring times, including any gaps. The resident documents the collection time, and the utility files the record under the kit ID carried by the laboratory bottles. This is how we connect the overnight monitoring window to an individual sample.</p>`],
['Prior art and protection',`<p>We did not invent pressure-based water-use monitoring. Three University of Washington patents describe sensing events in liquid distribution systems. Our innovation focuses on adapting this technology to residential lead sampling, including temporary deployment, a defined stagnation window and sample-linked records. The patent review identifies relevant overlap; it is not a freedom-to-operate determination.${cite(9,10,11)}</p><p>We are prioritizing engineering and field validation over filing a patent. Our longer-term advantage will come from the calibration methods, labeled pressure datasets and utility workflows we develop. We plan to protect original software through copyright, keep proprietary calibration details confidential and obtain a claims review before scaling.</p>`]
],'business')+
page('engagement',`Three groups handle a residential sampling kit: residents, utility staff and laboratory staff. Each sees a different part of the process. We want their feedback to guide both the logger and the information it records.`,[
['Review of 30 sampling forms',`<p>We designed an audit of 30 residential sampling forms to understand how utilities document stagnation. We will record requirements for timing, household water use, resident certification and independent checks. Two team members will independently review five of the same forms and compare their coding.${cite(13)}</p><p>The audit measures what utilities ask residents to document. Interviews and field studies will help us understand what happens in practice.</p>${figure('forms','Forms reviewed, sources, criteria and agreement between readers')}`],
['Interview questions',`${table(['Participant','Question for discovery','Decision at stake'],['Utility coordinator','When would a flag change a follow-up call?','Which events to show and when.'],['Resident or renter','Can you reach a spigot and return the kit?','Assisted setup or alternate participation.'],['Laboratory intake lead','Which ID survives relabeling?','Barcode matching and export format.'],['Plumbing specialist','Which connections isolate the pressure sensor?','Eligibility and safety checks.'])}
${figure('feedback','Interview and expert notes · consent, observation, design change and follow-up')}<p>Our decision to develop the logger before the sampler came from our own design review. It lets us test the monitoring system while we work on the mechanics of bottle collection. Interview findings and resulting design changes will be added here as they become available.</p>`]
],'impact')+
page('business',`Our business model is built around reuse. We plan to charge water utilities $45 per household sampling event for access to a logger and its digital pressure record. Laboratory analysis remains a separate service.${cite(14)}`,[
['Utility customers',`${businessOverview}<p>Utility staff already match returned kits to homes, review collection notes and follow up on unusual results. We will begin with Southern California utilities that distribute residential sampling kits. Our goal is to give their staff a more useful record without requiring a new collection process.</p><p>The value of Verax extends beyond repeat sampling. A utility can use the record to investigate collection conditions and direct follow-up to specific events. If repeating a collection costs $100, avoiding 45 repeats per 100 deployments would cover the lease through repeat savings alone. Our pilots will measure staff time and other benefits as well, rather than assume this level of savings.</p>`],
['Sampling round size',`<p>We sized our market by estimating the number of household sampling events, not the size of the entire water industry. Our model uses EPA system counts, population, service line status, homes per round and monitoring frequency. A household counts once even when two bottles are analyzed. The estimates use earlier inventory data and assume eligible events can use a logger.${cite(2,12,14)}</p>
${table(['Market scenario','Events per year','At $45 per event'],['US first year · TAM','≈450,000','≈$20.25M'],['US reduced triennial monitoring scenario','≈170,000','≈$7.65M'],['Initial-year segment · SAM','≈180,000','≈$8.1M'],['Year three goal · SOM','1,800','$81,000'])}<p>Our initial target includes about 1,400 systems serving more than 10,000 people with known lead service lines, modeled at two rounds per year. This SAM belongs to the initial-year market scenario; the reduced triennial scenario uses a different schedule. Our third-year goal is equivalent to 15 utilities sampling 60 homes twice each, or 1% of the initial segment. These are sales targets, not contracted orders.</p>`],
['Cost calculator',`<p>Shipping Verax alongside the bottles is central to our business model. Compare the estimated total cost of a bundled deployment with a separate shipment using the calculator below.</p>
<div class="calc"><div class="choices" id="shipping"><button>With bottles</button><button>Separate shipment</button></div>
<label for="volume">Annual sampling events</label><input type="range" min="0" max="4000" step="50" id="volume" value="1800">
<label for="price">Lease per event</label><input type="range" min="39" max="55" value="45" id="price">
<output id="totals" aria-live="polite"></output></div>
<p>At 1,800 bundled events, every additional dollar of cost reduces annual contribution by $1,800. Contribution pays for fixed operating expenses. With illustrative annual overhead of $30,000, we would need 1,112 bundled events or 3,000 separate shipments to break even at $45 per event.</p>`],
['Estimated cost per logger',`${table(['Pilot components','Estimated cost'],['Pressure sensor and adapter','$80.95'],['Controller and converter','$34.90'],['Clock, cell, boost supply and battery','$24.80'],['Case, seal and hardware','$15.45'],['One logger, parts only','$156.10'])}
<p>Our standalone cost model includes $17 in round-trip freight, $3.33 for ten minutes of handling at $20 per hour, $7.81 for a 5% equipment loss allowance, $3.90 for wear over 40 uses and about $3 for labels, seals, battery wear and support. These sum to approximately $35. Bundling removes the assumed $17 in additional freight, bringing the estimate to $18. Package weights and return rates will help us refine these figures.${cite(14)}</p><p>As production increases, we plan to evaluate a molded enclosure and lower-cost sensor against the same pressure reference. Supplier quotes will establish assembly, tooling, certification, rejected-unit and servicing costs.</p>${figure('cost','Supplier quotes, assembly yield, measured lifetime and final per-use costs')}`],
['Funding and distribution',`<p>We have divided our $85,000 V1 funding target into three stages. The first $3,300 supports six loggers, household tests and IP advice. The next $14,300 supports a 30-logger pilot covering 120 events. The final $67,000 supports a larger build, tooling and certification. Together these stages total $84,600 before rounding.${cite(14)}</p><details class="section-more"><summary>Keep reading</summary><p>We plan to begin with student innovation grants and work toward a paid utility pilot. Once we establish reliable returns, detection performance and staff adoption, we can approach environmental laboratories about distributing Verax with their existing kits. These are prospective funding and distribution channels.</p></details>`]
,...businessSections(table)],'roadmap')+
page('impact',`Not every resident has access to an outdoor faucet. A product designed only for homes with accessible spigots could exclude households that utilities need to sample. Accessibility is therefore part of our engineering and deployment plan.`,[
['Participation',`<p>Renters may lack access to a spigot, and shared plumbing can introduce pressure events from other apartments. We plan to track site eligibility, offer utility-assisted setup, translated paper instructions and a phone-free return option. Conventional sampling remains available for incompatible homes.</p>`],
['Public health and privacy',`<p>A pressure record gives staff additional context when reviewing a laboratory result. It does not establish whether water is safe. A flagged record must never be used to dismiss a high lead result or blame a resident.${cite(1,2)}</p><details class="section-more"><summary>Keep reading</summary><p>Because pressure events can reveal household routines, we plan to use kit IDs instead of names, keep the address key with the utility and limit access and retention. We will agree on these protections before residential studies.</p></details>`],
['What we’ll measure',`<p>We will compare Verax-assisted and conventional kits on completion rates, follow-up calls, review time, repeat visits and resident effort. False flags will be reported by housing type so that improvements in one group do not hide problems in another.</p><p>Our environmental assessment will count packaging, shipping trips, replacement seals, charging and failed electronics per usable record. We plan to inspect returned fittings, replace worn parts and recycle batteries and boards appropriately. Device lifetime is central to determining the environmental benefit of reuse.</p>`]
],'roadmap')+
page('roadmap',`Our current work establishes the design and demonstrates the record interface with simulated data. The next stages move from pressure measurements to a functional prototype, household testing and utility deployment.`,[
['01 · Prototype',`<p>We will compare gauge readings with electronic measurements, calibrate six units against a reference and test eight-hour runs. Leak, fitting and battery tests will guide enclosure improvements.</p>`],
['02 · Household trials',`<p>We plan to begin with three consenting households after safety review. Independent event logs and quiet intervals will guide detector development. Additional homes will provide a separate test before a utility pilot.</p>`],
['03 · Utility pilot',`<p>Our first utility pilot is designed around 120 sampling events. We will agree on consent, compatibility, data access and review procedures with a participating utility, then compare Verax with its current workflow. Official sampling decisions remain independent of the experiment.</p>`],
['04 · Manufacturing',`<p>Before manufacturing, we will work with specialists on materials, backflow, electrical, shipping and local requirements. Production fixtures, lot tracking and equipment recovery will help us establish a repeatable process and measured cost per usable record.</p>`],
['05 · Automated collection',`<p>V2 development focuses on the transition between bottles. We will measure spill, volume accuracy and sample quality to establish whether the platform can collect five consecutive liters reliably.</p>`]
],'team')+
page('team',`We are four students developing Verax for the 2026–2027 Conrad Water Challenge. Our project began with a question about the part of lead testing that takes place before the laboratory receives a sample.${cite(15)}`,[
['How the project started',`<p>Our original idea was to automate the collection of water samples. As we worked through the design, we realized that collecting exactly the right liter would still leave us with a question: what happened during the hours before the faucet was opened?</p><details class="section-more"><summary>Keep reading</summary><p>This led us to separate Verax into two generations. We chose to develop the pressure logger first and retain automated collection as V2. By doing so, we can establish the monitoring system independently of the mechanical challenges involved in switching bottles.</p></details>`],
['Meet the team',`${teamGrid}<p class="team-notes">Our research builds on published pressure-sensing studies, EPA guidance and the monitoring rules cited throughout this site.</p>`]
],'sources')+
page('faq','Common questions about the logger, the samples, and what the pressure readings can tell a utility.',[
 ['Does Verax detect lead?',`<p>No. The laboratory measures lead concentration. Verax records pressure conditions before collection and connects that information to the sample.</p>`],
 ['Will it detect every use of water?',`<p>Our validation studies will establish which events the logger can detect. Small draws, plumbing configuration and sensor sensitivity affect the pressure response.</p>`],
 ['Does it need Wi-Fi?',`<p>V1 is designed to store readings locally throughout monitoring, without continuous Wi-Fi. We are evaluating how to transfer the record afterward.</p>`],
 ['Can Verax invalidate a sample?',`<p>No. Utility staff can review the record alongside laboratory results and collection notes. Sample validity remains governed by the applicable regulatory process.${cite(2)}</p>`],
 ['What changes in V2?',`<p>V1 monitors pressure before collection. V2 adds a motorized platform that positions bottles under the running faucet, allowing water to flow directly into each bottle.</p>`],
 ['Can I buy one?',`<p>Verax is currently in development for the Conrad Challenge. Our next milestones are prototype validation and a utility pilot.</p>`]
],'sources')+
page('sources','Select a reference number anywhere on the site to find its source here. We’ve labeled our own estimates and test plans so you can tell where each claim comes from.',[
['Reference index',refs.map(([title,desc,url],i)=>`<div class="ref" id="sources-ref-${i+1}"><small>[${i+1}]</small><div>${url?`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} <span class="sr">(opens in new tab)</span></a>`:title}<br>${desc}</div></div>`).join('')],
['About this site',`<p>The website includes our design concepts, simulated pressure records and financial estimates. We identify these separately from measured results. ChatGPT assisted with research, writing, illustration, code and testing. The team is responsible for reviewing the final submission and validating its engineering and business assumptions.</p>`]
],'home')
