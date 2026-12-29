const diagram=(kind,visual,caption)=>`<figure class="field-figure technical-figure ${kind}">
${visual}<figcaption>${caption}</figcaption></figure>`

const steps=(items)=>`<ol class="technical-flow" role="list">
${items.map(([part,signal,color])=>`<li class="tech-${color}"><strong>${part}</strong><span>${signal}</span></li>`).join('')}
</ol>`

export const pressurePath=diagram('pressure-path',`
<div class="pressure-cutaway" aria-hidden="true">
 <div class="cutaway-thread"></div><div class="cutaway-chamber"><i></i></div><div class="cutaway-sensor"></div><div class="cutaway-leads"></div>
</div>
${steps([
 ['Hose-thread adapter','Connects to the spigot','brass'],
 ['Closed sensing chamber','Carries water pressure to the sensor','water'],
 ['Pressure transducer','Produces an analog voltage','board'],
 ['Electrical leads','Carry the signal to the converter','signal']
])}`, 'V1 pressure path, shown as a functional cutaway. The blue chamber ends at the sensing element. The logger has no outlet for continuous flow.')

export const electronics=diagram('electronics-map',
steps([
 ['Analog pressure sensor','Pressure → analog voltage','brass'],
 ['ADS1115','Voltage → digital reading','water'],
 ['ESP32 Feather V2','Pairs readings with time and buffers the record','board']
])+`<dl class="technical-branches">
 <div><dt>PCF8523 clock → controller</dt><dd>Provides the time reference.</dd></div>
 <div><dt>Battery → device electronics</dt><dd>Supplies power during monitoring. Rail voltages and wiring are still to be checked.</dd></div>
</dl>`, 'Proposed V1 electronics and signal flow. This diagram describes what each module does. Connector pinout and wiring are still open.')

export const sampler=`<figure class="field-figure technical-figure technical-cover">
<div class="field-window"><img src="assets/sampler-concept.webp" width="1774" height="887" loading="lazy" alt="Concept drawing of five bottles on a straight motorized platform under a kitchen faucet"></div>
<figcaption>V2 sampler concept. The platform moves along the rail to position each bottle below the tap.</figcaption>
</figure>`+diagram('sampler-map',`
<div class="sampler-drawing" aria-hidden="true">
 <span class="sampler-spout"></span><span class="sampler-stream"></span>
 <div class="sampler-bottles">${[1,2,3,4,5].map(n=>`<span>${n}</span>`).join('')}</div>
 <div class="sampler-platform"></div>
</div>
${steps([
 ['Faucet','Water drops directly into the active bottle','water'],
 ['Moving platform','Indexes five bottles beneath the stream','brass'],
 ['Load cells','Estimate collected mass after subtracting empty bottle mass','board']
])}`, 'V2 collection concept. The drawing shows the first bottle under the faucet. The proposed platform moves the bottles while the household faucet stays in place.')

export const sampleLink=diagram('sample-link',steps([
 ['Pressure logger','Records pressure and time before collection','water'],
 ['Sampling kit ID','Links the monitoring window to the sample','brass'],
 ['Laboratory bottle','Carries the matching ID to the lab','board']
]), 'Proposed Verax sample record. The lab measures the lead concentration. A utility reviewer can consult the associated pressure record.')

export const trialSetup=diagram('trial-setup',steps([
 ['Outdoor faucet','Connect a gauge to the monitoring point','brass'],
 ['Quiet baseline','Observe pressure for ten minutes','water'],
 ['Timed fixture draw','Compare starting pressure with the lowest reading','board']
]), 'Planned gauge trial. Separate quiet intervals help distinguish fixture events from ordinary supply fluctuations.')

export const enclosure=`<figure class="field-figure cover-art technical-cover">
<div class="field-window"><img src="assets/logger-cutaway.webp" width="1672" height="941" alt="Color concept drawing of the Verax logger with its cover lifted, showing the inlet fitting and electronics"></div>
<figcaption>V1 enclosure study. The sensor, electronics and battery are shown conceptually. Component locations and wires are illustrative. The enclosure still needs a fit check.</figcaption>
</figure>`
