# %% [markdown]
# # Verax: what would have to be true?
#
# This notebook draws two charts from real, public data. It does **not** test a device.
# Nothing here was measured on a Verax logger, and the plumbing numbers are assumptions.
#
# **To run it in Google Colab:** click Runtime > Run all. When asked, upload either
# `Verax_simulation_data_pack.zip` or this repository downloaded as a ZIP.
#
# Made with AI help (Claude), December 2026. List it in the references if you use it.
# The full write-up is `report/Verax_Technical_Brief_1.pdf`.

# %% 1. Load the data pack
import os, zipfile, math
import numpy as np, pandas as pd
import matplotlib
import matplotlib.pyplot as plt
from matplotlib import font_manager

import glob

def find_data():
    """Folder that holds data/, wherever the files were unpacked."""
    hits = glob.glob('**/data/padua_P036_1Hz.csv.gz', recursive=True)
    return os.path.dirname(os.path.dirname(os.path.abspath(hits[0]))) if hits else None

home = find_data()
if home is None:
    try:
        from google.colab import files           # only exists in Colab
        uploaded = files.upload()                # the data pack zip, or this repository downloaded as a ZIP
        zipfile.ZipFile(next(iter(uploaded))).extractall('.')
        home = find_data()
    except ImportError:
        pass
if home is None:
    raise SystemExit('Could not find data/. Run this from the simulation folder, or upload the data zip.')
os.chdir(home)

padua = pd.read_csv('data/padua_P036_1Hz.csv.gz')                                # 1 day, one reading a second
imperial = pd.read_csv('data/imperial_S105_1Hz.csv.gz', parse_dates=['time_utc'])  # 7 days
flows = pd.read_csv('data/utah_event_flow_summary.csv', index_col=0)             # typical flow of each water use
print(len(padua), 'seconds of Padua pressure;', len(imperial), 'seconds of Imperial pressure')
print(flows[['events', 'flow_median_gpm', 'duration_median_s']])

# %% 2. The rule, written before any chart was drawn. One setting is used everywhere.
# "The pressure stays at least X psi below the average of the previous 60 seconds
#  for 10 seconds in a row."
# held_drop(t) is the largest X for which that is true at second t. So the largest
# held_drop in a window is the smallest threshold that stays silent for that window.
BASE_S, HOLD_S = 60, 10

def held_drop(p):
    s = pd.Series(np.asarray(p, float))
    baseline = s.rolling(BASE_S).mean().shift(1)                # average of the previous minute
    highest_next = s[::-1].rolling(HOLD_S).max()[::-1]          # highest reading in the next 10 s
    return (baseline - highest_next).to_numpy()

def largest_held_drop(p):
    return float(np.nanmax(held_drop(p)))

# Self-check on a made-up trace: a 0.8 psi drop lasting 30 s must count, a 3 psi dip lasting 5 s must not.
_t = np.full(1200, 60.0); _t[300:330] -= 0.8; _t[700:705] -= 3.0
assert abs(largest_held_drop(_t) - 0.8) < 1e-9

# %% 3. Background: the largest held drop in each 6-hour window, with no home involved
SIX_H = 6 * 3600
padua_windows = [largest_held_drop(padua.p_mean_psi.values[i * SIX_H:(i + 1) * SIX_H]) for i in range(4)]
imperial_nights = []
for day in pd.date_range('2012-01-30', '2012-02-04'):          # the six complete nights, 23:00 to 05:00 UTC
    start = day.tz_localize('UTC') + pd.Timedelta(hours=23)
    m = (imperial.time_utc >= start) & (imperial.time_utc < start + pd.Timedelta(hours=6))
    imperial_nights.append(largest_held_drop(imperial.p_mean_psi.values[m]))
print('Padua, four 6-hour windows (psi):   ', np.round(padua_windows, 2))
print('Imperial, six night windows (psi):  ', np.round(imperial_nights, 2))

