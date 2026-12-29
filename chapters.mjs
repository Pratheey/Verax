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
  ['Why utilities sample at the tap',`<p>Water can leave a treatment plant with little lead and pick it up farther down the line. A sample from a kitchen tap tells the utility what reached that address, including the effect of the service line and the plumbing in the home.${cite(1,4)}</p>`],
  ['What 10 ppb means',`<p>The EPA’s Lead and Copper Rule Improvements lower the action level to 10 parts per billion under the new rule’s implementation timeline. The action level triggers requirements for a water system. It doesn’t mark a concentration at which lead exposure becomes safe.${cite(1,2,3)}</p>`]
 ],
 solution:[
  ['What goes in the record',`<p>A proposed record ties together the kit ID, logger ID, start and end times, baseline pressure, possible events, and gaps in the data. V2 would add the order, collection time, and measured volume of each bottle.</p>
  ${table(['Record status','What it means'],['No detected interruption','The recorder covered the monitoring window and found no event.'],['Review pressure','A pressure change is worth checking against the collection record.'],['Incomplete','Missing readings or another recording issue prevent a full assessment.'])}`],
  ['The plan for five bottles',`<p>In V2, the resident opens the faucet and a moving platform positions each bottle under the stream. The system would weigh each bottle and subtract its empty weight to estimate volume. We plan to test an initial target within 2% of one liter, along with spill and bottle identification during each switch.${cite(13)}</p>`],
  ['Verax videos',projectVideos]
 ],
 engineering:[
  ['Preliminary hardware specifications',`<p>These are proposed specifications. The trials will help us choose the sampling rate, and the data transfer method is still open.${cite(13)}</p>
  ${table(['Part or requirement','Proposed design'],['Faucet connection','3/4-inch female garden hose thread'],['Sensor range','0–100 psi'],['Power and endurance','Battery, with an engineering target of at least eight hours'],['Time and storage','Real-time clock and local storage'],['Interface','Activation button, LED, and unique device and session IDs'])}`],
  ['How pressure becomes a flag',`<ol><li>Estimate normal pressure and its spread during a quiet period.</li><li>Reduce measurement noise while keeping brief changes visible.</li><li>Compare the size, onset, duration, and recovery of each change with that home’s baseline.</li><li>Record events and gaps with timestamps for a utility reviewer.</li></ol><p>A nearby fixture and a supply change can both affect the gauge. We’ll use independent event logs to see which patterns hold up across homes.</p>`]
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
  ['Alternatives a utility can use',`<p>Mail-out kits let residents collect their own samples. Staff visits can document collection in person. Home water monitors can provide household-level information. We’re testing whether a reusable pressure logger gives staff enough evidence tied to a specific sampling kit to justify another step in the process.</p>`]
 ],
 sources:[
  ['What’s ready to share',`<p>The simulator uses fictional data, and the equipment drawings are concepts. The experimental protocols, hardware specifications, and financial model describe work we plan to test. As trials and interviews are completed, we’ll publish results alongside the methods and sample counts.</p>`]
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
<p>Verax records water pressure at an outdoor faucet in the hours before someone takes a water sample for lead testing.</p>
<div class="actions">${action('solution','See how it works')}${link('demo','<b>▷</b> Run simulation','play')}</div>
</div>
<figure class="hero-render">
<img src="assets/logger-drawing.webp" width="1536" height="1024" fetchpriority="high" alt="Illustrated Verax pressure logger connected to an outdoor faucet">
<span class="hero-indicator" aria-hidden="true"></span>
</figure>
</div></div>
${chapter('home',[
['Water use before sampling',`<div class="home-columns"><div>${illustration('home',0,'night-art')}<p>Say someone flushes a toilet overnight. That can change which water ends up in the morning sample. The lab can measure the lead in the bottle, but the result leaves the utility with a question about what happened before the sample was taken.${cite(2)}</p>${link('problem','Why stagnation matters →','more')}</div>
<div class="tracebox">${label('Illustrative pressure trace')}<div id="mini"></div><p>A pressure change gives us a time to investigate. It can’t tell us which pipe the water moved through.</p></div></div>`],
['A pressure record for each sample',`<p>The resident still fills the kit. Our V1 design adds an overnight pressure history to the sample ID the utility already uses.</p>
${productStory}${link('solution-6','Watch the videos','more')}`],
['Reusing the logger',`<p>We designed the logger for reuse across homes. If it ships with the bottles, the utility could spend less on shipping and follow up while the night is still fresh in the resident’s mind.</p>${link('business','Explore the economics →','more')} &nbsp; ${link('impact','What we’ll measure →','more')}`]
])}
<section class="project-map wrap" aria-labelledby="project-map-title">
<h2 id="project-map-title">Explore the project</h2>
<div class="project-links">
${[['problem','Why the timing of a lead sample matters.'],['engineering','Inside the logger, from sensor to firmware.'],['validation','How we plan to check what the logger can detect.'],['business','What it could cost a utility to run.'],['demo','Explore three fictional nights.'],['team','Meet the students building Verax.']].map(([id,description])=>link(id,`<strong>${names[id]}</strong><span>${description}</span><span aria-hidden="true">↗</span>`)).join('')}
</div></section></article>
`+
page('problem',`Fill two bottles from the same kitchen faucet and they can come back with different lead results. It depends on which water reaches each bottle.${cite(4)}`,[
['How lead enters tap water',`<p>Water can pick up lead from a service line, solder or a fixture as it travels to the kitchen. Children are especially vulnerable. Exposure can affect learning, behavior and development.${cite(1)}</p><p>When water stands in contact with plumbing, lead can dissolve into it. Particles can also break free. Running a tap replaces some of that water. The size and even the direction of a change depend on the plumbing, flow and where the lead came from.${cite(1,4)}</p>`],
['Why six hours?',`<p>For the standard residential protocol we’re studying, the water has to stand motionless for at least six hours. A resident may know exactly when they last used the kitchen sink. They may have no idea someone else got up overnight.</p><details class="section-more"><summary>Keep reading</summary><p>A form can record the times someone remembers. A pressure trace could add an independent observation. Neither tells us by itself whether water moved through the specific section of pipe we care about.${cite(2,5)}</p></details>`],
['Which bottles get tested',`<p>The federal Lead and Copper Rule Improvements set a November 1, 2027 general compliance date. At Tier 1 and 2 sites served by lead service lines, the paired protocol calls for five consecutively numbered, wide-mouth, one-liter bottles filled in sequence with constant flow, without flushing first. The lab analyzes liters one and five for lead.${cite(2,3)}</p>
<div class="bottles">${[1,2,3,4,5].map(n=>`<div class="${n===1||n===5?'test':''}">${n} L</div>`).join('')}</div><p>The first liter starts at the tap. The fifth draws from farther upstream. Pipe dimensions vary, so the fifth liter can’t pinpoint a source on its own.${cite(4)}</p><p>Sampling plans and exceptions vary. Residents should follow their utility’s current instructions. Under § 141.86(f), the state determines invalidation under specified conditions. A Verax flag has no such authority.${cite(2)}</p>`]
],'solution')+
page('solution',`Residents should still be able to fill the lab’s bottles directly from the kitchen tap. That’s where we started when we designed Verax.${cite(13)}`,[
['Explore the logger',`<p>Select a part to follow the reading from the sensor to the sample record.</p>
<div class="diagram"><svg viewBox="0 0 620 260" role="img" aria-label="Concept schematic from threaded adapter through pressure sensor and controller to timestamped record">
<g stroke="var(--cobalt)" stroke-width="2" fill="var(--canvas)"><path d="M38 110h60v40H38zM50 98h33v64H50z"/><path d="M98 130H550" stroke-dasharray="5 6"/>
<rect x="125" y="36" width="347" height="188" rx="15" fill="none" stroke="var(--muted)"/>
<g id="part0"><path d="M146 112h24V94h57v72h-57v-18h-24z"/><path d="M186 101v58m10-58v58"/></g>
<g id="part1"><rect x="278" y="69" width="147" height="122" rx="6"/><path d="M300 93h56v56h-56zM356 110h43m-43 13h43m-43 13h43m-94 29h92"/></g>
<g id="part2"><path d="M509 72h50l27 27v88h-77zM559 72v27h27M525 122h44m-44 16h44m-44 16h31"/></g></g>
<g fill="var(--ink)" font-size="18" text-anchor="middle"><text x="190" y="61">01</text><text x="350" y="61">02</text><text x="548" y="61">03</text></g></svg>
<div class="choices" id="parts"><button>01 Sensor</button><button>02 Controller</button><button>03 Record</button></div><p aria-live="polite" id="explain"></p></div>`],
['Setting up the logger',`<p>The utility would start by pairing a logger with a kit ID. At a compatible outdoor spigot, a closed chamber transmits plumbing pressure to a sensor without a continuous draw. A short baseline helps characterize ordinary fluctuations before monitoring begins.</p><p>The controller stores timed readings locally. A candidate event includes the size of the change, how quickly it developed and how long it lasted. A gap gets its own label. It would be easy to mistake a dead battery for a quiet night.</p>`],
['Collection and return',`<p>The resident follows the supplied collection instructions and records the draw time. A utility reviewer matches the kit ID, bottle labels and time window, then checks the event list. The lab receives the bottles through its usual custody process and measures lead.</p><p>We plan to sign the finished record digitally so staff can check for edits. A signature can’t show who held the bottle or prove it came from the right faucet. Custody handoffs still need documentation. Returned devices would be inspected, cleaned, checked against a reference and recharged before reuse.</p>${action('demo','Open a sample record')}`],
['A future sampler',`<p>V2 would move five bottles underneath a running faucet. Load cells would weigh each bottle after subtracting its empty weight. This keeps added valves and tubing out of the sample path. The hard part is catching the stream while the platform moves. We need to measure lost water and check for carryover before relying on the sequence. V2 has separate development and cost questions.${cite(2,13)}</p>`]
],'engineering')+
page('demo','Pick a scenario and see what the logger would show before a 6 a.m. sample. We made up the pressure readings and sample IDs for this demo.',[
['Six hours at the spigot',`<div id="scenarios" class="choices"><button>Quiet night</button><button>Pressure drop</button><button>Data gap</button></div><div class="tracebox"><div id="plot"></div><label for="cursor">Inspect a reading</label><input type="range" id="cursor" min="0" max="360" value="180"><output id="reading" for="cursor"></output></div>`],
['Sample record',`<div class="record">${label('Simulation &nbsp; / &nbsp; VX-0042')}<div id="result" aria-live="polite"></div></div><p>This example uses scripted events and one-minute display intervals. It doesn’t run a trained detector, verify a signature or make a sampling decision. In practice the utility would review any flag alongside the resident’s report.${cite(2,13)}</p>`]
],'validation')+
page('engineering',`A toilet refilling might leave a clear dip in pressure. A glass of water from the fridge is smaller and might be harder to catch.${cite(13)}`,[
['01 · Pressure path',`<p>We chose a closed connection because continuously drawing water to monitor stagnation would defeat the purpose. A hose-thread adapter would couple an outdoor spigot to a pressure transducer. The logger sits away from the kitchen sample stream, but its wetted parts still connect to drinking water.</p><p>Our candidate 0–100 psi sensor must resolve small changes and withstand expected pressures. Before use, we need to check the actual range, transient loads, gasket fit, contact materials, backflow requirements and possible leaks. A site without a suitable connection needs another workflow.</p>`],
['02 · Electronics and firmware',`${table(['Candidate part','Why we chose it','Check before assembly'],['Analog sensor + ADS1115','Digitize small voltage changes.','Match input limits and supply rails.'],['ESP32 Feather V2','Buffer readings locally outdoors.','Measure power draw and storage with timestamps.'],['PCF8523 clock','Keep time during an outage.','Measure drift against a reference.'],['Battery + enclosure','Target eight hours without mains power.','Test seals, temperature, charging and strain relief.'])}
<p>Our working enclosure is 100 × 68 × 36 mm. The board, wiring, battery and fitting still need a physical fit check. We’ll compare candidate sampling rates against short events before fixing one. Higher rates use more storage and power.${cite(13,14)}</p>`],
['03 · Event detection',`<p>A single pressure threshold would assume the same baseline in every home. Instead we plan to estimate local pressure and its usual spread during a quiet interval. We’ll compare the magnitude, duration and slope of each departure with independently timed draws.</p><p>Firmware would first check timestamps, sensor range and continuity. Then it would group nearby changes into candidate events. We’ll choose thresholds on development homes and freeze them before testing new homes. We need separate counts for missed draws and false alarms.</p>`],
['04 · Sources of false flags',`${table(['Failure','Consequence','Proposed response'],['Supply fluctuation','Looks like a draw','Check quiet controls and reviewer notes.'],['Isolated branch','Missed water use','Confirm coupling with a test draw before the window.'],['Disconnect or clock reset','Unobserved interval','Mark coverage incomplete and retain partial data.'],['Kit mismatch','Wrong trace attached','Require matching IDs at activation and receipt.'])}<p>Bluetooth transfer and a printed kit code are candidates. Local retrieval at return would let a resident participate without a smartphone. We still need to specify transfer, signing, key management and recovery before calling any record tamper-evident in the field.</p>`]
],'validation')+
page('validation',`What can the logger pick up, how often does it get it wrong, and would a utility act on what it sees? That’s what we plan to test.${cite(13)}`,[
['Gauge study',`<p>We’ll test whether opening a tap indoors creates a pressure change we can see at the outdoor faucet. We’ll record a ten-minute no-use baseline, then repeat a toilet flush, a kitchen draw, a low-flow bathroom draw, a shower and refrigerator dispensing. For each trial we’ll compare pressure just before the draw with the lowest reading during it.</p><p>We’ll keep quiet intervals of matching length and log other activity. A mechanical gauge may miss fast changes. A flat reading could tell us as much about the gauge as the plumbing.</p>${figure('bench','Gauge setup photo, trial counts and pressure drops by fixture (psi)')}`],
['Overnight validation',`<p>Compare logger timestamps with a separate household event log. Predefine the matching interval, match each draw at most once and report unmatched flags per monitored hour. Show results by home and fixture, with incomplete sessions listed separately. A resident log can miss events, so include timed, observed draws as controls.</p>
${table(['Measure','Design target','Observed'],['Continuous run','At least 8 hours','Pending'],['Matched draws / defined draws','At least 95% under controlled conditions','Pending'],['False alarms per hour','Set with utility staff','Pending'],['Complete records / attempts','Report all attempts','Pending'])}
${figure('trial','Observed trace, independently timed draws and detection rates with denominators')}`],
['Collection tests for V2',`<p>Compare collected mass against a calibrated reference across flow rates and bottle shapes. Capture spill separately during each changeover. Check sequence and timing against video, then work with a lab on blanks and paired sample comparisons before drawing conclusions about contamination.</p>`],
['Field readiness',`<p>Our next decision depends on two kinds of evidence. Can we distinguish small draws from supply noise in new homes? Can a reviewer use the record without creating unnecessary follow-up for residents?</p>${figure('film','Prototype demonstration video with captions and transcript')}`]
],'engagement')+
page('innovation',`A home water monitor might show activity at 3 a.m. The person opening the kit needs to know whether that activity happened during the wait for that particular sample.`,[
['Existing water monitors',`${table(['Approach','Evidence it provides','What we would add'],['Resident form or staff visit','A recollection of the night or a witness at collection.','An independent pressure history leading up to collection.'],['HydroSense'+cite(5),'Research on recognizing household use from pressure at one point.','A defined observation window and checks for missing readings.'],['Flume and Flo'+cite(6,7),'Meter monitoring or a plumbed monitor with shutoff for leaks.','A temporary device sent with a returnable kit.'],['EPA L.E.A.D.'+cite(8),'A faucet device for assessing exposure over time.','A record of conditions before a scheduled draw.'])}<p>These are differences in intended use. We haven’t compared accuracy head to head. A utility with suitable existing meter data might prefer to use that data, especially if it can resolve short draws.</p>`],
['Matching pressure data to a sample',`<p>The reusable logger would keep track of when the resident took the sample and mark any gaps in the pressure record. The utility would file that record under the same kit ID the lab receives. That combination lets a reviewer ask a concrete question about a particular bottle.</p>`],
['Prior art and protection',`<p>Pressure sensing has a substantial history. Three University of Washington patents describe sensing events in liquid distribution systems. Our review establishes overlap in subject matter. It doesn’t establish uniqueness or permission to commercialize.${cite(9,10,11)}</p><p>We aren’t planning a patent filing. A competitor could add sample IDs to a monitor. What would take longer to reproduce is a consented set of labeled trials across plumbing configurations, reliable calibration and integration with utility kit returns. We plan to protect original software through copyright, keep calibration details confidential and seek a claims review before scaling.</p>`]
],'business')+
page('engagement',`Residents, utility staff and lab staff all handle the kit. We’re asking when a pressure record would help them make a decision and when it would give them another thing to do.`,[
['Review of 30 sampling forms',`<p>We plan to review 30 residential sampling forms. We’ll record which instructions specify stagnation, start and end times, household water use, certification and independent checks. A second reader will code five forms independently. We’ll report disagreements alongside the counts.${cite(13)}</p><p>A form tells us what a program asks. It can’t establish how often people make mistakes or whether a utility checks other records.</p>${figure('forms','Forms reviewed, sources, criteria and agreement between readers')}`],
['Interview questions',`${table(['Participant','Question for discovery','Decision at stake'],['Utility coordinator','When would a flag change a follow-up call?','Which events to show and when.'],['Resident or renter','Can you reach a spigot and return the kit?','Assisted setup or alternate participation.'],['Laboratory intake lead','Which ID survives relabeling?','Barcode matching and export format.'],['Plumbing specialist','Which connections isolate the pressure sensor?','Eligibility and safety checks.'])}
${figure('feedback','Interview and expert notes · consent, observation, design change and follow-up')}<p>We have no interview outcomes to report yet. Our decision to separate the sampler from V1 came from our own design review. We can evaluate the pressure record while the bottle-change mechanism is still being developed.</p>`]
],'impact')+
page('business',`The utility that runs the sampling round would pay $45 per household sampling event under our proposal. That covers the logger and its pressure record. The $45 doesn’t cover lab analysis.${cite(14)}`,[
['Utility customers',`${businessOverview}<p>A monitoring coordinator has to match returned kits to homes, follow up on unusual collections and answer questions about the results. We’d start with Southern California utilities that already send out kits. We want to learn how much time a record saves and how often it changes a decision.</p><p>Suppose repeating a collection costs $100. A $45 lease would have to prevent 45 repeats per 100 events to pay for itself through that saving alone. We have no evidence that happens. A pilot needs to measure the value of documentation, staff time and better follow-up as well.</p>`],
['Sampling round size',`<p>We used EPA system counts by population and service line status, multiplied by homes per round and modeled monitoring frequency. One household counts once even if the lab analyzes two bottles. These scenarios use older inventory data and assume every eligible event could use a logger.${cite(2,12,14)}</p>
${table(['Market scenario','Events per year','At $45 per event'],['US first year · TAM','≈450,000','≈$20.25M'],['US if all qualify for reduced triennial monitoring','≈170,000','≈$7.65M'],['Initial segment · SAM','≈180,000','≈$8.1M'],['Year three goal · SOM','1,800','$81,000'])}<p>Our initial segment assumes about 1,400 systems serving over 10,000 people with known lead lines and two rounds a year. Compare it with the first-year national case. The smaller national scenario assumes a different schedule. Our goal equals 15 systems sampling 60 homes twice each, roughly 1% of the initial segment. We have no contracted volume.</p>`],
['Cost calculator',`<p>How much would it cost to ship the logger with the bottles? Compare that with sending it in its own box. Both estimates cover the modeled cost of using V1 once.</p>
<div class="calc"><div class="choices" id="shipping"><button>With bottles</button><button>Separate shipment</button></div>
<label for="volume">Annual sampling events</label><input type="range" min="0" max="4000" step="50" id="volume" value="1800">
<label for="price">Lease per event</label><input type="range" min="39" max="55" value="45" id="price">
<output id="totals" aria-live="polite"></output></div>
<p>At 1,800 bundled events, each extra dollar of cost reduces annual contribution by $1,800. Contribution must still cover fixed expenses. For example, $30,000 of annual overhead would require 1,112 bundled events or 3,000 separate shipments at $45. That overhead is illustrative.</p>`],
['Estimated cost per logger',`${table(['Pilot components','Estimated cost'],['Pressure sensor and adapter','$80.95'],['Controller and converter','$34.90'],['Clock, cell, boost supply and battery','$24.80'],['Case, seal and hardware','$15.45'],['One logger, parts only','$156.10'])}
<p>Our standalone estimate includes about $17 round-trip shipping, $3.33 for ten minutes of handling at $20 per hour, $7.81 for a 5% loss allowance, $3.90 for wear over 40 uses and roughly $3 for labels, seals, battery wear and support. Bundling assumes no extra freight. We need real package weights and return rates to test that assumption.${cite(14)}</p><p>At scale we’d test a molded case and a lower-cost sensor against the same pressure reference. Assembly labor, tooling, certification, rejected units and servicing need vendor quotes before we can price production.</p>${figure('cost','Supplier quotes, assembly yield, measured lifetime and final per-use costs')}`],
['Funding and distribution',`<p>We’re targeting about $85,000 for V1 in stages. Our working budgets are $3,300 for six loggers, multi-home tests and IP advice, $14,300 for a 30-logger pilot covering 120 events, then $67,000 for a larger build, tooling and certification. The total is $84,600 before rounding.${cite(14)}</p><details class="section-more"><summary>Keep reading</summary><p>We’ll pursue student innovation grants first, then a paid utility pilot. If returns, reliability and staff adoption justify expansion, we’ll approach environmental labs about distributing loggers with their kits. No partners or funding are confirmed.</p></details>`]
,...businessSections(table)],'roadmap')+
page('impact',`What happens if you rent or can’t get to an outdoor faucet? A logger that only works for homeowners with an accessible faucet could leave out households the utility needs to reach.`,[
['Participation',`<p>Renters may have no access to a spigot. In a building with shared plumbing, another apartment could trigger a flag. We would track which sites are excluded, offer utility-assisted setup, translated paper instructions and a phone-free return path, and preserve conventional collection for households that can’t use the logger.</p>`],
['Public health and privacy',`<p>The record could give staff something to check when a lab result looks unusual. A quiet trace says nothing about whether water is safe. A flagged trace should never be used to dismiss a high lead result or blame a resident.${cite(1,2)}</p><details class="section-more"><summary>Keep reading</summary><p>Pressure events could reveal household routines. We propose using kit IDs instead of names, leaving the address key with the utility, limiting access and agreeing on a short retention period before any residential study.</p></details>`],
['What we’ll measure',`<p>Compare assisted and ordinary kits on completion, follow-up calls, reviewer minutes, repeat visits and resident effort. Track false flags by housing type. A fall in repeat visits means little if fewer households finish.</p><p>For each usable record, count packaging mass, shipping trips, replacement seals, charging and failed electronics. We’d inspect returned fittings and replace worn components before recycling batteries and boards. Reuse only helps if the logger survives enough trips to offset its materials.</p>`]
],'roadmap')+
page('roadmap',`So far, we have a design and a simulated pressure record. We’ll use measurements from the prototype to decide what to change.`,[
['01 · Prototype',`<p>Compare the gauge with logged pressure. Confirm the fittings, calibrate six electronic units against a reference and check eight-hour runs. Refine the enclosure after leak and battery tests.</p>`],
['02 · Household trials',`<p>Begin with three consenting households after safety review. Use independent event logs and quiet periods to revise the detector. Test the revised version in additional homes before a utility trial.</p>`],
['03 · Utility pilot',`<p>We’re looking for a utility that can compare 120 planned events with its current workflow. Before deployment, agree on resident consent, compatibility, data access and review procedures. Keep official sampling decisions independent of this experiment.</p>`],
['04 · Manufacturing',`<p>Resolve materials, backflow, electrical, shipping and jurisdiction-specific requirements with specialists. Then validate production fixtures, lot traceability and a return process. A recurring contract depends on measured cost per usable record and a willing buyer.</p>`],
['05 · Automated collection',`<p>For V2, we need to find out how much water the platform loses when it switches bottles and whether that changes the sample the lab receives. Progress depends on spill, volume and sample-quality tests.</p>`]
],'team')+
page('team',`We’re students working on Verax for the 2026–2027 Conrad Water Challenge. We want residents and utilities to have a record of what happened before someone filled the bottle.${cite(15)}`,[
['How the project started',`<p>We started with a device that would fill bottles. Then we ran into a question it couldn’t answer. Even if we collected exactly the right liter, how would we know what happened before anyone turned on the tap?</p><details class="section-more"><summary>Keep reading</summary><p>That question changed our first build. We put the logger first and kept the moving platform as a second design. We want people reading a record to see where the evidence ends, especially when the device misses part of the night.</p></details>`],
['Meet the team',`${teamGrid}<p class="team-notes">Our research builds on published pressure-sensing work, EPA guidance and the monitoring rules cited throughout this site.</p>`]
],'sources')+
page('faq','Common questions about the logger, the samples, and what the pressure readings can tell a utility.',[
 ['Does Verax detect lead?',`<p>The lab measures lead in the water. Verax records the pressure conditions before sample collection.</p>`],
 ['Will it detect every use of water?',`<p>We don’t know yet. A fixture might produce a change too small to distinguish from normal pressure changes. Plumbing and sensor sensitivity both matter.</p>`],
 ['Does it need Wi-Fi?',`<p>The proposed V1 design stores readings on the device during monitoring. We’re still choosing how to transfer the records afterward.</p>`],
 ['Can Verax invalidate a sample?',`<p>A utility can review the record alongside the lab result and collection notes. Decisions about sample validity still follow the applicable regulatory process.${cite(2)}</p>`],
 ['What changes in V2?',`<p>V1 records pressure before collection. V2 would also move bottles under the faucet in sequence so water still flows directly from the tap into each bottle.</p>`],
 ['Can I buy one?',`<p>Verax is a student engineering project in development. We plan to validate the prototype before testing it in a utility pilot.</p>`]
],'sources')+
page('sources','Select a reference number anywhere on the site to find its source here. We’ve labeled our own estimates and test plans so you can tell where each claim comes from.',[
['Reference index',refs.map(([title,desc,url],i)=>`<div class="ref" id="sources-ref-${i+1}"><small>[${i+1}]</small><div>${url?`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} <span class="sr">(opens in new tab)</span></a>`:title}<br>${desc}</div></div>`).join('')],
['About this site',`<p>We rounded the market estimates and made up the simulator readings. The product image shows the design concept. ChatGPT assisted with research, writing, illustration, code and testing. The team’s design and assumptions still require field validation.</p>`]
],'home')
