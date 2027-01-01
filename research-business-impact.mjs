export const researchLead=[
`<strong>We read the forms, asked the experts and built eight computer models.</strong>`,
`Here's what we learned, including the parts that made us change our design.`
]
export const researchOverview=`<dl class="business-overview"><div><dt>lead sampling forms reviewed</dt><dd>10</dd></div><div><dt>experts contacted</dt><dd>12</dd></div><div><dt>simulated water draws</dt><dd>500,000</dd></div><div><dt>computer models</dt><dd>8</dd></div></dl>`
export const researchSections=[
 ['Sampling Form Review', `
<p>Before a lead sample, a resident has to keep the water off for at least six hours. We wanted to know how anyone checks that, so we pulled ten sampling forms and instructions used across the United States, including the EPA's own template.</p>
<p>All ten have the resident write down when the water was last used and sign their name. None of them includes an independent check. None says what to do if somebody uses water by accident, and only Vermont's tells the resident to warn the rest of the household.</p>
<p>Right now, the whole system runs on one person's memory of what everybody else did that night.</p>
<figure class="plan-figure">
<a href="assets/new1_forms.webp" target="_blank" rel="noopener"><img src="assets/new1_forms.webp" alt="Dot chart of ten lead sampling forms. All ten have the resident write the times and sign. One says to tell the household. None says what to do if water is used, and none includes an independent check." loading="lazy"></a>
<figcaption><strong>Sampling Form Review</strong><br>
Forms and instructions from EPA, six states, and three local water systems or counties. <sup><a href="#sources-ref-20" aria-label="Reference 20">[20]</a></sup>
</figcaption>
</figure>
`],
 ['Expert Interviews', `
<p>We emailed 12 experts and have heard back from two so far.</p>
<p><strong>A compliance manager at a city water utility</strong> told us they count on residents to write down truthful times. They've needed only two resamples in two years, because a resample only follows a high result. That answer changed how we saw the problem. If a flush makes a result too low, nothing happens, and nobody goes back to check.</p>
<p><strong>A specialist at a university household water program</strong> told us people will use an extra device if it's easy and they understand why it matters. We took out the on/off button and cut setup down to one blue ring.</p>
`],
 ['Pressure Detection Model', `
<p>The pipes in a house are connected. Open a tap in one room and the pressure can drop everywhere else.</p>
<p>We built a model that makes thousands of virtual homes, each with its own pipes, and runs the water in them. Toilets came through clearly. In homes with a pressure regulator ahead of the outdoor faucet, the model caught 99.9% of toilet refills.</p>
<figure class="plan-figure">
<a href="assets/simulation-1.webp" target="_blank" rel="noopener"><img src="assets/simulation-1.webp" alt="Bar chart of simulated detection rates by fixture." loading="lazy"></a>
<figcaption><strong>Pressure Detection Model</strong><br>
Simulated data.
</figcaption>
</figure>
<p><a class="action" href="#validation-simulation-study">Read the full simulation study <span>→</span></a></p>
`],
 ['Test Flush Calibration', `
<p>Our first detector had a problem. It used the same alert level for every home, and in homes without a pressure regulator it missed a quarter of the large draws. We can't just skip those homes, because plenty of them could have lead pipes.</p>
<p>So we tried something new. During setup, the resident flushes a toilet once. Verax records what that flush looks like in that house and sets its own alert level from it. It also looks for the sharp drop of a valve opening, because pressure changes from the street tend to be slower.</p>
<div data-slot="detectorComparison">

</div>
<p>One flush made a big difference. In homes with no regulator, detection of large draws went from 75% to 92%, and the share of monitoring periods with a false alarm fell from 38% to 17%. Bad samples dropped from 150 to 22 for every 1,000 homes.</p>
<figure class="plan-figure">
<a href="assets/new2_test_flush.webp" target="_blank" rel="noopener"><img src="assets/new2_test_flush.webp" alt="Bar chart. Large draws caught rise from 75% to 92% in homes with no regulator, and from 59% to 88% when the faucet comes before the regulator. Homes with a regulator stay at about 100%." loading="lazy"></a>
<figcaption><strong>Test Flush Calibration: Detection by Plumbing Type</strong><br>
Simulated data.
</figcaption>
</figure>
<figure class="plan-figure">
<a href="assets/new3_hard_homes.webp" target="_blank" rel="noopener"><img src="assets/new3_hard_homes.webp" alt="Bar chart of bad samples per 1,000 homes with no regulator: 150 without Verax, 69 with the first detector and 22 with the test flush detector." loading="lazy"></a>
<figcaption><strong>Test Flush Calibration: Bad Samples Without a Regulator</strong><br>
Simulated data.
</figcaption>
</figure>
<p>The test flush does a second job too. If Verax can't feel it, the home isn't a good fit, and the resident finds out in the first minute instead of after a wasted night. We haven't found another product that calibrates itself this way for a lead test.</p>
`],
 ['Sensor Requirements', `
<p>The pressure sensor was about half the cost of our first parts list, so we tested how good it really needs to be. In compatible homes, the model still caught about 95% of large draws with a sensor four times noisier than the one we'd planned around.</p>
<p>That gives us room to bring the price down.</p>
`],
 ['Citywide Sampling Model', `
<p>A city decides if it has a lead problem by testing a group of homes. We modeled a city with a real problem, at 12 parts per billion, and disturbed the samples in half of its homes. It missed the problem 30% of the time. With Verax, that fell to 12%.</p>
<figure class="plan-figure">
<a href="assets/model1_city_missed.webp" target="_blank" rel="noopener"><img src="assets/model1_city_missed.webp" alt="Line chart of the chance a city misses its lead problem, with and without Verax." loading="lazy"></a>
<figcaption><strong>Citywide Sampling Model</strong></figcaption>
</figure>
`],
 ["Validation Plan", `
<p>Our gauge test runs 21 draws in each home, from a toilet to a fridge dispenser. We wrote our predictions down first, so the test can prove us wrong.</p>
<p>We also worked out how much proof is enough. If Verax catches 59 large draws in a row, we can say with 95% confidence that it catches at least 95% of them. Our plan covers 52, so we're adding at least seven more.</p>
<figure class="plan-figure">
<a href="assets/model5_proof.webp" target="_blank" rel="noopener"><img src="assets/model5_proof.webp" alt="Line chart of the detection rate that can be proven as more draws are tested." loading="lazy"></a>
<figcaption><strong>Validation Plan</strong></figcaption>
</figure>
`],
 ['What Changed Because of Our Research', `
<div class="scroll"><table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th scope="col">What we learned</th>
<th scope="col">What we did</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<th scope="row">A record after the fact can't save a bad sample</th>
<td>Verax warns the resident first</td>
</tr>
<tr class="even">
<th scope="row">Every house reacts differently to a flush</th>
<td>Each home gets its own test flush</td>
</tr>
<tr class="odd">
<th scope="row">Some faucets block the signal</th>
<td>Setup checks the home before the test starts</td>
</tr>
<tr class="even">
<th scope="row">People skip steps that are confusing</th>
<td>No on/off button</td>
</tr>
</tbody>
</table></div>
`],
 ['How the Models Work', `
<details class="section-more"><summary>How the models work</summary><p>The models use pipe friction, regulator behavior, the volume of each draw and the way lead spreads into still water. The test flush model ran 24,000 simulated monitoring periods, each just under two hours long. We chose some inputs ourselves, including street pressure changes, sensor noise, family habits and lead levels. We also assumed that street pressure changes are slower than an indoor valve opening. The bad-sample results don't include the extra nights caused by false alarms, which is the next thing we want to improve in homes without a regulator. AI tools helped us write the code and find the forms.</p>
<p><a class="action" href="assets/verax_computer_models.pdf" download>Download the computer models <span>↓</span></a></p></details>
`]
]

