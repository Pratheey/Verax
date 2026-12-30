"""Builds nights.json and mains.json for the explainer video from the team's public-data extracts.

Read-only inputs: research/simulation/data/*, research/report/numbers.json.
Definitions are copied from research/report/analysis.py (share_with_gap, the run rule, held_drop,
the six-hour windows). Nothing is simulated, smoothed or filled in. Any mismatch with the published
numbers raises and no file is written.

Run:  python -I build_data.py
"""
import json, math, os
import numpy as np, pandas as pd

OUT = os.path.dirname(os.path.abspath(__file__))
ROOT = '/home/user/verax/research'
DATA = os.path.join(ROOT, 'simulation', 'data')
PUB = json.load(open(os.path.join(ROOT, 'report', 'numbers.json')))

NIGHT_S, SIX_H = 8 * 3600, 6 * 3600          # as in analysis.py
REC_S, BIN_S = 4, 300
key = ['site', 'night_start_date']
report = {}

def need(cond, msg):
    if not cond:
        raise SystemExit('DOES NOT REPRODUCE: ' + msg)

# ------------------------------------------------------------------ nights.json
idx = pd.read_csv(os.path.join(DATA, 'utah_nights_index.csv'))
flow = pd.read_csv(os.path.join(DATA, 'utah_night_flow_sparse.csv.gz')).merge(
    idx[key + ['gal_per_pulse']], on=key)
flow = flow.sort_values(key + ['seconds_after_22h']).reset_index(drop=True)
need(len(idx) == PUB['utah_nights'] == 2020, 'night count %d' % len(idx))
need(idx.site.nunique() == PUB['utah_homes'] == 31, 'home count %d' % idx.site.nunique())
need(not idx.duplicated(key).any(), 'duplicate nights in index')
need(flow.seconds_after_22h.between(0, NIGHT_S - 1).all() and (flow.pulses > 0).all(), 'flow rows out of range')

# longest interval without a flow record: analysis.py share_with_gap / build_utah_nights.py
def gap_bounds(t):
    edges = np.r_[0, np.asarray(t, int), NIGHT_S]
    d = np.diff(edges); i = int(d.argmax())
    return int(d[i]), int(edges[i]), int(edges[i + 1])

