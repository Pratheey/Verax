// Public, reviewed material only. Key entries by data-slot as documented in REVIEW.md.
export const evidence = {}
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
export function panel(id, title){
 const data=evidence[id], safe=escape
 if(!data)return '<figure data-slot="'+id+'"><span class="label">Pending evidence</span><figcaption>'+title+'</figcaption></figure>'
 const {photo,alt,video,captions,transcript,series,unit,caption,source}=data
 if(!caption||!source||(photo&&!alt)||(video&&(!captions||!transcript)))throw Error('Incomplete evidence for '+id)
 let out=''
 if(photo)out+='<img loading="lazy" src="assets/'+safe(photo)+'" alt="'+safe(alt)+'">'
 if(video)out+='<video controls preload="metadata" src="assets/'+safe(video)+'"><track default kind="captions" srclang="en" label="English" src="assets/'+safe(captions)+'"></video><details><summary>Transcript</summary>'+safe(transcript)+'</details>'
 if(series){
   if(!unit||!series.length||series.some(([k,v])=>!k||!Number.isFinite(v)||v<0))throw Error('Use labeled nonnegative measurements and units')
   const max=Math.max(...series.map(r=>r[1]))||1
   out+=series.map(([k,v])=>'<div>'+safe(k)+' · '+v+' '+safe(unit)+'<div class="measure" style="width:'+v/max*100+'%"></div></div>').join('')
 }
 return '<figure data-slot="'+id+'">'+out+'<figcaption>'+safe(caption)+'<br>'+safe(source)+'</figcaption></figure>'
}
