export const simulationStudy = `
<p>Before testing Verax in real homes, we wanted to know what to expect. We built a computer model that creates thousands of virtual homes, each with different pipes and plumbing, and then "uses" water inside them by flushing toilets, running showers and opening faucets. For each one, the model estimates how much the water pressure would change at the outdoor faucet and whether Verax would notice. We simulated 500,000 water draws and 24,000 hours of overnight monitoring. The model also estimates how a single flush during the night could make a home's lead level look lower than it really is. These results are predictions, and our household experiments will show how well they match real homes.</p>
<dl class="business-overview" aria-label="Simulation highlights">
<div>
<dt>
Simulated water draws
</dt>
<dd>
500,000
</dd>
</div>
<div>
<dt>
Simulated overnight monitoring
</dt>
<dd>
24,000 hours
</dd>
</div>
<div>
<dt>
Toilet refills detected in compatible homes
</dt>
<dd>
99.9%
</dd>
</div>
<div>
<dt>
High-lead samples that could read at or below 10 ppb after one flush
</dt>
<dd>
37%
</dd>
</div>
</dl>
<p><em>Simulated results. Compatible homes have a pressure regulator ahead of the outdoor faucet.</em></p>
<p>Chart previews were recreated from the supplied figures. Where exact values were unavailable, plotted values are approximate.</p>
<details class="section-more">
<summary id="why-we-built-a-model">Why We Built a Model</summary>
<p>Testing one house tells us about one house. Pipe sizes, pressure regulators and faucet connections can all change what our sensor sees.</p>
<p>We wanted to know what to expect before testing real homes, so we simulated 500,000 water draws, 4,000 six-hour nights and 20,000 lead pipes. The overnight simulation calculated pressure once per second, for a total of 86.4 million readings.</p>
<h3 id="detecting-water-use">Detecting Water Use</h3>
<p>We started with the question behind Verax: would a sensor at an outdoor faucet notice a toilet flush?</p>
<p>In homes with a pressure regulator ahead of the outdoor faucet, the model detected 99.9% of toilet refills, 97.6% of showers and 94.9% of fully open kitchen faucets at a 1 psi alert. We call these compatible homes. Small draws were different. A low-flow bathroom faucet or refrigerator dispenser was almost never detected this way.</p>
<figure class="plan-figure">
<a href="assets/simulation-1.webp" target="_blank" rel="noopener" aria-label="Open simulation graph 1 full size"><img src="assets/simulation-1.webp" alt="Bar chart of simulated detection rates: toilet 99.9%, shower 97.6%, kitchen faucet 94.9%, low-flow bathroom faucet 0.1%, refrigerator dispenser 0.0%." loading="lazy" width="1450" height="855"></a>
<figcaption>
Detection by fixture in compatible homes, based on 25,000 simulated draws per fixture. Simulated data.
</figcaption>
</figure>
<h3 id="measuring-the-signal">Measuring the Signal</h3>
<p>A typical toilet refill lowered pressure by 2.7 psi in compatible homes and 1.5 psi in homes without a regulator. These numbers give us something specific to check during our gauge experiments.</p>
<figure class="plan-figure">
<a href="assets/simulation-2.webp" target="_blank" rel="noopener" aria-label="Open simulation graph 2 full size"><img src="assets/simulation-2.webp" alt="Dot plot of simulated pressure drops by fixture for homes with and without a pressure regulator." loading="lazy" width="1450" height="855"></a>
<figcaption>
Expected pressure drop by fixture. Lines show the middle 90% of simulated homes. Simulated data.
</figcaption>
</figure>
<h3 id="monitoring-a-full-night">Monitoring a Full Night</h3>
<p>We then simulated 1,000 nights for each of four plumbing types, including street pressure changes and sensor noise. In compatible homes, the model caught 69% of all draws, large and small, with about one false alarm in 1,000 nights.</p>
<p>Plumbing made a major difference. Detection fell to 44% without a regulator, 34% when the faucet came before the regulator, and zero when a backflow valve blocked the signal. This showed us that checking compatibility has to be part of setup.</p>
<figure class="plan-figure">
<a href="assets/simulation-3.webp" target="_blank" rel="noopener" aria-label="Open simulation graph 3 full size"><img src="assets/simulation-3.webp" alt="Line chart of simulated overnight detection against alert threshold for four plumbing types." loading="lazy" width="1450" height="855"></a>
<figcaption>
Share of overnight draws caught at different alert levels. Simulated data.
</figcaption>
</figure>
<h3 id="water-use-in-a-busy-home">Water Use in a Busy Home</h3>
<p>One person collects the sample, but everyone in the home can affect it. We assumed that 65% of people wake up at least once a night. If each of them has a 20% chance of forgetting and using water, a household of five would interrupt about half of its nights.</p>
<figure class="plan-figure">
<a href="assets/simulation-4.webp" target="_blank" rel="noopener" aria-label="Open simulation graph 4 full size"><img src="assets/simulation-4.webp" alt="Line chart showing that the simulated chance of overnight water use rises with household size." loading="lazy" width="1450" height="855"></a>
<figcaption>
Chance of at least one interruption, by household size. Simulated data.
</figcaption>
</figure>
<h3 id="what-a-flush-could-hide">What a Flush Could Hide</h3>
<p>A flush can replace the water sitting in a lead pipe with fresh water. In our model, a sample taken one hour after a flush showed about half the lead of an undisturbed sample.</p>
<p>When a single flush happened at a random time, 37% of samples that should have read above 10 parts per billion read at or below it. The result ranged from 29% to 41% depending on the typical lead level we assumed.</p>
<figure class="plan-figure">
<a href="assets/simulation-5.webp" target="_blank" rel="noopener" aria-label="Open simulation graph 5 full size"><img src="assets/simulation-5.webp" alt="Line chart of simulated lead readings rising from 27% of the undisturbed value 15 minutes after a flush to 100% after six hours." loading="lazy" width="1450" height="855"></a>
<figcaption>
Lead reading compared with an undisturbed six-hour sample. Simulated data.
</figcaption>
</figure>
<h3 id="finding-smaller-draws">Finding Smaller Draws</h3>
<p>Closing a valve creates a short pressure pulse that slow measurements can miss. Including these pulses raised toilet detection from 59% to 90% in homes without a regulator, and refrigerator dispenser detection from 0% to 53%.</p>
<p>How much of each pulse reaches the outdoor faucet is the least certain part of our model. We plan to test faster sampling on our sensor.</p>
<figure class="plan-figure">
<a href="assets/simulation-6.webp" target="_blank" rel="noopener" aria-label="Open simulation graph 6 full size"><img src="assets/simulation-6.webp" alt="Paired dot chart comparing simulated detection using one-second averages with detection that also uses fast pressure pulses." loading="lazy" width="1450" height="855"></a>
<figcaption>
Detection with and without fast pressure pulses, in homes without a regulator. Simulated data.
</figcaption>
</figure>
<h3 id="how-the-model-works">How the Model Works</h3>
<p>We used the Hazen-Williams equation for pipe friction, the Joukowsky equation for fast pressure pulses and a diffusion model for lead entering still water. Each simulated home received random pipe lengths, diameters and flow rates.</p>
<p>Some inputs are our own assumptions, including regulator behavior, street pressure changes, sensor noise and typical lead levels. The lead model counts dissolved lead only and assumes a flush fully replaces the water in the pipe. Real flushes can also loosen lead particles and raise a result.</p>
<h3 id="what-comes-next">What Comes Next</h3>
<p>The model gives us predictions. Our household experiments will show whether they're right. We'll compare measured pressure drops with these ranges and report the results that don't match.</p>
<p>AI tools helped us write the code and this summary.</p>
</details>
`
