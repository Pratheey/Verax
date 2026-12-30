"""Computes every number and draws every figure used in the technical brief.

Run from the repository's research/ folder:  python report/analysis.py
Inputs are the public-data extracts in simulation/data/ and the instruction coding
in forms-audit/instruction_coding.csv. Outputs: report/fig/*.png and report/numbers.json.
"""
import json, math, os, sys
import numpy as np, pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.patches import Patch
from matplotlib.lines import Line2D

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'simulation', 'data')
FORMS = os.path.join(ROOT, 'forms-audit', 'instruction_coding.csv')
FIG = os.path.join(HERE, 'fig'); os.makedirs(FIG, exist_ok=True)
N = {}                                   # every number quoted in the text

# ---------------------------------------------------------------- style
INK, MID, SOFT, PALE, HAIR = '#1f1f1f', '#6b6b6b', '#a8a39b', '#dcd8d1', '#e6e3de'
ACCENT = '#8f3f2b'                       # one muted rust; everything else is greyscale
have = {f.name for f in font_manager.fontManager.ttflist}
plt.rcParams.update({
    'font.family': 'Inter' if 'Inter' in have else 'DejaVu Sans', 'font.size': 8,
    'axes.spines.top': False, 'axes.spines.right': False, 'axes.edgecolor': MID, 'axes.linewidth': 0.6,
    'axes.labelcolor': INK, 'axes.labelsize': 8, 'xtick.color': MID, 'ytick.color': MID,
    'xtick.labelsize': 7.5, 'ytick.labelsize': 7.5, 'xtick.major.width': 0.6, 'ytick.major.width': 0.6,
    'xtick.major.size': 3, 'ytick.major.size': 3, 'legend.frameon': False, 'legend.fontsize': 7.5,
    'savefig.dpi': 300, 'savefig.facecolor': 'white', 'figure.facecolor': 'white', 'figure.constrained_layout.use': True})
W = 6.7                                  # text width in inches

def save(fig, name):
    fig.savefig(os.path.join(FIG, name)); plt.close(fig)      # every figure is exactly the text width

# ---------------------------------------------------------------- 1. sampling instructions
forms = pd.read_csv(FORMS)
QCOLS = [('q1_min_stagnation', 'States a minimum stagnation time'),
         ('q2_scope', 'Extends the no-use rule to the whole home'),
         ('q3_times', 'Asks for last-use and collection times'),
         ('q4_signature', 'Resident signs or certifies'),
         ('q5_further_check', 'Describes any check beyond the signature'),
         ('q6_volume_order', 'Gives bottle volume (and order)'),
         ('q7_consequence', 'States a consequence of not complying'),
         ('q8_digital', 'Mentions a digital record from the resident')]
counts = {}
for col, _ in QCOLS:
    v = forms[col].replace({'Whole house': 'Yes', 'Tap only': 'No'})
    counts[col] = {k: int((v == k).sum()) for k in ('Yes', 'No', 'Unclear')}
N['forms_n'] = int(len(forms)); N['forms_counts'] = counts
N['forms_state_templates'] = int((forms.state_template == 'Yes').sum())

fig, ax = plt.subplots(figsize=(W, 2.75))
tone = {'Yes': INK, 'No': PALE, 'Unclear': SOFT}
for i, (col, label) in enumerate(QCOLS):
    left = 0
    for k in ('Yes', 'Unclear', 'No'):
        n = counts[col][k]
        if n == 0: continue
        ax.barh(i, n, left=left, height=0.56, color=tone[k], edgecolor='white', linewidth=1.2)
        ax.text(left + n / 2, i, str(n), ha='center', va='center', fontsize=7.5, color='white' if k == 'Yes' else INK)
        left += n
ax.set_yticks(range(len(QCOLS))); ax.set_yticklabels([l for _, l in QCOLS], color=INK, fontsize=8)
ax.invert_yaxis(); ax.set_xlim(0, 15); ax.set_xticks(range(0, 16, 5)); ax.set_xlabel('Number of instruction documents (n = 15)')
ax.spines['left'].set_visible(False); ax.tick_params(axis='y', length=0)
ax.legend(handles=[Patch(fc=INK, label='Yes'), Patch(fc=SOFT, label='Unclear from the document'), Patch(fc=PALE, label='No')],
          loc='lower left', bbox_to_anchor=(0, 1.0), ncol=3, handlelength=1.1, columnspacing=1.6, borderaxespad=0.2)
save(fig, 'fig1_instructions.png')

