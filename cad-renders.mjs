const views={
 hero:[1600,1600,'Three-quarter view of the white Verax V1 logger with a blue swivel ring and green recording indicator','Verax V1 enclosure and recording indicator.'],
 front:[1400,1600,'Front face with a green check and a tightening direction marked above it','Front face and status indicator.'],
 back:[1600,1600,'Rear cover with setup instructions and sample-matching serial number','Rear cover showing the setup label and a sample-matching serial number.'],
 spigot:[1600,1600,'Verax V1 attached below a brass outdoor spigot','V1 mounted on an outdoor spigot using its blue threaded ring.'],
 states:[3000,1392,'Verax indicator states, from no light to amber blink to green pulse','Proposed status signals: no light means do not use and contact the lab, blinking amber means ready for the spigot to open, and pulsing green means recording.'],
 night:[1600,1600,'Verax fitted to an outdoor spigot at night, with the green check illuminated','The green check indicates recording during the overnight window.'],
 desk:[2000,1400,'Oblique view of the assembled Verax logger resting on a flat surface','Assembled V1 logger, with the status face and threaded ring visible.'],
 kit:[2000,1600,'Open kit box containing a sample bottle, the Verax logger, and a setup card','Proposed kit packaging with a logger and one example of a labeled first-draw bottle.'],
 top:[1600,1600,'Top view into the blue hose threads and washer','Top view of the hose-thread inlet and washer.'],
 side:[1400,1600,'Side profile showing the ribbed housing and rear cover seam','Side profile of the enclosure and rear cover seam.'],
 section:[2000,1500,'Side section through the inlet, pressure sensor, and electronics enclosure','Unlabeled section through the inlet and electronics enclosure.'],
 'section-labeled':[2000,1500,'Labeled section showing the hose thread and washer, closed pressure stem, pressure sensor, O-ring, gasket, batteries, logger board, status light, desiccant, and lab-only USB-C','The hose washer seals the inlet. Water stops in the pressure stem at the sensor. The board, batteries, and status light sit in the enclosure below.'],
 exploded:[2400,1300,'Separated Verax enclosure, pressure assembly, circuit board, batteries, and status face','Unlabeled exploded view showing how the major assemblies fit together.'],
 'exploded-labeled':[2400,1300,'Exploded assembly labeled with rear cover and screws, silicone gasket, tamper seal, desiccant, battery tray and two AAA batteries, logger board, sensor and O-ring, pressure stem, washer, swivel ring, locking nut, housing, diffuser, bonding tape, and front panel','Exploded V1 assembly. The drawing identifies the hose fitting and seals, pressure sensor, logger board, battery tray, enclosure, and front indicator stack.']
}

export function cadRender(name,style=''){
 const [width,height,alt,caption]=views[name]
 return `<figure class="field-figure cad-render ${style}">
 <div class="field-window">
 <img src="assets/cad-${name}.webp" width="${width}" height="${height}" ${style==='hero-render'?'fetchpriority="high"':'loading="lazy"'} alt="${alt}">
 ${style==='hero-render'?'<span class="hero-indicator" aria-hidden="true"></span>':''}
 </div>
 <figcaption>${caption}</figcaption></figure>`
}

export const cadPair=(...names)=>`<div class="cad-pair">${names.map(name=>cadRender(name)).join('')}</div>`
export const cadAlternate=(name,label)=>`<details class="section-more"><summary>${label}</summary>${cadRender(name)}</details>`
