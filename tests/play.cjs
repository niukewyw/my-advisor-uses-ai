/* Interaction, save, branch and movie checks against real Chromium. Run engine.cjs first. */
const {chromium}=require('playwright')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
require('../src/story.js')
require('../src/game.js')
const g=ResearchGame
const {allEnds:paths}=require('../work/routes.json')
const file=pathToFileURL(path.resolve(process.env.GAME_FILE||'index.html')).href
const storage='wu-thesis-comic/1'
const errors=[], requests=[], shots=new Set()
async function createGame(browser,width=1366,height=800){
 const pg=await browser.newPage({viewport:{width,height},deviceScaleFactor:1})
 pg.on('pageerror',e=>errors.push(e.message))
 pg.on('requestfailed',r=>{if(!r.url().startsWith('data:'))errors.push('request '+r.url()+' '+r.failure().errorText)})
 pg.on('request',r=>{if(r.url().startsWith('http'))requests.push(r.url())})
 pg.setDefaultTimeout(6500)
 await pg.goto(file,{waitUntil:'load'})
 await pg.evaluate(()=>document.fonts.ready)
 return pg
}
async function shot(p,name){
 await p.screenshot({path:'work/'+name+'.png',fullPage:true})
}
async function setting(p,k){
 await p.click('[data-go=menu]');await p.click('#popup [data-go='+k+']');await p.keyboard.press('Escape')
}
async function play(browser,entry,i){
 const [id,route]=entry
 const pg=await createGame(browser,...[[1440,900],[390,844],[1280,720],[1024,768]][i%4])
 const s=g.fresh()
 if(route.run!==0)throw Error('Additional run variant required')
 if(i===0||i===2)await pg.waitForTimeout(800)
 if(i>=3){await setting(pg,'motion')}
 if(i>=4)await setting(pg,'cinema')
 for(let [index,aid] of route.log){
   const day=g.day(s)
   const seen=await pg.locator('#scene-title').textContent()
   assert(seen.includes(g.tales[s.id].title))
   if(aid){
     await pg.click('main [data-go=assist]')
     await pg.click('#popup [data-go=answer][data-idx="'+aid+'"]')
     await pg.click('#pop-body [data-go=close]')
     assert(g.answer(s,aid))
   }
   if(day===3&&i<2) {await pg.reload();await pg.waitForSelector('.option');}
   if(i===1||i===2)await pg.keyboard.press('abc'[index])
   else await pg.locator('.option').nth(index).click()
   g.choose(s,index)
   await pg.waitForSelector('body[data-page=result]')
   const content=await pg.locator('.receipt p').textContent()
   assert.equal(content,g.tales[s.id].choices[index].note)
   const state=await pg.evaluate(k=>JSON.parse(localStorage.getItem(k)).state,storage)
   assert.deepEqual(state,g.pack(s))
   if(i===0&&day===2){await pg.reload();await pg.waitForSelector('body[data-page=result]')}
   await pg.waitForTimeout(330)
   await pg.click('main [data-go=next]')
   g.next(s)
   if(await pg.locator('dialog.cinema[open]').count()){
     const movie=s.screen==='end'?(g.endings[s.end].win?'success':'failed'):s.id
     if(!shots.has(movie)){
       shots.add(movie)
       await pg.waitForTimeout(430)
       await shot(pg,'cg-'+movie+'-first')
       if(i<3){
        await pg.click('button.pause')
        await pg.waitForTimeout(75)
        const t0=await pg.locator('.lens').getAttribute('style')
        await pg.waitForTimeout(150)
        assert.equal(await pg.locator('.lens').getAttribute('style'),t0)
        await pg.click('.pause')
       }
       await pg.keyboard.press('ArrowRight');await pg.keyboard.press('ArrowRight')
       await pg.waitForTimeout(700);await shot(pg,'cg-'+movie)
     }
     if((i+day)%2)await pg.keyboard.press('Escape')
     else await pg.click('button.skip')
     assert.equal(await pg.locator('dialog.cinema').count(),0)
   }
   if(s.screen==='choice'){
     assert.equal(await pg.locator('#day').textContent(),String(day+1))
     if(i<2&&[4,5,7,10,12,14].includes(day+1)){await pg.waitForTimeout(750);await shot(pg,'run'+i+'-d'+(day+1))}
   }
 }
 await pg.waitForSelector('body[data-page=end]')
 assert.equal(s.end,id)
 assert((await pg.locator('#lower').innerText()).includes(g.endings[id].name))
 await pg.waitForTimeout(900);await shot(pg,'end-'+id)
 await pg.click('main [data-go=book]')
 assert.equal(await pg.locator('.album-tile:not(:disabled)').count(),1)
 await pg.click('.album-tile:not(:disabled)')
 await pg.click('#popup [data-go=book]')
 await pg.click('#popup [data-go=movies]')
 const plays=await pg.locator('.still-tile:not(:disabled)').count()
 assert(plays>0)
 if(i<2){
   await pg.click('.still-tile:not(:disabled)')
   await pg.waitForSelector('.cinema[open]')
   await pg.keyboard.press('Escape')
   await pg.waitForSelector('#popup .cg-grid')
 }
 await pg.keyboard.press('Escape')
 await pg.click('main [data-go=review]')
 assert.equal(await pg.locator('.review-log button').count(),route.log.length)
 await pg.locator('.review-log button').first().click()
 assert((await pg.locator('.chat-content').innerText()).includes('普遍的逻辑问题'))
 await pg.keyboard.press('Escape')
 await pg.click('main [data-go=again]')
 assert.equal(await pg.locator('#day').textContent(),'1')
 await pg.click('nav [data-go=book]')
 assert.equal(await pg.locator('.album-tile:not(:disabled)').count(),1)
 console.log('end reached:',id,s.stats,'on day',route.log.length,' unlocked cutscenes:',plays)
 await pg.close()
}
async function extras(browser){
 const pg=await createGame(browser)
 await pg.waitForTimeout(840)
 assert.equal(await pg.locator('.option').count(),3)
 await pg.click('#ai-detail')
 assert((await pg.locator('.chat-content').innerText()).includes('普遍的逻辑问题'))
 await pg.click('#popup [data-go=assist]')
 await pg.click('[data-go=answer][data-idx="3"]')
 assert((await pg.locator('#pop-title').innerText()).includes('歪'))
 await pg.keyboard.press('Escape')
 await pg.click('.option')
 await pg.click('[data-go=undo]')
 await pg.reload()
 const pack=await pg.evaluate(k=>JSON.parse(localStorage.getItem(k)),storage)
 assert(pack.state.u&&pack.state.a===3&&pack.state.log.length===0)
 await pg.click('.option')
 assert.equal(await pg.locator('[data-go=undo]').count(),0)
 await pg.click('nav [data-go=sound]')
 assert.equal(await pg.locator('#sound').getAttribute('aria-pressed'),'false')
 await pg.click('[data-go=menu]')
 await pg.click('#popup [data-go=motion]');await pg.click('#popup [data-go=restart]')
 await pg.click('#popup [data-go=again]')
 assert.equal(await pg.locator('.option').count(),3)
 await pg.click('footer [data-go=guide]')
 await pg.click('#pop-body [data-go=close]')
 await pg.reload()
 assert.equal(await pg.locator('#sound').getAttribute('aria-pressed'),'false')
 assert.equal(await pg.locator('html').getAttribute('class'),'still')
 await pg.close()
 console.log('undo, quiz error, persistent preferences, restart and guide: OK')
}
;(async()=>{
 const b=await chromium.launch({headless:true,channel:'msedge'})
 try{
  await extras(b)
  const routes=Object.entries(paths)
  for(let i=0;i<routes.length;i+=3){
    await Promise.all(routes.slice(i,i+3).map((pair,j)=>play(b,pair,i+j)))
  }
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
  console.log('No game requests, load failures or JS errors. All endings and save checks pass.')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