# ---------------------------------------------------------------- 2. overnight water use
idx = pd.read_csv(os.path.join(DATA, 'utah_nights_index.csv'))
flow = pd.read_csv(os.path.join(DATA, 'utah_night_flow_sparse.csv.gz')).merge(
    idx[['site', 'night_start_date', 'gal_per_pulse']], on=['site', 'night_start_date'])
flow = flow.sort_values(['site', 'night_start_date', 'seconds_after_22h']).reset_index(drop=True)
NIGHT_S, SIX_H = 8 * 3600, 6 * 3600
key = ['site', 'night_start_date']

def share_with_gap(records):
    """Share of all nights whose longest interval without a kept record is at least six hours."""
    g = records.groupby(key)['seconds_after_22h'].apply(lambda t: np.diff(np.r_[0, t.values, NIGHT_S]).max())
    longest = idx.set_index(key).index.map(lambda k: g.get(k, NIGHT_S))
    return float((np.asarray(longest) >= SIX_H).mean() * 100)

same = (flow.site == flow.site.shift()) & (flow.night_start_date == flow.night_start_date.shift())
gap_prev = (flow.seconds_after_22h - flow.seconds_after_22h.shift()).where(same, np.inf)
same_n = (flow.site == flow.site.shift(-1)) & (flow.night_start_date == flow.night_start_date.shift(-1))
gap_next = (flow.seconds_after_22h.shift(-1) - flow.seconds_after_22h).where(same_n, np.inf)
isolated_single = (flow.pulses == 1) & (gap_prev > 4) & (gap_next > 4)
flow['run'] = (gap_prev > 4).cumsum()
run_gal = flow.groupby('run').apply(lambda d: (d.pulses * d.gal_per_pulse).sum(), include_groups=False)
flow['run_gal'] = flow.run.map(run_gal)

N['utah_nights'] = int(len(idx)); N['utah_homes'] = int(idx.site.nunique())
N['utah_any_use'] = round(float((idx.n_records_with_flow > 0).mean() * 100), 1)
N['utah_quiet6'] = round(share_with_gap(flow), 1)
N['utah_quiet6_no_single'] = round(share_with_gap(flow[~isolated_single]), 1)
N['utah_quiet6_runs_1gal'] = round(share_with_gap(flow[flow.run_gal >= 1.0]), 1)
def share_any(records): return round(float(idx.set_index(key).index.isin(records.groupby(key).size().index).mean() * 100), 1)
N['utah_any_no_single'] = share_any(flow[~isolated_single]); N['utah_any_runs_1gal'] = share_any(flow[flow.run_gal >= 1.0])
d = pd.to_datetime(idx.night_start_date)
N['utah_share_jun_nov'] = round(float(d.dt.month.between(6, 11).mean() * 100)); N['utah_share_after_mar2020'] = round(float((d >= '2020-03-15').mean() * 100))
last6 = flow[flow.seconds_after_22h >= 2 * 3600].groupby(key).size()
N['utah_quiet_last6'] = round(float((~idx.set_index(key).index.isin(last6.index)).mean() * 100), 1)
by_home = idx.groupby('site').has_6h_no_flow_window.mean() * 100
N['utah_home_min'], N['utah_home_med'], N['utah_home_max'] = [round(float(x), 1) for x in (by_home.min(), by_home.median(), by_home.max())]
rng = np.random.default_rng(1); sites = idx.site.unique(); byh = {s: d.has_6h_no_flow_window.values for s, d in idx.groupby('site')}
boot = [np.concatenate([byh[s] for s in rng.choice(sites, len(sites))]).mean() * 100 for _ in range(4000)]
N['utah_ci'] = [round(float(x), 1) for x in np.percentile(boot, [2.5, 97.5])]
gap_h = idx.longest_no_flow_gap_s / 3600
N['utah_gap_quartiles_h'] = [round(float(x), 2) for x in gap_h.quantile([.25, .5, .75])]
N['utah_residents_mean'] = round(float(idx.drop_duplicates('site').N_Residents.mean()), 2)
N['utah_single_record_runs_pct'] = round(float((flow.groupby('run').size() == 1).mean() * 100), 1)
N['utah_runs'] = int(flow.run.nunique())

