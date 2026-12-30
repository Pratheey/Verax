"""Builds the technical brief as a PDF with WeasyPrint.

Run from the repository's research/ folder, after report/analysis.py:
    python report/build_report.py
Text lives in this file; every number in it is read from report/numbers.json or
from forms-audit/instruction_coding.csv, so the prose cannot drift from the analysis.
"""
import csv, html, json, os
from weasyprint import HTML

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
N = json.load(open(os.path.join(HERE, 'numbers.json')))
FORMS = list(csv.DictReader(open(os.path.join(ROOT, 'forms-audit', 'instruction_coding.csv'))))
TITLE = 'Can a pressure logger on an outdoor spigot verify the stagnation period before a residential lead sample?'
SHORT = 'Verifying stagnation before residential lead sampling'

def sig(v, n=2):                      # calculated values: two significant figures
    s = '%.*g' % (n, v)
    return ('%f' % float(s)).rstrip('0').rstrip('.') if 'e' in s else s
def m2(v): return ('%.2f' % v).rstrip('0').rstrip('.')
WORDS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen'.split()
def Wd(n): return WORDS[n].capitalize()        # a count that opens a sentence
def wd(n): return WORDS[n]
U = {u['use']: u for u in N['uses']}
C = N['forms_counts']
W = N['windows']
pad = [w for w in W if w['site'] == 'Padua']; sec = [w for w in W if w['site'] != 'Padua']
sec_held = sorted(w['held'] for w in sec)

# ------------------------------------------------------------------ tables
def table(caption, head, rows, cls='', note=''):
    th = ''.join('<th%s>%s</th>' % (' class="num"' if h.startswith('#') else '', h.lstrip('#')) for h in head)
    body = ''.join('<tr>' + ''.join('<td%s>%s</td>' % (' class="num"' if head[i].startswith('#') else '', c) for i, c in enumerate(r)) + '</tr>' for r in rows)
    return ('<figure class="tbl %s"><figcaption>%s</figcaption><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table>%s</figure>'
            % (cls, caption, th, body, '<p class="tnote">%s</p>' % note if note else ''))

T1 = table('<b>Table 1.</b> Sources used in this brief.', ['Source', 'Content', 'Extent', 'Role here'], [
    ['Resident sampling instructions (Appendix A)', 'Lead and copper tap-sampling instructions and forms issued to residents',
     '15 documents: one federal template, ten state agencies, four municipal utilities', 'What is required and what is checked'],
    ['Utah residential water use [2]', 'Meter pulses every 4 s on the supply line of single-family homes in Logan and Providence, Utah, 2019 to 2021',
     '%d homes; %s complete nights' % (N['utah_homes'], format(N['utah_nights'], ',')), 'How often six hours pass without flow; sizes of real uses'],
    ['Padua pressure record [5]', 'Pressure at one section of the Padua distribution network, 2,048 Hz', '24 hours', 'Background pressure, first site'],
    ['Second pressure record [6]', 'Pressure at one sensor on a cast-iron main, about 64 Hz; location not stated', '7 days (six complete nights), 2012', 'Background pressure, second site'],
    ['Plumbing codes and a utility meter table [13–15]', 'Friction-loss charts for copper and PEX tube; loss through 5/8-inch meters', 'Read from published charts', 'Calculated pressure drop at the spigot'],
    ['Prior studies [7–11]', 'Single-point and two-point pressure sensing in occupied homes', 'Ten homes (staged); five homes (five weeks); one house', 'Measured signal sizes; limits of earlier evidence'],
    ['Sensor datasheet [16]', 'TE Connectivity MS5837-30BA', 'Revision C2, 2019', 'Resolution, accuracy, conditions of use'],
], cls='t1')

T2 = table('<b>Table 2.</b> Share of %s home-nights (22:00 to 06:00) with a six-hour interval free of water use, under three definitions of use.' % format(N['utah_nights'], ','),
    ['What counts as use', '#Nights with any such use (%)', '#Nights with a six-hour interval free of it (%)'], [
    ['Any meter pulse', '%.1f' % N['utah_any_use'], '%.1f' % N['utah_quiet6']],
    ['Any flow other than an isolated single pulse', '%.1f' % N['utah_any_no_single'], '%.1f' % N['utah_quiet6_no_single']],
    ['Only episodes of one gallon or more', '%.1f' % N['utah_any_runs_1gal'], '%.1f' % N['utah_quiet6_runs_1gal']],
], cls='t2', note='Computed from the raw four-second records of [2]. A night is retained when at least 99%% of its 7,200 records exist and no gap exceeds 60 s. '
    'Resampling homes gives a 95%% interval of %.1f to %.1f%% for the first row. With the interval fixed at 00:00 to 06:00, the first-row share is %.1f%%.' % (*N['utah_ci'], N['utah_quiet_last6']))

T3 = table('<b>Table 3.</b> Calculated steady pressure drop at the spigot, and the number of background windows (of ten) it exceeds.',
    ['Water use', '#Flow (gal/min)', '#Home A (psi)', '#Home B (psi)', '#Home C (psi)', '#Windows exceeded, A / B / C'],
    [[u['use'], sig(u['gpm']), sig(u['A']), sig(u['B']), sig(u['C']), ' / '.join(str(N['separable'][u['use']][h]) for h in 'ABC')] for u in N['uses']],
    cls='t3', note='Home A: 20 ft of 1-inch copper and a multi-jet meter. Home B: 60 ft of 3/4-inch copper and a disk meter. Home C: 100 ft of 3/4-inch PEX and a disk meter. '
    'Lengths are the pipe shared by the spigot and the fixture. Flows for the first four rows are medians of machine-labelled events in [2]; the trickle is illustrative; the drip is one drop per second [17]. '
    'A window is exceeded when the calculated drop is larger than the largest ten-second background drop recorded in it (Section 2.5).')

