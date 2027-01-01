"""Turn a BlenderKit material into tileable maps: render each Principled input flat, straight down on a one-tile plane.  usage: bake.py name...   (run from this folder; needs the bpy package)"""
import bpy,sys,os,numpy as np
from PIL import Image
os.makedirs('maps',exist_ok=True)
def find(nt,path=()):
    for n in nt.nodes:
        if n.type=='OUTPUT_MATERIAL' and n.is_active_output: return n
def principled(nt):
    for n in nt.nodes:
        if n.type=='BSDF_PRINCIPLED' and any(o.is_linked for o in n.outputs): return nt,n
    for n in nt.nodes:
        if n.type=='GROUP' and n.node_tree:
            r=principled(n.node_tree)
            if r: return r
    return None
for k in sys.argv[1:]:
    N=4096 if k.endswith('4k') else 1536
    try:
        bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=1; s.cycles.use_denoising=False; s.render.resolution_x=s.render.resolution_y=N; s.view_settings.view_transform='Raw'; s.render.image_settings.file_format='OPEN_EXR'; s.render.image_settings.color_depth='32'; s.cycles.pixel_filter_type='BOX'; s.cycles.filter_width=.01
        with bpy.data.libraries.load(os.path.abspath(f'blend/{k}.blend'),link=False) as (a,b): b.materials=list(a.materials)
        ms=[m for m in b.materials if m and m.use_nodes]; m=next((m for m in ms if principled(m.node_tree)),None)
        if not m: print(k,'no principled shader',[x.name for x in ms]); continue
        bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; o.data.materials.append(m); c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); s.collection.objects.link(c); s.camera=c; c.location=(0,0,2); c.data.type='ORTHO'; c.data.ortho_scale=1
        nt,p=principled(m.node_tree); tg=[l.to_socket for l in p.outputs[0].links]; em=nt.nodes.new('ShaderNodeEmission')
        for t in tg: nt.links.new(em.outputs[0],t)
        out=find(m.node_tree)
        for l in list(out.inputs['Displacement'].links): m.node_tree.links.remove(l)
        res={}
        def shot(tag,src=None,const=None,normal=False):
            for l in list(em.inputs[0].links): nt.links.remove(l)
            if normal:
                v=nt.nodes.new('ShaderNodeVectorMath'); v.operation='MULTIPLY_ADD'; v.inputs[1].default_value=(.5,.5,.5); v.inputs[2].default_value=(.5,.5,.5); nt.links.new(src,v.inputs[0]); src=v.outputs[0]
            if src is None: res[tag]=const; return None
            nt.links.new(src,em.inputs[0]); s.render.filepath=os.path.abspath(f'maps/_{k}{tag}.exr'); bpy.ops.render.render(write_still=True); im=bpy.data.images.load(s.render.filepath); a=np.empty(N*N*4,np.float32); im.pixels.foreach_get(a); bpy.data.images.remove(im); os.remove(s.render.filepath); return a.reshape(N,N,4)[::-1,:,:3]
        def inp(n): i=p.inputs[n]; return (i.links[0].from_socket if i.is_linked else None), i.default_value
        sv=lambda a,f,srgb: Image.fromarray((np.clip(np.where(a<=.0031308,12.92*a,1.055*np.maximum(a,1e-9)**(1/2.4)-.055) if srgb else a,0,1)*255+.5).astype(np.uint8)).save(f)
        b_,d=inp('Base Color'); a=shot('c',b_,tuple(d)[:3]); sv(a if a is not None else np.ones((4,4,3))*np.array(d[:3]),f'maps/{k}_c.png',True); mc=(a.mean((0,1)) if a is not None else np.array(d[:3])).round(3)
        b_,d=inp('Roughness'); a=shot('r',b_,d); sv(a if a is not None else np.full((4,4,3),d),f'maps/{k}_r.png',False); mr=float(a.mean() if a is not None else d)
        b_,d=inp('Metallic'); a=shot('m',b_,d); sv(a if a is not None else np.full((4,4,3),d),f'maps/{k}_m.png',False); mm=float(a.mean() if a is not None else d)
        b_,d=inp('Normal'); a=shot('n',b_,None,True) if b_ else None; nz=None
        if a is not None: sv(a,f'maps/{k}_n.png',False); nz=float(np.abs(a[...,:2]-.5).mean())
        print(k,'| colour',mc.tolist(),'| rough',round(mr,2),'| metal',round(mm,2),'| relief',None if nz is None else round(nz,3),flush=True)
    except Exception as e: print(k,'FAIL',repr(e)[:160],flush=True)