fig, (a, b) = plt.subplots(1, 2, figsize=(W, 2.6), gridspec_kw={'width_ratios': [1.1, 1]})
fig.get_layout_engine().set(wspace=0.08)
bins = np.arange(0, 8.5, 0.5); h, _ = np.histogram(gap_h.clip(upper=7.99), bins)
a.bar(bins[:-1] + 0.25, h / len(idx) * 100, width=0.44, color=[ACCENT if x >= 6 else SOFT for x in bins[:-1]])
a.axvline(6, color=INK, lw=0.8, ls=(0, (4, 3)))
a.text(6.08, a.get_ylim()[1] * 0.93, '%.1f%% of nights\nreach six hours' % N['utah_quiet6'], fontsize=7.5, color=INK, va='top', linespacing=1.3)
a.set_xlabel('Longest interval without metered flow (hours)'); a.set_ylabel('Share of home-nights (%)'); a.set_xticks(range(0, 9, 2))
a.set_title('(a) All 2,020 home-nights', loc='left', fontsize=8, color=INK, pad=6)
s = by_home.sort_values().values
b.bar(range(len(s)), s, width=0.62, color=SOFT)
b.axhline(N['utah_quiet6'], color=INK, lw=0.8, ls=(0, (4, 3)))
b.text(0, N['utah_quiet6'] + 2.2, 'pooled: %.1f%%' % N['utah_quiet6'], fontsize=7.5, color=INK)
b.set_xlabel('Homes, ordered by share (n = 31)'); b.set_ylabel('Nights with a six-hour interval (%)'); b.set_xticks([]); b.set_ylim(0, 70)
b.set_title('(b) By home', loc='left', fontsize=8, color=INK, pad=6)
save(fig, 'fig2_overnight_use.png')

# ---------------------------------------------------------------- 3. signal model
PIPE = {'1-inch copper': (0.0568, 1.711, 1.025), '3/4-inch copper': (0.199, 1.726, 0.785), '3/4-inch PEX': (0.373, 1.747, 0.681)}
METER = {'multi-jet': 0.0156, 'disk': 0.0395}
HOMES = {'A': ('1-inch copper', 20, 'multi-jet'), 'B': ('3/4-inch copper', 60, 'disk'), 'C': ('3/4-inch PEX', 100, 'disk')}
HOME_TEXT = {'A': '20 ft of 1-inch copper, multi-jet meter', 'B': '60 ft of 3/4-inch copper, disk meter', 'C': '100 ft of 3/4-inch PEX, disk meter'}

def drop_psi(gpm, home):
    pipe, length_ft, meter = HOMES[home]; a, n, d_in = PIPE[pipe]
    D, q, nu, mu = d_in * 0.0254, gpm * 6.309e-5, 1.14e-6, 1.14e-3
    re = 4 * q / (math.pi * D * nu)
    turb = a * gpm ** n * length_ft / 100
    lam = 128 * mu * (length_ft * 0.3048) * q / (math.pi * D ** 4) / 6894.76
    return (lam if re < 2300 else max(lam, turb) if re < 4000 else turb) + METER[meter] * gpm ** 2

ev = pd.read_csv(os.path.join(DATA, 'utah_event_flow_summary.csv'), index_col=0)
USES = [('Clothes-washer fill', float(ev.flow_median_gpm['clotheswasher']), 'Utah median'),
        ('Toilet refill', float(ev.flow_median_gpm['toilet']), 'Utah median'),
        ('Shower', float(ev.flow_median_gpm['shower']), 'Utah median'),
        ('Faucet draw', float(ev.flow_median_gpm['faucet']), 'Utah median'),
        ('Slow trickle', 0.2, 'illustrative'),
        ('Dripping tap', 0.0057, 'EPA, one drip per second')]
N['uses'] = [{'use': u, 'gpm': f, 'source': s, **{h: drop_psi(f, h) for h in HOMES}} for u, f, s in USES]
N['event_counts'] = {k: int(v) for k, v in ev.events.items()}
N['toilet_iqr_gpm'] = [float(ev.flow_p25_gpm['toilet']), float(ev.flow_p75_gpm['toilet'])]
N['toilet_duration_s'] = int(ev.duration_median_s['toilet']); N['faucet_duration_s'] = int(ev.duration_median_s['faucet'])

# toilet-sized runs: how the assumed home alone changes what a 0.5 psi, 12 s rule would catch
flow['gpm'] = flow.pulses * flow.gal_per_pulse * 15
ts = flow[(flow.run_gal >= 1.0) & (flow.run_gal <= 2.5)]
N['toilet_sized_runs'] = int(ts.run.nunique()); N['toilet_sized_caught'] = {}
for hkey in HOMES:
    ok = pd.Series([drop_psi(q, hkey) >= 0.5 for q in ts.gpm.values], index=ts.run.values)
    N['toilet_sized_caught'][hkey] = round(float(ok.groupby(level=0).apply(lambda x: (x.rolling(3).sum() >= 3).any()).mean() * 100))