# %% 4. Plumbing: how big a pressure drop does a given flow cause at the spigot?
# The logger only sees the loss in the pipe it shares with the running fixture, plus the meter.
# These are ASSUMED homes. Numbers were read off plumbing-code charts (good to about 10%).
PIPE = {  # psi per 100 ft = a * gpm^n, and the inside diameter in inches
    '1-inch copper':   (0.0568, 1.711, 1.025),   # NYC Plumbing Code 2022, Appendix E, Fig. E103.3(3)
    '3/4-inch copper': (0.199,  1.726, 0.785),   # same figure
    '3/4-inch PEX':    (0.373,  1.747, 0.681),   # Seattle Plumbing Code 2021, Appendix I, Fig. 3
}
METER = {'multi-jet': 0.0156,    # psi = k * gpm^2. Seattle Public Utilities table: 0.25 psi at 4 gpm
         'disk':      0.0395}    # Seattle Plumbing Code 2021, Chart A 102.2
HOMES = {  # name: (pipe, shared length in feet, meter)
    'short, wide pipe':  ('1-inch copper',    20, 'multi-jet'),
    'middle case':       ('3/4-inch copper',  60, 'disk'),
    'long, narrow pipe': ('3/4-inch PEX',    100, 'disk'),
}

def drop_psi(gpm, home):
    pipe, length_ft, meter = HOMES[home]
    a, n, d_in = PIPE[pipe]
    D, q, nu, mu = d_in * 0.0254, gpm * 6.309e-5, 1.14e-6, 1.14e-3      # SI units, water at about 15 C
    reynolds = 4 * q / (math.pi * D * nu)
    turbulent = a * gpm ** n * length_ft / 100
    laminar = 128 * mu * (length_ft * 0.3048) * q / (math.pi * D ** 4) / 6894.76   # slow, smooth flow
    pipe_loss = laminar if reynolds < 2300 else max(laminar, turbulent) if reynolds < 4000 else turbulent
    return pipe_loss + METER[meter] * gpm ** 2

USES = [  # (name, flow in gpm, where the flow comes from)
    ('Clothes washer filling', flows.flow_median_gpm['clotheswasher'], 'Utah homes, median'),
    ('Toilet refilling',       flows.flow_median_gpm['toilet'],        'Utah homes, median'),
    ('Shower',                 flows.flow_median_gpm['shower'],        'Utah homes, median'),
    ('Faucet',                 flows.flow_median_gpm['faucet'],        'Utah homes, median'),
    ('Slow trickle',           0.2,                                    'our own example'),
    ('Dripping tap',           0.0057,                                 'US EPA: one drip a second'),
]
table = pd.DataFrame([{'use': u, 'flow_gpm': round(f, 4), 'flow_source': src,
                       **{h: drop_psi(f, h) for h in HOMES}} for u, f, src in USES]).set_index('use')
print(table.round(4))

# %% 5. Chart 1: what would have to be true
INK, INK2, GRID, AXIS = '#191919', '#666666', '#e7e7e7', '#c2c2c2'
BLUE, BLUE_LIGHT, GREY, BAND = '#8f3f2b', '#c4b3a4', '#a8a39b', '#efece7'   # one muted rust accent and warm greys
have = {f.name for f in font_manager.fontManager.ttflist}
plt.rcParams['font.family'] = 'Inter' if 'Inter' in have else 'DejaVu Sans'
plt.rcParams['font.size'] = 10

def calc(v):      # calculated values: two significant figures is all the inputs support
    return '%.2g' % v
def meas(v):      # measured values
    return ('%.2f' % v).rstrip('0').rstrip('.')