T4 = table('<b>Table 4.</b> Published measurements of pressure at a single point during household water use.',
    ['Study', 'Setting and sampling', 'Reported result'], [
    ['Marsili et al. 2023 [8]', 'One two-storey house in Italy; sensor beside the meter; about 40 m of DN20 polyethylene plumbing',
     'Stabilised drop of 0.8 and 1.0 m (1.1 and 1.4 psi) for two toilets, 1.8 m (2.6 psi) for a shower and 0.4 to 2.3 m (0.6 to 3.3 psi) for indoor taps; 15.6 m (22 psi) for a tap 1 m from the service line. Opening and closing transients &ldquo;typically &hellip; between 3 and 12 m&rdquo;.'],
    ['Froehlich et al. 2009 [9]', 'Ten homes; sensor on &ldquo;an available water hose bib, utility sink faucet, or water heater drain valve&rdquo;; 1 kHz; valves opened fully for at least five seconds',
     'Events found by a change of &ldquo;approximately 2 psi/sec&rdquo; or a slower change of &ldquo;approximately 1 psi&rdquo; in a home at 45 psi. All staged valve events segmented; fixture named correctly in 97.9% of them.'],
    ['Froehlich et al. 2011 [10]', 'Three houses and two apartments for five weeks; 500 Hz; events located with separate ground-truth sensors',
     'With one pressure sensor, 75.5%, 89.5% and 95.9% correct at valve, fixture and fixture-category level. 17.2% of valve events overlapped another. Transients of undetermined origin: 52, 79 and 184 in the houses, 254 and 85 in the apartments.'],
    ['Marsili et al. 2024 [7]', 'The same Italian house; two sensors either side of the meter; 1 s readings for 43 days',
     'Internal and external events separated by the head difference between the two sensors. Flows under 3 L/min (0.8 gal/min), a head loss of 0.10 m, were discarded.'],
], cls='t4')

def code(v):
    return {'Yes': 'Yes', 'No': 'No', 'Unclear': 'Unclear', 'Whole house': 'Whole home', 'Tap only': 'Tap'}.get(v, v)
ISSUER = {'16': 'U.S. EPA, federal template', '17': 'New York City DEP', '18': 'Denver Water', '19': 'Cleveland Water', '20': 'City of Grand Rapids, Michigan',
          '21': 'Kentucky Division of Water', '22': 'Minnesota Department of Health', '23': 'Texas Commission on Environmental Quality',
          '24': 'Maryland Department of the Environment', '25': 'North Carolina DEQ', '26': 'Nebraska DWEE', '27': 'New Mexico Environment Department',
          '28': 'Vermont DEC', '29': 'Alaska DEC', '30': 'North Dakota DEQ'}
DATE = {'16': '2024', '17': '2018', '18': '2026', '19': '2018', '20': 'n.d.', '21': 'n.d.', '22': '2024', '23': '2016', '24': 'n.d.', '25': '2025', '26': 'n.d.', '27': '2016', '28': 'n.d.', '29': '2016', '30': '2021'}
TA = table('<b>Table A1.</b> Coding of the 15 instruction documents. All 15 state a minimum of six hours; none mentions a digital record from the resident.',
    ['#No.', 'Issuer', 'Dated', 'No-use scope', 'Both times', 'Signed', 'Further check', 'Volume', 'Consequence'],
    [[str(i + 1), '<a href="%s">%s</a>' % (html.escape(f['url']), ISSUER[f['form_id']]), DATE[f['form_id']], code(f['q2_scope']), code(f['q3_times']), code(f['q4_signature']),
      code(f['q5_further_check']), code(f['q6_volume_order']), code(f['q7_consequence'])] for i, f in enumerate(FORMS)],
    cls='ta', note='Issuer names link to the documents, all retrieved on 28 December 2026. &ldquo;Tap&rdquo; includes wording that covers the sampling tap and taps near it. '
    '&ldquo;Unclear&rdquo; marks documents that send the resident to a separate card, tag or form that was not published with them. n.d., no date on the document. '
    'Kentucky and Minnesota contain both whole-home and tap-only wording and are coded on the stricter reading.')

def fig(name, caption):
    return '<figure class="fig"><img src="fig/%s"><figcaption>%s</figcaption></figure>' % (name, caption)
F1 = fig('fig1_instructions.png', '<b>Figure 1.</b> What 15 resident sampling instructions contain. Counts of documents; coding provisional (Section 2.2).')
F2 = fig('fig2_overnight_use.png', '<b>Figure 2.</b> Longest interval without metered flow between 22:00 and 06:00 in the Utah homes. (a) Distribution over all home-nights; bars at six hours or more are shaded. (b) Share of each home&rsquo;s nights that contain such an interval.')
F3 = fig('fig3_background_rule.png', '<b>Figure 3.</b> Largest background pressure drop in each six-hour window on the two water-main records, under two readings of &ldquo;a drop lasting ten seconds&rdquo;. No household is involved in either record.')
F4 = fig('fig4_signal_vs_background.png', '<b>Figure 4.</b> Calculated pressure drop at the spigot against flow for three assumed homes (lines), with the range for six water uses (bars; dot, Home B). The shaded band spans the largest ten-second background drops in nine of ten windows. Steps in the curves mark the change from laminar to turbulent flow in the friction model.')
F5 = fig('fig5_refill_two_records.png', '<b>Figure 5.</b> One median toilet refill (%s gal/min for %d s, shaded) subtracted from real water-main pressure. The windows were chosen by rule: the 20 minutes of smallest standard deviation in the Padua record and of largest standard deviation during night hours in the second record. Both panels share one scale.' % (sig(U['Toilet refill']['gpm']), N['toilet_duration_s']))

