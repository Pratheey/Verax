# Video

**Current draft: cut 4**, `Verax_draft4.mp4`. 91 seconds, 1920 × 1080, 24 frames a second.

This is a draft made with AI assistance. Under the Conrad rules the submitted video has to be the team's own work, with AI use cited, and run 3 to 5 minutes. Treat this as a base to rebuild and extend: it has no voiceover, team section, market section or filmed footage.

## What is here

| Path | What it is |
|---|---|
| `Verax_draft4.mp4` | Cut 4. Verax appears at 0:07. One short line per shot, set in the picture. |
| `script/script_cut4.md` | Every line on screen in cut 4, with its source in the research brief or the team's design files. |
| `Verax_explainer_draft3.mp4` | The previous cut, 3 min 20 s, kept for reference. |
| `script/narration_cut3.md`, `captions_cut3.srt`, `claims_cut3.md` | Script, captions and fact-check for cut 3. |
| `script/script_comparison.md` | The team's own script (Drive, "05 Video") compared with cut 3, and what the team still has to supply. |
| `script/team_design_facts.md` | The lines quoted from the team's parts list, design log and render labels. |
| `music/` | The code that generates the underscore, and the edit to 91 seconds. |
| `source/` | The scene code, rendered stills and chart data. |

## How cut 4 was made

- **The product shots are the team's CAD model.** The logger and spigot were built from the team's own CadQuery files and rendered with Mitsuba 3, using the lights and materials from their `render.py`. The reveal, the install, the exploded view, the house and the end card have real camera and object motion.
- **The other scenes** (kitchen tap, EPA form, instruction sheets, record on a desk, house) were modelled and rendered the same way. The form and the fifteen sheets are the real documents from `research/forms-audit`.
- **Text, highlights and charts** are drawn in a browser canvas over the rendered frames, in Figtree. The charts read the data in `source/assets/data`.

## What to know before using it

- The logger is a design. The video shows a 3D model, labelled "3D model" once, and says "designed to" where it describes what the logger would do. It makes no claim of a test.
- The pressure drops are calculated for three example homes. The pressure line in the house scene is marked "illustration" and the printed record is marked "Example".
- The house is a schematic model, and the logger on it is drawn larger than scale.
- The music was checked by measurement only. Nobody has listened to it. The picture was reviewed as frames, not as playback.

## Rebuilding cut 4

The team's CAD source is not in this repository. Put their `verax.py` and `spigot.py` in `source/render` as `cadverax.py` and `cadspigot.py`, change the font name in both to one you have, and change the import at the top of `cadspigot.py` to `from cadverax import *`.

Python needs `mitsuba`, `cadquery`, `pyoidn`, `numpy` and `pillow`. The full set of moving shots took about an hour on four cores. From `source/render`:

```bash
python shots.py reveal 0 119 && python shots.py install 0 311 && python shots.py explode 0 191 && python shots.py house 0 359 1 1600 900 8 && python shots.py end 0 96
```

```bash
python stills4.py 2400 1350 20 kitchen form sheets payoff
```

Then, from `source/src4` (Node with Playwright):

```bash
node render.js ../../frames 0 2183
```

```bash
ffmpeg -framerate 24 -i frames/%05d.jpg -i underscore_91s.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 224k Verax_draft4.mp4
```

Cut 3 is built from `source/src` with `render/scenes.py` and `render/house.py`.

## Credits

- Home water-use data: Bastidas Pacheco, Atallah and Horsburgh (2023), HydroShare, CC BY 4.0.
- Water-main pressure: Meniconi et al. (2023) and Jara Arriagada and Stoianov (2025), Zenodo, CC BY 4.0.
- Instruction sheets: U.S. EPA, ten state agencies and four municipal utilities (see `research/forms-audit`).
- 3D model of the logger and spigot: Verax team.
- Lettering: Figtree in cut 4, Inter in cut 3 (both SIL Open Font License).