def chart_main(path):
    fig = plt.figure(figsize=(10, 8.6), dpi=200, facecolor='white')
    ax = fig.add_axes([0.235, 0.352, 0.735, 0.492])
    y_bg = {'padua': 8.0, 'imperial': 7.0}
    y_use = {u: 5.0 - i for i, u in enumerate(table.index)}
    ax.set_xlim(0, 3.85); ax.set_ylim(-0.7, 9.0)

    # the band: where the largest background dips fall on 9 of the 10 windows
    lo = min(padua_windows + imperial_nights); hi = sorted(padua_windows + imperial_nights)[-2]
    ax.axvspan(lo, hi, ymin=0, ymax=(8.45 + 0.7) / 9.7, color=BAND, zorder=0, lw=0)

    # background rows (grey)
    for key, vals in (('padua', padua_windows), ('imperial', imperial_nights)):
        y = y_bg[key]; inside = [v for v in vals if v <= hi]
        ax.plot([min(inside), max(inside)], [y, y], color=GREY, lw=7, solid_capstyle='round', zorder=2)
        ax.plot(vals, [y] * len(vals), 'o', ms=6.5, mfc=INK2, mec='white', mew=1.5, zorder=3)
    ax.text(max(padua_windows) + 0.09, y_bg['padua'], '%s to %s psi, four 6-hour windows' % (meas(min(padua_windows)), meas(max(padua_windows))),
            va='center', color=INK2, fontsize=9)
    ax.text(hi + 0.09, y_bg['imperial'], '%s to %s psi on five nights' % (meas(min(imperial_nights)), meas(hi)), va='center', color=INK2, fontsize=9)
    ax.text(max(imperial_nights) - 0.09, y_bg['imperial'], '%s psi on one night' % meas(max(imperial_nights)), va='center', ha='right', color=INK2, fontsize=9)

    # use rows (accent): bar from the short-wide-pipe home to the long-narrow-pipe home, dot at the middle case
    for u, r in table.iterrows():
        y = y_use[u]; a, m, b = r['short, wide pipe'], r['middle case'], r['long, narrow pipe']
        ax.plot([a, b], [y, y], color=BLUE_LIGHT, lw=7, solid_capstyle='round', zorder=2)
        ax.plot([m], [y], 'o', ms=9, mfc=BLUE, mec='white', mew=2, zorder=3)
        label = 'under 0.001 psi' if b < 0.001 else '%s to %s psi' % (calc(a), calc(b))
        ax.text(b + 0.09, y, label, va='center', color=INK2, fontsize=9)
    w = table.loc['Clothes washer filling']; yk = y_use['Clothes washer filling'] + 0.42
    for x, s, ha in ((w['short, wide pipe'], 'short, wide pipe', 'center'), (w['middle case'], 'middle case', 'center'), (w['long, narrow pipe'], 'long, narrow pipe', 'center')):
        ax.text(x, yk, s, ha=ha, va='bottom', color=INK2, fontsize=8.5)

    # row labels and group headings
    tr = ax.get_yaxis_transform()
    def row(y, name, sub):
        ax.text(-0.025, y + 0.16, name, transform=tr, ha='right', va='center', color=INK, fontsize=10.5)
        ax.text(-0.025, y - 0.24, sub, transform=tr, ha='right', va='center', color=INK2, fontsize=8.5)
    row(y_bg['padua'], 'Water main in Padua, Italy', '1 day recorded')  # the second site's location is not stated
    row(y_bg['imperial'], 'A second water main', '6 nights, Imperial College data')
    for u, r in table.iterrows():
        row(y_use[u], u, ('%.2g gpm' % r.flow_gpm) + (', our example' if u == 'Slow trickle' else ''))
    ax.text(-0.279, 8.72, 'Background dips with no home involved (measured on water mains)', transform=tr, color=INK, fontsize=9.5, fontweight='bold', va='center')
    ax.text(-0.279, 6.02, 'Water use inside the home (calculated)', transform=tr, color=INK, fontsize=9.5, fontweight='bold', va='center')

    # axes
    ax.set_yticks([]); ax.set_xticks(np.arange(0, 3.6, 0.5))  # ticks stop at 3.5; the extra room is for labels
    ax.xaxis.grid(True, color=GRID, lw=0.8); ax.set_axisbelow(True)
    for s in ('top', 'right', 'left'): ax.spines[s].set_visible(False)
    ax.spines['bottom'].set_color(AXIS); ax.tick_params(axis='x', colors=INK2, length=0, labelsize=9, pad=6)
    ax.set_xlabel('Pressure drop at the spigot (psi)', color=INK2, fontsize=9.5, labelpad=8)

    # title, subtitle, notes
    fig.text(0.03, 0.962, 'A flush stands out from background pressure only in some homes.\nA faucet falls short in every case we calculated.',
             color=INK, fontsize=15.5, fontweight='bold', va='top', linespacing=1.25)
    fig.text(0.03, 0.884, 'The coloured bars are calculated, not measured. Each runs from a home with short, wide pipe to one with long, narrow pipe.',
             color=INK2, fontsize=10, va='top')
    notes = [
        'How to read it: a water use can be told apart from the background only where its bar reaches past the grey band. Left of the band, an alarm',
        'sensitive enough to catch it would also have gone off on these recordings with no home water use.',
        '',
        'Water use: the flow is the median for that use at 31 Utah homes, with labels assigned by software. Drops are from plumbing-code friction',
        'charts for 20 ft of 1-inch copper, 60 ft of 3/4-inch copper and 100 ft of 3/4-inch PEX, each with a water meter. These homes are assumptions.',
        'Background: the largest drop below the previous minute that lasts 10 seconds, in each 6-hour window. Neither recording is from a home.',
        "Padua's file does not state its unit; we assumed metres of water.",
        "Not included: whether a spigot's vacuum breaker lets these drops through, pressure regulators, and the short spikes when valves open or close.",
        'The sensor itself could resolve about 0.003 psi, so the sensor is not the limit.',
        'Sources: Bastidas Pacheco et al. 2023 (HydroShare); Meniconi et al. 2023 and Jara Arriagada & Stoianov 2025 (Zenodo); NYC and Seattle plumbing codes; US EPA.',
    ]
    fig.text(0.03, 0.256, '\n'.join(notes), color=INK2, fontsize=7.9, va='top', linespacing=1.45)
    fig.savefig(path, facecolor='white'); plt.close(fig)

