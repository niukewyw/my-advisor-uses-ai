const {chromium}=require('playwright')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({headless:true,channel:'msedge'})
 try{
  for(const f of ['index.html','导师又在AI我.html']){
   const errors=[]
   const p=await b.newPage({viewport:{width:1340,height:860},offline:true,acceptDownloads:true})
   p.setDefaultTimeout(5000)
   p.on('pageerror',e=>errors.push(e.message))
   p.on('request',r=>{if(/^http/.test(r.url()))errors.push(r.url())})
   await p.goto(pathToFileURL(path.resolve(f)).href)
   await p.click('#poke')
   await p.click('nav [data-go=book]')
   await p.click('[data-go=stickers]')
   const shot=async tag=>{await p.waitForTimeout(300);await p.screenshot({path:'work/sticker-'+tag+'.png'})}
   const stored=()=>p.evaluate(()=>localStorage.getItem('wu-thesis-comic/1'))
   const raw=await stored()
   const caption=p.locator('#sticker-caption')
   assert.match(await caption.inputValue(),/倒欠/)
   const download=async name=>{
     const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#save-sticker')])
     const filename='work/reaction-'+name+'.png'
     await dl.saveAs(filename)
     const buf=fs.readFileSync(filename)
     assert.equal(buf.readUint32BE(16),600)
     assert.equal(buf.readUint32BE(20),600)
     assert(buf.length>30000)
   }
   await download('draft')
   await shot('large')
   await p.setViewportSize({width:390,height:844})
   await p.click('[data-face="10"]');await p.click('#joke');await p.click('#joke')
   await shot('phone')
   await download('phone')
   for(let i=0;i<12;i++){
     await p.click('[data-face="'+i+'"]')
     await p.waitForSelector('#save-sticker:enabled')
     assert((await p.locator('#sticker-view').getAttribute('src')).startsWith('data:image/png'))
     assert.equal(await p.locator('[data-face][aria-pressed=true]').getAttribute('data-face'),String(i))
   }
   const sample='论文还没上传，罪名已经下载好了。'
   await caption.fill(sample)
   await p.click('[data-face="0"]');assert.equal(await caption.inputValue(),sample)
   await download('custom')
   await caption.fill('');await download('blank')
   await p.click('#use-quote')
   assert.match(await caption.inputValue(),/倒欠/)
   await p.setViewportSize({width:320,height:660})
   await shot('small')
   const check=async()=>assert.equal(await p.locator('.pop-body').evaluate(e=>e.scrollWidth>e.clientWidth+1),false)
   await check()
   await p.click('.book-tabs [data-go=book]');await check()
   await p.click('.book-tabs [data-go=movies]');await check()
   await p.keyboard.press('Escape')
   assert.equal(await stored(),raw)
   assert.deepEqual(errors,[])
   console.log(f,'offline stickers, 12 poses, 4 PNG files and state checks passed')
   await p.close()
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
