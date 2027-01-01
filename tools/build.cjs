// Pack the static game as a self-contained file. Uses only built-in Node modules.
const fs=require('node:fs'), path=require('node:path')
process.chdir(path.resolve(__dirname,'..'))
const read=file=>fs.readFileSync(file,'utf8')
function data(file,type){return 'data:'+type+';base64,'+fs.readFileSync(file).toString('base64')}
const assets={}
for(const name of fs.readdirSync('assets/art').sort()){
 if(!name.endsWith('.webp'))continue
 assets[path.basename(name,'.webp')]=data('assets/art/'+name,'image/webp')
}
const licenses=fs.readdirSync('assets/fonts').filter(x=>x.endsWith('-OFL.txt')).map(f=>f+'\n'+read('assets/fonts/'+f)).join('\n')
const notices=['LICENSE','ASSET-LICENSE.md','THIRD_PARTY.md'].map(f=>f+'\n'+read(f)).join('\n')
let out=read('index.html')
// Browsers isolate local file: images drawn to a canvas. Supply our 12 exports as local data URLs.
const stickers=Object.fromEntries(Object.entries(assets).filter(([k])=>/^nw\d+$/.test(k)))
if(Object.keys(stickers).length!==12)throw Error('Missing reactions')
const devStickers='assets/reactions.js'
fs.writeFileSync(devStickers,'// Generated from assets/art/nw*.webp by tools/build.cjs\nif(location.protocol==="file:")window.__ART__='+JSON.stringify(stickers)+';\n')
const js=[...out.matchAll(/<script defer src="([^"]+)"><\/script>/g)].map(m=>m[1]).filter(s=>s!==devStickers)
if(!(js.length&&assets['nw0']&&assets['cg-cow']))throw Error('Assets or scripts missing')
const css=read('src/style.css').replace(/url\("\.\.\/(assets\/fonts\/[^"]+)"\)/g,(_,name)=>'url("'+data(name,'font/woff2')+'")')
out=out.replace('href="assets/art/nw0.webp"','href="'+assets.nw0+'"')
 .replace(/<link rel="stylesheet".*?>/,()=>'<style>\n'+css+'\n</style>')
 .replace(/<script defer src="[^"]+"><\/script>\s*/g,'')
 .replace('</body>',()=>'<script>window.__ART__='+JSON.stringify(assets)+'</script>\n'+
   js.map(file=>'<script>\n'+read(file).replace(/<\/script>/gi,'<\\/script>')+'\n</script>').join('\n')+
   '\n<script type="text/plain" id="project-licenses">\n'+notices+'\n</script>\n'+
   '<script type="text/plain" id="font-licenses">\n'+licenses+'\n</script>\n</body>')
if(/(?:src|href)="(?:assets|src)\//.test(out))throw Error('External dependencies found')
const dest='导师又在AI我.html'
fs.writeFileSync(dest,out)
console.log('Packed',dest,'/',Object.keys(assets).length,'illustrations,',js.length,'scripts,',fs.statSync(dest).size,'bytes')