times = {k: g.seconds_after_22h.values for k, g in flow.groupby(key)}
rows = []
for r in idx.itertuples(index=False):
    k = (r.site, r.night_start_date)
    t = times.get(k, np.array([], int))
    gap, g0, g1 = gap_bounds(t)
    bins = np.zeros(NIGHT_S // BIN_S, int); bins[t // BIN_S] = 1      # a record counts in the bin its timestamp falls in
    rows.append((r.site, r.night_start_date, gap, g0, g1, ''.join(map(str, bins)), len(t)))
N = pd.DataFrame(rows, columns=key + ['gap_s', 'gap_start_s', 'gap_end_s', 'bins', 'n_rec'])

diff = (N.gap_s.values - idx.longest_no_flow_gap_s.values)
report['gap_max_abs_disagreement_s'] = int(np.abs(diff).max())
report['gap_nights_disagreeing'] = int((diff != 0).sum())
need(report['gap_max_abs_disagreement_s'] == 0, 'longest gap differs from the index on %d nights' % report['gap_nights_disagreeing'])
need((N.n_rec.values == idx.n_records_with_flow.values).all(), 'record counts differ from the index')

# published shares, computed exactly as analysis.py does
def share_with_gap(records):
    g = records.groupby(key)['seconds_after_22h'].apply(lambda t: np.diff(np.r_[0, t.values, NIGHT_S]).max())
    longest = idx.set_index(key).index.map(lambda k: g.get(k, NIGHT_S))
    return float((np.asarray(longest) >= SIX_H).mean() * 100)

share_exact = share_with_gap(flow)
share = round(share_exact, 1)
n_quiet6 = int((N.gap_s >= SIX_H).sum())
any_use = round(float((idx.n_records_with_flow > 0).mean() * 100), 1)
n_any = int((idx.n_records_with_flow > 0).sum())
need(share == PUB['utah_quiet6'] == 17.7, 'six-hour share %.3f' % share_exact)
need(abs(n_quiet6 / len(idx) * 100 - share_exact) < 1e-9, 'six-hour count does not match the share')
need(n_quiet6 == int(idx.has_6h_no_flow_window.sum()), 'six-hour count differs from the index flag')
need(any_use == PUB['utah_any_use'] == 95.5, 'any-use share %.3f' % any_use)
need(n_any == int((N.n_rec > 0).sum()), 'any-use count differs between index and flow file')
need(all(('1' in b) == (n > 0) for b, n in zip(N.bins, N.n_rec)), 'bins disagree with record counts')
report.update(share_quiet6_exact=share_exact, n_quiet6=n_quiet6, any_use_pct=any_use, n_any_use=n_any)

# runs, exactly as analysis.py: a new run starts when the previous record is more than 4 s earlier (or another night)
same = (flow.site == flow.site.shift()) & (flow.night_start_date == flow.night_start_date.shift())
gap_prev = (flow.seconds_after_22h - flow.seconds_after_22h.shift()).where(same, np.inf)
flow['run'] = (gap_prev > 4).cumsum()
need(int(flow.run.nunique()) == PUB['utah_runs'], 'run count %d vs published %d' % (flow.run.nunique(), PUB['utah_runs']))
report['runs_total'] = int(flow.run.nunique())
N['n_runs'] = N.set_index(key).index.map(flow.groupby(key).run.nunique()).fillna(0).astype(int).values

# example night: fixed rule
median_gap = float(idx.longest_no_flow_gap_s.median())
need(round(median_gap / 3600, 2) == PUB['utah_gap_quartiles_h'][1], 'median gap %.4f h' % (median_gap / 3600))
cand = N[N.n_runs.between(5, 12)].copy()
cand['dist'] = (cand.gap_s - median_gap).abs()
cand = cand.sort_values(['dist', 'night_start_date', 'site'], kind='mergesort')
ex = cand.iloc[0]
report.update(median_gap_s=median_gap, n_candidates=int(len(cand)), example_site=int(ex.site), example_date=ex.night_start_date,
              example_dist_s=float(ex.dist), n_tied=int((cand.dist == ex.dist).sum()), runner_up_dist_s=float(cand.dist.iloc[1]))

e = flow[(flow.site == ex.site) & (flow.night_start_date == ex.night_start_date)]
gpp = float(e.gal_per_pulse.iloc[0])
runs = []
for _, d in e.groupby('run', sort=True):
    t = d.seconds_after_22h.values
    need((np.diff(t) == REC_S).all(), 'records inside a run are not 4 s apart')
    runs.append({'start_s': int(t[0]), 'dur_s': int(len(t) * REC_S), 'gal': round(float(d.pulses.sum() * gpp), 2),
                 '_n': int(len(t)), '_pulses': int(d.pulses.sum())})
irow = idx[(idx.site == ex.site) & (idx.night_start_date == ex.night_start_date)].iloc[0]
gallons = round(float(e.pulses.sum() * gpp), 4)
# check 3
inside = e[(e.seconds_after_22h > ex.gap_start_s) & (e.seconds_after_22h < ex.gap_end_s)]
need(len(inside) == 0, 'flow records inside the example gap')
need(ex.gap_end_s - ex.gap_start_s == ex.gap_s == irow.longest_no_flow_gap_s, 'example gap bounds')
need(sum(r['_n'] for r in runs) == len(e) == irow.n_records_with_flow, 'runs do not account for every record')
need(sum(r['_pulses'] for r in runs) == int(e.pulses.sum()) == irow.pulses, 'runs do not account for every pulse')
need(gallons == round(float(irow.gallons), 4), 'example gallons %.4f vs index %.4f' % (gallons, irow.gallons))
covered = set()
for r in runs: covered.update(range(r['start_s'], r['start_s'] + r['dur_s'], REC_S))
need(covered == set(e.seconds_after_22h.tolist()), 'run spans do not reproduce the record timestamps')
need(5 <= len(runs) <= 12 and len(runs) == ex.n_runs, 'example run count')
report.update(example_n_runs=len(runs), example_n_records=int(len(e)), example_pulses=int(e.pulses.sum()),
              example_gal_per_pulse=gpp, example_gallons=gallons, example_gap_s=int(ex.gap_s),
              example_gap_bounds=[int(ex.gap_start_s), int(ex.gap_end_s)],
              example_sum_run_gal_2dp=round(sum(r['gal'] for r in runs), 2),
              example_runs=[{k: v for k, v in r.items()} for r in runs])

order = N.sort_values('gap_s', ascending=False, kind='mergesort')
nights = {
    'n_nights': int(len(idx)), 'n_homes': int(idx.site.nunique()),
    'share_quiet6_pct': share, 'n_quiet6': n_quiet6,
    'window': ['22:00', '06:00'], 'bin_minutes': BIN_S // 60,
    # gap_h is rounded for display; quiet6 is the exact test (longest gap >= 21,600 s) behind share_quiet6_pct
    'nights': [{'gap_h': round(g / 3600, 2), 'quiet6': bool(g >= SIX_H), 'bins': b} for g, b in zip(order.gap_s, order.bins)],
    'example': {
        'how_chosen': 'Among nights with 5 to 12 runs of flow, the night whose longest no-flow interval is closest to the '
                      'median for all 2,020 nights (ties: earliest date, then lowest site number).',
        'gap_h': round(int(ex.gap_s) / 3600, 2), 'gap_start_s': int(ex.gap_start_s), 'gap_end_s': int(ex.gap_end_s),
        'gallons': gallons,
        'runs': [{k: v for k, v in r.items() if not k.startswith('_')} for r in runs]},
}

# ------------------------------------------------------------------ mains.json
BASE_S, HOLD_S = 60, 10                       # as in analysis.py
def held_drop(p):
    s = pd.Series(np.asarray(p, float)); base = s.rolling(BASE_S).mean().shift(1)
    return (base - s[::-1].rolling(HOLD_S).max()[::-1]).to_numpy()

padua = pd.read_csv(os.path.join(DATA, 'padua_P036_1Hz.csv.gz'))
second = pd.read_csv(os.path.join(DATA, 'imperial_S105_1Hz.csv.gz'), parse_dates=['time_utc'])
wins = []                                     # (site, label, held, index of the largest held drop in the full record, window bounds)
for i in range(4):
    p = padua.p_mean_psi.values[i * SIX_H:(i + 1) * SIX_H]
    h = held_drop(p); wins.append(('Padua', 'Window %d' % (i + 1), float(np.nanmax(h)), i * SIX_H + int(np.nanargmax(h)), i * SIX_H, (i + 1) * SIX_H))
for j, day in enumerate(pd.date_range('2012-01-30', '2012-02-04')):
    start = day.tz_localize('UTC') + pd.Timedelta(hours=23)
    m = (second.time_utc >= start) & (second.time_utc < start + pd.Timedelta(hours=6))
    pos = np.flatnonzero(m.values); p = second.p_mean_psi.values[m]
    need(len(p) == SIX_H and (np.diff(pos) == 1).all(), 'night %d of the second record is not a full contiguous six hours' % (j + 1))
    h = held_drop(p); wins.append(('Second main', 'Night %d' % (j + 1), float(np.nanmax(h)), int(pos[int(np.nanargmax(h))]), int(pos[0]), int(pos[-1]) + 1))

need(len(wins) == len(PUB['windows']), 'window count')
table = []
for (site, label, h, g, a, b), pub in zip(wins, PUB['windows']):
    need(site == pub['site'] and label == pub['label'], 'window order')
    table.append({'site': site, 'label': label, 'recomputed': h, 'published': pub['held'], 'match': round(h, 2) == pub['held']})
need(all(r['match'] for r in table), 'held drop: ' + json.dumps([r for r in table if not r['match']]))
held = sorted(w[2] for w in wins)
need([round(held[0], 2), round(held[-2], 2)] == PUB['band'] and round(held[-1], 2) == PUB['band_outlier'], 'band')
report['windows'] = table

HALF = 900
sp = second.p_mean_psi.values; st = second.time_utc.values
skipped = []
choice = None
for site, label, h, g, a, b in sorted([w for w in wins if w[0] == 'Second main' and round(w[2], 2) <= PUB['band'][1]], key=lambda w: -w[2]):
    lo, hi = g - HALF, g + HALF
    if lo < 0 or hi > len(sp):
        skipped.append(label); continue
    choice = (label, h, g, lo, hi, a, b); break
need(choice is not None, 'no second-main night gives a full 30-minute excerpt')
label, h, g, lo, hi, a, b = choice
seg = sp[lo:hi]
need(len(seg) == 1800 and not np.isnan(seg).any(), 'excerpt length / NaN')
need((np.diff(st[lo:hi]) == np.timedelta64(1, 's')).all(), 'excerpt is not continuous in time')
hx = held_drop(seg)
need(abs(hx[HALF] - h) < 1e-9, 'held drop at the excerpt centre %.6f differs from the window value %.6f' % (hx[HALF], h))
psi = [round(float(x), 3) for x in seg]
hr = held_drop(psi)
need(round(float(hr[HALF]), 2) == round(h, 2), 'held drop changes at 2 decimals after rounding the excerpt to 3 decimals')
pub_held = next(w['held'] for w in PUB['windows'] if w['site'] == 'Second main' and w['label'] == label)
report['mains'] = {
    'label': label, 'held_unrounded': h, 'held_from_rounded_excerpt': float(hr[HALF]), 'skipped': skipped,
    'event_time_utc': str(second.time_utc[g]), 'excerpt_start_utc': str(second.time_utc[lo]), 'excerpt_end_utc': str(second.time_utc[hi - 1]),
    'excerpt_inside_six_hour_window': bool(lo >= a and hi <= b),
    'baseline_60s_mean_psi': float(seg[HALF - BASE_S:HALF].mean()), 'max_in_10s_hold_psi': float(seg[HALF:HALF + HOLD_S].max()),
    'excerpt_max_held': float(np.nanmax(hx)), 'excerpt_max_held_index': int(np.nanargmax(hx)),
    'excerpt_min_psi': float(seg.min()), 'excerpt_max_psi': float(seg.max()), 'excerpt_sd_psi': float(seg.std()),
    'mean_source': float(seg.mean()), 'mean_of_rounded': float(np.mean(psi))}
mains = {
    'source': 'Second main: Jara Arriagada & Stoianov (2025), Zenodo 16416601, CC BY 4.0',
    'window_label': label,
    'held_drop_psi': round(h, 2),
    'event_index': HALF,
    'fs_hz': 1, 'mean_psi': round(float(seg.mean()), 3),
    'psi': psi,
}
need(mains['held_drop_psi'] == pub_held, 'held drop vs published')

# ------------------------------------------------------------------ check the serialised form, then write
def no_nan(o):
    if isinstance(o, float): return math.isfinite(o)
    if isinstance(o, dict): return all(no_nan(v) for v in o.values())
    if isinstance(o, list): return all(no_nan(v) for v in o)
    return True
text = {'nights.json': json.dumps(nights, allow_nan=False, separators=(',', ':')),
        'mains.json': json.dumps(mains, allow_nan=False, separators=(',', ':'))}
A, B = json.loads(text['nights.json']), json.loads(text['mains.json'])
gaps = [n['gap_h'] for n in A['nights']]
need(len(A['nights']) == 2020 and all(len(n['bins']) == 96 and set(n['bins']) <= {'0', '1'} for n in A['nights']), 'nights array')
need(gaps == sorted(gaps, reverse=True), 'nights not sorted by gap')
need(sum(n['quiet6'] for n in A['nights']) == A['n_quiet6'] == 357, 'quiet6 flags')
need(all(n['quiet6'] for n in A['nights'][:A['n_quiet6']]) and not any(n['quiet6'] for n in A['nights'][A['n_quiet6']:]), 'quiet6 nights are not the first n_quiet6 entries')
need(round(A['n_quiet6'] / A['n_nights'] * 100, 1) == A['share_quiet6_pct'] == PUB['utah_quiet6'], 'share from the file')
need(len(B['psi']) == 1800 and 0 <= B['event_index'] <= 1799, 'psi array')
need(no_nan(A) and no_nan(B), 'NaN in output')
p1, p2 = [os.path.join(OUT, k) for k in text]
for k, v in text.items():
    with open(os.path.join(OUT, k), 'w') as f: f.write(v)
need(json.load(open(p1)) == A and json.load(open(p2)) == B, 'files on disk differ from the checked objects')
report['files'] = {os.path.basename(p): os.path.getsize(p) for p in (p1, p2)}
report['nights_check'] = {'n': len(A['nights']), 'gap_h_max': gaps[0], 'gap_h_min': gaps[-1],
                          'n_gap_h_ge_6_after_rounding': sum(g >= 6 for g in gaps), 'n_quiet6_flag': sum(n['quiet6'] for n in A['nights']), 'n_all_zero_bins': sum('1' not in n['bins'] for n in A['nights']),
                          'keys': sorted(A), 'example_keys': sorted(A['example'])}
report['mains_check'] = {'n_psi': len(B['psi']), 'keys': sorted(B), 'mean_psi': B['mean_psi'], 'held_drop_psi': B['held_drop_psi']}
print(json.dumps(report, indent=1, default=str))
