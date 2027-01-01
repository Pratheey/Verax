import { researchLead, researchOverview, researchSections, businessLead, businessOverview, businessSections, impactLead, impactSections, additionalReferences } from "./research-business-impact.mjs"
import { detectorComparison, familyRisk, cityGrid } from "./research-impact-widgets.mjs"
import { innovationLead, innovationSections } from "./innovation.mjs"
import { computerModels } from "./computer-models.mjs"
import { simulationStudy } from "./simulation-study.mjs"
import { siteCopy } from "./site-copy.mjs"
import { planFigures } from "./plan-figures.mjs"
import { breakEvenCalculator } from "./business.mjs"
import { cadRender } from "./cad-renders.mjs"
import { illustration } from "./illustrations.mjs"

export const mark='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 38"><path fill="#244DB5" d="M0 1h11l10 17-5.5 9zM33 1h11L22 38l-5-9z"/></svg>'
const names={home:'Home',innovation:'Innovation',validation:'Research',business:'Business',impact:'Impact',team:'Team',sources:'References',demo:'Sample simulator'}
const link=(id,title=names[id],cls='')=>`<a class="${cls}" href="#${id}">${title}</a>`
export const nav=`<header><div class="wrap">
<a class="brand" href="#home"><img width="40" height="36" src="assets/mark.svg" alt="">Verax</a>
<nav id="nav" aria-label="Main">${['home','innovation','validation','business','impact','team'].map(id=>link(id)).join('')}</nav>
${link('demo','Try simulation <span aria-hidden="true">↗</span>','outline')}<button id="menu" aria-expanded="false" aria-controls="nav">Menu</button></div></header>`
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
 ['Conrad Challenge · 2026–2027 Student Guide','Website requirements and scoring, pp. 12–13','https://conrad.spacecenter.org/wp-content/uploads/2026/08/2026-2027-Conrad-Challenge-Student-Guide-Official.pdf'],
 ['Phyn · Water monitoring','Manufacturer information on water monitoring and leak detection','https://phyn.com/'],
 ['City of Fullerton · Water quality reports','Local drinking water quality information'],
 ...additionalReferences
]
const cite=(...ids)=>ids.map(n=>` <sup><a href="#sources-ref-${n}" aria-label="Reference ${n}">[${n}]</a></sup>`).join('')
const label=t=>`<div class="label">${t}</div>`
const action=(id,t)=>link(id,t+' <span>→</span>','action')
const videoIds=['qFbyP5zd8VU','EWrx_7wa5bg','BSZM3HeR4yk']
const projectVideos=`<div class="video-grid">
${videoIds.map((id,index)=>`<div class="video-card">
<div class="video-frame"><iframe title="Verax video ${index+1}" src="https://www.youtube-nocookie.com/embed/${id}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
<a href="https://youtu.be/${id}">Watch video ${index+1} on YouTube</a>
</div>`).join('')}
</div>`

