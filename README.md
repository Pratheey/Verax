# Verax · review build

Open preview.html locally in a modern browser for an offline review. For deployment use only dist. Do not publish the archive, the planning files or the Git bundle.

## Source and commands

Node 22+ and npm. Run npm ci then npm run build. Preview with python -m http.server 8080 --directory dist. For the automated checks install Python Playwright and run python -m playwright install chromium then npm test. Set CHROMIUM to a locally installed Chromium executable if needed. Run python qa.py preview.html to check the single-file build.

- shell.html provides shared metadata, footer and landmarks.
- chapters.mjs provides the navigation, numbering, links, source inventory and copy. Keep IDs stable. Chapter content is built into the HTML. The small ui.js controller switches chapters and focus using hash links. JavaScript is required for chapter navigation and simulations.
- evidence.mjs provides optional photo, video and chart panels. Add an entry under its slot key with caption and source strings. Photos take photo and alt strings. Videos take video, captions and transcript strings. Set series to an array of [label, nonnegative value] pairs with a unit string for accessible horizontal bars. Use public filenames relative to assets. For multi-file evidence use dist and retest captions. The offline preview embeds current WebP, SVG and font files only.
- ui.js contains the synthetic dataset logic, event states, economics and component selections. Synchronize defaults and explanatory numbers in chapters.mjs. qa.py checks example outputs.
- build.mjs produces static files and an offline review file with local fonts. SITE_URL can supply a final HTTPS base URL ending in / for canonical and sharing metadata. Only copy approved media to assets since the entire directory ships.

## Architecture and design

Overview leads to Product (problem, solution, innovation), Research (engineering, validation, stakeholders, references), Venture (business, impact, roadmap), Team and the sample simulation. In-page contents and a next chapter link serve both judges who skim and technical readers. All routes use fragments so the site works below a repository path without server rewrites.

The [MycoVela wiki](https://2026.igem.wiki/bgcfullerton/) groups long chapters with a persistent menu, cinematic introduction, numbered engineering cycles, linked results and stakeholder decisions. Its entrepreneurship chapter connects early interest to financial support. Here a single overnight event connects the product, controls, operating costs and impact. The numbered prototype schematic, trace, scenario switcher and evidence panels replace the lunar graphics and long animation sequence. Use a single editorial reading column and a short sticky index on large screens. Collapse navigation at 875px. Respect reduced motion.

Archivo 650 for headings and Source Sans 3 for text. Use navy #0B2A3B, midnight #021721, light #EFF7F7 and white. Teal #0E7C7B highlights active parts, darker #096D69 supports readable links, mint #60EAD4 marks actions on navy. Amber #F2A93B marks only the synthetic event. Pair all colors with text. Fonts use SIL OFL, shipped under dist/assets.

## Git integration

The separate local development/verax-site branch has no shared base with the inaccessible upstream. Inspect it using git clone Verax.bundle review-copy. Once access is restored, check out a fresh branch from the actual default branch in Pratheey/Verax. Inspect its stack, assets, CI and license first. Port this directory under a new path or integrate its components into the existing stack. Avoid overwriting files or merging unrelated histories. Run both projects’ tests and review the diff for private data. Push only a development branch. Suggested PR title is “Build Verax V1 pressure logging story, simulation and commercial model”. Attach REVIEW.md findings and screenshots privately. No automatic deploy job is included.
