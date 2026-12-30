# Steady pressure drop seen at a hose bib when ONE indoor fixture draws Q (gpm).
# Only losses in the path SHARED by the bib and the fixture are seen by the logger.
# Inputs digitized from code charts / utility tables (see report); all values psi, gpm, ft.
import math
# --- pipe friction, psi per 100 ft = a*Q^n (fits to digitized code charts, valid ~1-10 gpm, turbulent) ---
PIPE = {
 'Cu L 3/4"': (0.199, 1.726, 0.785),   # NYC PC 2022 App. E Fig. E103.3(3): 1 gpm 0.199, 3 gpm 1.33, 10 gpm 10.6
 'Cu L 1"'  : (0.0568, 1.711, 1.025),  # same figure: 2 gpm 0.186, 3 gpm 0.373, 10 gpm 2.92
 'PEX 3/4"' : (0.373, 1.747, 0.681),   # Seattle PC 2021 App. I Fig. 3 (60F): 1 gpm 0.373, 3 gpm 2.54
 'PEX 1"'   : (0.111, 1.76, 0.875),    # same figure: 1 gpm 0.111, 3 gpm 0.766
}
def pipe_loss(kind, L_ft, Q):
    a,n,d_in = PIPE[kind]
    D = d_in*0.0254; q = Q*6.309e-5; nu = 1.14e-6; mu = 1.14e-3  # water ~15 C
    Re = 4*q/(math.pi*D*nu)
    turb = a*Q**n*L_ft/100.0
    lam = 128*mu*(L_ft*0.3048)*q/(math.pi*D**4)/6894.76          # Hagen-Poiseuille
    if Re < 2300: return lam, Re, 'laminar'
    if Re < 4000: return max(lam,turb), Re, 'transitional'
    return turb, Re, 'turbulent'
def hazen(L_ft, Q, C=140, d_in=0.785): return 4.52*Q**1.852/(C**1.852*d_in**4.87)*L_ft
# --- meter loss, psi = k*Q^2 ---
METER = {
 'multi-jet 5/8" (SPU table)': 0.0156,   # Seattle Public Utilities: 0.25 psi @4 gpm, 1 @8, 1.9 @10
 'disk 5/8" (UPC Chart A 102.2)': 0.0395, # digitized: 1.15 psi @5.4, 2.5 @7.9, 8.5 @14.7 gpm
 'measured inlet incl. meter (Marsili 2024)': 0.2284, # R=4.035e7 s^2/m^5 between main junction and just after meter
}
SCEN = {
 'LOW  (bib tees off at entry: 20 ft 1" Cu + multi-jet meter)': ('Cu L 1"', 20, 'multi-jet 5/8" (SPU table)'),
 'TYP  (60 ft 3/4" Cu L shared + 5/8" disk meter)':             ('Cu L 3/4"', 60, 'disk 5/8" (UPC Chart A 102.2)'),
 'HIGH (100 ft equiv. 3/4" PEX shared + 5/8" disk meter)':      ('PEX 3/4"', 100, 'disk 5/8" (UPC Chart A 102.2)'),
}
FLOWS = [('drip 1/s (EPA 3000 gal/yr)',0.0057),('trickle',0.2),('faucet partly open',0.5),('lav faucet (WaterSense max)',1.5),
         ('shower (WaterSense max)',2.0),('faucet/shower std',2.2),('shower std',2.5),('toilet refill (code design)',3.0),('toilet refill high (REUWS ex.)',4.4)]
print('Caller check, Hazen-Williams C=140, 60 ft, ID 0.785 in: 3 gpm %.3f | 2.5 gpm %.3f | 0.2 gpm %.4f psi' % (hazen(60,3),hazen(60,2.5),hazen(60,0.2)))
print('%-34s %6s | %s' % ('fixture','gpm',' | '.join(s[:4] for s in SCEN)))
for name,Q in FLOWS:
    row=[]
    for s,(pk,L,mk) in SCEN.items():
        pl,Re,reg = pipe_loss(pk,L,Q); ml = METER[mk]*Q*Q
        row.append('%.4f (pipe %.4f %s, meter %.4f)' % (pl+ml,pl,reg[:4],ml))
    print('%-34s %6.4g | %s' % (name,Q,' | '.join(row)))
print()
print('Sensitivity around TYP at 3 gpm (total psi):')
base = pipe_loss('Cu L 3/4"',60,3)[0]+0.0395*9
print('  base %.3f' % base)
for lab,val in [('pipe -> 1" Cu', pipe_loss('Cu L 1"',60,3)[0]+0.0395*9), ('pipe -> 3/4" PEX', pipe_loss('PEX 3/4"',60,3)[0]+0.0395*9),
                ('shared length 10 ft', pipe_loss('Cu L 3/4"',10,3)[0]+0.0395*9), ('shared length 150 ft', pipe_loss('Cu L 3/4"',150,3)[0]+0.0395*9),
                ('meter -> multi-jet', pipe_loss('Cu L 3/4"',60,3)[0]+0.0156*9), ('meter -> Marsili measured inlet', pipe_loss('Cu L 3/4"',60,3)[0]+0.2284*9),
                ('flow 1.5 gpm', pipe_loss('Cu L 3/4"',60,1.5)[0]+0.0395*2.25), ('flow 4.4 gpm', pipe_loss('Cu L 3/4"',60,4.4)[0]+0.0395*4.4**2)]:
    print('  %-34s %.3f  (x%.2f)' % (lab,val,val/base))
print()
print('Marsili 2024 inlet section (R=4.035e7): dH at 3 L/min %.3f m; 10 L/min %.2f m; 12 L/min %.2f m; 3 gpm %.2f psi' % tuple([4.035e7*(q/60000.0)**2 for q in (3,10,12)]+[0.2284*9]))
print('Marsili 2023 Table 1 stabilized drops, m -> psi:', {k:round(v*1.4219,2) for k,v in {'toilet F1':1.0,'toilet F2':0.8,'shower S1':1.8,'tap T3':0.4,'tap T7':2.3,'tap T1 (1 m from line)':15.6}.items()})
