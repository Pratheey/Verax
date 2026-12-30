# Verax research

Evidence gathered in December 2026 on one question: can a pressure logger on an outdoor spigot show that no water was used in a home for the six hours before a lead sample?

**Status:** draft, not peer reviewed. Nothing here tests a device. The research, analysis and writing were done with an AI system (Claude, Anthropic) and checked against the sources as described in the brief. The team has not yet verified it line by line.

## Start here

[`report/Verax_Technical_Brief_1.pdf`](report/Verax_Technical_Brief_1.pdf) is the full write-up (13 pages).

## What the evidence says

- All 15 sampling instructions we read require six hours without water use. None describes a measurement of it.
- In 31 Utah homes, 17.7% of ordinary nights had a six-hour stretch with no metered flow.
- A toilet refill is calculated to lower pressure at a spigot by 0.14 to 1.9 psi, depending on the home's plumbing.
- On two water-main recordings, pressure fell by 0.5 to 1.1 psi for ten seconds or more in nine of ten six-hour windows with no home involved.

The evidence does not support any detection or accuracy figure for Verax.

## What's in each folder

| Folder | Contents |
|---|---|
| `report/` | The brief, the script that computes every number and figure (`analysis.py`), and the script that builds the PDF (`build_report.py`) |
| `simulation/` | The data extracts, a notebook that redraws two charts, and the checks behind them. See `simulation/README.md` |
| `forms-audit/` | The 15 instruction documents, their coding with the quotation behind each answer, and the spreadsheet for the team tracker |
| `earlier-drafts/` | Two write-ups that came before the brief |

## Rebuilding the brief

```bash
pip install numpy pandas matplotlib weasyprint
```

```bash
python report/analysis.py
```

```bash
python report/build_report.py
```

Run these from this `research/` folder. The first script writes `report/numbers.json` and the figures; the second reads them, so no number in the text is typed by hand.

## Still to do

1. A second person codes five of the instruction documents without looking at `forms-audit/instruction_coding.csv`.
2. One evening with a pressure gauge on a real spigot. Section 5 of the brief gives the steps.

## Data credits

The extracts in `simulation/data` are derived from three datasets shared under CC BY 4.0:

- Bastidas Pacheco, C. J., Atallah, N., Horsburgh, J. S. (2023). High Resolution Residential Water Use Data in Cache County, Utah, USA. HydroShare. https://doi.org/10.4211/hs.0b72cddfc51c45b188e0e6cd8927227e
- Meniconi, S., Rubin, A., Tirello, L., Brunone, B., Capponi, C. (2023). Pressure monitoring dataset and frequency domain analysis in Padua water distribution network. Zenodo. https://doi.org/10.5281/zenodo.10185234
- Jara Arriagada, C., Stoianov, I. (2025). Water distribution network pressure transient metrics for spatial interpolation. Zenodo. https://doi.org/10.5281/zenodo.16416601

The EB Garamond fonts in `report/fonts` are under the SIL Open Font License (`report/fonts/OFL.txt`).
