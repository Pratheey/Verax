# Verax explainer, cut 3: claims sheet

Every caption and every new on-screen string in cut 3 (`src/core3.js`, `src/scenes3.js`, the plates and the team's renders), checked against the team's sources. The captions are also the narration.

**Result.** 60 new statements checked: 46 supported, 9 need softening, 1 is wrong, 4 are plain labels. The 41 strings in `src/legacy.js` (sections 4, 6 and 7) are word for word the cut 2 strings after its fixes, so they stand as checked in `video2/script/claims_cut2.md`. Nothing in cut 3 says the device was tested. The model tour is where it reads most like a finished product (question 6).

**Sources used**

| Short name | What it is |
|---|---|
| Brief | `research/report/Verax_Technical_Brief_1.pdf`, by PDF page and section. Figures confirmed in `numbers.json`. |
| CSV, EPA sheet, Kentucky sheet, etc. | `research/forms-audit/instruction_coding.csv` and the PDFs in `source-documents/` |
| EPA fact sheet | The brief's reference 1, "EPA's Final Lead and Copper Rule Improvements. Technical Fact Sheet: Tap Monitoring Requirements", October 2024, fetched again from the public address in the brief. Only that address was requested. |
| Design facts | `video3/script/team_design_facts.md`: the coordinator's copies of lines from the team's `parts_list.md`, `design_log.md`, render labels and video script. I cannot open the Drive files themselves. |
| Site | `scratchpad/site.txt` (team website copy) |

Words in "quotation marks" in the Source column are copied from the source named.

## 1. The things you asked me to look at hardest

1. **Caption 1, "kitchen".** "Kitchen" is fair as the picture, because the kitchen is one of the two taps the rules allow. It is not fair as the claim. The brief's "commonly" is about who takes the sample ("the sample is commonly drawn by the resident"), and the EPA sheet says "a kitchen or bathroom tap". Nothing in the sources says the kitchen is the common one. Use "someone’s home".
2. **Caption 6, five bottles.** "The lab tests the first and the fifth" is supported. EPA fact sheet p. 2: "Both the first- and fifth-liter samples must be analyzed for lead." Kentucky sheet p. 1 says of bottles two to four, "We will not be sampling these liters." Five bottles in a row is also right, but it is the new federal protocol, not what every such home does today. The fact sheet (p. 3) starts it for systems with lead service lines "Beginning January 1, 2028" unless they already follow it. Of the 15 sheets, only Kentucky and Grand Rapids use five bottles; the EPA's own 2024 template still shows one. Say "the new rule calls for".
3. **Captions 7 and 8.** Caption 7 is fine: "Now picture" marks it as a story, and "Example" is on screen. In caption 8, "signed anyway" suggests the signer knows about the flush. The brief (p. 4) notes that under five of the sheets a resident "can flush a toilet in the night and sign the form truthfully", and in the others the signer may simply not know. "Still signed" is neutral. The rest of caption 8 is the brief's sentence.
4. **Captions 15 to 19, the model tour.** Every part named is in the parts list or the design log (table below). The problem is tense. "This is Verax", "you screw on", "Inside are" and "A tamper seal shows" describe a finished product for 35 seconds before caption 19 says nothing is built. Caption 19 itself is right and matches the design log: "'Check' means recording, not 'sample is valid'".
5. **Strings in `scenes3.js`.** All supported: "The resident writes the times" (EPA sheet), "attested, not observed" (the brief's own words, p. 1), "1 and 5 are tested for lead" (EPA fact sheet), "first- and fifth-litre samples" (brief p. 1), the Example labels, "Identical paperwork" (brief p. 1), "Green check = recording." (design log).
6. **Implies it exists, works or was tested.** Nothing claims a test. Four things read as a working product:
   - Captions 15, 16 and 17 (tense).
   - The "3D MODEL · NOT BUILT YET" tag is on screen only from 106.3 to 113.7 and again from 146.6. The kit, the exploded view and the cutaway play without it.
   - Two labels inside the team's cutaway picture state functions that were never tested: "Hose washer seals the water in" and "Stem O-ring keeps rain out". The team's own design log says: "Nothing physical has been tested: no leak, rain, cold, sun or drop test. Say 'designed to', not 'waterproof'."
   - The bottles in two plates carry the VERAX label in scenes about today's sampling, before Verax is introduced (rows B8 and D5).
7. **Pace.** As they stand, the captions are 470 spoken words in 181.8 seconds, 155 wpm, and seven lines run above 160: lines 8 (162), 9 (174), 11 (162), 17 (168), 20 (180), 21 (167) and 22 (167). With the replacements below it is 454 words, 150 wpm, and the fastest line is 161. Arithmetic per line is in `narration_cut3.md`.

**Parts list as the source for what is on screen: I agree.** The picture is the CAD model, and the parts list describes that model. It also agrees with three other things: the labels in the team's own renders (2 × AAA, tamper seal, Bluetooth logger board), the brief (MS5837-30BA, p. 9) and the plan (72 × 110 × 38 mm). Only the website disagrees. The limit is that I am reading the parts list through the coordinator's copy, not the file.

## 2. Strings to change

Replacements use the curly apostrophe (’). Every replacement is the same length or shorter than the string it replaces.

### Captions changed for accuracy (7)

| # | `core3.js` | Current | Replace with |
|---|---|---|---|
| 1 | CAPS[0] | When a city tests tap water for lead, the sample commonly comes from someone’s kitchen. | When a city tests tap water for lead, the sample commonly comes from someone’s home. |
| 2 | CAPS[5] | In a home with a lead service line, the resident then fills five one-litre bottles in a row. The lab tests the first and the fifth. | In a home with a lead service line, the new rule calls for five one-litre bottles in a row. The lab tests the first and the fifth. |
| 3 | CAPS[7] | In the morning the form is signed anyway. A bottle from a quiet night and one filled three hours after a flush reach the lab with identical paperwork. | By morning the form is still signed. A bottle from a quiet night and one filled three hours after a flush reach the lab with identical paperwork. |
| 4 | CAPS[14] | This is Verax: a small logger that screws onto an outdoor spigot, where you would attach a garden hose. | Our design, Verax, is a small logger that screws onto an outdoor spigot, where a garden hose would go. |
| 5 | CAPS[15] | The night before the test, you screw on the blue ring and open the spigot. That is all the resident does. | The night before the test, the resident would screw on the blue ring and open the spigot. That is all. |
| 6 | CAPS[16] | Inside are a pressure sensor, a Bluetooth logger board and two AAA batteries. A tamper seal shows if the case was opened. | Inside: a pressure sensor, a Bluetooth logger board, two AAA batteries. A tamper seal would show if it was opened. |
| 7 | CAPS[20] | But pressure in the street main moves by itself. In two real recordings it dipped 0.5 to 1.1 psi in nine of ten six-hour windows. | But the main moves by itself. In two recordings, 0.5 to 1.1 psi dips lasted ten seconds or more in nine of ten windows. |

### Captions shortened only for pace (4)

| # | `core3.js` | Current | Replace with |
|---|---|---|---|
| 8 | CAPS[8] | These are 15 real instruction sheets, from the EPA, ten state agencies and four city utilities. | These are 15 real instruction sheets: one federal, ten state, four city. |
| 9 | CAPS[10] | How often is a home quiet for six hours? Public meter records from 31 Utah homes give one answer. | How often is a home quiet for six hours? Meter records from 31 Utah homes give one answer. |
| 10 | CAPS[19] | Would the drop be big enough? Calculated for three assumed homes, a toilet refill lowers pressure by 0.14 to 1.9 psi. | Would the drop be big enough? Calculated for three assumed homes: 0.14 to 1.9 psi per toilet refill. |
| 11 | CAPS[21] | So a flush could stand out in some homes and be hidden in others. A slow trickle would be too small in all three. | A flush could stand out in some homes and hide in others. A slow trickle would be too small in all three. |

### Pictures to fix (3)

| # | File | What is wrong | Fix |
|---|---|---|---|
| 12 | `plates/bottles5.png` | **Wrong.** All five bottles are labelled "1 L first-draw sample". Only bottle 1 is the first draw. They also carry the VERAX name in a scene about the federal protocol. | Re-render with plain labels: "Lead sample" and the bottle number. |
| 13 | `plates/twoforms.png` | The two bottles carry the VERAX label, but this scene is today's sampling, before Verax appears. | Re-render with a plain label, for example "Lead sample · 1 L". The forms themselves are right. |
| 14 | `team/section_labeled.png` (the team's render) | "Hose washer seals the water in" and "Stem O-ring keeps rain out" state untested functions. | Ask the team to relabel: "Hose washer (water seal)" and "Stem O-ring (rain seal)". Until then, keep the "not built yet" tag on screen over it. |

### Additions in `scenes3.js` (no string is wrong)

- **Keep the tag up.** Call `tag3d` for the whole of section 5, not only in the first and last parts (`sceneModel`, the branches for 114.3 to 146).
- **Name the form.** Line 27 draws "U.S. EPA template for water systems (real document)" at size 0, so it never shows. Making it visible tells the viewer the form is real.
- **One clock.** The clock card in section 2 starts at 11:00 PM, but the forms in section 3 say the water was last used at 10:00 PM. To match: line 7, `23 +` to `22 +`; then line 48, `240` to `300` so the flush still shows 3:00 AM.
- **Optional.** Title 1, "A sample from the kitchen", could be "A sample from home" to match caption 1.

## 3. Every new statement

### Captions (`core3.js`, `CAPS`)

| ID | Caption | Source | Verdict |
|---|---|---|---|
| C1 | When a city tests tap water for lead, the sample commonly comes from someone’s kitchen. | Brief p. 1: "regulatory sampling is done at household taps, and the sample is commonly drawn by the resident". EPA sheet: "Collect samples from a kitchen or bathroom tap". | Needs softening (change 1) |
| C2 | A resident fills the bottle and signs that the water sat unused for six hours. | Brief p. 1, Abstract: "a condition the resident attests and no one observes". Kentucky sheet p. 1: "Your signature confirming no water was used for 6+ hours prior to sampling". | Supported. 11 of the 15 sheets ask for a signature. |
| C3 | The lab can measure the lead. It cannot check the six hours. | Brief p. 1: "it is attested, not observed"; the two bottles "reach the laboratory with identical paperwork". | Supported. "Check" here means check independently; the lab can read the times the resident wrote. |
| C4 | The rule: water must stand motionless in the plumbing for at least six hours before the sample. | Brief p. 1 and EPA fact sheet p. 2: "stood motionless in the plumbing system and/or service line for at least six hours". | Supported |
| C5 | Often that means overnight. Ten of 15 instruction sheets say no water anywhere in the home. | EPA sheet: "either early in the morning or in the evening upon returning from work". Brief p. 4: "Ten extend the requirement to the whole dwelling". | Supported |
| C6 | In a home with a lead service line, the resident then fills five one-litre bottles in a row. The lab tests the first and the fifth. | Brief p. 1: "sites served by a lead service line supply paired first- and fifth-litre samples". EPA fact sheet p. 2: "repeat the process for bottles three through five in consecutive order"; "Both the first- and fifth-liter samples must be analyzed for lead." Fact sheet p. 3: "Beginning January 1, 2028". | Needs softening (change 2) |
| C7 | Now picture 3 a.m. Someone flushes a toilet, and fresh water moves through the pipes. | Brief p. 1: "Opening any fixture draws flow through pipe that the spigot shares with the fixture". "Fresh" is a fair inference (the water drawn in comes from the main); the brief does not use the word. | Supported, as an example |
| C8 | In the morning the form is signed anyway. A bottle from a quiet night and one filled three hours after a flush reach the lab with identical paperwork. | Brief p. 1: "A bottle filled after an undisturbed night and one filled three hours after a flushed toilet reach the laboratory with identical paperwork." | Needs softening (change 3): "anyway" |
| C9 | These are 15 real instruction sheets, from the EPA, ten state agencies and four city utilities. | Brief p. 2, Table 1: "15 documents: one federal template, ten state agencies, four municipal utilities". | Supported (change 8 is for pace) |
| C10 | All 15 require at least six hours. None describes a measurement of it. | Brief p. 1, Abstract: "All 15 instructions require six hours of stagnation and none describes a measurement of it." | Supported |
| C11 | How often is a home quiet for six hours? Public meter records from 31 Utah homes give one answer. | Brief p. 1: "four-second water-meter records from 31 homes in Utah". | Supported (change 9 is for pace) |
| C12 | Each row is one night. Each mark is water flowing through the meter. | `nights.json`: 2,020 rows of 96 five-minute marks. | Supported |
| C13 | Out of 2,020 ordinary nights, only 17.7% had six hours in a row with no flow. | Brief p. 1: "17.7% of ordinary nights contained a six-hour interval with no metered flow". | Supported |
| C14 | Nobody had asked these residents to avoid water. This is the everyday default. | Brief p. 5: "The residents had not been asked to avoid water"; "It describes the default". | Supported |
| C15 | This is Verax: a small logger that screws onto an outdoor spigot, where you would attach a garden hose. | Design facts, parts list: "Swivel ring, 3/4-11.5 NH female thread"; "Overall: 72 W × 110 H × 38 D mm". Brief p. 1: "a student design for a reusable logger that threads onto an outdoor hose spigot". | Needs softening (change 4): tense |
| C16 | The night before the test, you screw on the blue ring and open the spigot. That is all the resident does. | Design facts, design log: "turn the blue ring, open the spigot, and the logo lights green when it is recording"; "Blue = the only thing you turn"; "No button". | Needs softening (change 5): tense |
| C17 | Inside are a pressure sensor, a Bluetooth logger board and two AAA batteries. A tamper seal shows if the case was opened. | Design facts, parts list: "Pressure sensor, TE MS5837-30BA"; "Microcontroller, Seeed XIAO nRF52840"; "2 × AAA cells"; "Tamper seal". Design log: "Ties this logger to this bottle and shows if it was opened". | Needs softening (change 6): "shows" |
| C18 | Opening any fixture pulls water through pipe the spigot shares. Friction lowers the pressure there, and the logger is designed to record that drop. | Brief p. 1: "Opening any fixture draws flow through pipe that the spigot shares with the fixture, friction lowers the pressure in that pipe, and the logger registers the drop." | Supported |
| C19 | The green check means recording. It does not mean the sample is valid. This is a 3D model: nothing has been built yet. | Design facts, design log: "The green light shows 'recording' only and is not evidence that water use can be detected." Brief p. 1: "No unit has been built." | Supported |
| C20 | Would the drop be big enough? Calculated for three assumed homes, a toilet refill lowers pressure by 0.14 to 1.9 psi. | Brief p. 1, Abstract: "A median toilet refill is calculated to lower pressure at a spigot by 0.14 to 1.9 psi, depending on the plumbing assumed". | Supported (change 10 is for pace) |
| C21 | But pressure in the street main moves by itself. In two real recordings it dipped 0.5 to 1.1 psi in nine of ten six-hour windows. | Brief p. 1, Abstract: "fell by 0.5 to 1.1 psi for ten seconds or more in nine of ten six-hour windows". The caption drops "for ten seconds or more", and the chart beside it shows swings of about ten psi. | Needs softening (change 7) |
| C22 | So a flush could stand out in some homes and be hidden in others. A slow trickle would be too small in all three. | Brief p. 6, Table 3: toilet refill above the background in 0, 6 and 9 of ten windows for the three homes; slow trickle in 0, 0 and 0. | Supported (change 11 is for pace) |
| C23 | So a clean record could not prove no water was used: only that no drop above a stated size was recorded. | Brief p. 11, §5: "the strongest claim a single-sensor record could support is that no pressure drop above a stated size was recorded, and not that no water was used". | Supported |
| C24 | Nothing has been tested yet. Next: a pressure gauge on a real spigot. | Brief p. 11: "Attach a pressure gauge to an outdoor spigot". Design facts, design log: "any pressure gauge on a spigot can start it". | Supported |

### Section 1: kitchen and form (`scenes3.js`)

| ID | On screen | Source | Verdict |
|---|---|---|---|
| A1 | Sample bottle / one litre | EPA sheet: "1000-mL". | Supported |
| A2 | Kitchen tap | Names what the picture shows. | Label, no factual claim |
| A3 | The resident writes the times | EPA sheet: "Water was last used: Time"; "Sample was collected: Time". The highlight is on the first of these. | Supported |
| A4 | The resident’s signature / attested, not observed | Brief p. 1: "it is attested, not observed". | Supported |
| A5 | The form itself (plate `form.png`) | The text is the EPA sheet, word for word in the still I read. It is not named on screen (see Additions). | Supported |

### Section 2: the rule (`scenes3.js`)

| ID | On screen | Source | Verdict |
|---|---|---|---|
| B1 | “Have stood motionless in the plumbing system and/or service line for at least six hours.” / U.S. EPA fact sheet, Lead and Copper Rule Improvements (2024) | EPA fact sheet p. 2, word for word. | Supported |
| B2 | “Do not use any water in your home (e.g., drinking, cooking, washing, flushing toilets) for at least 6 hours before collecting your sample” / Kentucky Division of Water, sampling instructions | Kentucky sheet p. 1, word for word. | Supported |
| B3 | Clock card: 11:00 PM onward, SINCE WATER WAS LAST USED, the 6 h mark | An illustration. It starts an hour later than the forms in section 3 (see Additions). | Label, no factual claim |
| B4 | The three "no" marks on the tap, toilet and shower | The whole-home wording of ten sheets. Maryland sheet: "the water in the building cannot be used for any reason, including toilet flushing, showers". | Supported |
| B5 | Water standing still in the pipes | Brief p. 1: "stood motionless". | Supported |
| B6 | Bottles numbered 1 to 5 / 1 and 5 are tested for lead | EPA fact sheet p. 2: "Both the first- and fifth-liter samples must be analyzed for lead." | Supported |
| B7 | Homes with a lead service line: first- and fifth-litre samples | Brief p. 1: "sites served by a lead service line supply paired first- and fifth-litre samples". | Supported |
| B8 | Labels on the five bottles (plate `bottles5.png`): VERAX / 1 L first-draw sample | Kentucky sheet p. 1: "First Liter – captures water from your home's faucet and interior plumbing"; "Fifth Liter – captures water from the lead service line". Only the first bottle is the first draw. | **Wrong** (picture 12) |

### Section 3: the flush, the paperwork, the fifteen sheets (`scenes3.js`)

| ID | On screen | Source | Verdict |
|---|---|---|---|
| D1 | 3:00 AM / Example / Toilet flushed | A labelled example. Brief p. 1: "three hours after a flushed toilet". | Supported, as an example |
| D2 | Home 1 / Example: no water all night | Same. | Supported, as an example |
| D3 | Home 2 / Example: a flush at 3:00 AM | Same. A 3:00 AM flush and a 6:00 AM sample are three hours apart. | Supported, as an example |
| D4 | = / Identical paperwork | Brief p. 1: "identical paperwork". | Supported |
| D5 | The two forms and bottles (plate `twoforms.png`) | Forms: the EPA sheet's own fields and statement, with example times 10:00 PM and 6:00 AM. Bottles: labelled VERAX / 1 L first-draw sample. | Forms supported. Bottle label needs softening (picture 13). |
| D6 | The 15 names under the sheets | CSV issuer column; brief Appendix A. | Supported |
| D7 | 15 of 15 require at least six hours | Brief p. 4: "All 15 documents state a minimum stagnation time, and in every one it is six hours". | Supported |
| D8 | 0 of 15 describe a measurement of it | Brief p. 4: "No document describes an instrument". | Supported |

### Section 5: the model tour (`scenes3.js` and the team's renders)

| ID | On screen | Source | Verdict |
|---|---|---|---|
| M1 | Verax / A pressure logger that screws onto the outdoor spigot. | Brief p. 1. The "not built yet" tag is beside it. | Supported, as design intent |
| M2 | 3D MODEL · NOT BUILT YET | Brief p. 1: "No unit has been built." Shown only at the start and end of the section (see Additions). | Supported |
| M3 | Render by the Verax team / Renders by the Verax team | The coordinator's note that these are the team's own files. | Supported |
| M4 | The kit: sample bottle, logger and instruction card. | Describes the team's render. | Supported |
| M5 | Text inside the kit render: "1 L first-draw sample", "S/N VX-0001 / Must match logger", "Install tonight" and its three steps, "GREEN = RECORDING" | Design facts, kit card: "Screw blue ring onto outdoor spigot. Hand-tight. No tools."; "Open the spigot all the way. Check for drips."; "Wait for the green check. Leave on until you sample." Design log: "Matching serial number + tamper seal". | Supported, as design intent. The kit shows one bottle; caption 6 describes five. |
| M6 | The 18 labels in the exploded view | Design facts: "Pressure sensor + O-ring", "Logger board", "2 × AAA", "Tamper seal", "Swivel ring, ¾ in hose thread". The other labels name parts and claim nothing. | Supported, as design intent |
| M7 | The 11 labels in the cutaway | Design facts: "Water stops in this stem", "Pressure sensor", "Bluetooth logger board", "Status light", "2 × AAA". Two labels, read from the picture itself, state functions: "Hose washer seals the water in" and "Stem O-ring keeps rain out". Design log: "Nothing physical has been tested: no leak, rain, cold, sun or drop test." | Needs softening (picture 14): the two function labels |
| M8 | Toilet flushed / Pipe shared with the spigot / friction lowers the pressure here / Logger | Brief p. 1, the premise sentence (see C18). | Supported |
| M9 | Pressure at the spigot / toilet refilling / Illustration of the idea. Not a measurement. | Correctly labelled. | Supported |
| M10 | The three light states: No light / Amber blink / Green pulse, with their meanings | Design facts, design log: "No light: do not use, contact the lab", "Amber blink: ready, open the spigot", "Green pulse: recording, leave it on". | Supported, as design intent |
| M11 | Green check = recording. | Design facts, design log (see C19). | Supported |
| M12 | It does not mean the sample is valid. | Same. | Supported |
| M13 | Nothing has been built yet. | Brief p. 1. | Supported |

### Titles and frame

| ID | On screen | Source | Verdict |
|---|---|---|---|
| T | The seven section titles in `SCENES` | Headings. Title 1 names the picture (a kitchen). | Label, no factual claim |
| F | VERAX / DRAFT CUT 3 | Frame. | Label, no factual claim |

### Sections 4, 6 and 7 (`legacy.js`)

| Section | Strings | Verdict |
|---|---|---|
| 4 The Utah nights | 11 | Unchanged from cut 2 after its fixes. All supported there (rows N1 to N11). |
| 6 The calculation and the water main | 18 | Unchanged. All supported there (rows K1 to K18, with changes 13 to 15 applied). |
| 7 Claims, next steps, end card | 12 | Unchanged. All supported there (rows E1 to E12, with change 16 applied). |

I compared every string in `legacy.js` with the current `video2/src/scenes2.js`: none is new or altered.

## 4. Could not verify

1. **The team's Drive files.** I read the parts list, design log, render labels and video script only as copied into `team_design_facts.md`, and the team's script only in part.
2. **Website against parts list.** The website still describes an analog 0 to 100 psi sensor, a 100 × 68 × 36 mm enclosure and loggers being "recharged". The parts list says MS5837-30BA, 72 × 110 × 38 mm and "2 × AAA, not a rechargeable pack". Cut 3 follows the parts list, which I agree with for what is on screen. The team should bring the website into line or say why it differs.
3. **Size and parts of the render.** The labels in the renders match the parts list. I cannot measure the model.
4. **The rule's legal text.** The six-hour and five-bottle wording was checked against EPA's fact sheet, not the regulation.
5. **The sheets plate.** In the still I saw, the fifteen pages are too soft to read, so I could not confirm each highlight sits on the six-hour sentence. The same rectangles were right on the four flat pages I checked for cut 2.
6. **Stills.** The stills in `frames/t1` were rendered about a minute before the last edit to `scenes3.js`. In the 41-second still the amber frames around bottles 1 and 5 were far larger than the bottles and the pill covered the numbers 2 to 4. That may already be fixed.
7. **The brief itself.** It says the instruction counts were coded once by an AI system and that the team has not yet verified the brief line by line (p. 2, §2.2; p. 3, §2.6).
