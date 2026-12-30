# Video

Draft cut 3 of the Conrad innovation video: 3 min 20 s, 1920 × 1080, 30 frames a second.

This is a draft made with AI assistance. Under the Conrad rules the submitted video has to be the team's own work, with AI use cited. Treat this as a storyboard and a set of checked lines to build from.

## What is here

| Path | What it is |
|---|---|
| `Verax_explainer_draft3.mp4` | The draft. There is no voiceover: every line is on screen as a caption. The music is an original underscore. |
| `script/narration_cut3.md` | The 24 captions as a narration script with timings (about 143 words a minute inside the caption windows). |
| `script/captions_cut3.srt` | The same lines as a captions file. |
| `script/claims_cut3.md` | Every statement on screen, with its source and a verdict. |
| `script/script_comparison.md` | The team's own script (Drive, "05 Video") compared with this cut, line by line, and what the team still has to supply. |
| `script/team_design_facts.md` | The lines quoted from the team's parts list, design log and render labels that the model tour relies on. |
| `music/` | The code that generates the underscore, and notes on it. |
| `source/` | The scene code, the rendered stills with their camera data, and the chart data. |

## How it was made

- **Same look as the CAD renders.** The new 3D scenes (the cutaway house and its plumbing, the kitchen tap, the EPA form on a table, the sample bottles, the fifteen instruction sheets) were modelled in CadQuery and rendered with Mitsuba 3. The lights, materials, tone curve and background follow the recipe in the team's `render.py`, which is how the CAD stills and clips were made.
- **The model tour uses the team's own renders and clips, unchanged.** The spigot, kit, exploded view, cutaway, light states and night stills, and the spin and exploded-view clips, come from the team's CAD workspace in Drive. They are not copied into this folder.
- **Animation on top.** Captions, moving water, the clock, highlights, labels and charts are drawn in a browser canvas over the rendered stills, using each still's saved camera to place things on the right 3D points. Frames are captured one by one and encoded with ffmpeg.
- **Real material on screen.** The form and the fifteen sheets are the real documents from `research/forms-audit`. The night-by-night chart and the water-main chart are drawn from the data in `research/simulation/data`.

## What to know before using it

- Nothing has been built or tested. The video says so on screen, and the model tour carries a "3D model, not built yet" tag throughout.
- The house is a schematic model, not a real building, and the logger on it is drawn larger than scale so it can be seen.
- The bottle labels in the new scenes are generic ("Tap sample"). The Verax-labelled bottle appears only in the team's own kit render.
- The flush at 3:00 AM and the two homes with identical forms are labelled examples, not data.
- There is no filmed footage, no voiceover, and no market or team section. The team's script has those; `script/script_comparison.md` lists what is needed for each.
- The music was checked by measurement only (length, loudness, peaks). Nobody has listened to it.
- The picture was reviewed as still frames, not as playback.

## Rebuilding it

The scene code expects these folders next to `source/src`:

- `source/assets/plates`, `source/assets/docs`, `source/assets/data`: included here.
- `source/assets/team`: the team's stills from Drive (`hero.png`, `spigot.png`, `kit.png`, `exploded_labeled.png`, `section.png`, `states.png`, `night.png`).
- `source/assets/spin` and `source/assets/explode`: frames of the team's two clips, numbered `001.jpg` upward, for example:

```bash
ffmpeg -i verax_spin.mp4 -q:v 3 source/assets/spin/%03d.jpg
```

To render the stills again (Python with `mitsuba`, `cadquery`, `numpy` and `pillow`):

```bash
cd source/render && python scenes.py 1920 1080 192 form kitchen kitchen_run bottles5 twoforms sheets && python house.py 2400 1350 256 day night flush
```

To render the frames (Node with Playwright; the Inter font installed), then encode:

```bash
cd source/src && node render.js 0 5999 ../../frames
```

```bash
ffmpeg -framerate 30 -i frames/%05d.jpg -i underscore_master.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 224k Verax_explainer_draft3.mp4
```

## Credits

- Home water-use data: Bastidas Pacheco, Atallah and Horsburgh (2023), HydroShare, CC BY 4.0.
- Water-main pressure: Meniconi et al. (2023) and Jara Arriagada and Stoianov (2025), Zenodo, CC BY 4.0.
- Instruction sheets: U.S. EPA, ten state agencies and four municipal utilities (see `research/forms-audit`).
- 3D model, product renders and clips: Verax team.
- Lettering in the video: Inter (SIL Open Font License).
