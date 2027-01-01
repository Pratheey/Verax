"""Frames of the team's own CAD model (their verax.py / spigot.py), lit like their render.py, denoised."""
import os, json, math, time, numpy as np
import v3d; from v3d import *
import pyoidn
HERE=os.path.dirname(os.path.abspath(__file__))
P=plastic
M4=dict(blue=P("0083d6",.22),white=P("f8f9f8",.3),slate=P("2b3440",.3),slate2=P("46525f",.35),opal=P("eef4f1",.4),gasket=P("3b4148",.6),gloss=P("0b0e13",.06),stem=P("c9cdd0",.3),rubber=P("17181a",.45),tape=P("dfe3e6",.5),print=P("f4f6f7",.3),
 pcbblue=P("0d3f86",.18),pcbgreen=P("0b5a3c",.18),pcbblk=P("15171b",.18),ceramic=P("e9e4d6",.3),steel=metal("Cr",.2),gold=metal("Au",.2),copper=P("c4763a",.2),cellblk=P("20242a",.15),ivory=P("efe9da",.3),ic=P("101113",.3),led=P("f7f3d8",.2),wire=P("c0392b",.35),paper=P("f3f1ea",.6),
 brass=dict(type="roughconductor",material="none",specular_reflectance=dict(type="rgb",value=[.72,.50,.22]),alpha=.24),red=P("b3201c",.2),seal=P("e8b21a",.4),siding=P("8fa3ad",.5),trim=P("f6f7f5",.45))
M4["pas"]=P("8d7a62",.3)
M4={k:dict(type="twosided",bsdf=v) for k,v in M4.items()}
def _cache(tag,fn):
    j=f"{v3d.CACHE}/{tag}.json"
    if not os.path.exists(j): json.dump({n:(m,save(mesh(w,.03,.12)),g) for n,(m,w,g) in fn().items()},open(j,"w"))
    return json.load(open(j))
def parts():
    import cadverax; return _cache("cad_parts",cadverax.build)
def props():
    def fn():
        import cadspigot as s; sp=s.make_spigot(); wl,blk=s.make_wall()
        d={"sp_"+m:(m,w,"spigot") for m,w in sp.items()}; d["wall"]=("siding",wl,"wall"); d["blk"]=("trim",[blk],"wall"); return d
    return _cache("cad_props",fn)
_shape={}
def shp(ply,mat,A=None,emit=None,key=None):
    """a loaded mesh; static ones are kept between frames"""
    if key and key in _shape: return _shape[key]
    d=dict(type="ply",filename=ply,bsdf=M4[mat] if isinstance(mat,str) else mat)
    if A is not None: d["to_world"]=T(np.array(A,float))
    if emit is not None: d["emitter"]=dict(type="area",radiance=dict(type="rgb",value=[float(v) for v in emit]))
    o=mi.load_dict(d)
    if key: _shape[key]=o
    return o
_G={}
def tone32(a,ev):
    a=(a*np.float32(ev)).astype(np.float32); m=a.max(2,keepdims=True); k=np.float32(.72)
    f=np.where(m>k,k+(1-k)*(1-np.exp(-(m-k)/(1-k))),m); a*=f/np.maximum(m,1e-6); over=np.clip((m-1.6)/8,0,.55).astype(np.float32); a=np.clip(a*(1-over)+over,0,1)
    return _LUT[(a*65535).astype(np.uint16)]
_l=np.arange(65536)/65535; _LUT=np.where(_l<=.0031308,12.92*_l,1.055*_l**(1/2.4)-.055).astype(np.float32)
def frame(S,c,path,spp=32,ev=1.15,bg=('f3f5f7','c3ccd4'),depth=8,meta=None,quality=93,seed=0,glow=None,opaque=False):
    from PIL import Image, ImageFilter
    integ=dict(type="aov",aovs="alb:albedo,nn:sh_normal",img=dict(type="path",max_depth=depth))
    c=dict(c); c['film']=dict(c['film'],rfilter=dict(type='box')); t0=time.time(); sc=mi.load_dict(dict(type="scene",integrator=integ,sensor=c,**S)); t1=time.time(); a=np.array(mi.render(sc,spp=spp,seed=seed),np.float32); t2=time.time()
    al=np.ones_like(a[...,3:4])
    if not opaque:                                           # coverage of the object: same rays, no backdrop light
        m=mi.load_dict(dict(type='scene',integrator=dict(type='depth'),sensor=c,**{k:v for k,v in S.items() if k!='env' and not (isinstance(v,dict) and v.get('type')=='rectangle')})); al=np.clip(np.array(mi.render(m,spp=max(spp,16),seed=seed),np.float32)[...,-1:],0,1)
    rgb=np.ascontiguousarray(np.nan_to_num(a[...,:3])); alb=np.ascontiguousarray(np.clip(np.nan_to_num(a[...,4:7]),0,1)); nn=np.ascontiguousarray(np.clip(np.nan_to_num(a[...,7:10]),-1,1))
    lin=pyoidn.denoise(rgb,alb,nn,hdr=True); t3=time.time(); e=np.array(S['env']['radiance']['value']) if 'env' in S and np.ndim(S['env']['radiance']['value']) else np.full(3,S['env']['radiance']['value'])
    t=tone32(np.maximum(lin,0) if opaque else np.maximum(lin-(1-al)*e,0)/np.maximum(al,1e-3)*(al>1e-3),ev)
    h,w=al.shape[:2]; out=t
    if not opaque:
        if (h,w) not in _G:
            yy,xx=np.mgrid[0:h,0:w]; d=np.clip(np.hypot((xx-w*.5)/w,(yy-h*.45)/h)/.75,0,1)[...,None]**1.5; B=[np.array([int(q[i:i+2],16)/255 for i in(0,2,4)]) for q in bg]; _G[(h,w)]=(B[0]*(1-d)+B[1]*d).astype(np.float32)
        out=t*al+_G[(h,w)]*(1-al)
    if glow is not None:                                     # soft camera glow around the lit check, as in the team's stills
        g=np.array(glow,float); m=(((lin*g).sum(-1)/max(g.sum(),1e-6)>1.2)&(lin.max(-1)>1.4*lin.min(-1)+.4)&(alb.max(-1)<=1)).astype(np.float32); im=Image.fromarray((m*255).astype(np.uint8)); G=0
        for r,k in((.006,.35),(.02,.35),(.05,.25)): G=G+k*np.asarray(im.filter(ImageFilter.GaussianBlur(r*h)),np.float32)/255
        G=((G*(1-m))[...,None]*(g/max(g.max(),1e-6))).astype(np.float32); out=1-(1-np.clip(out,0,1))*(1-np.clip(G,0,1))
    Image.fromarray((np.clip(out,0,1)*255+.5).astype(np.uint8)).save(path,quality=quality)
    frame.times=(round(t1-t0,2),round(t2-t1,2),round(t3-t2,2),round(time.time()-t3,2))
    if meta is not None: json.dump({**projection(c),**meta},open(os.path.splitext(path)[0]+".json","w"))
