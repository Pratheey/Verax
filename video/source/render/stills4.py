"""Still scenes for cut 4, composed with clear space for type.  usage: stills4.py w h spp name..."""
import sys, json
from shots import *
import scenes as sc
from props import bottle, place
from PIL import Image, ImageDraw, ImageFont
DOCS="../assets/docs"; FT="../assets/fonts/Figtree.ttf"
sc.DOCS=DOCS
def ft(size,w):
    f=ImageFont.truetype(FT,size); f.set_variation_by_axes([w]); return f
def kitchen():
    sc.W,sc.H=W,H; S,C,anc,_=sc.kitchen(True)
    for k in [k for k in S if k.startswith("b_")]: del S[k]
    S["splash"]=obj(box(-2200,1400,330,346,0,1200),"trim"); S["counterL"]=obj(box(-2200,-700,-260,330,-200,0),"white")
    b=place(bottle(lines=("TAP SAMPLE","1 L")),"b_",tr(-210,150,-60)@rot('z',14)); b.pop("b_cap"); S.update(b)
    return S,aim((330,-1330,560),(-190,150,96),(.69,.50),24,W,H),dict(ev=.80),{}
def form():
    S={}; P=sc.lay(S,"page",f"{DOCS}/page_16_p1.png",0,0,215.9,-5.)
    pen=tube((0,0,0),(132,0,0),4.6).union(WP("YZ",origin=(132,0,0)).circle(4.6).workplane(offset=14).circle(.9).loft()).union(tube((-8,0,0),(0,0,0),4.9))
    A=tr(136,-168,5.2)@rot('z',158); S["pen"]=obj(pen,"slate",A); S["clip"]=obj(box(8,46,-1.2,1.2,4.6,6.2),"steel",A)
    S.update(studio((0,-60,0),k=1.5,floor=0,bg="c2c9cf")); at=P["at"]
    return S,aim((-30,-330,470),(2,-74,0),(.725,.50),32,W,H),dict(ev=.9),{"page":([(0,0),(P["pw"],0),(P["pw"],P["ph"]),(0,P["ph"])],P)}
def sheets():
    S={}; th=json.load(open(f"{DOCS}/docs.json"))["thumbs"]; hs={}; rs=[1.6,-2.2,.8,-1.2,2.4,-.6,1.2,-2.,-1.4,2.,-.8,1.6,-2.4,.6,1.8]
    for i,d in enumerate(th):
        cx,cy=((i-3.5)*232,158) if i<8 else ((i-11)*232,-150)
        P=sc.lay(S,f"s{i}",f"{DOCS}/{d['file']}",cx,cy+(0 if d['h']>d['w'] else 50),206,rs[i],z=.6+.5*(i%3)); hs[str(d["id"])]=([(0,0),(P["pw"],0),(P["pw"],P["ph"]),(0,P["ph"])],P)
    S.update(studio((0,0,0),k=9.,floor=0,bg="c2c9cf"))
    return S,aim((0,-620,3300),(0,0,0),(.5,.385),34,W,H,up=(0,1,0)),dict(ev=.86),hs
def record_png(path):
    w,h=1700,1130; im=Image.new("RGB",(w,h),(252,252,250)); d=ImageDraw.Draw(im); ink=(28,38,48); sub=(90,102,114)
    d.text((90,120),"Overnight pressure record",font=ft(72,700),fill=ink,anchor="lm"); d.text((w-90,120),"Example",font=ft(46,600),fill=(178,110,0),anchor="rm")
    d.text((90,205),"Outdoor spigot, 10 PM to 6 AM",font=ft(44,500),fill=sub,anchor="lm")
    x0,x1,y0,y1=110,w-110,330,900
    for i in range(5): y=y0+(y1-y0)*i/4; d.line((x0,y,x1,y),fill=(222,227,232),width=3)
    pts=[]; rng=np.random.RandomState(4); nz=np.convolve(rng.randn(700),np.ones(9)/9,'same')*9
    for i in range(700):
        u=i/699; dip=ss(.612,.620,u)*(1-ss(.640,.655,u)); pts.append((x0+(x1-x0)*u,y0+150+nz[i]+250*dip))
    d.line(pts,fill=(0,110,190),width=9,joint="curve"); d.text((x0+(x1-x0)*.63,y0+470),"3:00 AM",font=ft(48,700),fill=(178,110,0),anchor="mm")
    for i,s in enumerate(("10 PM","12 AM","2 AM","4 AM","6 AM")): d.text((x0+(x1-x0)*i/4,965),s,font=ft(42,500),fill=sub,anchor="mm")
    im.save(path)
def payoff():
    png="../assets/plates/record.png"; record_png(png); S={}; sc.lay(S,"rec",png,-6,-34,232,-7.); S.update(place(bottle(lines=("TAP SAMPLE","1 L")),"b_",tr(-46,118,0)@rot('z',6)))
    A=tr(150,56,17.55)@rot('z',-16)@rot('x',-90+1.75)@tr(0,0,33); S.update(product(A,GREEN,2.2)); S.update(studio((20,30,40),k=2.0,floor=0,bg="c2c9cf"))
    return S,aim((60,-560,430),(48,24,40),(.690,.575),46,W,H),dict(ev=.86,glow=GREEN),{}
SC=dict(kitchen=kitchen,form=form,sheets=sheets,payoff=payoff)
W,H,spp=(int(v) for v in sys.argv[1:4]); out="../assets/plates"
for n in sys.argv[4:]:
    t=time.time(); S,C,o,hom=SC[n](); p=f"{out}/{n}{'' if W>1400 else '_t'}.jpg"
    frame(S,C,p,spp,ev=o['ev'],glow=o.get('glow'),opaque=True,quality=95)
    m=projection(C); m["H"]={k:sc.homography(c,project(C,[P["at"](u,v) for u,v in c])) for k,(c,P) in hom.items()}; json.dump(m,open(p[:-4]+"4.json","w")); print(n,round(time.time()-t,1),flush=True)
