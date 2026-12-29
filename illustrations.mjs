const art={
 home:[
  ['project',0,'A house at night under a full moon','Six hours is a long time to keep track of water use in an entire household.'],
  ['project',4,'A hand at an outdoor spigot','V1 attaches at a compatible outdoor faucet.']
 ],
 problem:[
  ['project',2,'Cutaway of water moving through a pipe','Water can pick up lead as it moves through plumbing.'],
  ['project',1,'Two glass sample bottles on a countertop','Two bottles from the same tap can capture water that sat in different parts of the plumbing.']
 ],
 solution:[
  ['project',5,'A sample record with a pressure trace and a water quality badge','The kit ID links the pressure record to the bottles.'],
  ['project',3,'Five sample bottles in a rack','V2 would switch bottles under the tap in sequence.']
 ],
 innovation:[
  ['project',6,'A home water monitor attached to a pipe','Household monitors observe water use across the home.'],
  ['project',7,'Three reusable equipment cases','Verax would reuse the logger and tie each run to a sampling kit.']
 ],
 engineering:[
  ['project',8,'A round mechanical pressure gauge','The gauge is a reference for the electronic readings.']
 ],
 validation:[
  ['research',0,'A faucet bench test with a pressure gauge','The planned bench trials compare a known draw with the pressure response.'],
  ['wiki',7,'A stopwatch beside a pressure trace','Independent times help us check which flags match real events.']
 ],
 engagement:[
  ['research',2,'Two people discussing a sample kit','Utility and resident feedback can shape how a kit is used.'],
  ['research',3,'A sampling form with checkboxes','The audit compares what utilities ask residents to record.']
 ],
 business:[
  ['research',4,'A carton packed with bottles and a logger','Bundling would let the logger travel with an existing sampling kit.'],
  ['research',5,'A delivery van beside a parcel','A dedicated shipment adds a separate round trip.']
 ],
 impact:[
  ['research',6,'A row of houses and an apartment building','Shared plumbing and faucet access can change who is able to use the logger.'],
  ['research',7,'A reusable case with bottle compartments','Reuse may reduce packaging and shipping, depending on how many trips a logger survives.']
 ],
 roadmap:[
  ['research',8,'A prototype workbench and tools','Prototype testing comes before field deployment.'],
  ['wiki',0,'A pilot test setup with homes in the distance','A utility pilot would compare Verax with the current sampling workflow.']
 ],
 team:[
  ['wiki',1,'Illustration of students working at a drafting table','The team works across research, engineering, and business development.'],
  ['drafting',0,'Plumbing sketches and tools on a desk','Design reviews helped the team separate monitoring from automated collection.']
 ],
 faq:[
  ['wiki',3,'An open notebook with a question mark','Common questions about the logger and the water sample.'],
  ['wiki',4,'A hand attaching a tag to a sample bottle','The kit ID connects the bottle with its monitoring record.']
 ],
 sources:[
  ['wiki',5,'Research papers and a magnifying glass','References cover the regulation, engineering literature, and market assumptions.'],
  ['wiki',6,'A stack of books and reference materials','The source list separates published evidence from team plans.']
 ],
 demo:[
  ['wiki',8,'A moonlit kitchen sink','The simulation follows the hours before a morning sample.'],
  ['research',1,'A tally sheet next to a sample bottle','The simulated record shows how a reviewer might see pressure events and gaps.']
 ]
}

export function illustration(id,index,extraClass=''){
 const [sheet,tile,alt,caption]=art[id][index]
 return `<figure class="field-figure ${extraClass}">
 <div class="field-window"><div class="field-ink" data-sheet="${sheet}" role="img" aria-label="${alt}" style="--field-art:var(--field-${sheet});background-position:${(tile%3)*50}% ${Math.floor(tile/3)*50}%"></div></div>
 <figcaption>${caption}</figcaption>
 </figure>`
}

const parts=[
 ['Threaded adapter and transducer','Connects the closed sensor chamber to the faucet and converts pressure into an electrical signal.'],
 ['Controller board','Pairs readings with timestamps and keeps them in local storage.'],
 ['Battery','Powers the logger during the overnight monitoring window.'],
 ['Protective enclosure','Houses the electronics. The proposed case still needs fit and weather testing.']
]

export const exploded=`<figure class="exploded field-figure">
 <div class="field-window"><img src="assets/logger-exploded.webp" width="1536" height="1024" alt="Exploded concept drawing showing a threaded pressure sensor, controller board, battery, and open protective enclosure from left to right">
 <div class="part-markers" aria-hidden="true">${parts.map((_,i)=>`<span>0${i+1}</span>`).join('')}</div></div>
 <figcaption>V1 logger concept. The drawing shows the proposed assembly before final CAD and fit testing.</figcaption>
 <ol class="exploded-labels">${parts.map(([name,detail])=>`<li><strong>${name}</strong><span>${detail}</span></li>`).join('')}</ol>
 </figure>`