export const businessLead=[
`<strong>For $4,500, a city can protect a full round of lead testing.</strong>`,
`That's 100 homes at $45 each. Chicago pays about $31,000 on average to replace a single lead pipe. <sup><a href="#sources-ref-18" aria-label="Reference 18">[18]</a></sup>`
]
export const businessOverview=`<dl class="business-overview"><div><dt>per home tested</dt><dd>$45</dd></div><div><dt>contribution margin</dt><dd>60%</dd></div><div><dt>first-year US market</dt><dd>$20.25M</dd></div><div><dt>chance of profit in year three</dt><dd>95%</dd></div></dl><p><em>The profit result comes from 100,000 simulated business plans. The market figure is our estimate for the first year of new federal testing rules.</em></p>`
export const businessSections=[
 ['How It Works as a Business', `
<p>Utilities rent Verax for $45 per test. It goes out in the same box as the sample bottles, comes back when the test is done and gets sent to the next home.</p>
<p>The resident uses it, but the utility pays for it. That's why we designed it to fit the kits utilities already mail instead of asking them to start something new.</p>
`],
 ['Value to Utilities', `
<p>Our first idea was that Verax would save money on repeat samples. Then a utility told us it had only needed two in two years. We dropped that argument.</p>
<p>What we're really selling is a result the utility can trust. Cities use lead tests to decide how to treat their water and where to act. A test that reads too low can send those decisions the wrong way, and nothing in the process today would catch it.</p>
<figure class="plan-figure">
<a href="assets/new7_cost.webp" target="_blank" rel="noopener"><img src="assets/new7_cost.webp" alt="Bar chart. Verax in 100 homes costs $4,500. Replacing one lead pipe costs $12,500 on average nationally and $31,000 in Chicago." loading="lazy"></a>
<figcaption><strong>Value to Utilities</strong><br>
Pipe replacement costs from WBEZ, Grist and Inside Climate News, 2026. <sup><a href="#sources-ref-18" aria-label="Reference 18">[18]</a></sup>
</figcaption>
</figure>
`],
 ['Starting With the Busiest Homes', `
<p>A utility doesn't have to use Verax everywhere. In our model, stopping one bad sample costs $726 in a one-person home and $164 in a home of five, because bigger households are more likely to slip.</p>
<p>That gives utilities a simple way to start small. Send Verax to the largest households first.</p>
<figure class="plan-figure">
<a href="assets/new10_targeting.webp" target="_blank" rel="noopener"><img src="assets/new10_targeting.webp" alt="Bar chart. Cost per bad sample stopped falls from $726 in a one-person home to $164 in a five-person home." loading="lazy"></a>
<figcaption>
Simulated data.
</figcaption>
</figure>
`],
 ["Launch Markets", `
<p>We test at home in California, where utilities have reported no lead service lines. We'd sell where the lead is.</p>
<figure class="plan-figure">
<a href="assets/new8_launch.webp" target="_blank" rel="noopener"><img src="assets/new8_launch.webp" alt="Bar chart of reported lead service lines: Chicago 387,000, Cleveland 235,000, New York 112,000, Detroit 80,000, Milwaukee 74,000, Denver 64,000 and St. Louis 63,000." loading="lazy"></a>
<figcaption><strong>Launch Markets</strong><br>
Lead service lines reported by utilities, compiled by NRDC. <sup><a href="#sources-ref-19" aria-label="Reference 19">[19]</a></sup>
</figcaption>
</figure>
<p>Our first targets are around the Great Lakes, where four of these seven cities are. Most outdoor faucets there can't be used in freezing weather, so we'd start with warm-season testing.</p>
`],
 ['Our Market', `
<p>We counted tests instead of borrowing the value of the whole water industry. Each home sampled is one chance to use Verax.</p>
<div class="scroll"><table>
<thead>
<tr class="header">
<th scope="col">Category</th>
<th scope="col">Tests per year</th>
<th scope="col">Value at $45</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<th scope="row">All US tests, first year of the new rules</th>
<td>450,000</td>
<td>$20.25M</td>
</tr>
<tr class="even">
<th scope="row">Larger systems with known lead lines</th>
<td>180,000</td>
<td>$8.1M</td>
</tr>
<tr class="odd">
<th scope="row">Our year-three goal</th>
<td>1,800</td>
<td>$81,000</td>
</tr>
</tbody>
</table></div>
<p>Our year-three goal is 1% of the tests in our target market. Fifteen utilities testing 60 homes twice a year would get us there. Testing slows down after the first year, and we estimate about 170,000 tests a year on a reduced schedule. <sup><a href="#sources-ref-12" aria-label="Reference 12">[12]</a></sup> <sup><a href="#sources-ref-14" aria-label="Reference 14">[14]</a></sup></p>
`],
 ['Unit Economics', `
<div class="scroll"><table>
<thead>
<tr class="header">
<th scope="col">Category</th>
<th scope="col">Mailed alone</th>
<th scope="col">In the sample kit</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<th scope="row">Extra shipping</th>
<td>$17.00</td>
<td>$0.00</td>
</tr>
<tr class="even">
<th scope="row">Lost equipment</th>
<td>$7.81</td>
<td>$7.81</td>
</tr>
<tr class="odd">
<th scope="row">Wear</th>
<td>$3.90</td>
<td>$3.90</td>
</tr>
<tr class="even">
<th scope="row">Handling</th>
<td>$3.33</td>
<td>$3.33</td>
</tr>
<tr class="odd">
<th scope="row">Supplies and support</th>
<td>$3.00</td>
<td>$3.00</td>
</tr>
<tr class="even">
<th scope="row"><strong>Cost per use</strong></th>
<td><strong>$35</strong></td>
<td><strong>$18</strong></td>
</tr>
<tr class="odd">
<th scope="row"><strong>Left from $45</strong></th>
<td><strong>$10</strong></td>
<td><strong>$27</strong></td>
</tr>
</tbody>
</table></div>
<p>Shipping was the biggest surprise in our numbers. Putting Verax in a kit that's already being mailed cuts our cost almost in half, so we want to work with the labs that send those kits.</p>
<p>Our newest design should cost about $110 in parts, down from $156. We haven't counted that savings here yet.</p>
`],
 ['Financial Projections', `
<p>We let a computer run our business 100,000 times with different sales and costs. It lost money in year one every time, which is normal for a company building its first devices. By year three it made a profit 95% of the time.</p>
<figure class="plan-figure">
<a href="assets/model4_profit.webp" target="_blank" rel="noopener"><img src="assets/model4_profit.webp" alt="Interval chart of yearly profit across 100,000 simulations." loading="lazy"></a>
<figcaption><strong>Financial Projections</strong></figcaption>
</figure>
<p>We break even at 1,093 uses a year. At our goal of 1,800, we'd have about $19,100 left after expenses.</p>
<div data-slot="breakEvenCalculator">

</div>
`],
 ['A Smaller Fleet', `
<p>If every utility tested in the same month, we'd need 395 loggers to handle 1,800 tests a year. Spread each round over six months and we'd need 88. We'll schedule customers so their testing seasons don't pile up.</p>
<figure class="plan-figure">
<a href="assets/model4_fleet.webp" target="_blank" rel="noopener"><img src="assets/model4_fleet.webp" alt="Bar chart of loggers needed by how long each sampling round lasts." loading="lazy"></a>
</figure>
`],
 ['Competitive Analysis', `
<div class="scroll"><table>
<colgroup>
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
</colgroup>
<thead>
<tr class="header">
<th scope="col">Category</th>
<th scope="col">Sees water use on its own</th>
<th scope="col">Made for lead tests</th>
<th scope="col">Tells the resident when to sample</th>
<th scope="col">Goes home to home</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<th scope="row">Paper form</th>
<td>No</td>
<td>Yes</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr class="even">
<th scope="row">Smart meter</th>
<td>Yes</td>
<td>No</td>
<td>No</td>
<td>No</td>
</tr>
<tr class="odd">
<th scope="row">Flume, Flo, Phyn</th>
<td>Yes</td>
<td>No</td>
<td>No</td>
<td>Not designed to</td>
</tr>
<tr class="even">
<th scope="row"><strong>Verax (by design)</strong></th>
<td><strong>Yes</strong></td>
<td><strong>Yes</strong></td>
<td><strong>Yes</strong></td>
<td><strong>Yes</strong></td>
</tr>
</tbody>
</table></div>
<p>Home water monitors are good products, and some see smaller draws than we do. They stay in one house and were made to find leaks. A utility that already has detailed smart meter data may not need us. We're building for the ones that don't.</p>
`],
 ['After the Lead Pipes Are Gone', `
<p>Federal rules aim to replace lead service lines within about ten years. <sup><a href="#sources-ref-21" aria-label="Reference 21">[21]</a></sup> Solder and older fixtures can still put lead in water after that, and schools have to test too. EPA recommends letting school water sit 8 to 18 hours before sampling. <sup><a href="#sources-ref-22" aria-label="Reference 22">[22]</a></sup> One $45 use shared across 30 school taps would cost $1.50 a tap, and we want to test whether Verax can work in buildings that size.</p>
`],
 ["What We're Raising", `
<p>We're looking for $85,000 in three stages. Each one has to work before we ask for the next.</p>
<div class="scroll"><table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr class="header">
<th scope="col">Stage</th>
<th scope="col">Amount</th>
<th scope="col">What it proves</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<th scope="row">Six loggers and home tests</th>
<td>$3,300</td>
<td>Verax detects water use in real homes</td>
</tr>
<tr class="even">
<th scope="row">30 loggers and 120 pilot tests</th>
<td>$14,300</td>
<td>Residents can use it and utilities want it</td>
</tr>
<tr class="odd">
<th scope="row">Larger production run</th>
<td>$67,000</td>
<td>We can build and certify it at scale</td>
</tr>
</tbody>
</table></div>
`],
 ['Our Plan', `
<div class="scroll"><table>
<thead>
<tr class="header">
<th scope="col">When</th>
<th scope="col">What</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<th scope="row">Months 0 to 3</th>
<td>Pressure tests and interviews</td>
</tr>
<tr class="even">
<th scope="row">Months 3 to 6</th>
<td>Working logger</td>
</tr>
<tr class="odd">
<th scope="row">Months 6 to 12</th>
<td>More homes, durability tests</td>
</tr>
<tr class="even">
<th scope="row">Months 12 to 18</th>
<td>First utility pilots</td>
</tr>
<tr class="odd">
<th scope="row">Months 18 to 24</th>
<td>Repeat customers and lab partners</td>
</tr>
<tr class="even">
<th scope="row">Months 24 to 36</th>
<td>V2 automated sampler</td>
</tr>
</tbody>
</table></div>
`],
 ['The Full Analysis', `
<div data-slot="fullAnalysis"></div>
`]
]