# ---------------------------------------------------------------- 4. background rule
BASE_S, HOLD_S = 60, 10
def held_drop(p):
    s = pd.Series(np.asarray(p, float)); base = s.rolling(BASE_S).mean().shift(1)
    return (base - s[::-1].rolling(HOLD_S).max()[::-1]).to_numpy()
def mean_drop(p):
    s = pd.Series(np.asarray(p, float)); base = s.rolling(BASE_S).mean().shift(1)
    return (base - s[::-1].rolling(HOLD_S).mean()[::-1]).to_numpy()
t = np.full(1200, 60.0); t[300:330] -= 0.8; t[700:705] -= 3.0
assert abs(np.nanmax(held_drop(t)) - 0.8) < 1e-9

padua = pd.read_csv(os.path.join(DATA, 'padua_P036_1Hz.csv.gz'))
second = pd.read_csv(os.path.join(DATA, 'imperial_S105_1Hz.csv.gz'), parse_dates=['time_utc'])
windows = []
for i in range(4):
    p = padua.p_mean_psi.values[i * SIX_H:(i + 1) * SIX_H]
    windows.append(('Padua', 'Window %d' % (i + 1), float(np.nanmax(held_drop(p))), float(np.nanmax(mean_drop(p)))))
for j, day in enumerate(pd.date_range('2012-01-30', '2012-02-04')):
    start = day.tz_localize('UTC') + pd.Timedelta(hours=23)
    m = (second.time_utc >= start) & (second.time_utc < start + pd.Timedelta(hours=6))
    p = second.p_mean_psi.values[m]
    windows.append(('Second main', 'Night %d' % (j + 1), float(np.nanmax(held_drop(p))), float(np.nanmax(mean_drop(p)))))
N['windows'] = [{'site': s, 'label': l, 'held': round(h, 2), 'mean': round(m, 2)} for s, l, h, m in windows]
N['separable'] = {u['use']: {h: int(sum(u[h] > w[2] for w in windows)) for h in HOMES} for u in N['uses']}
held = sorted(w[2] for w in windows)
N['band'] = [round(held[0], 2), round(held[-2], 2)]; N['band_outlier'] = round(held[-1], 2)
N['padua_mean_psi'] = round(float(padua.p_mean_psi.mean()), 1); N['second_mean_psi'] = round(float(second.p_mean_psi.mean()), 1)

fig, ax = plt.subplots(figsize=(W, 2.9))
for i, (site, label, h, m) in enumerate(windows):
    ax.plot([h, m], [i, i], color=SOFT, lw=0.9, zorder=1)
    ax.plot(h, i, 'o', ms=5.5, mfc=ACCENT, mec='white', mew=0.9, zorder=3)
    ax.plot(m, i, 's', ms=4.8, mfc='white', mec=INK, mew=0.9, zorder=2)
ax.set_yticks(range(len(windows))); ax.set_yticklabels(['%s, %s' % (s, l.lower()) for s, l, _, _ in windows], color=INK, fontsize=7.8)
ax.invert_yaxis(); ax.axhline(3.5, color=HAIR, lw=0.8); ax.set_xlim(0, 5.5)
ax.set_xlabel('Largest drop below the preceding 60-second mean in a six-hour window (psi)')
ax.spines['left'].set_visible(False); ax.tick_params(axis='y', length=0); ax.xaxis.grid(True, color=HAIR, lw=0.6); ax.set_axisbelow(True)
ax.legend(handles=[Line2D([], [], marker='o', ls='', ms=5.5, mfc=ACCENT, mec='white', label='Every one-second reading stays below for 10 s (rule used here)'),
                   Line2D([], [], marker='s', ls='', ms=4.8, mfc='white', mec=INK, label='The 10-second mean is below')],
          loc='lower left', bbox_to_anchor=(0, 1.0), ncol=1, borderaxespad=0.2, handletextpad=0.3)
save(fig, 'fig3_background_rule.png')

# ---------------------------------------------------------------- 5. signal against background
fig, ax = plt.subplots(figsize=(W, 3.45))
q = np.logspace(math.log10(0.004), math.log10(6), 400)
ax.axhspan(N['band'][0], N['band'][1], color=PALE, lw=0, zorder=0)
ax.axhline(0.003, color=MID, lw=0.8, ls=(0, (1, 2.5)))
for hkey, ls in (('A', (0, (5, 2.5))), ('B', '-'), ('C', (0, (1.2, 1.6)))):
    ax.plot(q, [drop_psi(x, hkey) for x in q], color=INK, lw=1.1, ls=ls, zorder=3)
    ax.text(6.4, drop_psi(6, hkey), 'Home %s' % hkey, fontsize=7.5, color=INK, va='center')