os.makedirs('charts', exist_ok=True)
chart_main('charts/Verax_what_would_have_to_be_true.png')
print('saved charts/Verax_what_would_have_to_be_true.png')

# %% 6. Chart 2: the same flush on the calmest and the roughest stretch we have
# Each line is a REAL one-second recording from a water main, with a CALCULATED drop
# subtracted while one toilet refills. The windows are picked by a fixed rule, not by eye:
# the 20 minutes with the smallest spread (Padua) and the largest spread (Imperial, night hours).
WINDOW_S, USE_START_S = 20 * 60, 10 * 60
flush_gpm, flush_s = flows.flow_median_gpm['toilet'], int(flows.duration_median_s['toilet'])

def spread_by_window(p, starts):
    return np.array([p[i:i + WINDOW_S].std() for i in starts])

pp = padua.p_mean_psi.values
starts_p = np.arange(0, len(pp) - WINDOW_S, 60)
calm_start = int(starts_p[spread_by_window(pp, starts_p).argmin()])

ip, hour = imperial.p_mean_psi.values, imperial.time_utc.dt.hour.values
night = (hour >= 23) | (hour < 5)
starts_i = np.array([i for i in np.arange(0, len(ip) - WINDOW_S, 60) if night[i] and night[i + WINDOW_S - 1]
                     and (imperial.time_utc.values[i + WINDOW_S - 1] - imperial.time_utc.values[i]) == np.timedelta64(WINDOW_S - 1, 's')])
rough_start = int(starts_i[spread_by_window(ip, starts_i).argmax()])

def with_flush(background, home):
    p = background.copy(); p[USE_START_S:USE_START_S + flush_s] -= drop_psi(flush_gpm, home)
    return p - background.mean()                      # shown relative to the 20-minute average

panels = [
    ('Best case we have: the calmest 20 minutes on the Padua main, in a home with long, narrow pipe',
     with_flush(pp[calm_start:calm_start + WINDOW_S], 'long, narrow pipe'), drop_psi(flush_gpm, 'long, narrow pipe')),
    ('Worst case we have: the roughest 20 minutes of six nights on the second main, in a home with short, wide pipe',
     with_flush(ip[rough_start:rough_start + WINDOW_S], 'short, wide pipe'), drop_psi(flush_gpm, 'short, wide pipe')),
]
print('Padua window starts %d s into the file; Imperial window starts %s UTC' % (calm_start, imperial.time_utc[rough_start]))

