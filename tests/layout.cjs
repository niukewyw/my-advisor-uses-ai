/* Test harness substitutes one local controller hook, with the actual styles, engine, dialogue and assets. */
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs')
const root=path.resolve('.')
const file=pathToFileURL(path.join(root,'index.html')).href
const routes=JSON.parse(fs.readFileSync('work/routes.json'))
const cases=[...Object.values(routes.allDays),...Object.values(routes.allEnds)]
const wrap=(source)=>source.replace('  addInk();', '  window._view=(p,i,mode)=>{opts.still=true;s=G.unpack(p);if(i>=0)G.choose(s,i);render(null);if(mode)poke()};\n  addInk();')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true})
 try{
 const p=await b.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 await p.route('**/src/app.js',async route=>route.fulfill({contentType:'application/javascript',body:wrap(fs.readFileSync('src/app.js','utf8'))}))
 await p.goto(file)
 await p.evaluate(()=>document.fonts.ready)
 await p.evaluate(()=>{document.documentElement.classList.add('still')})
 const viewports=[[320,690],[360,740],[390,844],[414,896],[620,810],[741,860],[810,920],[980,790],[981,700],[1024,768],[1140,655],[1280,720],[1366,768],[1440,900],[1600,850],[1920,1080]]
 for(let [width,height] of viewports){
   await p.setViewportSize({width,height})
   const report=await p.evaluate(({cases,width,height})=>{
    const result={cases:0,bad:[],lowChoices:[],cover:[],minScale:999}
    const bbox=n=>n.getBoundingClientRect()
    for(const pack of cases){
      for(const choice of (pack.screen==='end'?[-1]:[-1,0,1,2,-2])){
       _view(pack,choice,choice===-2)
       const node=document.querySelector('#scene-title')
       const label=node.textContent+' '+choice;
       result.cases++
       const warn=(desc)=>result.bad.push([label,desc])
       const rootWidth=document.documentElement.clientWidth
       for(const n of document.querySelectorAll('.option,.balloon,.decision-line button,.stat,.stat-head,.eff,.choice-heading,.ending-box,.date,.result-row .primary,.receipt p,.hud .daycopy,.mast nav,.slip,.opt-top,.opt-quote')){
         const r=bbox(n)
         if(r.right>rootWidth+1||r.left<-1)warn(n.className+' visible-viewport '+[r.left,r.right])
         // Speech tails and the slanted date background deliberately extend beyond the boxes.
         if(n.clientWidth>1&&n.scrollWidth>n.clientWidth+2 && !n.matches('.balloon,.date'))warn(n.className+' content width '+n.clientWidth+'/'+n.scrollWidth)
       }
       const panelEls=document.querySelectorAll('.panel')
       panelEls.forEach((panel,k)=>{
         const b=panel.querySelector('.balloon'),r=bbox(b),q=bbox(panel), txt=b.firstElementChild, t=bbox(txt);
         result.minScale=Math.min(result.minScale,Number.parseFloat(getComputedStyle(txt).fontSize))
         if(r.bottom>q.bottom+1||r.top<q.top-1||t.right>q.right||t.left<q.left||t.right>r.right||t.left<r.left||txt.scrollWidth>txt.clientWidth+2)warn('balloon'+k+' out '+Math.round(r.height)+'/'+Math.round(q.height))
         if(width>740){
           const rel=(r.bottom-q.top)/q.height
           if(rel>[.465,.432,.393][k])result.cover.push([label,k,Math.round(rel*100)])
         }
       })
       if(width>=981&&height>=680&&document.querySelector('#lower').getBoundingClientRect().bottom>height-3)result.lowChoices.push(label)
      }
    }
    return result
   },{cases,width,height})
   console.log(width+'x'+height,report.cases,'cases','problems:',report.bad.length,'bottom:',report.lowChoices.length,'overface:',report.cover.length,'smallest speech:',report.minScale)
   if(report.bad.length)console.log(report.bad.slice(0,3))
   if(report.lowChoices.length)console.log('low',report.lowChoices.slice(0,3))
   if(report.cover.length)console.log('cover',report.cover.slice(0,4))
   if(report.bad.length||report.lowChoices.length||report.cover.length) process.exitCode=1
   fs.writeFileSync('work/check-'+width+'.json',JSON.stringify(report))
 }
 console.log('Exceptions',errors)
 if(errors.length) process.exitCode=1
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