for u, f, _ in USES:
    ax.plot([f, f], [drop_psi(f, 'A'), drop_psi(f, 'C')], color=ACCENT, lw=2.2, solid_capstyle='butt', zorder=4)
    ax.plot(f, drop_psi(f, 'B'), 'o', ms=4.2, mfc=ACCENT, mec='white', mew=0.8, zorder=5)
    ax.text(f, drop_psi(f, 'C') * 1.9, u, fontsize=7.2, color=INK, ha='center', va='bottom', rotation=90)
ax.text(0.0044, math.sqrt(N['band'][0] * N['band'][1]), 'Background, 9 of 10 windows', fontsize=7.2, color=INK, va='center')
ax.text(5.6, 0.0024, 'Sensor resolution (10-second mean)', fontsize=7.2, color=MID, va='top', ha='right')
ax.set_xscale('log'); ax.set_yscale('log'); ax.set_xlim(0.004, 6); ax.set_ylim(1e-5, 60)
ax.set_xticks([0.01, 0.1, 1]); ax.set_xticklabels(['0.01', '0.1', '1']); ax.set_yticks([1e-4, 1e-3, 1e-2, 1e-1, 1, 10]); ax.set_yticklabels(['0.0001', '0.001', '0.01', '0.1', '1', '10'])
ax.set_xlabel('Flow drawn inside the home (gal/min)'); ax.set_ylabel('Calculated steady pressure drop at the spigot (psi)')
ax.minorticks_off()
save(fig, 'fig4_signal_vs_background.png')

# ---------------------------------------------------------------- 6. one refill on two recordings
WIN, START = 20 * 60, 10 * 60
fq, fs = float(ev.flow_median_gpm['toilet']), int(ev.duration_median_s['toilet'])
pp = padua.p_mean_psi.values; sp = np.arange(0, len(pp) - WIN, 60)
calm = int(sp[np.array([pp[i:i + WIN].std() for i in sp]).argmin()])
ip = second.p_mean_psi.values; hr = second.time_utc.dt.hour.values; night = (hr >= 23) | (hr < 5); tv = second.time_utc.values
si = np.array([i for i in np.arange(0, len(ip) - WIN, 60) if night[i] and night[i + WIN - 1] and (tv[i + WIN - 1] - tv[i]) == np.timedelta64(WIN - 1, 's')])
rough = int(si[np.array([ip[i:i + WIN].std() for i in si]).argmax()])
N['calm_start_s'] = calm; N['rough_start_utc'] = str(second.time_utc[rough])[:16]
N['calm_sd'] = round(float(pp[calm:calm + WIN].std()), 3); N['rough_sd'] = round(float(ip[rough:rough + WIN].std()), 2)
N['rough_range'] = round(float(ip[rough:rough + WIN].max() - ip[rough:rough + WIN].min()), 1)
def with_refill(bg, home):
    p = bg.copy(); p[START:START + fs] -= drop_psi(fq, home); return p - bg.mean()
panels = [('(a) Simulated. Calmest 20 minutes of the Padua record, Home C: calculated drop %.1f psi' % drop_psi(fq, 'C'), with_refill(pp[calm:calm + WIN], 'C')),
          ('(b) Simulated. Roughest 20 night-time minutes of the second record, Home A: calculated drop %.2f psi' % drop_psi(fq, 'A'), with_refill(ip[rough:rough + WIN], 'A'))]
fig, axes = plt.subplots(2, 1, figsize=(W, 3.35), sharex=True, sharey=True)
fig.get_layout_engine().set(hspace=0.1)
for ax, (title, p) in zip(axes, panels):
    ax.axvspan(START / 60, (START + fs) / 60, color=PALE, lw=0, zorder=0)
    ax.plot(np.arange(WIN) / 60, p, color=INK, lw=0.8, zorder=2)
    ax.set_title(title, loc='left', fontsize=8, color=INK, pad=5); ax.set_ylim(-15, 15); ax.set_yticks([-10, 0, 10]); ax.set_xlim(0, 20)
    ax.yaxis.grid(True, color=HAIR, lw=0.6); ax.set_axisbelow(True); ax.set_ylabel('psi about the mean')
axes[1].set_xlabel('Minutes'); axes[1].set_xticks(range(0, 21, 5))
save(fig, 'fig5_refill_two_records.png')

json.dump(N, open(os.path.join(HERE, 'numbers.json'), 'w'), indent=1)
print(json.dumps({k: v for k, v in N.items() if k not in ('uses', 'windows', 'forms_counts')}, indent=1))
