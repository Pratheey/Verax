import { existsSync } from 'node:fs'

const expertQuotes = [
 { quote:'[EXACT WORDS FROM THE NAPERVILLE EMAIL]', name:'[NAME, ONCE APPROVED]', role:'Compliance manager, City of Naperville water utility', change:'Utilities often have only the resident’s word for what happened overnight. We built Verax to add a record.' },
 { quote:'[EXACT WORDS FROM ERIN LING’S EMAIL]', name:'[ERIN LING, ONCE APPROVED]', role:'Senior Extension Specialist, Virginia Household Water Quality Program, Virginia Tech', change:'People will use an added device if it’s easy and they know why it matters. We removed the on/off button and made setup one blue ring.' },
]
const experts = expertQuotes.filter(({quote,name})=>quote && name && !/[\[\]]/.test(quote+name))
const parts = [
 ['Blue ring','Fits a standard 3/4-inch garden hose connection. Turning it is the whole installation.',40,9],
 ['Closed stem','Water stops here. It never reaches the electronics, and Verax doesn’t use any water while it’s monitoring.',50,25],
 ['Pressure sensor','Reads from 0 to 100 psi.',50,34],
 ['Bluetooth microcontroller','Times, stores and sends the readings.',55,52],
 ['Two AAA batteries','Designed to run for at least eight hours.',46,62],
 ['Status light','Shows that Verax is recording.',62,65],
 ['Tamper seal','Covers one case screw and shows if the logger has been opened.',43,85],
]
const image=(name,alt)=>`<img src="assets/${name}.webp" alt="${alt}" loading="lazy">`
const hasPrototype=existsSync(new URL('./assets/verax-demo.mp4',import.meta.url))
const demoClip=`<figure class="field-figure innovation-clip">
 ${hasPrototype ? '<video id="innovation-prototype" muted loop playsinline preload="none" aria-label="Prototype demo"><source src="assets/verax-demo.mp4" type="video/mp4"></video>' : `
 <div class="concept-scene" id="innovation-concept" data-stage="0">
  <div class="concept-house" aria-hidden="true"><i></i></div>
  ${image('cad-night','White Verax logger on an outdoor faucet at night')}
  <div class="concept-reading"><span id="concept-event">House at night</span>
   <svg viewBox="0 0 320 70" aria-hidden="true"><path class="concept-steady" d="M2 22h316"/><path class="concept-dip" d="M2 22h118q12 0 16 25h35q13 0 17-25h130"/></svg>
   <strong id="concept-status">Counting</strong>
  </div>
 </div>`}
 <figcaption>${hasPrototype?'Prototype demo.':'Concept animation.'}</figcaption>
 <button type="button" class="outline" id="innovation-playback">Pause animation</button>
 <span id="innovation-playback-status" class="innovation-visually-hidden" aria-live="polite"></span>
</figure>`
const flushDemo=`<div class="innovation-demo tracebox" id="innovation-demo">
 <div class="innovation-trace">
  <svg viewBox="0 0 460 145" role="img" aria-label="Live simulated pressure trace with an alert level at 55 psi">
   <text x="8" y="34">56 psi</text><path class="innovation-gridline" d="M64 30H450"/>
   <text x="8" y="65">Alert level</text><path class="innovation-alert" d="M64 61H450"/>
   <path id="innovation-pressure"/><g id="innovation-marker"><circle r="4"/><text y="-9"></text></g>
  </svg>
 </div>
 <div class="innovation-status">
  <div class="innovation-ring" id="innovation-ring">${image('cad-front','White Verax V1 logger')}</div>
  <div id="innovation-clock">0:00</div>
  <p id="innovation-status" aria-live="polite">Counting. No water use detected.</p>
 </div>
 <div class="choices innovation-controls">
  <button type="button" class="action" data-draw="toilet">Flush the toilet</button>
  <button type="button" data-draw="shower">Take a shower</button>
  <button type="button" data-draw="kitchen">Run the kitchen faucet</button>
  <button type="button" data-draw="fridge">Use the fridge dispenser</button>
  <button type="button" id="innovation-reset">Start over</button>
  <button type="button" class="action" id="innovation-fill" hidden>Fill the bottle</button>
 </div>
 <div id="innovation-record" class="record" aria-live="polite" hidden></div>
</div>
<p>Simulated demo. Pressure drops are typical values from our computer model of compatible homes.</p>`

