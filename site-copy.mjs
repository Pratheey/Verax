import { cadRender } from "./cad-renders.mjs"

export const siteCopy = {
 home: [
  ['Introduction', `
<p>Water utilities across the United States regularly collect residential drinking water samples to monitor lead concentrations. However, in many cases, the utilities aren't the ones collecting these samples. Residents are given a set of instructions, collection bottles and a form to complete. It's then largely up to them to ensure that the entire sampling procedure is carried out correctly.</p>
<p>The problems with this approach become apparent when we consider what's expected of the resident. They're responsible for ensuring that water remains stagnant for at least six hours, collecting the correct volumes of water in the right sequence and accurately documenting the entire process. Even if residents follow the instructions to the best of their ability, there are factors outside their control that could affect the sample.</p>
<p>We found it strange that so much effort goes into accurately measuring lead concentrations in a laboratory, yet relatively little goes into independently verifying how the sample was collected.</p>
<p>That's why we developed Verax.</p>
`],
  ['Residential Lead Testing', `
<p>In many residential lead monitoring programs, utilities provide homeowners with collection bottles, instructions and a sampling form. From that point on, the responsibility of collecting the sample correctly falls largely on the resident.</p>
<h3 class="sampling-step"><span class="sampling-step-number">1</span> Stagnation</h3>
<p>The resident must ensure that water remains stagnant in their plumbing for at least six hours under applicable sampling requirements.</p>
<h3 class="sampling-step"><span class="sampling-step-number">2</span> Collection</h3>
<p>The resident collects the required volumes of water in the correct sequence, following the utility's instructions.</p>
<h3 class="sampling-step"><span class="sampling-step-number">3</span> Certification</h3>
<p>The resident documents the sampling conditions and certifies that the instructions were followed.</p>
<h3 class="sampling-step"><span class="sampling-step-number">4</span> Laboratory Analysis</h3>
<p>The collected samples are returned for laboratory analysis, where their lead concentrations are measured.</p>
`],
  ['The Problem', `
<p>Imagine a family of five preparing for a residential lead test. One person is responsible for collecting the sample, but any of the five could interrupt stagnation.</p>
<p>If someone flushes a toilet at three in the morning, the person collecting the sample at six may have no idea that water was used during the night.</p>
<p>When we began researching residential lead testing, we found this particularly surprising. Laboratories can measure lead concentrations down to parts per billion, yet utilities often have little independent information about what happened in the hours before collection.</p>
<p>Even a resident who believes they've followed every instruction could unknowingly submit a sample collected under incorrect conditions.</p>
`],
  ['Our Solution', `
<p>Verax is a reusable monitoring device that attaches to an outdoor faucet and records household water pressure throughout the stagnation period.</p>
<p>When someone uses water inside the house, it can produce a measurable change in pressure. Our detection algorithm is designed to identify these changes and document potential interruptions.</p>
<p>Each monitoring session is associated with a unique sample ID, allowing utilities to review the conditions before collection alongside the laboratory results.</p>
<h3>Attach</h3>
<p>Connect Verax to a compatible outdoor faucet without permanently modifying the household's plumbing.</p>
<h3>Monitor</h3>
<p>Record household water pressure throughout the required stagnation period.</p>
<h3>Verify</h3>
<p>Generate a digital verification record documenting potential water-use events, monitoring duration and data completeness.</p>
`],
  ['Our Products', `
<div class="home-v1">
<div>
<h3>Verax V1</h3>
<p><strong>Stagnation Verification</strong></p>
<p>Our first-generation product consists of a reusable pressure logger, a household water-use detection algorithm and a tamper-evident digital verification record.</p>
<p>V1 gives utilities additional information about what happened before a residential lead sample was collected.</p>
<a class="action" href="#innovation-verax-v1">Explore V1 <span>→</span></a>
</div>
${cadRender('hero')}
</div>
<h3>Verax V2</h3>
<p><strong>Automated Sample Collection</strong></p>
<p>Our second-generation product extends Verax to the collection process itself. A motorized platform moves collection bottles beneath a running faucet, while load cells measure the volume of water collected.</p>
<p>Water flows directly from the faucet into the bottles, without passing through additional tubing or valves.</p>
<p>V2 is our next stage of product development.</p>
<a class="action" href="#innovation-verax-v2">Explore V2 <span>→</span></a>
`],
  ['Equipment Reuse', `
<p>We designed Verax to work alongside the sampling kits utilities already distribute. Once a resident completes their sampling procedure, the device can be returned, inspected and distributed to another household.</p>
<p>This allows utilities to monitor multiple households using the same equipment without requiring residents to purchase their own devices.</p>
`],
  ['Our Research', `
<p>Our research examines whether indoor water use can be detected from an outdoor faucet, how utilities currently document residential sampling conditions and how Verax could improve the process.</p>
<a class="action" href="#validation">View Our Research <span>→</span></a>
`],
  ['Team Verax', `
<p>We are four high school students from Fullerton, California, developing Verax for the 2026–2027 Conrad Challenge.</p>
<p>Our project began with a question we encountered while researching residential lead testing: how can someone collecting a water sample know what happened throughout their entire household during the preceding six hours?</p>
<a class="action" href="#team">Meet Our Team <span>→</span></a>
`]
 ],
 business: [
  ['Business Model Canvas', `
<div class="scroll"><table><thead><tr><th scope="col">Element</th><th scope="col">Verax</th></tr></thead><tbody>
<tr><th scope="row">Key partners</th><td>Water utilities, laboratories, suppliers and manufacturers</td></tr>
<tr><th scope="row">Key activities</th><td>Hardware development, algorithm testing, equipment maintenance and distribution</td></tr>
<tr><th scope="row">Key resources</th><td>Logger fleet, pressure datasets and verification software</td></tr>
<tr><th scope="row">Value proposition</th><td>Independent monitoring associated with residential lead samples</td></tr>
<tr><th scope="row">Customer relationships</th><td>Utility pilots, staff training and recurring agreements</td></tr>
<tr><th scope="row">Customer segments</th><td>Water utilities and environmental laboratories</td></tr>
<tr><th scope="row">Channels</th><td>Direct utility relationships and laboratory distribution</td></tr>
<tr><th scope="row">Cost structure</th><td>Hardware, shipping, handling, maintenance and software</td></tr>
<tr><th scope="row">Revenue streams</th><td>Per-event leases, recurring agreements and future V2 services</td></tr>
</tbody></table></div>
`],
  ['SWOT Analysis', `
<div class="scroll"><table><thead><tr><th scope="col">Strengths</th><th scope="col">Weaknesses</th></tr></thead><tbody>
<tr><th scope="row">Temporary faucet installation</th><td>Variation between household plumbing systems</td></tr>
<tr><th scope="row">Reusable hardware</th><td>Equipment recovery requirements</td></tr>
<tr><th scope="row">Sample-linked monitoring</th><td>Early-stage field validation</td></tr>
<tr><th scope="row">Low bundled distribution costs</th><td>Compatibility with outdoor faucets</td></tr>
<tr><th scope="row">Expansion into automated sampling</th><td>Initial development expenses</td></tr>
</tbody></table></div>
<div class="scroll"><table><thead><tr><th scope="col">Opportunities</th><th scope="col">Threats</th></tr></thead><tbody>
<tr><th scope="row">Updated lead monitoring requirements</th><td>Lengthy utility purchasing processes</td></tr>
<tr><th scope="row">Laboratory distribution partnerships</th><td>Established monitoring technologies</td></tr>
<tr><th scope="row">Digitization of sampling records</th><td>Inexpensive conventional sampling kits</td></tr>
<tr><th scope="row">Future V2 services</th><td>Changes in sampling requirements</td></tr>
</tbody></table></div>
`],
  ['PESTLE Analysis', `
<div class="scroll"><table><thead><tr><th scope="col">Factor</th><th scope="col">Relevance to Verax</th></tr></thead><tbody>
<tr><th scope="row">Political</th><td>Government investment in lead service line replacement and drinking water infrastructure</td></tr>
<tr><th scope="row">Economic</th><td>Utility budgets, shipping expenses and the cost of repeat sampling</td></tr>
<tr><th scope="row">Social</th><td>Public concern about lead exposure and accessibility of residential testing</td></tr>
<tr><th scope="row">Technological</th><td>Pressure sensor accuracy, battery life and digital record systems</td></tr>
<tr><th scope="row">Legal</th><td>Sampling regulations, equipment safety and household data privacy</td></tr>
<tr><th scope="row">Environmental</th><td>Equipment reuse, shipping materials and electronic waste</td></tr>
</tbody></table></div>
`],
  ["Porter's Five Forces", `
<div class="scroll"><table><thead><tr><th scope="col">Competitive force</th><th scope="col">Assessment</th><th scope="col">Reasoning</th></tr></thead><tbody>
<tr><th scope="row">Buyer power</th><td>High</td><td>Utilities can choose whether additional monitoring is worth the expense.</td></tr>
<tr><th scope="row">Supplier power</th><td>Low to moderate</td><td>Most electronic components have alternatives, although sensor quality is important.</td></tr>
<tr><th scope="row">Threat of new entrants</th><td>Moderate</td><td>The hardware is accessible, but developing reliable detection software requires testing.</td></tr>
<tr><th scope="row">Threat of substitutes</th><td>High</td><td>Utilities already have conventional sampling methods and may have access to other monitoring technologies.</td></tr>
<tr><th scope="row">Competitive rivalry</th><td>Moderate</td><td>Existing companies serve related water-monitoring markets.</td></tr>
</tbody></table></div>
<p>These assessments represent our team's evaluation of the proposed market.</p>
`],
  ['Risk Management', `
<div class="scroll"><table><thead><tr><th scope="col">Risk</th><th scope="col">Response</th></tr></thead><tbody>
<tr><th scope="row">Small water draws are difficult to detect</th><td>Test sensor sensitivity and household-specific calibration</td></tr>
<tr><th scope="row">Utilities are unwilling to pay $45</th><td>Evaluate targeted deployment and pricing during pilots</td></tr>
<tr><th scope="row">Devices are not returned</th><td>Track equipment and account for replacement costs</td></tr>
<tr><th scope="row">Residents encounter installation problems</th><td>Simplify instructions and investigate assisted setup</td></tr>
<tr><th scope="row">Records are incomplete or modified</th><td>Identify missing data and develop tamper-evident records</td></tr>
<tr><th scope="row">Water is lost during V2 bottle transitions</th><td>Test positioning speed and collection accuracy</td></tr>
</tbody></table></div>
`]
 ],
 team: [
  ['Our Story', `
<p>The four of us met doing iGEM, which is a huge international synthetic biology competition. Our team, Genesis, was nominated for Best Model, one of the special prizes, and modeling is the part we got really into. We were trying to predict how a fungus would grow under stress, so we spent a lot of that season running simulations and arguing about which variables mattered. We also wrote our own software to measure the growth because doing it by eye was hard.</p>
<p>After iGEM we wanted to do another project together, and lead was an easy choice. Our families are from India, Pakistan and Russia, and all of us know a friend or relative who has had lead poisoning.</p>
<p>We started by reading datasets of lead levels in home drinking water. At some point Zaid asked how anyone actually gets these numbers, and we didn't know. It turns out that a lot of the time, the person living there collects the sample. The utility gives them bottles and instructions, and they have to make sure nobody uses any water for at least six hours first.</p>
<p>That seemed like a lot to trust to one person. If your brother flushes the toilet at 3 a.m., the lead reading could change and you'd have no idea. The lab wouldn't know either.</p>
<p>We kept reading about it and then did what we'd done in iGEM, which was build a model. We <a href="#validation-simulation-study">simulated 500,000 water draws</a> to see how much one flush could matter. In some cases it made a home with too much lead look fine.</p>
<p>Verax is the device we're designing to catch that.</p>
`],
  ['Meet Our Team', `

`],
  ['The Conrad Challenge', `
<p>Verax is our submission to the Water Challenge of the 2026–2027 Conrad Challenge.</p>
`]
 ]
}
