# Team design facts used in cut 3 (copied from the team's own files in Google Drive)

Source files, both in the team's CAD workspace folder ("cadquery-workspace") in the shared Drive:
`parts_list.md` (modified 29 Dec 2026) and `design_log.md` (modified 28 Dec 2026). Lines below are quoted from them.

## parts_list.md
- "Overall: 72 W × 110 H × 38 D mm (2.8 × 4.3 × 1.5 in)."
- "Swivel ring, 3/4-11.5 NH female thread"
- "Pressure stem (the only printed part holding water pressure)"
- "Pressure sensor, TE MS5837-30BA | 3.3 × 3.3 × 2.75 | 0–30 bar, 1.5–3.6 V, on an 18 mm round board"
- "Microcontroller, Seeed XIAO nRF52840 | 21 × 17.8 | Bluetooth, 2 MB flash, about 5 µA asleep"
- "Carrier board | Ø57 × 1.6 | Custom; holds XIAO, 4 LEDs, voltage regulator"
- "2 × AAA cells | Ø10.5 × 44.5 | Lithium AAA for cold nights"
- "Tamper seal | Ø5.3 | Covers one cover screw"

## design_log.md
- "A water drop that hangs from the spigot: turn the blue ring, open the spigot, and the logo lights green when it is recording."
- "Blue = the only thing you turn"
- "No button | It starts when it senses pressure."
- "The logo is the status light | The brand and the \"it's working\" signal are the same thing | \"Check\" means recording, not \"sample is valid\""
- "It does not tell the resident about a pressure drop | Only the lab sees the result, so nobody is tempted to redo or hide a bad night"
- "2 × AAA, not a rechargeable pack"
- "Matching serial number + tamper seal | Ties this logger to this bottle and shows if it was opened"
- Light meanings: "No light: do not use, contact the lab", "Amber blink: ready, open the spigot", "Green pulse: recording, leave it on"
- "Nothing physical has been tested: no leak, rain, cold, sun or drop test. Say \"designed to\", not \"waterproof\"."
- "Does the pressure signal work? ... This is the most important experiment, and any pressure gauge on a spigot can start it."
- "Vacuum breakers. Many spigots have a screw-on anti-siphon device with a check valve. It can trap pressure and hide a drop."
- "The green light shows \"recording\" only and is not evidence that water use can be detected."

## Labels printed in the team's own renders (used on screen as images, unchanged)
- Kit card: "Install tonight", "1 Screw blue ring onto outdoor spigot. Hand-tight. No tools.", "2 Open the spigot all the way. Check for drips.", "3 Wait for the green check. Leave on until you sample."
- Exploded view labels include: "Pressure sensor + O-ring", "Logger board", "2 × AAA", "Tamper seal", "Swivel ring, ¾ in hose thread".
- Cutaway labels include: "Water stops in this stem", "Pressure sensor", "Bluetooth logger board", "Status light", "2 × AAA".
- Light-state picture: "No light: Do not use. Contact the lab", "Amber blink: Ready: open the spigot", "Green pulse: Recording: leave it on".

## The team's own video script (Drive: "Verax video script and shot list", 05 Video folder), lines reused or adapted in cut 3
- "When your city tests tap water for lead, the sample probably didn't come from a scientist. It came from someone's kitchen."
- "A resident fills the bottles and signs a form saying nobody used water for six hours."
- "The lab can measure the lead very precisely. It can't tell you whether that signature is right."
- "In a home with a lead pipe, the resident then fills five bottles in a row. The lab tests the first and the fifth for lead."
- "Now picture 3 a.m. Someone flushes a toilet. Fresh water moves through the pipes, and the six hours should start over."
- "This is Verax. It's a small logger that screws onto an outdoor spigot, the same place you'd attach a garden hose."
- "The night before the test, you screw it on and open the spigot. That's all the resident does."