const cutaway=`<div class="innovation-cutaway">
 <figure class="field-figure">
  <div class="cutaway-view">
   ${image('cad-section-labeled','Labeled cutaway of the white Verax V1 logger')}
   <div class="cutaway-parts" role="group" aria-label="Verax parts">${parts.map(([name,description,x,y],i)=>`<button type="button" aria-label="${i+1}. ${name}" aria-pressed="${i===0}" data-name="${name}" data-description="${description}" style="--x:${x}%;--y:${y}%">${i+1}</button>`).join('')}</div>
  </div>
  <figcaption>CAD render.</figcaption>
 </figure>
 <div class="record" id="innovation-part-description" aria-live="polite"><h3>${parts[0][0]}</h3><p>${parts[0][1]}</p></div>
</div>`
const changes=[
 ['From filling bottles to watching the water','a machine that filled five sample bottles.','a logger that watches the hours before the sample.','a perfectly filled bottle still can’t tell you if someone flushed at 3 a.m.','bottles','cad-spigot'],
 ['From a box to a drop','a rectangular case with an on/off button.','a water-drop case with no button.','opening the faucet starts it, so there’s one less step to forget.','box','cad-hero'],
 ['From a record to a warning','the utility found out about a bad night afterward.','the resident finds out before taking the sample.','it’s better to stop a bad sample than to explain one.','record','cad-states'],
]
const beforeSketch={
 bottles:'<path d="M9 10v15h7V10h-2V6h-3v4zm12 0v15h7V10h-2V6h-3v4zm12 0v15h7V10h-2V6h-3v4zm12 0v15h7V10h-2V6h-3v4zm12 0v15h7V10h-2V6h-3v4z"/>',
 box:'<rect x="20" y="4" width="34" height="25" rx="3"/><circle cx="37" cy="14" r="3"/>',
 record:'<path d="M25 3h20l6 6v20H25zM45 3v6h6M30 13h15m-15 5h15m-15 5h10"/>',
}
const changesMarkup=`<div class="innovation-changes">${changes.map(([title,before,after,why,sketch,asset])=>`<div class="team-profile">
 <div class="team-profile-heading"><h3>${title}</h3></div>
 <div class="innovation-change-content">
  <figure><svg viewBox="0 0 74 32" aria-hidden="true">${beforeSketch[sketch]}</svg><figcaption><strong>Before:</strong> ${before}</figcaption></figure>
  <span aria-hidden="true">↓</span>
  <figure>${image(asset,'White Verax V1 CAD render')}<figcaption><strong>After:</strong> ${after} <span>CAD render.</span></figcaption></figure>
  <p><strong>Why:</strong> ${why}</p>
 </div>
