"""BlenderKit surfaces for Mitsuba: box-projected UVs on the CAD meshes, and the baked maps as a principled material."""
import os, hashlib, numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); MAPS=HERE+'/../materials/maps/'; CACHE=HERE+'/.cache/'; _m={}
def uvply(p,tile,rot=0,off=(0,0)):
    """same surface with a UV per corner; tile = millimetres per repeat, rot = turn the pattern 90 degrees"""
    q=f"{CACHE}uv_{hashlib.md5(f'{os.path.basename(p)}|{tile}|{rot}|{off}'.encode()).hexdigest()}.ply"
    if os.path.exists(q): return q
    with open(p,'rb') as f:
        nv=nf=0
        while True:
            l=f.readline().decode().strip()
            if l.startswith('element vertex'): nv=int(l.split()[-1])
            if l.startswith('element face'): nf=int(l.split()[-1])
            if l=='end_header': break
        v=np.frombuffer(f.read(nv*24),'<f4').reshape(-1,6); t=np.frombuffer(f.read(nf*13),dtype=[('n','u1'),('i','<i4',3)])['i']
    c=v[t]; g=np.abs(np.cross(c[:,1,:3]-c[:,0,:3],c[:,2,:3]-c[:,0,:3])); ax=g.argmax(1); uv=np.empty((len(t),3,2),np.float32)
    for a,ij in enumerate(((1,2),(0,2),(0,1))): m=ax==a; uv[m]=c[m][:,:,ij]
    uv=uv[...,::-1] if rot else uv; uv=uv/tile+np.array(off,np.float32); V=np.concatenate([c,uv],2).reshape(-1,8).astype('<f4'); n=len(t); F=np.empty(n,dtype=[('n','u1'),('i','<i4',3)]); F['n']=3; F['i']=np.arange(3*n).reshape(-1,3)
    with open(q+'.tmp','wb') as f:
        f.write(f"ply\nformat binary_little_endian 1.0\nelement vertex {3*n}\n".encode()+b"".join(f"property float {k}\n".encode() for k in ('x','y','z','nx','ny','nz','u','v'))+f"element face {n}\nproperty list uchar int vertex_indices\nend_header\n".encode()); f.write(V.tobytes()); f.write(F.tobytes())
    os.replace(q+'.tmp',q); return q
def _img(k,ch,fn=None,tag=''):
    o=f'{CACHE}map_{k}_{ch}{tag}.png'
    if not os.path.exists(o):
        a=np.asarray(Image.open(MAPS+f'{k}_{ch}.png').convert('RGB'),float)/255; a=fn(a) if fn else a; Image.fromarray((np.clip(a,0,1)[::-1]*255+.5).astype(np.uint8)).save(o)
    return o
def surf(k,gain=1.,tint=None,rough=None,relief=1.,spec=.5,metal=None,sat=1.,soft=1.):
    """principled material from baked maps. gain/tint/sat adjust colour, rough scales roughness, relief scales the bumps"""
    key=(k,gain,tint,rough,relief,spec,metal,sat)+((soft,) if soft!=1 else ())
    if key in _m: return _m[key]
    tag='_'+hashlib.md5(repr(key).encode()).hexdigest()[:8]
    def col(a): g=a.mean(2,keepdims=True); a=g+(a-g)*sat; m=a.mean((0,1)); a=m+(a-m)*soft; return a*gain*(np.array(tint) if tint else 1)
    bm=lambda f,raw: dict(type='bitmap',filename=f,filter_type='bilinear',wrap_mode='repeat',raw=raw)
    d=dict(type='principled',base_color=bm(_img(k,'c',col,tag),False),roughness=bm(_img(k,'r',(lambda a:np.clip(a*rough,.06,1)) if rough else (lambda a:np.clip(a,.06,1)),tag),True),specular=spec)
    d['metallic']=metal if metal is not None else bm(_img(k,'m'),True)
    if relief and os.path.exists(MAPS+f'{k}_n.png'):
        def nr(a): n=a*2-1; n[...,:2]*=relief; n[...,2]=np.maximum(n[...,2],.05); n/=np.linalg.norm(n,axis=2,keepdims=True); return n*.5+.5
        d=dict(type='normalmap',normalmap=bm(_img(k,'n',nr,tag),True),bsdf=d)
    import mitsuba as mi
    _m[key]=mi.load_dict(dict(type='twosided',bsdf=d)); return _m[key]      # loaded once, shared by every mesh and frame
