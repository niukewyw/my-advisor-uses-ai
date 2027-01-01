/* Capture our own local game for the sample video at a fixed frame rate.
   Sets the virtual clock, sends clicks to real controls, records actual Web Audio effects. */
const {chromium}=require('playwright')
const path=require('node:path'),fs=require('node:fs')
const {pathToFileURL}=require('node:url')
const {spawn,execFileSync}=require('node:child_process')
const {once}=require('node:events')
const bin=process.env.FFMPEG || 'ffmpeg'
const fps=30,width=1280,height=720
const plan=[
 [2.1,'#poke'],[4.3,'#ai-detail'],[7.9,'.chat-foot [data-go=close]'],
 [8.65,'[data-go=choose][data-idx="1"]'],[11.45,'main [data-go=next]'],
 [14.65,'[data-go=choose][data-idx="1"]'],[16.95,'main [data-go=next]'],
 [20.1,'[data-go=choose][data-idx="0"]'],[22.2,'main [data-go=next]'],
 [24.35,'.forward'],[26.1,'.forward'],[28.8,'.forward'],
 [31.1,'[data-go=choose][data-idx="0"]'],[33.75,'main [data-go=next]'],
 [35.95,'.forward'],[37.9,'.forward']
].map(([s,sel])=>[Math.round(s*fps),sel])
const seconds=40.5,frames=seconds*fps
const raw='work/preview-raw.mp4',pcm='work/demo.pcm',dest='试玩片段.mp4'
async function main(){
 const b=await chromium.launch({channel:'msedge',headless:true})
 const p=await b.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference'})
 p.on('pageerror',e=>console.error('ERROR',e))
 p.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,200))})
 let ff
 try{
 await p.addInitScript(({duration})=>{
   let t=0,next=1,callbacks=new Map(),tasks=new Map(),staticAnim=new Map();
   Object.defineProperty(performance,'now',{value:()=>t})
   window.requestAnimationFrame=fn=>{const id=next++;callbacks.set(id,fn);return id}
   window.cancelAnimationFrame=id=>callbacks.delete(id)
   window.setTimeout=(fn,delay=0,...args)=>{const id=next++;tasks.set(id,{when:t+delay,fn:()=>fn(...args)});return id}
   window.clearTimeout=id=>tasks.delete(id)
   const off = new OfflineAudioContext(1,Math.round(duration*48000),48000)
   window.AudioContext=function(){
     return new Proxy(off,{get(target,name){if(name==='state')return 'running';if(name==='currentTime')return t/1000;const value=Reflect.get(target,name,target);return typeof value==='function'?value.bind(target):value}})
   }
   window.exportAudio=async()=>{
     const floats=(await off.startRendering()).getChannelData(0),bytes=new Uint8Array(floats.buffer)
     const parts=[];for(let i=0;i<bytes.length;i+=24576)parts.push(String.fromCharCode(...bytes.subarray(i,i+24576)))
     return btoa(parts.join(''))
   }
   window.recordStep=async function(now,doClick,nextEl,until){
     t=now
     for(const [key,task] of tasks)if(task.when<=t){tasks.delete(key);task.fn()}
     const toFire=callbacks;callbacks=new Map()
     for(const fn of toFire.values())fn(now)
     let cursor=document.querySelector('.record-only-pointer')
     if(!cursor){
       cursor=document.createElement('div'); cursor.className='record-only-pointer';
       cursor.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;width:24px;height:30px;pointer-events:none;filter:drop-shadow(1px 1px 1px #0005)';
       cursor.innerHTML='<svg viewBox="0 0 30 34" style="width:24px;height:30px;position:absolute;inset:0"><path fill="white" stroke="black" stroke-width="2" stroke-linejoin="round" d="M2 1 3 28 10 21 16 33 21 30 15 19 26 18Z"/></svg>'
       document.body.append(cursor)
     }
     const host=document.querySelector('dialog[open]')||document.body
     if(cursor.parentNode!==host)host.append(cursor)
     const el=nextEl&&document.querySelector(nextEl)
     if(el&&until<=520){
       const r=el.getBoundingClientRect(),x=r.x+r.width*.71,y=r.y+r.height*.61
       const off=1-Math.max(0,Math.min(1,until/520))
       cursor.style.opacity=Math.min(1,off*4)
       cursor.style.transform='translate('+(x+70*(1-off)**2)+'px,'+(y+28*(1-off))+'px) scale('+(doClick?.78:1)+')'
     } else cursor.style.opacity='0'
     if(doClick){
       if(!el||el.disabled)throw Error('Capture click failed on '+nextEl+' at '+now)
       el.click()
       if(!cursor.isConnected)document.body.append(cursor)
     }
     document.body.offsetWidth
     for(let a of document.getAnimations()){
        if(!staticAnim.has(a)){staticAnim.set(a,t);a.pause()}
        const elapsed=t-staticAnim.get(a)
        if(a.playState!=='idle')a.currentTime=elapsed
     }
     await Promise.all([...document.querySelectorAll('img')].filter(n=>!n.complete).map(x=>x.decode().catch(()=>{})))
   }
 },{duration:seconds})
 await p.goto(pathToFileURL(path.resolve('index.html')).href)
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))})
 ff=spawn(bin,['-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','pipe:0','-an','-pix_fmt','yuv420p','-c:v','libx264','-threads','3','-crf','17','-preset','veryfast','-vf','fade=t=out:st='+String(seconds-.44)+':d=0.44',raw],{windowsHide:true,stdio:['pipe','inherit','inherit']})
 const done=once(ff,'exit')
 const cast=await p.context().newCDPSession(p)
 let stage=0
 for(let i=0;i<frames;i++){
   const hit=plan[stage]||[frames+31,null]
   await p.evaluate(args=>window.recordStep(...args),[i*1000/fps,i===hit[0],hit[1],(hit[0]-i)*1000/fps])
   if(i===hit[0])stage++
   const frame=Buffer.from((await cast.send('Page.captureScreenshot',{format:'jpeg',quality:95,fromSurface:true})).data,'base64')
   if(!ff.stdin.write(frame))await once(ff.stdin,'drain')
   if([54,93,172,293,657,812,981,1190].includes(i))fs.writeFileSync('work/take-'+i+'.jpg',frame)
   if(i%150===0)console.log('frames',i,'of',frames)
 }
 ff.stdin.end()
 if((await done)[0]!==0)throw Error('encoder failed')
 fs.writeFileSync(pcm,Buffer.from(await p.evaluate(()=>window.exportAudio()),'base64'))
 execFileSync(bin,['-loglevel','error','-y','-i',raw,'-f','f32le','-ar','48000','-ac','1','-i',pcm,'-af','volume=4.5,alimiter=limit=0.79:level=false:latency=true','-c:v','copy','-c:a','aac','-b:a','96k','-movflags','+faststart','-shortest',dest],{windowsHide:true})
 console.log('Captured',frames,'frames,',fs.statSync(dest).size,'bytes')
 }finally{if(ff?.exitCode===null)ff.kill();await b.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