</div>`).join('')}</div>`
const comparison=[
 ['Paper form','No','Yes','Yes','Yes'],
 ['Utility smart meter','No','No','No','Yes'],
 ['Flume','No','No','Not designed to','No'],
 ['Flo by Moen','No','No','No','No'],
 ['Verax (by design)','Yes','Yes','Yes','Yes'],
]
export const innovationLead=[
 '<strong>Verax tells you when your water is ready for a lead test.</strong>',
 'It attaches to an outdoor faucet, watches the home’s water pressure overnight and is designed to warn the resident if anyone uses water. They find out before they fill the bottle, while there’s still time to wait another night.',
]
export function innovationSections({cite,action}){
 return [
  ['How It Works',`<p>Lead gets into water from the pipes, solder and fixtures it sits in. A home has to go at least six hours without using water before a lead sample is taken. One flush can pull in fresh water and restart that process.${cite(2)}</p>
   <p><strong>1. Attach.</strong> The resident screws Verax onto an outdoor faucet by turning one blue ring, then opens the faucet. No tools.</p>
   <p><strong>2. Check.</strong> They run a faucet inside for a few seconds. If Verax sees the pressure change, the home is compatible and the six-hour timer starts.</p>
   <p><strong>3. Watch.</strong> Verax learns what normal pressure looks like in that home, then checks every change for its size, its length and how fast it happened. If someone uses water, the timer resets and the event is saved.</p>
   <p><strong>4. Sample.</strong> After six hours with no water use detected, Verax signals that the home is ready. The resident fills the same bottles the utility already uses, and the record goes to the utility under the same ID as the bottle.</p>`],
  ...(experts.length ? [['Expert Feedback', `<div class="team-grid">${experts.map(({quote,name,role,change})=>`<blockquote class="team-profile"><p class="innovation-quote-mark" aria-hidden="true">“</p><p>${quote}</p><p><strong>${name}</strong><br>${role}</p><p><strong>What we changed:</strong> ${change}</p></blockquote>`).join('')}</div>`]] : []),
  ['See It Work',demoClip],
  ['Interactive Model',`<p>Try a fixture to see how it changes pressure at the outdoor faucet. In this demo, a drop of at least 1 psi restarts the six-hour timer. Smaller drops leave the timer running. Each 12 seconds represents six hours, and you can fill the sample bottle when the timer finishes.</p>${flushDemo}${action('demo','Open the full simulator')}`],
  ['What Our Models Found',`<dl class="business-overview">
   <div><dt>Fewer bad samples with a Verax alert</dt><dd>94%</dd></div>
   <div><dt>Toilet refills detected</dt><dd>99.9%</dd></div>
   <div><dt>Sensor for the whole house</dt><dd>1</dd></div>
   <div><dt>Permanent changes to the plumbing</dt><dd>0</dd></div>
  </dl><p><em>Detection and alert results come from our computer models of compatible homes, which have a pressure regulator ahead of the outdoor faucet.</em></p>${action('validation-computer-models','See all of our computer models')}`],
  ['What We Expect to Measure',`<p>The pipes in a house are connected, so opening a tap in the bathroom can change the pressure at a faucet in the yard. Researchers at the University of Washington used this idea in 2009 to identify fixtures with 97.9% accuracy across ten homes.${cite(5)}</p>
   <p>Before testing our own homes, we used a computer model to predict what each fixture should do. Then we check those predictions with a pressure gauge.</p>
   <div id="innovation-ranges" class="business-chart"></div>
   <p><em>Bars show the middle 90% of simulated homes with a regulator ahead of the outdoor faucet.</em></p>`],
  ['Device Design',`<p>V1 is a water-drop-shaped case, 72 × 110 × 38 mm, that hangs from the faucet. Select a part to see what it does.</p>${cutaway}`],
  ['What We Changed and Why',changesMarkup],
  ['What Makes Verax Different',`<div class="scroll"><table><thead><tr>${['Method','Tells the resident when to sample','Linked to the lead sample','Travels between homes','Works without home WiFi'].map(heading=>`<th scope="col">${heading}</th>`).join('')}</tr></thead><tbody>
   ${comparison.map(([name,...values])=>`<tr><th scope="row">${name}</th>${values.map(value=>`<td>${name.startsWith('Verax')?`<strong>${value}</strong>`:value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   <p>Water monitors already exist, and they’re good at finding leaks. We didn’t find one built for a lead test.${cite(5,6,7)}</p>
   <p>Every restart is saved, so a bad night can’t be hidden. The signal also comes before the lab result exists, so nobody can use Verax to throw out a high lead number.</p>`],
  ['What Comes Next',`<p>V2 adds a motorized platform that slides five bottles under the faucet and weighs each one as it fills. The water goes straight into the bottle, with no tubes or valves that could add lead.</p>
   <figure class="field-figure"><div class="field-window">${image('sampler-concept','V2 concept with five bottles on a motorized platform')}</div><figcaption>V2 concept.</figcaption></figure>`],
  ['Protecting Our Work',`<p>Three University of Washington patents cover pressure-based water sensing, and our work is in the lead-testing system built around the sensor.${cite(9,10,11)} We plan to copyright our software and keep our calibration methods as trade secrets.</p>`],
 ]
}
