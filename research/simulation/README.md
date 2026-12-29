# Simulation data and charts

**To redraw the charts:** open `Verax_charts.ipynb` in Google Colab and click Runtime > Run all. When asked, upload this repository downloaded as a ZIP. It rebuilds both charts in `charts/` from the data below.

The charts here and the figures in the brief use the same data and the same rule. Inputs were gathered December 28, 2026. All three datasets are licensed CC BY 4.0, which allows reuse with credit. Credit lines are at the bottom.

## data/

| File | What it is |
|---|---|
| `utah_nights_index.csv` | One row per complete night (10 pm to 6 am) at each of 31 Utah homes: 2,020 nights. Columns include the home, the date, total gallons, the longest stretch with no flow, and whether that stretch reached 6 hours. |
| `utah_night_flow_sparse.csv.gz` | Every 4-second record with any flow on those nights: home, date, seconds after 10 pm, and meter pulses. Multiply pulses by the home's `gal_per_pulse` from the index to get gallons. Records with zero flow are left out to save space. |
| `padua_P036_1Hz.csv.gz` | 24 hours of real pressure on a water main in Padua, Italy, averaged to one reading a second (mean, lowest and highest within each second, in psi). |
| `imperial_S105_1Hz.csv.gz` | 7 days of real pressure on a water main, from Imperial College London, in the same format, with UTC time. |
| `utah_event_flow_summary.csv` | The typical flow and length of each kind of water use at the Utah homes (toilet, shower, faucet, clothes washer). The labels were assigned by the dataset's software. |

## params/

| File | What it is |
|---|---|
| `sensor_model_params.json` | Noise, step size and drift of the MS5837-30BA sensor, each tagged as from the datasheet, a calculation or an assumption. |
| `sourced_parameters.json` | Pipe friction, meter loss and fixture flow rates, each with its source. Values marked "digitized" were read off published charts. |

## evidence/
Summaries and plots from the checks: the overnight water-use summary, the pressure statistics for both recordings, the plumbing estimate, and plots of quiet and busy hours on each water main.

## code/
- `build_utah_nights.py` rebuilds the two Utah files from the public raw data.
- `plumbing_estimate.py` reproduces the low, typical and high pressure-drop estimates.
- `verax_chart.py` is the same code as the notebook, as a plain Python file.

## charts/
The two finished charts. The coloured bars and the flush are calculated, not measured.

## Things to know before using the data

- **Utah water use:** the clock is local time with up to an hour of error in some periods, because the loggers didn't follow daylight saving. A night counts as complete if at least 99% of its records exist with no gap over 60 seconds. One meter pulse is 0.009 to 0.042 gallons depending on the home, so smaller amounts of water are invisible.
- **Padua pressure:** the file doesn't state its unit or the clock time. We assumed metres of water. If it's actually psi, every Padua value should be multiplied by 0.703.
- **Imperial pressure:** the country and the reason this site was chosen aren't stated. Its unit is bar, per the authors' own code.
- **Neither pressure recording is from a home.** Both are from water mains and were published for studying pressure surges.

## Credit lines
- Bastidas Pacheco, C. J., Atallah, N., Horsburgh, J. S. (2023). High Resolution Residential Water Use Data in Cache County, Utah, USA. HydroShare. https://doi.org/10.4211/hs.0b72cddfc51c45b188e0e6cd8927227e
- Meniconi, S., Rubin, A., Tirello, L., Brunone, B., Capponi, C. (2023). Pressure monitoring dataset and frequency domain analysis in Padua water distribution network. Zenodo. https://doi.org/10.5281/zenodo.10185234
- Jara Arriagada, C., Stoianov, I. (2025). Water distribution network pressure transient metrics for spatial interpolation. Zenodo. https://doi.org/10.5281/zenodo.16416601