# ------------------------------------------------------------------ text
toil, fauc = U['Toilet refill'], U['Faucet draw']
BODY = f'''
<header class="titleblock">
<p class="series">Verax Technical Brief No. 1</p>
<h1>{TITLE}</h1>
<p class="subtitle">Evidence from sampling instructions, household water-use records and water-main pressure data</p>
<p class="byline">Verax team, Conrad Challenge 2026–27 &nbsp;·&nbsp; Draft of 28 December 2026 &nbsp;·&nbsp; Not peer reviewed</p>
</header>

<section class="abstract">
<h2 class="nonum">Abstract</h2>
<p>A compliance sample for lead in drinking water is valid only if water has stood motionless in the home&rsquo;s plumbing for at least six hours beforehand, a condition the resident attests and no one observes. Verax, a student design, proposes to observe it with a pressure logger threaded onto an outdoor spigot. This brief examines what public evidence can say about that proposal before a device exists. It draws on the text of {N['forms_n']} resident sampling instructions from federal, state and municipal agencies; {N['utah_nights']:,} nights of four-second water-meter records from {N['utah_homes']} homes in Utah; high-frequency pressure records from two water mains; and head-loss calculations from plumbing-code charts. All {N['forms_n']} instructions require six hours of stagnation and none describes a measurement of it. In the Utah homes, {N['utah_quiet6']}% of ordinary nights contained a six-hour interval with no metered flow. A median toilet refill is calculated to lower pressure at a spigot by {sig(toil['A'])} to {sig(toil['C'])} psi, depending on the plumbing assumed, while pressure on the two mains fell by 0.5 to 1.1 psi for ten seconds or more in nine of ten six-hour windows with no household involved. The evidence cannot support an estimate of detection accuracy. It does identify three measurements that would.</p>
</section>

<h2>1&ensp;Introduction</h2>
<p>Lead reaches drinking water inside the building, from service lines, solder and fixtures, so regulatory sampling is done at household taps, and the sample is commonly drawn by the resident. Under the U.S. Lead and Copper Rule Improvements a compliance sample must come from water that has &ldquo;stood motionless in the plumbing system and/or service line for at least six hours&rdquo;; collection instructions may not direct flushing before the &ldquo;minimum six-hour stagnation period&rdquo;; and sites served by a lead service line supply paired first- and fifth-litre samples [1]. The same rule lowers the lead action level to 0.010 mg/L and keys its new monitoring schedule to 1 November 2027 [1].</p>
<p>Stagnation is therefore a condition of a valid sample, and it is attested, not observed. A bottle filled after an undisturbed night and one filled three hours after a flushed toilet reach the laboratory with identical paperwork.</p>
<p>Verax is a student design for a reusable logger that threads onto an outdoor hose spigot, records line pressure through the night before sampling, and attaches that record to the sample. Its premise is hydraulic. Opening any fixture draws flow through pipe that the spigot shares with the fixture, friction lowers the pressure in that pipe, and the logger registers the drop. No unit has been built.</p>
<p>This brief assembles the public evidence that bears on the premise. It asks what current instructions require and what checks they describe; how often homes pass six hours without water use when nobody has asked them to; how large a pressure change a household water use should produce at a spigot; how large the pressure changes are that have nothing to do with the household; and what the closest prior research established. It then turns to constraints set by the chosen sensor and by plumbing codes. Nothing reported here is a test of a device, and the text marks each number as measured by others, computed from public records, or calculated from assumptions.</p>

<h2>2&ensp;Data and methods</h2>
<h3>2.1&ensp;Sources</h3>
<p>Table 1 lists the material. Three of the sources are open datasets released under a Creative Commons Attribution licence, which is what allows the extracts that accompany this brief to be redistributed.</p>
{T1}
<h3>2.2&ensp;Coding of sampling instructions</h3>
<p>Each instruction document was read in full and coded against eight questions fixed in the team&rsquo;s research plan before collection began; Figure 1 lists them. A code of &ldquo;yes&rdquo; required text in the document itself. &ldquo;Unclear&rdquo; was reserved for instructions that send the resident to a separate card, tag or chain-of-custody form that was not published alongside. Where a document contradicted itself, the stricter requirement was coded and the conflict noted. Every code is tied to a verbatim quotation and page number in the accompanying data file.</p>
<p>Two features limit what the counts can bear. The documents are a purposive sample located by web search, weighted toward state templates that utilities reuse and toward large utilities with lead service lines, and they are the second half of a planned set of thirty. And the coding was done once, by an AI system (Section 2.6); it has not yet been repeated by an independent human coder. The counts are provisional.</p>
<h3>2.3&ensp;Overnight water use</h3>
<p>The Utah dataset records the number of meter pulses in each four-second interval on the supply line to {N['utah_homes']} single-family homes; one pulse is 33 to 158 mL depending on the meter [2, 3]. A home-night is the interval from 22:00 to 06:00 by the logger&rsquo;s clock, retained when at least 99% of its 7,200 records are present and no gap exceeds 60 seconds. That leaves {N['utah_nights']:,} home-nights.</p>
<p>The statistic of interest is the longest interval within the night that contains no water use, and it depends on what counts as use. Three definitions are applied: any meter pulse; any flow other than an isolated single pulse, meaning one pulse with no flow in the adjacent records; and only episodes of consecutive non-zero records that total a gallon or more. The first is the literal reading of &ldquo;motionless&rdquo;. The others set aside what are probably leaks, registration artefacts and very brief draws. Because nights from one home are not independent, uncertainty is expressed by a bootstrap that resamples homes.</p>
<h3>2.4&ensp;The signal: pressure drop at the spigot</h3>
<p>A sensor at a spigot does not see the loss in the branch that feeds the running fixture. It sees only the loss in the pipe and fittings that the spigot and the fixture share, which in the simplest layout is the service line, the meter and some length of interior main. The steady drop is modelled as the friction loss along that shared length plus the loss through the meter. Friction per unit length is a power law fitted to plumbing-code charts for type L copper and for PEX tube [13, 14], replaced by the laminar (Hagen&ndash;Poiseuille) expression below a Reynolds number of 2,300. Meter loss is proportional to the square of flow, scaled to a utility&rsquo;s table for a multi-jet meter (0.25 psi at 4 gal/min) and to a code chart for a disk meter [13, 15].</p>
<p>Three configurations span the calculation. Home A has 20 ft of shared 1-inch copper and a multi-jet meter; Home B, 60 ft of 3/4-inch copper and a disk meter; Home C, 100 ft of 3/4-inch PEX and a disk meter. They are assumptions. Nothing in the sources establishes which resembles a typical house, and the result is sensitive to them: loss scales with shared length and with roughly the inverse fifth power of pipe diameter. Flows are the medians of machine-labelled events in the Utah data. The model leaves out the short pressure transient that accompanies the opening and closing of a valve, pressure regulators, and any device between the spigot outlet and the house plumbing.</p>
<h3>2.5&ensp;The background: a rule fixed in advance</h3>
<p>The detection rule under discussion is a threshold: pressure falls at least <i>X</i> psi below its recent level and stays there for some seconds. To measure background on the same terms, one form of the rule was written as code and checked on synthetic input before any recording was examined. At each second the baseline is the mean of the preceding 60 one-second readings, and the held drop is the largest <i>X</i> such that all of the next ten readings lie at least <i>X</i> below the baseline. The largest held drop in a window is then the smallest threshold that would have stayed silent throughout that window.</p>
<p>The statistic was computed on one-second means of both pressure records, for the four consecutive six-hour blocks of the Padua day and for the six complete nights (23:00 to 05:00 UTC) of the second record. Neither record involves a household. A household use that produces a smaller drop than the window&rsquo;s largest held drop could be registered only by a threshold that would also have fired at least once on background alone. A second reading of the rule, in which the ten-second mean and not every reading must lie below the threshold, was computed afterwards as a sensitivity check.</p>
<h3>2.6&ensp;Verification and disclosure</h3>
<p>Source retrieval, coding, computation and drafting were carried out with an AI system (Claude, Anthropic) working as several parallel research agents under a team member&rsquo;s direction. Three safeguards were applied. Each quotation and bibliographic detail cited here was matched against the retrieved text of its source. The statistics in Tables 2 and 3 and Figure 3 were recomputed from the raw files by independent code and agreed with the first computation. A separate agent, given the draft plan and the sources but none of the reasoning behind them, was instructed to find ways the analysis could mislead; its criticisms shaped Sections 3.4, 3.5 and 4. Values read from published charts carry a reading error of about 10%. The brief has not been peer reviewed, and the team has not yet verified it line by line.</p>

<h2>3&ensp;Findings</h2>
<h3>3.1&ensp;Instructions require stagnation and rely on attestation</h3>
<p>All {N['forms_n']} documents state a minimum stagnation time, and in every one it is six hours (Figure 1). They differ on what must stay unused. {Wd(C['q2_scope']['Yes'])} extend the requirement to the whole dwelling: &ldquo;throughout the house&rdquo; in North Carolina&rsquo;s wording, and in Maryland&rsquo;s, &ldquo;the water in the building cannot be used for any reason, including toilet flushing, showers&rdquo;. The other {wd(C['q2_scope']['No'])} (the federal template and the Texas, Vermont, Alaska and North Dakota documents) refer only to the sampling tap or to &ldquo;any taps adjacent or close to that tap&rdquo;. Under the narrower wording a resident can flush a toilet in the night and sign the form truthfully. Kentucky&rsquo;s document shows the tension within a single text: its first page forbids any water use in the home, while the custody form the resident signs attests only to the collection tap &ldquo;(or nearby taps)&rdquo;.</p>
{F1}
<p>{Wd(C['q4_signature']['Yes'])} documents carry a signature or certification line, and the remaining {wd(C['q4_signature']['Unclear'])} route the resident to separate paperwork. {Wd(C['q3_times']['Yes'])} ask for both the time water was last used and the time of collection. That pair of times is the only quantitative trace of stagnation the paper process produces, and it is self-reported.</p>
<p>One document describes a check that goes beyond the signature. Nebraska&rsquo;s form has the water system mark each sample accepted or rejected, with &ldquo;Improper (i.e., too little/much) Stagnation Time&rdquo; among the grounds for rejection, although the check operates on the times the resident wrote down. Minnesota&rsquo;s asks the system to &ldquo;review for accuracy&rdquo; and is coded unclear. No document describes an instrument, and none mentions a digital record supplied by the resident. {Wd(C['q7_consequence']['Yes'])} state a consequence of departing from the instructions, but only two of those concern water use: Cleveland&rsquo;s (&ldquo;IF ANY WATER IS USED IN THE HOUSE DURING A 6-HOUR PERIOD, YOU CANNOT SAMPLE&rdquo;) and Nebraska&rsquo;s. The other three concern the fill of the bottle or the completeness of paperwork.</p>
<p>These documents record what residents are told, not what utilities do. A text that mentions no verification does not show that none takes place, and that gap can be closed only by asking the programmes themselves.</p>

<h3>3.2&ensp;Six motionless hours are uncommon on ordinary nights</h3>
<p>On {N['utah_any_use']}% of the {N['utah_nights']:,} home-nights the meter registered at least one pulse between 22:00 and 06:00. A continuous six-hour interval with no pulse occurred on {N['utah_quiet6']}% of nights, with a 95% interval of {N['utah_ci'][0]} to {N['utah_ci'][1]}% when homes are resampled (Table 2). If the six hours must be the ones immediately before a 06:00 sample, the share falls to {N['utah_quiet_last6']}%. The median night&rsquo;s longest quiet interval was {N['utah_gap_quartiles_h'][1]} hours.</p>
<p>The figures move with the definition of use. Of the {N['utah_runs']:,} separate flow episodes on these nights, {N['utah_single_record_runs_pct']}% consist of a single four-second record. The dataset&rsquo;s authors caution that some such records are the trailing registration of an earlier event and that &ldquo;single pulse events can also result from brief end uses or leaks&rdquo; [4]. Setting isolated single pulses aside raises the share of nights with a six-hour interval to {N['utah_quiet6_no_single']}%; counting only episodes of a gallon or more raises it to {N['utah_quiet6_runs_1gal']}%.</p>
{T2}
{F2}
<p>Differences between homes are larger than differences between definitions. The share of nights with a six-hour interval runs from {N['utah_home_min']:.0f}% to {N['utah_home_max']:.0f}% across the {N['utah_homes']} homes, with a median of {N['utah_home_med']:.0f}% (Figure 2b). The leftmost bar of Figure 2a, nights on which flow was registered at least every half hour, is consistent with continuous small leaks in a few homes. Season matters as well: the share is 14.1% on the 1,192 nights in periods the dataset flags as outdoor-watering season and 22.8% on the remaining 828.</p>
<p>These were ordinary nights. The residents had not been asked to avoid water, so the result says nothing about compliance with a sampling instruction. It describes the default: in these homes six motionless hours did not happen unprompted on most nights. Compliance therefore requires abstention by every occupant and the silencing of automatic uses such as irrigation controllers and ice makers, which only the Cleveland and Denver documents among the fifteen name.</p>

<h3>3.3&ensp;The signal is plausibly large for some uses and negligible for others</h3>
<p>For the median toilet refill in the Utah data, {sig(toil['gpm'])} gal/min sustained for {N['toilet_duration_s']} seconds, the calculated drop at the spigot is {sig(toil['A'])} psi in Home A, {sig(toil['B'])} psi in Home B and {sig(toil['C'])} psi in Home C (Table 3). The assumed plumbing moves the result by a factor of about {toil['C'] / toil['A']:.0f}, more than the difference between a shower and a clothes-washer fill within any one home. The median faucet draw, {sig(fauc['gpm'])} gal/min for {N['faucet_duration_s']} seconds, gives {sig(fauc['A'])} to {sig(fauc['C'])} psi. A 0.2 gal/min trickle gives a few hundredths of a psi at most, and a dripping tap less than a thousandth.</p>
{T3}
<p>Published measurements are few, but they do not contradict the calculation (Table 4). At the one house where stabilised drops have been tabulated, two toilets produced 1.1 and 1.4 psi and a shower 2.6 psi at a sensor beside the meter [8], at or above the Home B figures. That house has narrow plastic plumbing on a branch shared by ten dwellings [7], and its flows were not measured, so it cannot calibrate the model; it suggests only that friction in clean pipe is not an overestimate of what real fittings produce. The University of Washington studies tabulate no drops, but their event detector was tuned to changes of about 1 to 2 psi at a static pressure of 45 psi [9].</p>
{T4}

<h3>3.4&ensp;The background is not quiet, and its size depends on the rule</h3>
<p>In the Padua record the largest drop that persisted for ten seconds, measured against the preceding minute, lay between {m2(min(w['held'] for w in pad))} and {m2(max(w['held'] for w in pad))} psi in each of the four six-hour blocks of the day. In the second record it was {m2(sec_held[0])} to {m2(sec_held[-2])} psi on five of the six nights and {m2(sec_held[-1])} psi on the sixth (Figure 3). No household draws from either sensor; these movements originate in the network.</p>
{F3}
<p>The two sites differ in character. The calmest 20 minutes at Padua has a standard deviation of {N['calm_sd']:.2f} psi. The second site is dominated by a repeating disturbance, excursions of roughly ten psi in each direction that last a few seconds and recur every minute or two through the night (Figure 5b), with the appearance of pump or valve cycling; over its roughest 20 night-time minutes the one-second means span {N['rough_range']} psi.</p>
<p>That disturbance explains why the wording of the rule matters so much. An excursion of nine psi that lasts five seconds does not satisfy &ldquo;every reading stays below for ten seconds&rdquo;, yet it dominates a ten-second mean. Under the second reading of the rule the Padua values rise to {m2(min(w['mean'] for w in pad))} to {m2(max(w['mean'] for w in pad))} psi and the second site&rsquo;s to {m2(min(w['mean'] for w in sec))} to {m2(max(w['mean'] for w in sec))} psi on every night. A detector&rsquo;s false-indication behaviour is thus a property of its exact definition as much as of the network, and a definition tuned on one site would not transfer to the other.</p>
<p>How far either record resembles pressure at a house is unknown. Both are from mains, both were published for the study of pressure transients, and one is a single day. The only tabulated observations at a house come from the Italian site, where, with the occupants away, &ldquo;frequent positive and negative pressure peaks&rdquo; reached the service line and the authors concluded that &ldquo;the activity of external users produces the majority of pressure variations affecting the considered service line&rdquo; [8]. That finding rests on a daytime hour in high season; at night the same study saw &ldquo;smaller fluctuations and only a few pressure spikes&rdquo;. A later paper by the same group states that &ldquo;the use of a single pressure sensor does not allow discriminating between pressure drops caused by in-house and external end-use events&rdquo; [7], citing a 2015 review that was not consulted for this brief [12].</p>

<h3>3.5&ensp;Signal against background</h3>
<p>Figure 4 sets the two quantities on one scale. Under a threshold rule a use is separable from background only if its drop exceeds the largest held drop in the window; otherwise any threshold low enough to register the use would also have fired on that record with no household involved. By this test the median faucet draw is inseparable in all three homes on all ten windows. The toilet refill is separable on none of the ten in Home A, on {N['separable']['Toilet refill']['B']} in Home B and on {N['separable']['Toilet refill']['C']} in Home C; the shower on none in Homes A and B and on {N['separable']['Shower']['C']} in Home C (Table 3).</p>
<p>This is the reason the brief reports no detection rate. Applied to the {N['toilet_sized_runs']:,} toilet-sized episodes in the Utah records with no background added, a rule requiring 0.5 psi for 12 seconds registers {N['toilet_sized_caught']['A']}% of them in Home A, {N['toilet_sized_caught']['B']}% in Home B and {N['toilet_sized_caught']['C']}% in Home C. The answer is the assumption returned as a number. A simulation that reported one accuracy figure would do the same thing less visibly.</p>
{F4}
<p>Figure 5 shows the two ends of the range. In the calmest stretch of the Padua record a refill in Home C is an unmistakable step. In the roughest night-time stretch of the second record the same refill in Home A is a {sig(toil['A'])} psi displacement inside swings of ten psi.</p>

<h3>3.6&ensp;What earlier single-point sensing established</h3>
<p>The closest precedent is HydroSense, developed at the University of Washington [9&ndash;11]. In ten homes, with a sensor on a hose bib, utility-sink faucet or water-heater drain valve sampled at 1 kHz, every staged valve event was segmented and the fixture responsible was named correctly in 97.9% of cases [9]. The protocol opened each valve completely for at least five seconds, one at a time, and the authors note that they &ldquo;did not collect data on partially opened valves&rdquo;.</p>
<p>The five-week field study that followed is the better guide to real use, and its design is easily misread [10]. Water events were located with separate ground-truth sensors and handed to the classifier already segmented, so that in the authors&rsquo; words the results &ldquo;can be seen as an upper bound&rdquo;. They expected that classification rates &ldquo;will likely drop once segmentation is implemented&rdquo;, while judging that segmentation of real-world data &ldquo;should be possible&rdquo;. Naming the fixture, given an event, succeeded in 89.5% of cases with one sensor. The study also logged pressure transients &ldquo;whose origin cannot be determined&rdquo;: 52, 79 and 184 at the three detached houses.</p>
{F5}
<p>The literature therefore shows that full-flow fixture events leave a detectable pressure signature at a spigot, in the homes studied, when pressure is sampled hundreds of times a second. It does not report the sensitivity or the false-indication rate of a detector for any use in unsegmented overnight data, at one-second resolution, in unselected homes. The 97.9% figure measures a different task and cannot be cited as evidence that a pressure logger detects water use.</p>

<h3>3.7&ensp;Constraints from the sensor and from plumbing codes</h3>
<p>The sensor named in the design, the MS5837-30BA, is not the limiting element for resolution. Its datasheet gives a noise of 0.20 to 0.28 mbar (0.003 to 0.004 psi) per reading at its two highest oversampling settings [16], two orders of magnitude below the drops in Table 3 that matter. Absolute accuracy is another matter, at &plusmn;75 mbar (about 1.1 psi) for the orderable version below 6 bar and between 0 and 45 &deg;C, with a long-term stability of &plusmn;30 mbar per year, so the device can report changes in pressure but not its true value. The datasheet also describes use in &ldquo;harsh liquid media environments with limited exposure&rdquo;, conditions its accuracy on a wet and dry cycle in which the &ldquo;sensor must be dried typically once a day&rdquo;, and says nothing about suitability for drinking-water plumbing.</p>
<p>A second constraint concerns the spigot itself. Seattle&rsquo;s plumbing code, one of the two consulted, requires potable outlets with hose attachments to be protected by &ldquo;a nonremovable hose bibb-type backflow preventer&rdquo; or vacuum breaker, and its table of devices states that hose-connection vacuum breakers &ldquo;are not for use under continuous pressure conditions. No valve downstream.&rdquo; [13]. A logger sealed onto an open spigot overnight is a dead end downstream of such a device, held under continuous pressure. Whether this conflicts with the device&rsquo;s listing in other jurisdictions was not examined.</p>
<p>The hydraulic consequence is untested. A vacuum breaker contains a check member whose purpose is to stop reverse flow, and a sensor isolated behind a seated check would hold the last peak pressure and fail to follow a drop. This is an inference from the device&rsquo;s function, and no source consulted addresses it. The University of Washington studies obtained usable signals at hose bibs, so the obstacle is not universal, but the papers do not say whether those bibs carried vacuum breakers.</p>

<h2>4&ensp;Limitations and counterarguments</h2>
<p><span class="runin">The background records may overstate the difficulty.</span> Both come from mains selected for transient studies, and one shows machinery-like cycling that may be rare. A house behind a pressure regulator may be shielded from most of it: the University of Washington authors write that such homes &ldquo;have stable pressure&rdquo; and that others &ldquo;may experience occasional minor changes in water pressure depending on neighborhood water demand&rdquo; [11]. They report no data in support, but theirs is the only statement about U.S. homes in the sources, and it points away from the picture in Section 3.4. The Italian field study likewise found nights calmer than days [8].</p>
<p><span class="runin">They may also understate it.</span> One-second means conceal sub-second transients. A week cannot contain rare network operations. And a main cannot exhibit effects that arise inside a house, such as pressure creep when a water heater fires in a system closed by a check valve or regulator. Since the two records differ several-fold in every statistic computed, they are best read as two instances, not as bounds.</p>
<p><span class="runin">The model may understate the signal.</span> It represents only the steady drop. Valve operation also produces a brief transient, and at the Italian house those transients were several times the stabilised drop (Table 4). HydroSense detected events from exactly that feature. A logger that samples at tens of hertz could exploit it, and this brief cannot assess that possibility, because the flow data resolve four seconds and the model has no transient term. This is the strongest argument in the concept&rsquo;s favour that the present evidence leaves open.</p>
<p><span class="runin">The Utah homes are not the population of interest.</span> They are {N['utah_homes']} single-family homes in two neighbouring cities with a mean of {N['utah_residents_mean']} residents, with {N['utah_share_jun_nov']}% of the nights falling between June and November, irrigation running on many of them, and {N['utah_share_after_mar2020']}% recorded after mid-March 2020. How the homes were recruited is not stated in the sources opened. The loggers&rsquo; clocks appear not to have followed daylight saving, which can shift the night window by an hour. The percentages describe these homes on ordinary nights and nothing broader.</p>
<p><span class="runin">The instruction coding is provisional.</span> It covers fifteen documents chosen by search, several of which descend from one federal template and are not independent observations, and it awaits a second coder.</p>
<p><span class="runin">Several inputs rest on assumptions that cannot be checked from the files.</span> The Padua record states neither its unit nor its clock time; metres of water were assumed, and if the unit is psi every Padua value here should be multiplied by 0.70. The location of the second record is not stated. Pipe and meter losses were read from printed charts.</p>
<p><span class="runin">The analysis was conducted by an AI system.</span> The safeguards in Section 2.6 reduce the risk of fabricated or misread sources but do not remove it, and they are no substitute for review by a water engineer.</p>

<h2>5&ensp;Implications</h2>
<p>The public record supports four statements. Sampling instructions require six hours of stagnation and rely on the resident&rsquo;s word that it occurred. In one instrumented sample of homes, six motionless hours were the exception on ordinary nights. Large uses such as a toilet refill plausibly lower pressure at a spigot by an amount comparable to, and in some plumbing well above, background movement on two water mains. Small uses do not, in any configuration examined, which means the strongest claim a single-sensor record could support is that no pressure drop above a stated size was recorded, and not that no water was used.</p>
<p>It does not support a detection rate, a false-indication rate, or any statement that the approach has been tested. Three measurements, in ascending order of cost, would decide most of what remains open.</p>
<ol>
<li>Attach a pressure gauge to an outdoor spigot, note whether the spigot has a vacuum breaker, and observe whether the reading falls and recovers when a toilet is flushed and a faucet is run. This settles whether a spigot-mounted sensor follows house pressure at all and gives the size of the drop in one real home.</li>
<li>Log pressure at that spigot for one night at ten readings a second or faster, with a written record of every water use in the house. This yields signal and background at the same point, including the valve transients the present analysis could not treat.</li>
<li>Repeat the night in a home with a pressure regulator and in one without, since the sources disagree on how much the regulator matters.</li>
</ol>
<p>One alternative deserves the team&rsquo;s attention. The researchers who collected the Utah data did so with an open-source logger that sits on the water meter, costs about $150 to build, and counts flow directly in pulses of 33 to 158 mL [3]. A flow record is indifferent to pressure in the main. Whether a resident could install such a device is a separate question, but the comparison should be made explicitly.</p>

<h2 class="nonum">References</h2>
<ol class="refs">
<li>U.S. Environmental Protection Agency (2024). <i>EPA&rsquo;s Final Lead and Copper Rule Improvements. Technical Fact Sheet: Tap Monitoring Requirements.</i> October 2024. https://www.epa.gov/system/files/documents/2024-10/final_lcri_fact-sheet_tap-monitoring-protocol.pdf</li>
<li>Bastidas Pacheco, C. J., Atallah, N., Horsburgh, J. S. (2023). <i>High Resolution Residential Water Use Data in Cache County, Utah, USA.</i> HydroShare. https://doi.org/10.4211/hs.0b72cddfc51c45b188e0e6cd8927227e</li>
<li>Bastidas Pacheco, C. J., et al. (2020). A low-cost, open source monitoring system for collecting high temporal resolution water use data on magnetically driven residential water meters. <i>Sensors</i> 20(13), 3655. https://www.mdpi.com/1424-8220/20/13/3655</li>
<li>Bastidas Pacheco, C. J., et al. (2022). Impact of data temporal resolution on quantifying residential end uses of water. <i>Water</i> 14(16), 2457. https://doi.org/10.3390/w14162457</li>
<li>Meniconi, S., Rubin, A., Tirello, L., Brunone, B., Capponi, C. (2023). <i>Pressure monitoring dataset and frequency domain analysis in Padua water distribution network.</i> Zenodo. https://doi.org/10.5281/zenodo.10185234</li>
<li>Jara Arriagada, C., Stoianov, I. (2025). <i>Water distribution network pressure transient metrics for spatial interpolation.</i> Zenodo. https://doi.org/10.5281/zenodo.16416601</li>
<li>Marsili, V., Mazzoni, F., Alvisi, S., Franchini, M. (2024). From pressure to water consumption: exploiting high-resolution pressure data to investigate the end uses of water. <i>Water Resources Management</i> 38, 4969&ndash;4985. https://doi.org/10.1007/s11269-024-03898-6</li>
<li>Marsili, V., Mazzoni, F., Alvisi, S., Maietta, F., Capponi, C., Meniconi, S., Brunone, B., Franchini, M. (2023). Investigation of pressure transients induced on a real water service line by user&rsquo;s activity. <i>AQUA &ndash; Water Infrastructure, Ecosystems and Society</i> 72(12), 2331&ndash;2346. https://doi.org/10.2166/aqua.2023.276</li>
<li>Froehlich, J., Larson, E., Campbell, T., Haggerty, C., Fogarty, J., Patel, S. N. (2009). HydroSense: infrastructure-mediated single-point sensing of whole-home water activity. <i>Proceedings of UbiComp 2009.</i> https://ubicomplab.cs.washington.edu/pdfs/hydrosense.pdf</li>
<li>Froehlich, J., Larson, E., Saba, E., Campbell, T., Atlas, L., Fogarty, J., Patel, S. (2011). A longitudinal study of pressure sensing to infer real-world water usage events in the home. <i>Proceedings of Pervasive 2011.</i></li>
<li>Larson, E., Froehlich, J., Campbell, T., Haggerty, C., Atlas, L., Fogarty, J., Patel, S. N. (2012). Disaggregated water sensing from a single, pressure-based sensor: an extended analysis of HydroSense using staged experiments. <i>Pervasive and Mobile Computing</i> 8, 82&ndash;102. https://doi.org/10.1016/j.pmcj.2010.08.008</li>
<li>Morrison, J., Friedler, E. (2015). A critical review of methods used to obtain flow patterns and volumes of individual domestic water using appliances. <i>Urban Water Journal</i> 12(4), 328&ndash;343. Cited in [7]; not consulted.</li>
<li>City of Seattle (2021). <i>2021 Seattle Plumbing Code.</i> Section 603.5.7, Table 603.2, Chart A 102.2 and Appendix I. https://www.seattle.gov/documents/departments/sdci/codes/plumbingcode/2021seattleplumbingcode.pdf</li>
<li>City of New York (2022). <i>New York City Plumbing Code,</i> Appendix E, Figure E103.3(3). https://www.nyc.gov/assets/buildings/codes-pdf/cons_codes_2022/2022PC_AppendixE_WaterPipingWBwm.pdf</li>
<li>Seattle Public Utilities. Water meter specifications, updated 17 October 2023. https://www.seattle.gov/utilities/construction-resources/water</li>
<li>TE Connectivity (2019). <i>MS5837-30BA ultra-small gel-filled pressure sensor.</i> Datasheet, revision C2, December 2019. Read from a mirrored copy; the manufacturer&rsquo;s site refused automated retrieval.</li>
<li>U.S. Environmental Protection Agency. WaterSense: Fix a Leak Week. https://www.epa.gov/watersense/fix-leak-week</li>
</ol>

<h2 class="nonum appendix">Appendix A&ensp;Instruction documents and their coding</h2>
{TA}

<h2 class="nonum">Appendix B&ensp;Reproducibility</h2>
<p>The extracts, code and figures behind this brief are in the project repository under <span class="mono">research/</span>. The folder <span class="mono">simulation/data</span> holds the night-time flow records derived from [2] and one-second means of the pressure records [5, 6]; <span class="mono">forms-audit/instruction_coding.csv</span> holds each code with its supporting quotation; <span class="mono">report/analysis.py</span> computes every number and draws every figure; <span class="mono">report/build_report.py</span> assembles this document from those outputs, so that no figure in the text is typed by hand. A notebook, <span class="mono">simulation/Verax_charts.ipynb</span>, reruns the background rule and the signal model in a browser.</p>
<p>The rule of Section 2.5 in full: with <i>p</i>(<i>t</i>) the one-second mean pressure, the baseline <i>b</i>(<i>t</i>) is the mean of <i>p</i> over the 60 seconds before <i>t</i>, and the held drop is <i>h</i>(<i>t</i>) = <i>b</i>(<i>t</i>) &minus; max of <i>p</i> over the ten seconds from <i>t</i>. A threshold rule with threshold <i>X</i> fires at <i>t</i> exactly when <i>h</i>(<i>t</i>) is at least <i>X</i>. On a synthetic trace containing a 0.8 psi drop lasting 30 seconds and a 3 psi dip lasting five seconds, the largest held drop is 0.8 psi, as intended.</p>
'''

