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
 innovation: [
  ['Scientific Background', `
<p>Water can leave a treatment facility with very little lead and accumulate lead on its way to a household faucet. Lead-containing pipes, solder and plumbing fixtures can release lead into drinking water.</p>
<p>The concentration measured in a sample depends partly on how long the water has been in contact with these materials. This is why applicable residential lead sampling protocols require a stagnation period of at least six hours.</p>
<p>Under first- and fifth-liter sampling requirements, water is collected sequentially to help utilities investigate lead contributions from different parts of the plumbing system.</p>
<p>When we began researching these procedures, we noticed two opportunities for improvement: monitoring the hours before collection and documenting the collection itself.</p>
`],
  ['Product Development', `
<p>Our original design was a machine that could automatically collect five consecutive liters of water from a kitchen faucet.</p>
<p>However, even if our machine collected every bottle perfectly, we still wouldn't know whether someone had used water during the night.</p>
<p>We decided to divide our innovation into two versions. V1 addresses stagnation, while V2 extends the system to automated sample collection.</p>
`],
  ['Verax V1', `
<h3>Operating Principle</h3>
<p>When someone opens a faucet or flushes a toilet, the movement of water through the plumbing system can produce a change in pressure elsewhere in the house.</p>
<p>This means we may be able to monitor household water use from a single location.</p>
<p>We chose an outdoor faucet because it provides an accessible connection to the plumbing system without requiring residents to modify their pipes.</p>
<h3>Hardware</h3>
<p>Verax connects to a standard three-quarter-inch garden hose thread. Water enters a closed sensing chamber, allowing the pressure transducer to take measurements without continuously drawing water from the plumbing.</p>
<p>A microcontroller records these measurements alongside their timestamps. The device stores the data locally throughout the monitoring period.</p>
<div class="scroll"><table><thead><tr><th scope="col">Component</th><th scope="col">Function</th></tr></thead><tbody>
<tr><th scope="row">Pressure transducer</th><td>Measures household water pressure</td></tr>
<tr><th scope="row">ADS1115</th><td>Converts analog sensor readings into digital measurements</td></tr>
<tr><th scope="row">ESP32</th><td>Processes and records sensor readings</td></tr>
<tr><th scope="row">Real-time clock</th><td>Provides timestamps</td></tr>
<tr><th scope="row">Battery</th><td>Powers the device overnight</td></tr>
<tr><th scope="row">LED and button</th><td>Allow residents to operate the logger</td></tr>
<tr><th scope="row">Protective enclosure</th><td>Houses the electronics</td></tr>
</tbody></table></div>
<p>Our initial enclosure design measures 100 × 68 × 36 mm. The fittings and wetted materials still need leak, compatibility and backflow review before residential testing. We selected a candidate sensor with a measurement range of 0–100 psi and established an initial operating target of at least eight hours.</p>
<h3>Installation</h3>
<p>The resident connects Verax to an outdoor faucet, opens the faucet and activates the device before beginning stagnation.</p>
<p>Because Verax measures pressure through a closed chamber, the faucet does not need to continuously discharge water during monitoring.</p>
`],
  ['Detection Algorithm', `
<p>One of the difficulties with pressure-based monitoring is that two houses can respond very differently to the same water-use event.</p>
<p>A toilet flush might cause a substantial pressure drop in one house and a much smaller drop in another. Using a single threshold across every household could cause us to miss events or mistake normal fluctuations for water use.</p>
<p>Our algorithm is designed to account for these differences by establishing a household-specific pressure baseline.</p>
<h3>Baseline Calibration</h3>
<p>The device measures normal pressure and its variation during a quiet period.</p>
<h3>Signal Processing</h3>
<p>Sensor noise is reduced while preserving short pressure changes that may indicate water use.</p>
<h3>Event Detection</h3>
<p>The algorithm examines the magnitude, duration and rate of pressure changes.</p>
<h3>Record Generation</h3>
<p>Potential interruptions are recorded with timestamps. Missing measurements and interruptions in monitoring are also identified.</p>
<p>Our experimental results will help us determine the thresholds and calibration methods used in the final algorithm.</p>
`],
  ['Digital Verification Record', `
<p>Detecting a pressure event is only useful to a utility if it can connect that event to the correct sample.</p>
<p>Each Verax monitoring session is associated with a unique sampling kit ID. When the sample reaches the laboratory, its identification number can be used to retrieve the corresponding monitoring record.</p>
<div class="scroll"><table><thead><tr><th scope="col">Record field</th><th scope="col">Information</th></tr></thead><tbody>
<tr><th scope="row">Sample ID</th><td>Identification number associated with the collection kit</td></tr>
<tr><th scope="row">Device ID</th><td>Logger used during monitoring</td></tr>
<tr><th scope="row">Start and end times</th><td>Duration of the monitoring session</td></tr>
<tr><th scope="row">Pressure events</th><td>Time and characteristics of potential interruptions</td></tr>
<tr><th scope="row">Data completeness</th><td>Missing or interrupted measurements</td></tr>
<tr><th scope="row">Tamper indicators</th><td>Potential interference with the device or record</td></tr>
<tr><th scope="row">Review status</th><td>Summary of the monitoring findings</td></tr>
</tbody></table></div>
<p>We are designing the record to be tamper-evident through timestamped measurements, device identification and digital signatures.</p>
<p>The record gives utilities additional evidence when reviewing a sample. Decisions regarding regulatory sample validity remain with the appropriate authorities.</p>
`],
  ['Interactive Simulator', `
<p>These examples use simulated pressure measurements to demonstrate the intended operation of Verax.</p>
`],
  ['Verax V2', `
<h3>Automated Sample Collection</h3>
<p>Our second-generation design automates sequential water collection.</p>
<p>One of our main concerns was introducing contamination through the sampling device itself. When lead is being measured at concentrations of parts per billion, adding unnecessary tubing or valves to the collection process creates another potential source of contamination.</p>
<p>Our solution was to move the bottles instead of redirecting the water.</p>
<p>A motorized platform positions collection bottles underneath the faucet. Load cells measure the mass of water entering each bottle. Once approximately one liter has been collected, the platform moves the next bottle into position.</p>
<p>Water flows directly from the faucet into the collection bottles without passing through the automated mechanism.</p>
<p>The collection times and measured volumes can then be incorporated into the verification record developed for V1.</p>
<p>Our main engineering challenge for V2 is maintaining continuous collection while minimizing water loss between bottles.</p>
`],
  ['Novelty', `
<p>Pressure-based water monitoring already exists. HydroSense, a research project developed at the University of Washington, demonstrated how household water-use events could be detected through pressure measurements at a single location.</p>
<p>We also examined commercial water monitors such as Flume, Flo by Moen and Phyn.</p>
<p>These technologies helped us understand what was already possible. However, their primary applications are household consumption monitoring and leak detection.</p>
<p>Verax applies these principles to residential lead sampling.</p>
<p>We are developing a system that connects the stagnation period to an individual sample, identifies potential interruptions and provides a record that utilities can review.</p>
<p>The device is also designed for temporary installation and repeated deployment across different households. A utility can distribute Verax with its sampling bottles, recover it after collection and send it to another resident.</p>
<p>V2 extends this same record to the collection process.</p>
<div class="scroll"><table><thead><tr><th scope="col">Technology</th><th scope="col">Primary application</th></tr></thead><tbody>
<tr><th scope="row">HydroSense</th><td>Single-point household water-use detection</td></tr>
<tr><th scope="row">Flume</th><td>Household water consumption monitoring</td></tr>
<tr><th scope="row">Flo by Moen</th><td>Water monitoring and leak protection</td></tr>
<tr><th scope="row">Traditional lead sampling kits</th><td>Residential water collection</td></tr>
<tr><th scope="row">Verax</th><td>Monitoring and documenting residential lead sampling conditions</td></tr>
</tbody></table></div>
`],
  ['Intellectual Property', `
<p>Our prior-art research examines existing pressure-monitoring technologies, water-use detection methods and sampling equipment.</p>
<p>We do not claim to have invented single-point pressure sensing. Our work focuses on its integration with sample identification, stagnation assessment and utility sampling procedures.</p>
<p>As we develop Verax, our competitive advantage will come from the software, household pressure datasets and sampling-specific verification system.</p>
<p>We plan to protect our software through copyright and retain proprietary calibration methods as trade secrets. We are not pursuing a patent filing at this stage.</p>
`]
 ],
 validation: [
  ['Research Objectives', `
<p>Before building an electronic pressure logger, we needed to answer a more fundamental question: could we observe indoor water use from an outdoor faucet?</p>
<p>We also wanted to understand how utilities currently document residential sampling conditions and whether the information provided by Verax would be useful to them.</p>
`],
  ['Pressure Gauge Experiments', `
<h3>Experimental Design</h3>
<p>We designed an experiment using a mechanical water pressure gauge attached to an outdoor faucet.</p>
<p>Each experiment begins with a ten-minute baseline measurement. We then activate different fixtures inside the house and record the pressure response at the outdoor faucet.</p>
<p>We included fixtures with different water demands because detecting a shower or toilet flush alone would tell us very little about our ability to detect smaller interruptions.</p>
<div class="scroll"><table><thead><tr><th scope="col">Household activity</th><th scope="col">Trials per household</th></tr></thead><tbody>
<tr><th scope="row">Toilet flush</th><td>5</td></tr>
<tr><th scope="row">Kitchen faucet</th><td>5</td></tr>
<tr><th scope="row">Bathroom faucet at low flow</th><td>5</td></tr>
<tr><th scope="row">Shower</th><td>3</td></tr>
<tr><th scope="row">Refrigerator water dispenser or ice maker</th><td>3</td></tr>
<tr><th scope="row">Total</th><td>21</td></tr>
</tbody></table></div>
<p>For each trial, we record the baseline pressure, minimum observed pressure and whether the event produced a distinguishable pressure change.</p>
<p>Repeating the experiment across different households allows us to examine how plumbing configurations influence our measurements.</p>
<p>Experimental results are pending.</p>
`],
  ['Overnight Monitoring', `
<p>Controlled fixture experiments help us determine whether water-use events can produce measurable pressure changes. Our next question is whether we can distinguish these events from normal pressure fluctuations over an entire night.</p>
<p>We will compare timestamped logger measurements with independently documented household water use.</p>
<p>This allows us to evaluate both missed events and false alarms.</p>
<div class="scroll"><table><thead><tr><th scope="col">Performance measure</th><th scope="col">Target or evaluation method</th></tr></thead><tbody>
<tr><th scope="row">Monitoring duration</th><td>At least 8 hours</td></tr>
<tr><th scope="row">Controlled event detection</th><td>At least 95%</td></tr>
<tr><th scope="row">False alarms</th><td>Number per monitored hour</td></tr>
<tr><th scope="row">Data completeness</th><td>Percentage of expected measurements recorded</td></tr>
<tr><th scope="row">Household compatibility</th><td>Performance across different plumbing configurations</td></tr>
</tbody></table></div>
<p>The 95% detection rate is our initial engineering target. We will report measured performance separately.</p>
`],
  ['Sampling Form Audit', `
<p>While researching residential lead testing, we noticed that utilities use different instructions and certification forms.</p>
<p>We designed an audit of 30 sampling forms to examine what utilities ask residents to document and whether they have any independent means of checking stagnation.</p>
<p>Our audit considers the following questions:</p>
<ul>
<li>Does the form specify a minimum stagnation period?</li>
<li>Does it require residents to record the start and end times?</li>
<li>Does the resident certify that the instructions were followed?</li>
<li>Is there a verification method beyond the resident's account?</li>
<li>What instructions are provided if the sampling procedure is interrupted?</li>
</ul>
<p>Audit counts and reviewer agreement are pending.</p>
`],
  ['Customer Discovery', `
<p>Developing a device that can detect water use is only part of the project. We also need to understand what utilities would actually do with that information.</p>
<p>We identified utility personnel and environmental laboratory professionals as potential sources of feedback.</p>
<p>Our outreach focuses on how residential samples are collected, what happens when sampling instructions are not followed and how much time and money utilities spend addressing collection problems.</p>
<p>We also ask whether a monitoring device could be distributed with existing sampling kits.</p>
<p>Interview findings and approved quotations are pending.</p>
`],
  ['V2 Testing', `
<p>Our automated sampler introduces a different set of engineering challenges.</p>
<p>We will evaluate the accuracy of the collected volumes at different faucet flow rates and measure the amount of water lost when the platform changes bottles.</p>
<p>We also intend to compare manually and automatically collected samples through laboratory analysis to investigate whether the automated collection process preserves sample integrity.</p>
`],
  ['Development Progress', `
<p>Our immediate priority is establishing the performance of V1 across different households. These measurements will help us refine the detection algorithm before moving toward utility pilots.</p>
<p>The automated sampling mechanism will be developed separately as V2.</p>
`]
 ],
 business: [
  ['Business Overview', `
<p>Our customers are water utilities, but the people operating Verax are residents. This distinction influenced how we designed our business.</p>
<p>We didn't want utilities to purchase a separate device for every household they test. Residential lead sampling occurs periodically, which means a device can be recovered and reused once a sampling event is completed.</p>
<p>Our business model is based on a $45 lease per sampling event. Utilities receive temporary use of the logger and access to its verification record.</p>
<div class="scroll"><table><thead><tr><th scope="col">Key metric</th><th scope="col">Estimate</th></tr></thead><tbody>
<tr><th scope="row">Price per sampling event</th><td>$45</td></tr>
<tr><th scope="row">Initial US market opportunity</th><td>$20.25 million</td></tr>
<tr><th scope="row">Bundled contribution margin</th><td>60%</td></tr>
<tr><th scope="row">Initial funding target</th><td>$85,000</td></tr>
</tbody></table></div>
<p>All financial estimates on this page apply to V1. The manufacturing costs and pricing of V2 will be developed separately.</p>
`],
  ['Stakeholder Analysis', `
<h3>Water Utilities</h3>
<p>Utilities coordinate residential sampling programs and review the resulting records. They are our primary customers.</p>
<h3>Residents</h3>
<p>Residents install and operate Verax. The device must be simple enough for someone with no technical experience to use correctly.</p>
<h3>Environmental Laboratories</h3>
<p>Laboratories analyze the collected samples. Those that already distribute sampling kits could also help us distribute Verax.</p>
<h3>Regulatory Agencies</h3>
<p>Federal and state agencies establish sampling requirements and oversee compliance. These requirements influence how we design and present our monitoring records.</p>
<h3>Communities</h3>
<p>Residents benefit from the information utilities obtain through drinking water monitoring.</p>
`],
  ['Value Proposition', `
<p>A utility receiving a conventional residential lead sample may have a completed certification form but little independent information about water use during the preceding night.</p>
<p>Verax provides a timestamped pressure record associated with that sample.</p>
<div class="scroll"><table><thead><tr><th scope="col">Customer need</th><th scope="col">Verax feature</th></tr></thead><tbody>
<tr><th scope="row">Documentation of stagnation</th><td>Overnight pressure monitoring</td></tr>
<tr><th scope="row">Identification of potential interruptions</th><td>Household-specific detection algorithm</td></tr>
<tr><th scope="row">Matching records to samples</th><td>Unique sampling kit IDs</td></tr>
<tr><th scope="row">Simple residential installation</th><td>Standard outdoor faucet connection</td></tr>
<tr><th scope="row">Manageable deployment costs</th><td>Reusable equipment</td></tr>
</tbody></table></div>
<p>The value of Verax comes from providing this information within the utility's existing sampling process.</p>
`],
  ['Market Analysis', `
<h3>Total Addressable Market</h3>
<p>We calculated our market using the estimated number of residential lead sampling events in the United States. We chose this approach because the value of the entire water treatment industry tells us very little about how many Verax devices we could realistically deploy.</p>
<p>Our model considers water system size, lead service line status and applicable monitoring frequencies.</p>
<p>We estimate approximately 450,000 sampling events in the initial monitoring year. At $45 per event, this represents a market opportunity of $20.25 million.</p>
<p>Under a reduced-monitoring scenario, we estimate approximately 170,000 annual sampling events, representing $7.65 million.</p>
<h3>Serviceable Available Market</h3>
<p>Our initial target consists of approximately 1,400 water systems serving more than 10,000 people with known lead service lines.</p>
<p>Using the sampling frequencies in our initial-year model, we estimate approximately 180,000 eligible sampling events. At our proposed price, this represents an $8.1 million market.</p>
<h3>Serviceable Obtainable Market</h3>
<p>Our third-year goal is to reach 1,800 sampling events annually.</p>
<p>For perspective, 15 utilities conducting two annual monitoring rounds of 60 households each would account for 1,800 events.</p>
<p>This would generate $81,000 in annual revenue.</p>
<div class="scroll"><table><thead><tr><th scope="col">Market</th><th scope="col">Estimated sampling events</th><th scope="col">Estimated value</th></tr></thead><tbody>
<tr><th scope="row">Initial-year TAM</th><td>450,000</td><td>$20.25M</td></tr>
<tr><th scope="row">Reduced-monitoring TAM</th><td>170,000</td><td>$7.65M</td></tr>
<tr><th scope="row">Initial-year SAM</th><td>180,000</td><td>$8.1M</td></tr>
<tr><th scope="row">Year-three sales target</th><td>1,800</td><td>$81,000</td></tr>
</tbody></table></div>
<p>These are planning estimates and sales targets. The initial-year SAM uses a different schedule from the reduced-monitoring scenario.</p>
`],
  ['Target Customers', `
<h3>Water Utilities</h3>
<p>We intend to prioritize utilities with substantial lead monitoring requirements. These organizations already have established methods of distributing sampling kits and coordinating laboratory analysis.</p>
<h3>Environmental Laboratories</h3>
<p>Some laboratories distribute sampling materials to multiple utilities. A distribution agreement with one laboratory could therefore help us reach several utility customers.</p>
<h3>Geographic Strategy</h3>
<p>Our team is based in Fullerton, California, making Southern California a practical location for prototype testing.</p>
<p>However, our commercial market is not limited to California. We intend to prioritize regions with substantial lead service line inventories, where residential lead monitoring is particularly relevant.</p>
`],
  ['Competitive Analysis', `
<p>We examined both conventional sampling methods and existing household water monitors.</p>
<h3>Traditional Sampling Kits</h3>
<p>Conventional kits are inexpensive and familiar to utilities. They generally include bottles, collection instructions and a form completed by the resident.</p>
<p>Verax is designed to work alongside these kits by providing additional information about the stagnation period.</p>
<h3>Flume</h3>
<p>Flume uses a sensor attached to a compatible water meter to monitor household water consumption and identify unusual usage.</p>
<h3>Flo by Moen</h3>
<p>Flo by Moen is designed for continuous household water monitoring and leak protection. It is installed within the plumbing system.</p>
<h3>Phyn</h3>
<p>Phyn offers household water monitoring and leak detection technologies that analyze changes in water use and pressure.</p>
<h3>HydroSense</h3>
<p>HydroSense demonstrated that household water-use events could be identified using pressure measurements from a single location. This research is particularly relevant to the development of our detection algorithm.</p>
<h3>Competitive Comparison</h3>
<div class="scroll"><table><thead><tr><th scope="col">Capability</th><th scope="col">Traditional kits</th><th scope="col">Household monitors</th><th scope="col">Verax V1</th><th scope="col">Verax V2</th></tr></thead><tbody>
<tr><th scope="row">Residential lead sampling</th><td>Yes</td><td>Not primary application</td><td>Designed for this</td><td>Designed for this</td></tr>
<tr><th scope="row">Independent water-use monitoring</th><td>Generally no</td><td>Varies</td><td>Planned</td><td>Builds on V1</td></tr>
<tr><th scope="row">Sample-linked monitoring record</th><td>Varies</td><td>Not typical</td><td>Planned</td><td>Planned</td></tr>
<tr><th scope="row">Reusable utility deployment</th><td>Varies</td><td>Varies</td><td>Yes, by design</td><td>Yes, by design</td></tr>
<tr><th scope="row">Automated sequential collection</th><td>No</td><td>No</td><td>No</td><td>Planned</td></tr>
</tbody></table></div>
<p>We see existing water-monitoring technologies as evidence that household water-use detection is possible. Our focus is on developing that capability into a product designed around residential lead sampling.</p>
`],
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
  ['Revenue Model', `
<p>Utilities pay $45 for each sampling event that uses Verax.</p>
<p>Once the resident collects their sample, the logger is returned and inspected before being distributed to another household.</p>
<p>This allows the same device to generate revenue across multiple sampling events.</p>
<p>We also plan to offer recurring service agreements to utilities that conduct regular monitoring rounds.</p>
`],
  ['Manufacturing Costs', `
<p>Our initial component estimate is based on the hardware selected for V1.</p>
<div class="scroll"><table><thead><tr><th scope="col">Component group</th><th scope="col">Estimated cost</th></tr></thead><tbody>
<tr><th scope="row">Pressure sensor and adapter</th><td>$80.95</td></tr>
<tr><th scope="row">Controller and converter</th><td>$34.90</td></tr>
<tr><th scope="row">Clock, power supply and battery</th><td>$24.80</td></tr>
<tr><th scope="row">Enclosure, seals and hardware</th><td>$15.45</td></tr>
<tr><th scope="row">Total</th><td>$156.10</td></tr>
</tbody></table></div>
<p>The pressure sensor accounts for approximately half of our initial component expenses.</p>
<p>As we develop the electronic prototype, we will investigate whether lower-cost sensors can provide the measurement performance we need. Larger production runs may also allow us to reduce costs through custom circuit boards and manufactured enclosures.</p>
`],
  ['Distribution Costs', `
<p>One of the most important findings from our cost model was how much shipping affected our business.</p>
<p>Sending Verax separately from the sampling bottles would add an estimated $17 to each deployment.</p>
<p>If we distribute the logger alongside the utility's existing sampling kit, we could avoid much of that additional expense.</p>
<div class="scroll"><table><thead><tr><th scope="col">Expense</th><th scope="col">Standalone</th><th scope="col">Bundled</th></tr></thead><tbody>
<tr><th scope="row">Additional round-trip shipping</th><td>$17.00</td><td>$0.00</td></tr>
<tr><th scope="row">Handling</th><td>$3.33</td><td>$3.33</td></tr>
<tr><th scope="row">Equipment loss allowance</th><td>$7.81</td><td>$7.81</td></tr>
<tr><th scope="row">Equipment wear</th><td>$3.90</td><td>$3.90</td></tr>
<tr><th scope="row">Consumables and support</th><td>$3.00</td><td>$3.00</td></tr>
<tr><th scope="row">Total</th><td>$35.04</td><td>$18.04</td></tr>
</tbody></table></div>
<p>Our model assumes a 5% equipment loss allowance, approximately 40 uses per logger and ten minutes of handling per deployment.</p>
<p>We use rounded costs of $35 and $18 in our financial projections.</p>
`],
  ['Revenue and Cost Per Use', `
<div class="scroll"><table><thead><tr><th scope="col">Metric</th><th scope="col">Standalone</th><th scope="col">Bundled</th></tr></thead><tbody>
<tr><th scope="row">Revenue per event</th><td>$45</td><td>$45</td></tr>
<tr><th scope="row">Cost per event</th><td>$35</td><td>$18</td></tr>
<tr><th scope="row">Contribution per event</th><td>$10</td><td>$27</td></tr>
<tr><th scope="row">Contribution margin</th><td>22.2%</td><td>60%</td></tr>
</tbody></table></div>
<p>Bundled distribution reduces our estimated cost per use by approximately 49%.</p>
<p>This is why we consider laboratory partnerships an important part of our business. They could improve both our distribution network and our financial performance.</p>
`],
  ['Financial Projections', `
<p>We developed three sales scenarios to examine how different adoption rates would affect revenue.</p>
<h3>Annual Sampling Events</h3>
<div class="scroll"><table><thead><tr><th scope="col">Scenario</th><th scope="col">Year 1</th><th scope="col">Year 2</th><th scope="col">Year 3</th></tr></thead><tbody>
<tr><th scope="row">Low adoption</th><td>100</td><td>350</td><td>900</td></tr>
<tr><th scope="row">Base case</th><td>250</td><td>800</td><td>1,800</td></tr>
<tr><th scope="row">High adoption</th><td>500</td><td>1,500</td><td>3,500</td></tr>
</tbody></table></div>
<h3>Annual Revenue</h3>
<div class="scroll"><table><thead><tr><th scope="col">Scenario</th><th scope="col">Year 1</th><th scope="col">Year 2</th><th scope="col">Year 3</th></tr></thead><tbody>
<tr><th scope="row">Low adoption</th><td>$4,500</td><td>$15,750</td><td>$40,500</td></tr>
<tr><th scope="row">Base case</th><td>$11,250</td><td>$36,000</td><td>$81,000</td></tr>
<tr><th scope="row">High adoption</th><td>$22,500</td><td>$67,500</td><td>$157,500</td></tr>
</tbody></table></div>
<h3>Base Case Financial Model</h3>
<div class="scroll"><table><thead><tr><th scope="col">Metric</th><th scope="col">Year 1</th><th scope="col">Year 2</th><th scope="col">Year 3</th></tr></thead><tbody>
<tr><th scope="row">Revenue</th><td>$11,250</td><td>$36,000</td><td>$81,000</td></tr>
<tr><th scope="row">Variable expenses</th><td>$4,500</td><td>$14,400</td><td>$32,400</td></tr>
<tr><th scope="row">Contribution</th><td>$6,750</td><td>$21,600</td><td>$48,600</td></tr>
</tbody></table></div>
<p>Our base case assumes bundled distribution at $18 per event. Contribution is the amount remaining after variable expenses and before fixed operating expenses.</p>
`],
  ['Break-Even Analysis', `
<p>Using an illustrative annual fixed operating expense of $29,500, we calculated the number of sampling events required to cover our modeled operating costs.</p>
<div class="scroll"><table><thead><tr><th scope="col">Distribution model</th><th scope="col">Break-even volume</th></tr></thead><tbody>
<tr><th scope="row">Standalone</th><td>2,950 events</td></tr>
<tr><th scope="row">Bundled</th><td>1,093 events</td></tr>
</tbody></table></div>
<p>Under our third-year base case, bundled distribution would generate $48,600 in contribution. After the modeled fixed operating expenses, approximately $19,100 would remain.</p>
<h3>Financial Calculator</h3>
<p>Adjust the price, cost per use and annual sampling volume to explore how these variables affect our financial model.</p>
`],
  ['Customer Return on Investment', `
<p>We also wanted to examine the financial model from the perspective of a utility.</p>
<p>Consider a hypothetical utility conducting 1,000 residential sampling events each year.</p>
<p>If 15% of those events would otherwise require avoidable repeat collection, each repeat costs $150 and Verax prevents 70% of those repeats, the utility would save $15,750.</p>
<p>However, deploying Verax across all 1,000 events at $45 each would cost $45,000.</p>
<p>This calculation showed us that preventing repeat collection alone may not justify deployment across every household.</p>
<p>We therefore intend to investigate targeted deployment, particularly in situations where utilities place greater value on additional sampling documentation.</p>
<p>Our pilots will measure collection outcomes, staff time and willingness to pay. These findings will help us determine where Verax offers the greatest value.</p>
`],
  ['Equipment Reuse', `
<p>A utility sampling 1,800 households does not necessarily need 1,800 loggers.</p>
<p>Using a ten-day deployment and return period and 75% fleet utilization, we estimate that approximately 66 devices could support 1,800 annual sampling events if demand were distributed evenly throughout the year.</p>
<p>At our rounded component cost of $156, this represents approximately $10,296 in hardware component expenses.</p>
<p>Actual fleet requirements will depend on the concentration of sampling rounds, equipment maintenance and return rates.</p>
<h3>Equipment Lifecycle</h3>
<ol>
<li>Prepare and inspect the logger.</li>
<li>Distribute it with a sampling kit.</li>
<li>Monitor the household during stagnation.</li>
<li>Recover the device after collection.</li>
<li>Inspect and prepare it for another household.</li>
</ol>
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
  ['Go-to-Market Strategy', `
<h3>Prototype Development</h3>
<p>Our first stage focuses on household experiments, the electronic logger and the verification software.</p>
<h3>Utility Pilots</h3>
<p>We intend to work with utilities to test Verax alongside their existing sampling kits.</p>
<p>These pilots will help us evaluate installation, detection performance, equipment recovery and the usefulness of our records.</p>
<h3>Commercial Deployment</h3>
<p>We plan to approach utilities with substantial residential lead monitoring requirements. Pilot findings will help establish our pricing and service agreements.</p>
<h3>Laboratory Partnerships</h3>
<p>Working with laboratories that already distribute sampling kits could reduce our shipping expenses and help us reach multiple utilities.</p>
<h3>Product Expansion</h3>
<p>Once we establish the performance of V1, we intend to develop V2 as an additional service for existing customers.</p>
`],
  ['Fundraising', `
<p>We divided our initial funding requirements into three stages.</p>
<div class="scroll"><table><thead><tr><th scope="col">Stage</th><th scope="col">Funding</th><th scope="col">Purpose</th></tr></thead><tbody>
<tr><th scope="row">Prototype development</th><td>$3,300</td><td>Six loggers, household testing and intellectual property guidance</td></tr>
<tr><th scope="row">Pilot development</th><td>$14,300</td><td>Thirty loggers and approximately 120 pilot events</td></tr>
<tr><th scope="row">Commercial preparation</th><td>$67,000</td><td>Larger production run, tooling and certification</td></tr>
<tr><th scope="row">Total</th><td>$84,600</td><td>Approximately $85,000</td></tr>
</tbody></table></div>
<p>We plan to pursue innovation competition funding, environmental technology grants and paid utility pilots.</p>
<p>Our first funding priority is the development and validation of the electronic logger. Larger investments will support pilot deployment and manufacturing.</p>
`],
  ['Commercial Roadmap', `
<div class="scroll"><table><thead><tr><th scope="col">Period</th><th scope="col">Milestone</th></tr></thead><tbody>
<tr><th scope="row">Months 0–3</th><td>Household pressure studies and customer discovery</td></tr>
<tr><th scope="row">Months 3–6</th><td>Electronic logger and verification software</td></tr>
<tr><th scope="row">Months 6–12</th><td>Household validation and durability testing</td></tr>
<tr><th scope="row">Months 12–18</th><td>Utility pilots</td></tr>
<tr><th scope="row">Months 18–24</th><td>Recurring service agreements and laboratory partnerships</td></tr>
<tr><th scope="row">Months 24–36</th><td>V2 development</td></tr>
</tbody></table></div>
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
 impact: [
  ['Public Health', `
<p>Lead exposure is particularly harmful to children and can affect neurological development.</p>
<p>Water utilities use residential lead samples to investigate exposure and make decisions about drinking water. We want to improve the information available to utilities when they review those samples, particularly when residents may be unaware of interruptions during stagnation.</p>
<p>A pressure record cannot establish whether water is safe to drink.</p>
`],
  ['Accessibility', `
<p>We chose an outdoor faucet connection because we didn't want residents to have to modify their plumbing or install a permanent monitoring system.</p>
<p>Verax is designed to operate using a button and status light. Local data storage also allows us to explore deployment without requiring every participating resident to own a smartphone or have internet access.</p>
<p>Homes without a compatible faucet can continue to use conventional sampling. We plan to use kit IDs and leave the address key with the utility.</p>
`],
  ['Sustainability', `
<p>Our business depends on recovering and reusing the same equipment across multiple households.</p>
<p>Under our initial fleet model, approximately 66 loggers could support 1,800 annual sampling events.</p>
<p>We also intend to distribute Verax alongside existing sampling kits, reducing the need for separate shipments and packaging.</p>
`],
  ['Sustainable Development Goals', `
<h3>SDG 3: Good Health and Well-Being</h3>
<p>Improving documentation within residential lead monitoring programs.</p>
<h3>SDG 6: Clean Water and Sanitation</h3>
<p>Supporting the collection of reliable drinking water monitoring information.</p>
<h3>SDG 9: Industry, Innovation and Infrastructure</h3>
<p>Applying pressure sensing technology to existing water monitoring procedures.</p>
<h3>SDG 12: Responsible Consumption and Production</h3>
<p>Designing equipment for recovery and repeated use.</p>
`]
 ],
 team: [
  ['Our Story', `
<p>Growing up in California, we've heard a lot about water conservation. For the Conrad Challenge, we decided to investigate a different aspect of water: how its quality is monitored.</p>
<p>While researching residential lead testing, we were surprised to learn how much responsibility is placed on the residents collecting the samples. They're instructed to leave water stagnant for at least six hours, but utilities often have little means of independently checking whether this actually happened.</p>
<p>We found this strange. How could a laboratory measure lead concentrations down to parts per billion when something as simple as a family member flushing a toilet could affect the sample without anyone knowing?</p>
<p>Our initial idea was to develop a machine that could automatically collect five consecutive liters of water. However, even if our machine worked perfectly, we still wouldn't know what happened during the preceding six hours.</p>
<p>We began researching methods of detecting household water use and came across pressure-based monitoring technologies. This changed the direction of our project.</p>
<p>We decided to develop the pressure logger first and keep the automated sampler as our second-generation product.</p>
<p>Our goal with Verax is to give utilities information about the conditions under which a sample was collected, something we initially assumed was already a standard part of lead testing.</p>
`],
  ['Meet Our Team', `

`],
  ['The Conrad Challenge', `
<p>Verax is our submission to the Water Challenge of the 2026–2027 Conrad Challenge.</p>
`]
 ]
}
