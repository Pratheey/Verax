export const loggerDiagram = `<div class="diagram"><svg viewBox="0 0 620 260" role="img" aria-label="Concept schematic from threaded adapter through pressure sensor and controller to timestamped record">
<g stroke="var(--cobalt)" stroke-width="2" fill="var(--canvas)"><path d="M38 110h60v40H38zM50 98h33v64H50z"/><path d="M98 130H550" stroke-dasharray="5 6"/>
<rect x="125" y="36" width="347" height="188" rx="15" fill="none" stroke="var(--muted)"/>
<g id="part0"><path d="M146 112h24V94h57v72h-57v-18h-24z"/><path d="M186 101v58m10-58v58"/></g>
<g id="part1"><rect x="278" y="69" width="147" height="122" rx="6"/><path d="M300 93h56v56h-56zM356 110h43m-43 13h43m-43 13h43m-94 29h92"/></g>
<g id="part2"><path d="M509 72h50l27 27v88h-77zM559 72v27h27M525 122h44m-44 16h44m-44 16h31"/></g></g>
<g fill="var(--ink)" font-size="18" text-anchor="middle"><text x="190" y="61">01</text><text x="350" y="61">02</text><text x="548" y="61">03</text></g></svg>
<div class="choices" id="parts"><button>01 Sensor</button><button>02 Controller</button><button>03 Record</button></div><p aria-live="polite" id="explain"></p></div>`

export const shippingCalculator = `<div class="calc"><div class="choices" id="shipping"><button>With bottles</button><button>Separate shipment</button></div>
<label for="volume">Annual sampling events</label><input type="range" min="0" max="4000" step="50" id="volume" value="1800">
<label for="price">Lease per event</label><input type="range" min="39" max="55" value="45" id="price">
<output id="totals" aria-live="polite"></output></div>`