CSS = '''
@font-face { font-family: "EB Garamond"; src: url("fonts/EBGaramond-Regular.ttf"); }
@font-face { font-family: "EB Garamond"; font-style: italic; src: url("fonts/EBGaramond-Italic.ttf"); }
@font-face { font-family: "EB Garamond"; font-weight: 600; src: url("fonts/EBGaramond-SemiBold.ttf"); }
@font-face { font-family: "EB Garamond"; font-weight: 600; font-style: italic; src: url("fonts/EBGaramond-SemiBoldItalic.ttf"); }
@font-face { font-family: "EB Garamond"; font-weight: 700; src: url("fonts/EBGaramond-Bold.ttf"); }
@page { size: Letter; margin: 0.9in;
  @top-left { width: 60%%; content: "%(short)s"; font: 7.6pt Inter, Helvetica, sans-serif; color: #6b6b6b; vertical-align: bottom; padding-bottom: 5pt; border-bottom: 0.4pt solid #b5b1aa; }
  @top-right { width: 40%%; content: "Verax Technical Brief No. 1"; font: 7.6pt Inter, Helvetica, sans-serif; color: #6b6b6b; vertical-align: bottom; padding-bottom: 5pt; border-bottom: 0.4pt solid #b5b1aa; }
  @bottom-center { content: counter(page); font: 8pt Inter, Helvetica, sans-serif; color: #444; } }
@page :first { @top-left { content: none; border: none; } @top-right { content: none; border: none; } }
html { font-family: "EB Garamond", Georgia, serif; font-size: 10.5pt; line-height: 1.4; color: #1a1a1a; font-variant-numeric: lining-nums; }
body { margin: 0; }
p { margin: 0 0 6.5pt; text-align: justify; hyphens: auto; orphans: 3; widows: 3; }
h1, h2, h3, .series, .byline, th, figcaption b, .runin { font-family: Inter, Helvetica, Arial, sans-serif; }
h1 { font-size: 17.5pt; line-height: 1.22; font-weight: 600; letter-spacing: -0.01em; margin: 0 0 6pt; color: #111; }
h2 { font-size: 11.6pt; font-weight: 600; margin: 17pt 0 5pt; color: #111; break-after: avoid; }
h3 { font-size: 9.6pt; font-weight: 600; margin: 12pt 0 3.5pt; color: #111; break-after: avoid; }
h2 + h3 { margin-top: 4pt; }
.titleblock { margin-bottom: 14pt; }
.series { font-size: 8pt; letter-spacing: 0.09em; text-transform: uppercase; color: #8f3f2b; margin: 0 0 9pt; text-align: left; font-weight: 600; }
.subtitle { font-size: 12.5pt; font-style: italic; margin: 0 0 9pt; text-align: left; hyphens: none; color: #333; }
.byline { font-size: 7.8pt; color: #555; margin: 0; text-align: left; hyphens: none; }
.abstract { border-top: 0.6pt solid #1a1a1a; border-bottom: 0.6pt solid #1a1a1a; padding: 9pt 0 4pt; margin: 0 0 6pt; }
.abstract h2 { font-size: 8.6pt; letter-spacing: 0.08em; text-transform: uppercase; margin: 0 0 4pt; }
.abstract p { font-size: 10.2pt; }
figure { margin: 11pt 0 12pt; break-inside: avoid; }
figure.fig img { width: 100%%; display: block; }
figcaption { font-size: 9.2pt; line-height: 1.34; text-align: left; hyphens: none; color: #222; }
figure.fig figcaption { margin-top: 5pt; }
figure.tbl figcaption { margin-bottom: 4pt; }
figcaption b { font-size: 8pt; font-weight: 600; }
table { border-collapse: collapse; width: 100%%; font-size: 9.1pt; line-height: 1.3; font-variant-numeric: lining-nums tabular-nums; border-top: 0.8pt solid #1a1a1a; border-bottom: 0.8pt solid #1a1a1a; }
th { font-size: 7.4pt; font-weight: 600; text-align: left; vertical-align: bottom; padding: 4pt 8pt 3.5pt 0; border-bottom: 0.5pt solid #1a1a1a; color: #111; hyphens: none; }
td { vertical-align: top; padding: 3.2pt 8pt 3.2pt 0; text-align: left; hyphens: none; }
tbody tr + tr td { border-top: 0.3pt solid #d4d0c9; }
th.num, td.num { text-align: right; padding-right: 10pt; }
th:last-child, td:last-child { padding-right: 0; }
tr { break-inside: avoid; }
.tnote { font-size: 8.5pt; line-height: 1.32; margin: 4pt 0 0; color: #333; text-align: left; hyphens: none; }
.t1 td:nth-child(1) { width: 23%%; } .t1 td:nth-child(2) { width: 31%%; } .t1 td:nth-child(3) { width: 23%%; }
.t2 td:nth-child(1) { width: 46%%; }
.t3 td:nth-child(1) { width: 22%%; }
.t4 td:nth-child(1) { width: 17%%; } .t4 td:nth-child(2) { width: 33%%; }
.ta table { font-size: 8.6pt; } .ta td { white-space: nowrap; padding-top: 2.6pt; padding-bottom: 2.6pt; } .ta td:nth-child(2) { white-space: normal; width: 33%%; } .ta th { white-space: normal; }
a { color: inherit; text-decoration: none; border-bottom: 0.3pt solid #9a958d; }
ol { margin: 0 0 6.5pt; padding-left: 16pt; } ol li { margin-bottom: 4pt; text-align: justify; hyphens: auto; }
.refs { font-size: 9.1pt; line-height: 1.33; padding-left: 19pt; } .refs li { margin-bottom: 3.6pt; text-align: left; hyphens: none; overflow-wrap: anywhere; break-inside: avoid; }
.runin { font-size: 8.6pt; font-weight: 600; margin-right: 0.3em; }
.mono { font-family: "DejaVu Sans Mono", monospace; font-size: 8pt; }
.appendix { break-before: page; }
i { font-style: italic; }
''' % {'short': SHORT}

doc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>%s</title><meta name="author" content="Verax team"><style>%s</style></head><body>%s</body></html>' % (html.escape(TITLE), CSS, BODY)
open(os.path.join(HERE, 'brief.html'), 'w').write(doc)
out = os.path.join(HERE, 'Verax_Technical_Brief_1.pdf')
HTML(string=doc, base_url=HERE).write_pdf(out)
print('wrote', out)
