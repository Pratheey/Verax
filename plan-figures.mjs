const figures = {
 'Stakeholder ecosystem': ['stakeholders', 'Proposed roles for utilities, residents, labs, distributors, regulators, and communities.'],
 'Customer discovery cycle': ['discovery', 'A feedback loop that starts with utility interviews, then uses design changes, pilot testing, and feedback to guide the next round.'],
 'Value proposition canvas': ['value', 'Pairs utility needs such as traceable samples and manageable costs with proposed features such as timestamps, reusable kits, and independent pressure monitoring.'],
 'Market opportunity': ['market', 'Earlier planning estimates at $45 per event. Initial-year TAM: 450,000 events. Subsequent-year TAM: 170,000. Provisional initial-year SAM: 180,000. Year-three target: 1,800.'],
 'Competitive positioning': ['competition', 'Qualitative comparison of sampling kits, staff collection, household monitors, and the proposed Verax designs by sampling specialization and independent monitoring.'],
 'Business model canvas': ['business-model', 'The proposed $45-per-event service combines a reusable logger, a sample-linked record, and utility or lab distribution.'],
 'SWOT analysis': ['swot', 'Reusable hardware and a focused application are strengths. Validation, equipment recovery, and faucet compatibility are open questions. Partnerships offer an opportunity, while procurement and adoption present risks.'],
 'PESTLE analysis': ['pestle', 'The planning framework considers infrastructure funding, utility budgets, trust, sensor technology, sampling rules, and equipment reuse.'],
 'Porter’s Five Forces': ['five-forces', 'A qualitative assessment of buyer power, supplier power, new entrants, substitutes, and rivalry.'],
 'Unit economics': ['unit-economics', 'At $45 per event, standalone shipping leaves $10 in contribution and bundled shipping leaves $27 before fixed expenses.'],
 'Three-year revenue scenarios': ['revenue', 'Illustrative year-three revenue reaches $40,500 in the low case, $81,000 in the base case, and $157,500 in the high case.'],
 'Base-case revenue and expenses': ['revenue-expenses', 'Base-case revenue, variable expenses, and contribution before fixed expenses across the first three years.'],
 'Break-even model': ['break-even', 'Illustrative revenue crosses modeled total expenses at about 1,093 annual events.'],
 'Utility economic value': ['utility-value', 'In the illustrative scenario, estimated savings from preventing repeat sampling fall below the proposed lease expense.'],
 'Circular operating model': ['reuse', 'The proposed workflow cycles from preparing and shipping the logger through installation, recording, return, and inspection for reuse.'],
 'Equipment fleet sizing': ['fleet', 'Illustrative fleet requirements rise as annual sampling volume grows. Estimates assume evenly distributed demand and a $156 component cost per logger.'],
 'Go-to-market funnel': ['market-entry', 'Proposed stages run from utility discovery and qualification through pilots and recurring agreements. Funnel widths illustrate the stages.'],
 'Funding allocation': ['funding', 'A proposed $85,000 allocation across hardware, software, testing, pilots, operations, and contingency.'],
 'Risk assessment matrix': ['risks', 'The team’s qualitative assessment maps risks by likelihood and consequence.'],
 'Commercial development roadmap': ['roadmap', 'A proposed 36-month sequence from early discovery and a functional logger through testing, utility pilots, distribution, and V2 development.'],
 'Sustainable development': ['sustainability', 'The project’s intended contributions relate to health, clean water, innovation, and responsible consumption.'],
}

const placements = {
 engagement: {
  'Review of 30 sampling forms': ['Stakeholder ecosystem'],
  'Interview questions': ['Customer discovery cycle'],
 },
 innovation: {
  'Existing water monitors': ['Competitive positioning'],
 },
 business: {
  'Utility customers': ['Value proposition canvas'],
  'Sampling round size': ['Market opportunity'],
  'Cost calculator': ['Unit economics'],
  'Business model and market forces': ['Business model canvas', 'SWOT analysis', 'PESTLE analysis', 'Porter’s Five Forces'],
  'Three-year financial scenarios': ['Three-year revenue scenarios', 'Base-case revenue and expenses'],
  'Break-even analysis': ['Break-even model'],
  'Utility return on investment': ['Utility economic value'],
  'Circular operations and fleet size': ['Circular operating model', 'Equipment fleet sizing'],
  'Market entry and milestones': ['Go-to-market funnel'],
  'How we might use the funding': ['Funding allocation'],
  'Risks and impact measures': ['Risk assessment matrix'],
 },
 impact: {
  'What we’ll measure': ['Sustainable development'],
 },
 roadmap: {
  '01 · Prototype': ['Commercial development roadmap'],
 },
}

function figure(title) {
 const [file, description] = figures[title]
 const src = 'assets/plan-' + file + '.webp'
 return `<figure class="plan-figure">
  <a href="${src}" target="_blank" rel="noopener" aria-label="Open full-size ${title.toLowerCase()}">
   <img src="${src}" width="1728" height="1152" loading="lazy" decoding="async" alt="${title}">
  </a>
  <figcaption>${description}</figcaption>
 </figure>`
}

export function planFigures(page, section) {
 const [primary, ...supporting] = placements[page]?.[section] ?? []
 if (!primary) return ''
 return figure(primary) + (supporting.length ? `<details class="section-more"><summary>Supporting figures</summary>${supporting.map(figure).join('')}</details>` : '')
}
