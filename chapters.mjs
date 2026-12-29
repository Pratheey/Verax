import { siteCopy } from "./site-copy.mjs"
import { planFigures } from "./plan-figures.mjs"
import { calculators, businessCharts } from "./business.mjs"
import { loggerDiagram, shippingCalculator } from "./site-widgets.mjs"
import { cadRender, cadPair, cadAlternate } from "./cad-renders.mjs"
import { pressurePath, electronics, sampler, sampleLink, trialSetup } from "./technical.mjs"
import { illustration } from "./illustrations.mjs"
import { panel as evidence } from "./evidence.mjs"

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
 ['City of Fullerton · Water quality reports','Local drinking water quality information']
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
const chapter=(id,sections,next)=>`<div class="wrap body"><div class="reading">
${sections.map(([heading,body])=>`<section id="${sectionId(id,heading)}"><h2>${heading}</h2><div class="section-content">${body}${planFigures(id,heading)}</div></section>`).join('')}
${next?`<div class="chapter-next">${action(next,'Next · '+names[next])}</div>`:''}</div></div>`
function page(id,title,lead,sections,next,cover=illustration(id,0,'cover-art')){
 return `<article id="${id}" class="wiki-chapter" hidden>
 <div class="chapter-rail">${contents(id,sections)}</div>
 <div class="chapter-main"><div class="chapter-banner intro"><div class="wrap banner-inner"><div class="banner-copy">
 <h1>${title}</h1>${bannerLine}<p>${lead}</p></div>${cover}</div></div>
 ${chapter(id,sections,next)}</div></article>`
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

const innovation=sections('innovation',{
 'Scientific Background':`<p>Residents should follow their utility’s current instructions. The federal LCRI has a general compliance date of November 1, 2027. At applicable Tier 1 and 2 sites with lead service lines, the rule calls for five consecutive one-liter bottles and analysis of the first and fifth liters.${cite(1,2,3,4)}</p>`+gallery('See the plumbing and bottle illustrations',illustration('problem',0,'reading-art')+illustration('problem',1,'reading-art')),
 'Verax V1':cadRender('section-labeled')+loggerDiagram+gallery('Explore the hardware and installation drawings',
  cadAlternate('section','Unlabeled section')+pressurePath+cadRender('exploded-labeled')+
  cadAlternate('exploded','Unlabeled exploded view')+electronics+cadPair('front','back')+
  cadPair('top','side')+cadRender('spigot')+cadRender('states')),
 'Digital Verification Record':sampleLink+cite(2,13)+gallery('See the sample ID illustration',illustration('faq',1,'reading-art')),
 'Interactive Simulator':action('demo','Open the sample simulator'),
 'Verax V2':sampler,
 'Novelty':cite(5,6,7,16),
 'Intellectual Property':cite(9,10,11)
})
innovation.push(['Verax videos',projectVideos])

const research=sections('validation',{
 'Pressure Gauge Experiments':trialSetup+cite(13)+gallery('See the gauge illustration',illustration('engineering',0,'reading-art')),
 'Overnight Monitoring':illustration('validation',1,'reading-art')+evidence('trial','Observed traces and detection rates will be reported with trial counts.'),
 'Sampling Form Audit':illustration('engagement',1,'reading-art')+cite(13),
 'Customer Discovery':gallery('See the stakeholder illustration',illustration('engagement',0,'reading-art'))+evidence('feedback','Interview findings will be shared after review.')
})
const business=sections('business',{
 'Market Analysis':cite(12,14),
 'Competitive Analysis':cite(5,6,7,16),
 'Distribution Costs':cadRender('kit'),
 'Revenue and Cost Per Use':shippingCalculator,
 'Financial Projections':businessCharts.revenue,
 'Break-Even Analysis':calculators['break-even'],
 'Customer Return on Investment':calculators.roi,
 'Equipment Reuse':calculators.fleet,
 'Commercial Roadmap':gallery('See the prototype and pilot illustrations',illustration('roadmap',0,'reading-art')+illustration('roadmap',1,'reading-art')),
 'Fundraising':`<p>The figure uses a separate allocation of the rounded target by purpose.${cite(14)}</p>`+businessCharts.funding
})
const homeSections=sections('home',{
 'The Problem':`<dl class="business-overview home-metrics"><div><dt>Minimum stagnation period</dt><dd>6 hours ${cite(2)}</dd></div><div><dt>Updated EPA lead action level</dt><dd>10 ppb ${cite(2,3)}</dd></div></dl>
 <div class="tracebox">${label('Illustrative pressure trace')}<div id="mini"></div><p>A pressure change gives the reviewer a time to investigate.</p></div>`+gallery('See the overnight illustration',illustration('home',0,'night-art')),
 'Our Solution':`<div class="product-story">${illustration('home',1,'product-drawing')}
 <div class="product-stages">
 ${link('innovation-verax-v1','<strong>Installation</strong><span>Attach Verax to a compatible outdoor faucet. No permanent plumbing modifications are required.</span>')}
 ${link('innovation-detection-algorithm','<strong>Monitoring</strong><span>Leave the device connected throughout the stagnation period.</span>')}
 ${link('demo','<strong>Verification</strong><span>The utility receives a timestamped monitoring record associated with the collected sample.</span>')}
 </div></div>`,
 'Our Products':gallery('See the original Verax illustration',`<figure class="field-figure">
 <div class="field-window"><img src="assets/logger-drawing.webp" width="1536" height="1024" loading="lazy" alt="Illustrated Verax pressure logger connected to an outdoor faucet"></div>
 <figcaption>Earlier Verax logger concept.</figcaption></figure>`)+`<div class="actions">${action('innovation-verax-v1','Explore V1')}${action('innovation-verax-v2','Explore V2')}</div>`
})

const home=`<article id="home"><div class="chapter-banner hero"><div class="wrap banner-inner">
<div class="banner-copy"><h1>Verax</h1>${bannerLine}<p class="hero-subtitle">Residential Lead Sampling Verification</p>
<p>A laboratory can measure lead in drinking water down to parts per billion. But how does it know what happened in the six hours before the sample was collected?</p>
<p>Verax is a reusable monitoring device designed to help water utilities answer that question.</p>
<div class="actions">${action('innovation','Explore Our Innovation')}${link('innovation-verax-videos','<b>▷</b> Watch Our Video','play')}</div></div>
${cadRender('hero','hero-render')}</div></div>${chapter('home',homeSections,'innovation')}</article>`

const sourceIndex=refs.map(([title,description,url],index)=>`<div class="ref" id="sources-ref-${index+1}"><small>[${index+1}]</small><div>
${url?`<a href="${url}" target="_blank" rel="noopener">${title}</a>`:`<strong>${title}</strong>`}<p>${description}</p></div></div>`).join('')

const demo=
page('demo','Sample simulator','Explore three possible nights before a 6 a.m. collection. The pressure readings and sample IDs are simulated to demonstrate how Verax presents a record.',[
['Six hours at the spigot',`<div id="scenarios" class="choices"><button>Quiet night</button><button>Pressure drop</button><button>Data gap</button></div><div class="tracebox"><div id="plot"></div><label for="cursor">Inspect a reading</label><input type="range" id="cursor" min="0" max="360" value="180"><output id="reading" for="cursor"></output></div>`],
['Sample record',`<div class="record">${label('Simulation &nbsp; / &nbsp; VX-0042')}<div id="result" aria-live="polite"></div></div><p>This demonstration uses scripted events at one-minute display intervals. It illustrates the record interface, not measured algorithm performance or an authenticated sampling decision.${cite(2,13)}</p>`+illustration('demo',1,'reading-art')]
],'validation',cadRender('night','cover-art'))

export const pages=home+
 page('innovation','Our Innovation','Verax connects the six hours before collection to a specific residential lead sample.',innovation,'validation',cadRender('desk','cover-art'))+
 page('validation','Research and Validation','We’re testing whether indoor water use can be observed from an outdoor faucet and whether that information can help utilities.',research,'business')+
 page('business','Entrepreneurship','Our proposed lease gives utilities temporary use of a reusable logger and access to the associated monitoring record.',business,'impact')+
 page('impact','Impact and Sustainability','We are designing Verax around the people who collect and review residential lead samples.',sections('impact',{
 'Sustainability':illustration('impact',1,'reading-art')
 }),'team')+
 page('team','Team Verax','Four high school students from Fullerton, California.',sections('team',{
 'Our Story':illustration('team',1,'reading-art'),
 'Meet Our Team':teamGrid,
 'The Conrad Challenge':cite(15)
 }),'sources')+
 page('sources','References','Sources for the sampling requirements, engineering research and commercial estimates discussed on this site.',[
 ['Reference index',sourceIndex+gallery('See the references illustration',illustration('sources',1,'reading-art'))],
 ['AI Use Disclosure','<p>ChatGPT assisted with research, writing, illustration, code and testing. Team Verax is responsible for checking the engineering, commercial assumptions and final submission.</p>']
 ],'home')+demo
