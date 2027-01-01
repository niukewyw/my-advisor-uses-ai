/* Real downloads, invalid file handling, portable saves and use without localStorage. */
const {chromium}=require('playwright')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const routes=require('../work/routes.json')
const {allDays,allEnds}=routes
const game='wu-thesis-comic/1'
const src=pathToFileURL(path.resolve('index.html')).href,dest=pathToFileURL(path.resolve('导师又在AI我.html')).href
;(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true})
 const errors=[]
 try{
   const open=async(url,saved,block=false)=>{
     const p=await browser.newPage({viewport:{width:375,height:780},acceptDownloads:true,reducedMotion:'reduce',offline:true})
     p.on('pageerror',e=>errors.push(e.message))
     p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('network')})
     p.setDefaultTimeout(7500)
     if(block)await p.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('test')}})})
     else if(saved)await p.addInitScript(({game,saved})=>{if(localStorage.getItem(game)===null)localStorage.setItem(game,saved)}, {game,saved})
     await p.goto(url);await p.evaluate(()=>document.fonts.ready)
     return p
   }
   const click=(p,key)=>p.locator('button[data-go="'+key+'"]').first().click()
   const source=await open(src,JSON.stringify({state:allDays.turtle,archive:['pressure','late'],movies:['failed','chapter','cow']}))
   await click(source,'menu')
   await source.screenshot({path:'work/transfer-menu.png'})
   await click(source,'backup')
   await source.screenshot({path:'work/transfer-source.png'})
   const [download]=await Promise.all([source.waitForEvent('download'),click(source,'export')])
   const json=JSON.parse(fs.readFileSync(await download.path(),'utf8'))
   assert.deepEqual(json.state,allDays.turtle)
   const target=await open(dest,JSON.stringify({state:allEnds.human,archive:['human','late'],movies:['success','chapter']}))
   await click(target,'menu');await click(target,'backup')
   const provide=async(p,d)=>{
     const [fc]=await Promise.all([p.waitForEvent('filechooser'),click(p,'import')])
     await fc.setFiles({name:'save.json',mimeType:'application/json',buffer:Buffer.from(typeof d==='string'?d:JSON.stringify(d))})
   }
   const read=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),game)
   for(let bad of ['{','{}',{...json,game:'other'},{...json,endings:['constructor']},{...json,movies:[{id:'cow'}]},{...json,state:{...json.state,run:-1}},'0'.repeat(32769)]){
     await provide(target,bad)
     await target.getByText(/读不出/).waitFor()
     assert.deepEqual((await read(target)).state,allEnds.human)
   }
   await provide(target,json)
   await target.locator('[data-go=restore]').waitFor()
   await target.screenshot({path:'work/transfer-confirm.png'})
   await click(target,'backup')
   assert.deepEqual((await read(target)).state,allEnds.human)
   await provide(target,json);await click(target,'restore')
   await target.reload()
   const now=await read(target)
   assert.deepEqual(now.state,json.state)
   assert.deepEqual(now.archive.sort(),['human','late','pressure'])
   assert.deepEqual(now.movies.sort(),['chapter','cow','failed','success'])
   assert.equal(await target.locator('#day').textContent(),'11')
   const noStore=await open(dest,null,true)
   assert(await noStore.locator('html').evaluate(e=>e.classList.contains('still')))
   assert.match(await noStore.locator('#save-note').textContent(),/仅本次/)
   await noStore.keyboard.press('2')
   await noStore.waitForTimeout(290);await noStore.keyboard.press('Enter')
   assert.equal(await noStore.locator('#day').textContent(),'2')
   await click(noStore,'menu');await click(noStore,'backup')
   await provide(noStore,json);await click(noStore,'restore')
   assert.equal(await noStore.locator('#day').textContent(),'11')
   const damaged=await open(dest,'invalid json')
   assert.equal(await damaged.locator('#day').textContent(),'1')
   await damaged.keyboard.press('c')
   assert.equal((await read(damaged)).state.log[0][0],2)
   assert.deepEqual(errors,[])
   console.log('Offline, real file download, 7 invalid files, cancellation, cross-build restore, collection merge, disabled/damaged storage and reduced motion passed.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
