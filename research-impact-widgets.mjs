export const detectorComparison=`
<div class="tracebox detector-demo" id="research-detector" data-mode="first">
 <div class="choices" role="group" aria-label="Detector">
  <button type="button" data-detector="first" aria-pressed="true">First detector</button>
  <button type="button" data-detector="test" aria-pressed="false">Test flush detector</button>
 </div>
 <svg viewBox="0 0 540 215" role="img" aria-labelledby="detector-title detector-description">
  <title id="detector-title">Test Flush Calibration: Simulated Pressure Without a Regulator</title>
  <desc id="detector-description">A slow street-pressure dip is followed by a sharp 0.8 psi toilet flush dip.</desc>
  <path class="detector-baseline" d="M34 50H520"/>
  <text x="34" y="42">Normal pressure</text>
  <path class="detector-pressure" d="M34 50H66 M109 50H138 C167 50 184 97 213 97S258 50 298 50H340L346 130H375Q386 130 393 50H520"/>
  <path class="detector-pressure detector-test" d="M66 50H76L81 103H91Q99 103 107 50H109"/>
  <path class="detector-pressure detector-first" d="M66 50H109"/>
  <g class="detector-first"><path class="detector-level" d="M34 150H520"/><text x="34" y="172">Fixed alert · 1 psi below normal</text></g>
  <g class="detector-test">
   <path class="detector-level" d="M110 113H520"/>
   <text x="119" y="135">Alert set from test flush</text>
   <text x="51" y="74">Test flush</text><circle cx="346" cy="130" r="5"/>
  </g>
  <text x="161" y="195">Slow street dip</text><text x="334" y="195">Toilet flush · 0.8 psi</text>
 </svg>
 <p id="detector-status" aria-live="polite">The fixed alert is below the toilet flush. It misses the draw.</p>
 <p class="label">Illustration of how each detector works.</p>
</div>`

export const familyRisk=`
<div class="tracebox" id="impact-family-risk">
 <h3>How many people live in your home?</h3>
 <div class="choices" role="group" aria-label="People in your home">
  ${['1','2','3','4','5+'].map((label,index)=>`<button type="button" data-household="${index}" aria-pressed="${index===0}">${label}</button>`).join('')}
 </div>
 <dl class="business-overview impact-stats" aria-live="polite">
  <div><dt>Without Verax</dt><dd id="family-without">3.5%</dd></div>
  <div><dt>With Verax</dt><dd id="family-with">0.2%</dd></div>
 </dl>
 <p>Chance that a high-lead home tests at or below 10 ppb because someone used water overnight. Simulated, compatible homes.</p>
</div>`

export const cityGrid=`
<div class="tracebox" id="impact-city-comparison">
 <div class="choices" role="group" aria-label="City testing scenario">
  <button type="button" data-city-count="30" aria-pressed="true">Without Verax</button>
  <button type="button" data-city-count="12" aria-pressed="false">With Verax</button>
 </div>
 <div class="impact-city-grid" aria-hidden="true">${Array.from({length:100},(_,i)=>`<span${i<30?' class="city-missed"':''}>${i<30?'·':''}</span>`).join('')}</div>
 <p id="city-count" aria-live="polite"><strong>30 of 100 cities</strong> miss the lead problem.</p>
</div>`