export const impactLead=[
`<strong>One flush can hide a lead problem from a whole city.</strong>`,
`There is no known safe level of lead. Children are hurt the most, because it can affect how their brains develop. <sup><a href="#sources-ref-1" aria-label="Reference 1">[1]</a></sup> A lead test is supposed to be the warning. Verax is there to make sure the warning works.`
]
export const impactSections=[
 ['Citywide Impact', `
<p>Picture 100 cities where the lead is too high. In half of the homes they test, somebody used water during the night. In our model, 30 of those cities would test at or below the federal limit and never know.</p>
<p>With Verax, that number drops to 12.</p>
<div data-slot="cityGrid">

</div>
<p><em>Simulated cities at 12 ppb, sampling 100 homes each, with water use in half of them. Compatible homes.</em></p>
<p>That's 18 more cities finding out. Water systems that have to test 100 homes serve more than 100,000 people each, so 18 of them would add up to over 1.8 million people.</p>
`],
 ['Household Size and Risk', `
<p>More people in a home means more chances for someone to forget. In our model, a high-lead home with five people is more than four times as likely to get a falsely safe result as a home with one.</p>
<div data-slot="familyRisk">

</div>
<figure class="plan-figure">
<a href="assets/new6_families.webp" target="_blank" rel="noopener"><img src="assets/new6_families.webp" alt="Line chart. The share of high-lead homes that look fine rises from 4% with one person to 16% with five. With Verax it stays below 1%." loading="lazy"></a>
<figcaption><strong>Household Size and Risk</strong><br>
Simulated data.
</figcaption>
</figure>
<p>Nobody is doing anything wrong in these homes. The test just wasn't designed for a full house, and those are often homes with kids.</p>
`],
 ['Accessibility and Privacy', `
<p><strong>No smartphone needed.</strong> Verax stores its own data. We're designing the signal so a resident can follow it without an app or home internet.</p>
<p><strong>No tools and no plumber.</strong> One blue ring, one test flush.</p>
<p><strong>Renters and apartments.</strong> Not everyone has an outdoor faucet, and shared pipes can pick up a neighbor's water use. Those homes can still use the regular test while we work on an indoor connection.</p>
<p><strong>Privacy.</strong> Verax knows when water was used. It doesn't know who used it or what for. Records carry a kit number, and only the utility can match it to an address.</p>
<p><strong>No blame.</strong> Verax doesn't report that a resident messed up. It tells them to try again tomorrow.</p>
`],
 ['Environmental Impact', `
<p>Most of Verax comes back. Even if 5% of loggers get lost on each trip, 10,000 lead tests would take about 574 devices. Single-use devices would take 10,000.</p>
<figure class="plan-figure">
<a href="assets/new9_reuse.webp" target="_blank" rel="noopener"><img src="assets/new9_reuse.webp" alt="Bar chart. 10,000 lead tests would need 10,000 single-use devices or 574 reused Verax loggers." loading="lazy"></a>
<figcaption><strong>Environmental Impact</strong><br>
Assumes up to 40 uses per logger.
</figcaption>
</figure>
<p>It also rides in a box that's already being shipped, so there's no extra delivery for each test.</p>
`],
 ['Where This Fits in the World', `
<p><strong>Goal 3, Good Health and Well-Being.</strong> Lead tests that families can rely on.</p>
<p><strong>Goal 6, Clean Water and Sanitation.</strong> Better information for the people who run our water systems.</p>
`],
 ["How We'll Know It's Working", `
<p>We'll judge our first pilot by these:</p>
<ul>
<li>Bad nights caught before a sample was taken</li>
<li>Residents who finished without needing help</li>
<li>False alarms per home</li>
<li>Loggers returned</li>
<li>Homes that couldn't use it, and why</li>
</ul>
<p>We'll break the results down by housing type, so a good average can't hide a group we're leaving out.</p>
`]
]

