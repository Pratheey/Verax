import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,copyFileSync as copy} from 'node:fs'
import {pages,nav,mark} from './chapters.mjs'
mkdirSync('dist/assets',{recursive:true})
const files=[...new Set([...readdirSync('assets'),'mark.svg'])]
write('assets/mark.svg',mark)
const fontDir='node_modules/@fontsource-variable/manrope'
copy(fontDir+'/LICENSE','dist/assets/manrope.txt')
copy(fontDir+'/files/manrope-latin-wght-normal.woff2','dist/assets/manrope.woff2')
const displayFontDir='node_modules/@fontsource-variable/roboto-slab'
copy(displayFontDir+'/LICENSE','dist/assets/roboto-slab.txt')
copy(displayFontDir+'/files/roboto-slab-latin-wght-normal.woff2','dist/assets/roboto-slab.woff2')
for(const f of files) copy('assets/'+f,'dist/assets/'+f)
const template=read('shell.html','utf8')
  .replace('<!--NAV-->',nav).replace('<!--PAGES-->',pages)
  .replace('<!--STYLE-->',()=>'<style>'+read('style.css')+'</style>')
  .replace('<!--SCRIPT-->',()=>'<script>'+read('ui.js')+'</script><script>'+read('innovation.js')+'</script><script>'+read('research-impact.js')+'</script>')
const url=process.env.SITE_URL
if(url && (!url.startsWith('https://')||new URL(url).href!==url||!url.endsWith('/')))throw Error('Set an HTTPS base URL ending in /')
write('dist/index.html',template.replace('<!--URL-->',url?'<link rel="canonical" href="'+url+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+url+'assets/logger-drawing.webp">':''))
write('preview.html',template.replace(/assets\/([\w.-]+\.(webp|svg|woff2))/g,(_,file,ext)=>
  'data:'+({svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'})[ext]+';base64,'+read('dist/assets/'+file).toString('base64'))+
  ['manrope','roboto-slab'].map(font=>'<!-- '+read('dist/assets/'+font+'.txt')+' -->').join(''))