const bannerLine='<div class="banner-line" aria-hidden="true"><span></span><img src="assets/mark.svg" width="44" height="38" alt=""></div>'
const slug=heading=>heading.toLowerCase().replaceAll(/[’']/g,'').replaceAll(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const sectionId=(page,heading)=>page+'-'+slug(heading)
const contents=(id,sections)=>`<nav class="contents" aria-label="On this page"><h2>On this page</h2><ol>
${sections.map(([heading])=>`<li>${link(sectionId(id,heading),heading)}</li>`).join('')}</ol></nav>`
const chapter=(id,sections,next,overview='')=>`<div class="wrap body"><div class="reading">
${overview}
${sections.map(([heading,body])=>`<section id="${sectionId(id,heading)}"><h2>${heading}</h2><div class="section-content">${body}${planFigures(id,heading)}</div></section>`).join('')}
${next?`<div class="chapter-next">${action(next,'Next · '+names[next])}</div>`:''}</div></div>`
function page(id,title,lead,sections,next,cover=illustration(id,0,'cover-art'),overview=''){
 return `<article id="${id}" class="wiki-chapter" hidden>
 <div class="chapter-rail">${contents(id,sections)}</div>
 <div class="chapter-main"><div class="chapter-banner intro"><div class="wrap banner-inner"><div class="banner-copy">
 <h1>${title}</h1>${bannerLine}${[lead].flat().map(paragraph=>`<p>${paragraph}</p>`).join('')}</div>${cover}</div></div>
 ${chapter(id,sections,next,overview)}</div></article>`
}

function sections(id,supplements={}){
 return siteCopy[id].map(([heading,body])=>[heading,body+(supplements[heading] ?? '')])
}

const teamProfiles=[
 ['Zaid Anees','zaid-anees','Research and Scientific Development','Zaid investigates the scientific principles behind Verax and the requirements governing residential lead sampling. He also works on prior-art research, the sampling form audit and the Innovation Brief.'],
 ['Pratheek Danam','pratheek-danam','Entrepreneurship and Product Development','Pratheek develops our market analysis, cost estimates and financial projections. He also contributes to product development and manages the website.'],
 ['Ismail Churaev','ismail-churaev','Experimental Validation and Customer Discovery','Ismail works on household pressure experiments and sampling research. He also conducts outreach to potential customers to understand how Verax could fit into utility sampling programs.'],
 ['Anish Madishetty','anish-madishetty','Engineering and Product Design','Anish develops CAD models and technical illustrations. His work focuses on the physical design of Verax and the mechanisms used in both versions of the product.']
]
const teamGrid=`<ul class="team-grid" role="list">${teamProfiles.map(([name,portrait,role,bio])=>`<li class="team-profile">
<div class="team-profile-heading"><h3>${name}</h3><p>${role}</p></div>
<div class="team-profile-body"><img class="team-profile-photo" src="assets/team-${portrait}.webp" loading="lazy" alt=""><p>${bio}</p></div>
</li>`).join('')}</ul>`

const gallery=(summary,art)=>`<details class="section-more"><summary>${summary}</summary>${art}</details>`

const innovation=innovationSections({cite,action})
const clips=innovation.find(([heading])=>heading==='See It Work')
clips[1]+=`<details class="section-more" id="innovation-verax-videos"><summary>Verax videos</summary>${projectVideos}</details>`

const analysisHeadings=['Business Model Canvas','SWOT Analysis','PESTLE Analysis',"Porter's Five Forces",'Risk Management']
const analysis=`<div id="business-analysis-details">${analysisHeadings.map(heading=>{
 const [,body]=siteCopy.business.find(([title])=>title===heading)
 return `<details id="${sectionId('business',heading)}" class="section-more"><summary>${heading}</summary>${body}${planFigures('business',heading)}</details>`
}).join('')}</div>`
const widgets={detectorComparison,familyRisk,cityGrid,breakEvenCalculator,fullAnalysis:analysis}
const insertWidgets=items=>items.map(([heading,html])=>[
 heading,html.replace(/<div data-slot="([^"]+)">\s*<\/div>/g,(_,key)=>widgets[key])
])
const research=[
 ...insertWidgets(researchSections),
 ['Computational Modeling',`<p>Our team got into modeling through Genesis, our iGEM project. We changed the conditions in a simulation to see how a fungus might grow under stress. We brought that same approach to Verax by varying the plumbing and overnight water use across virtual homes.</p><p>We made these models to decide what to test in real homes. They helped us predict which fixtures would leave a clear pressure signal and where a fixed alert could miss water use. The interactive demos show how the device would respond. The studies explore what might happen across many different homes.</p>`],
 ['Simulation Study',simulationStudy],
 ['Pressure Signals on Real Water Mains',`<p>Ismail’s analysis added a calculated toilet-refill dip to two recorded water-main pressure traces. The dip stands out on the calm trace and is much harder to see on the rough one. The pressure background comes from real recordings. The flush was simulated, and the study did not test a Verax device.</p>
 <figure class="plan-figure"><a href="assets/research-pressure-recordings.webp" target="_blank" rel="noopener"><img src="assets/research-pressure-recordings.webp" width="2000" height="1600" loading="lazy" alt="Two water-main traces with a simulated toilet refill. A 1.9 psi dip is visible on the calmer Padua trace, and a 0.14 psi dip is difficult to distinguish on the noisier Imperial trace."></a><figcaption>Recorded water-main pressure with simulated toilet refills. Data from Meniconi et al. and Jara Arriagada and Stoianov, CC BY 4.0.</figcaption></figure>
 <p><a href="https://github.com/Pratheey/Verax/tree/62d9b4d8ac0357d9f753257496e4825b83dd8edc/research/simulation">View Ismail’s notebook, data and source credits on GitHub</a> · <a href="https://github.com/Pratheey/Verax/blob/62d9b4d8ac0357d9f753257496e4825b83dd8edc/research/report/Verax_Technical_Brief_1.pdf">Read the draft technical brief</a></p>`],
 ['Computer Models',gallery('Read the five computer models',computerModels)],
]
const business=insertWidgets(businessSections)
const impact=insertWidgets(impactSections)
const homeSections=sections('home')

const home=`<article id="home"><div class="chapter-banner hero"><div class="wrap banner-inner">
<div class="banner-copy"><h1>Verax</h1>${bannerLine}<p class="hero-subtitle">Residential Lead Sampling Verification</p>
<div class="actions">${action('innovation','Explore Our Innovation')}${link('innovation-verax-videos','<b>▷</b> Watch Our Video','play')}</div></div>
<figure class="hero-render">
<img src="assets/logger-drawing.webp" width="1536" height="1024" fetchpriority="high" alt="Illustrated Verax pressure logger connected to an outdoor faucet">
<span class="hero-indicator" aria-hidden="true"></span>
</figure></div></div>${chapter('home',homeSections,'innovation')}</article>`

const sourceIndex=refs.map(([title,description,url],index)=>`<div class="ref" id="sources-ref-${index+1}"><small>[${index+1}]</small><div>
${url?`<a href="${url}" target="_blank" rel="noopener">${title}</a>`:`<strong>${title}</strong>`}${description.startsWith('<ul>')?description:description?`<p>${description}</p>`:''}</div></div>`).join('')

const demo=
page('demo','Sample simulator','Choose a quiet night, a pressure drop or a gap in the data. Move the slider to inspect a reading, then check the sample record to see what the lab would receive. The readings and kit ID are simulated.',[
['Six hours at the spigot',`<div id="scenarios" class="choices"><button>Quiet night</button><button>Pressure drop</button><button>Data gap</button></div><div class="tracebox"><div id="plot"></div><label for="cursor">Inspect a reading</label><input type="range" id="cursor" min="0" max="360" value="180"><output id="reading" for="cursor"></output></div>`],
['Sample record',`<div class="record">${label('Simulation &nbsp; / &nbsp; VX-0042')}<div id="result" aria-live="polite"></div></div><p>This demonstration uses scripted events at one-minute display intervals. It illustrates the record interface, not measured algorithm performance or an authenticated sampling decision.${cite(2,13)}</p>`+illustration('demo',1,'reading-art')]
],'validation',cadRender('night','cover-art'))

export const pages=home+
 page('innovation','Our Innovation',innovationLead,innovation,'validation',cadRender('desk','cover-art'))+
 page('validation','Our Research',researchLead,research,'business',illustration('validation',0,'cover-art'),researchOverview)+
 page('business','Business',businessLead,business,'impact',cadRender('kit','cover-art'),businessOverview)+
 page('impact','Impact',impactLead,impact,'team')+
 page('team','Team Verax','Four high school students from Fullerton, California.',sections('team',{
 'Our Story':illustration('team',1,'reading-art'),
 'Meet Our Team':teamGrid,
 'The Conrad Challenge':cite(15)
 }),'sources')+
 page('sources','References','Sources for the sampling requirements, engineering research and commercial estimates discussed on this site.',[
 ['Reference index',sourceIndex+gallery('See the references illustration',illustration('sources',1,'reading-art'))],
 ['AI Use Disclosure','<p>ChatGPT and Claude assisted with research, writing, illustration, code, computer models and testing. Team Verax is responsible for checking the engineering, commercial assumptions and final submission.</p>']
 ],'home')+demo