export const additionalReferences=[['WBEZ, Grist and Inside Climate News. Why is it so expensive to replace lead pipes in Chicago? June 30, 2026.', '', 'https://www.wbez.org/environment/2026/06/30/chicago-has-most-lead-pipes-why-is-it-so-expensive-to-replace-them'], ['NRDC. Lead Pipes Are Widespread and Used in Every State.', '', 'https://www.nrdc.org/resources/lead-pipes-are-widespread-and-used-every-state'], ['Lead sampling forms and instructions reviewed', '<ul><li><a href="https://www.epa.gov/system/files/documents/2024-12/lcr_sample-collection-instruction-form-for-homeowners.docx" target="_blank" rel="noopener">EPA, 2024</a></li><li><a href="https://dec.vermont.gov/sites/dec/files/dwgwp/DW/samplecollectioninstructions-homeowner.pdf" target="_blank" rel="noopener">Vermont, 2017</a></li><li><a href="https://dam.assets.ohio.gov/image/upload/epa.ohio.gov/Portals/28/documents/reporting/ResidentialCollectionofLeadandCopperSample.pdf" target="_blank" rel="noopener">Ohio, 2020</a></li><li><a href="https://www.oregon.gov/oha/PH/HEALTHYENVIRONMENTS/DRINKINGWATER/MONITORING/Documents/homeowner-tap-sample.pdf" target="_blank" rel="noopener">Oregon</a></li><li><a href="https://ndep.nv.gov/uploads/water-drinking-consumers-lead-docs/Directions_for_Homeowner_Collection.pdf" target="_blank" rel="noopener">Nevada, 2017</a></li><li><a href="https://waterboards.ca.gov/drinking_water/programs/districts/docs/sonoma/54a_ddw_res_sampling_amend_engsp2016.pdf" target="_blank" rel="noopener">California, 2016</a></li><li><a href="https://dwee.nebraska.gov/sites/default/files/publications/Form%207%20-%20Homeowner%20as%20Sampler.pdf" target="_blank" rel="noopener">Nebraska</a></li><li><a href="https://www.orangecountyny.gov/DocumentCenter/View/34247/Instructions-for-Homeowners-Lead-and-Copper-Tap-Sample-Collection" target="_blank" rel="noopener">Orange County, New York, 2019</a></li><li><a href="https://watertown-ny.gov/media/Water/PbCu/PbCu%20sample%20instruct%202-2022%20BLANK%20Web%20Version.pdf" target="_blank" rel="noopener">Watertown, New York, 2022</a></li><li><a href="https://eawsfd.com/documents/707/Lead_and_Copper_2016.pdf" target="_blank" rel="noopener">East Alabama Water, 2016</a></li></ul>', null], ['EPA. Lead and Copper Rule Improvements, final rule. October 30, 2024.', '', 'https://www.federalregister.gov/documents/2024/10/30/2024-23549/national-primary-drinking-water-regulations-for-lead-and-copper-improvements-lcri'], ['EPA. 3Ts, Module 5: 2-Step Sampling Protocol. 2018.', '', 'https://www.epa.gov/sites/production/files/2018-09/documents/module_5_3ts_2-step_sampling_protocol_508.pdf']]