def chart_traces(path):
    fig = plt.figure(figsize=(10, 8.0), dpi=200, facecolor='white')
    lo = min(p.min() for _, p, _ in panels); hi = max(p.max() for _, p, _ in panels)
    ylim = (math.floor(lo / 5) * 5, math.ceil(hi / 5) * 5)             # the same scale in both panels
    minutes = np.arange(WINDOW_S) / 60
    for k, (title, p, drop) in enumerate(panels):
        ax = fig.add_axes([0.075, 0.555 - k * 0.37, 0.895, 0.235])
        ax.axvspan(USE_START_S / 60, (USE_START_S + flush_s) / 60, color='#e3e3e3', lw=0, zorder=0)
        ax.plot(minutes, p, color=INK, lw=1.1, solid_joinstyle='round', zorder=2)
        ax.set_xlim(0, 20); ax.set_ylim(*ylim); ax.set_xticks(range(0, 21, 5))
        ax.yaxis.grid(True, color=GRID, lw=0.8); ax.set_axisbelow(True)
        for s_ in ('top', 'right', 'left'): ax.spines[s_].set_visible(False)
        ax.spines['bottom'].set_color(AXIS); ax.tick_params(colors=INK2, length=0, labelsize=9, pad=5)
        ax.text(0, 1.2, title, transform=ax.transAxes, color=INK, fontsize=10, fontweight='bold', va='bottom')
        ax.text(0, 1.07, 'Grey band: the toilet refills for %d seconds. Calculated drop: %s psi.' % (flush_s, calc(drop)),
                transform=ax.transAxes, color=INK2, fontsize=9, va='bottom')
        ax.text(1, 1.07, 'SIMULATED', transform=ax.transAxes, ha='right', va='bottom', color=INK2, fontsize=9, fontweight='bold',
                bbox=dict(boxstyle='round,pad=0.35', fc='white', ec=AXIS, lw=0.8))
        ax.set_ylabel('psi, relative to average', color=INK2, fontsize=9, labelpad=6)
        if k == 1: ax.set_xlabel('Minutes', color=INK2, fontsize=9.5, labelpad=6)
    fig.text(0.03, 0.97, 'The same flush, on the calmest and the roughest recording we have', color=INK, fontsize=15.5, fontweight='bold', va='top')
    fig.text(0.03, 0.922, 'Simulated, not measured. Real pressure from two water mains, with a calculated drop subtracted while one toilet refills.',
             color=INK2, fontsize=10, va='top')
    notes = [
        'Each line is a real one-second pressure recording from a water main, not from a home. The flush is the median toilet refill at 31 Utah homes (%s gpm).' % calc(flush_gpm),
        'Both panels use the same scale. The windows were chosen by rule: the 20 minutes with the smallest spread on the Padua recording, and the largest',
        'spread during night hours on the second recording (Imperial College London data). That site shows a strong repeating disturbance, probably a pump',
        'or valve. We do not know how common that is. Homes, drop sizes, sources and what is left out are the same as in the first chart.',
    ]
    fig.text(0.03, 0.108, '\n'.join(notes), color=INK2, fontsize=7.9, va='top', linespacing=1.45)
    fig.savefig(path, facecolor='white'); plt.close(fig)

chart_traces('charts/Verax_same_flush_two_recordings.png')
print('saved charts/Verax_same_flush_two_recordings.png')

# %% [markdown]
# ## What these charts can and cannot support
#
# **You can say** (after checking the numbers yourselves):
# - By a plumbing-code calculation, a toilet refill gives roughly 0.14 to 1.9 psi at a spigot, depending on the home.
# - On two recordings from water mains, pressure fell by 0.5 to 1 psi for 10 seconds on most 6-hour windows with no home involved.
# - A typical faucet draw comes out below that in all three homes we calculated.
#
# **Never say:**
# - Any accuracy or detection rate for Verax. Nothing here tests a device.
# - "Tested", "measured" or "validated" about the coloured bars. They are calculated.
# - That these homes or these water mains are typical. We do not know.
#
# ## Things to try
# - In step 4, change the pipe lengths in `HOMES` and run again. The bars move a lot. That is the point: the home decides the result.
# - In step 2, change `HOLD_S` from 10 to 30. Short dips stop counting and the grey band moves.
