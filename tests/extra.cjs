const {chromium}=require('playwright'),path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict'),fs=require('node:fs')
const file=pathToFileURL(path.resolve(process.env.GAME_FILE||'index.html')).href,store='wu-thesis-comic/1'
const routes=require('../work/routes.json')
global.window=globalThis
require('../src/story.js')
require('../src/game.js')
require('../src/thesis.js')
require('../src/drafts.js')
const g=ResearchGame
assert.deepEqual(Object.keys(Drafts).sort(),Object.keys(g.tales).sort())
for(let scene of Object.values(g.tales)){
 if(scene.choices.some(s=>s.route==='shell'))assert(Thesis.armor[scene.id])
 const st=g.unpack(routes.allDays[scene.id])
 for(let k=0;k<3;k++){
   const s=g.unpack(g.pack(st))
   assert(g.choose(s,k))
   const doc=Thesis.get(s)
   assert.equal(doc.guards.length,g.count(s,'shell'))
   assert(!doc.para.match(/undefined|null|NaN/))
 }
}
;(async()=>{
 const browser=await chromium.launch({headless:true,channel:'msedge'})
 try{
 const p=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e))
 p.setDefaultTimeout(7000)
 await p.goto(file)
 const load=async data=>{
   await p.evaluate(([store,data])=>localStorage.setItem(store,JSON.stringify(data)),[store,data])
   await p.reload()
   await p.evaluate(()=>document.fonts.ready)
 }
 const waitshot=async f=>{
   await p.waitForTimeout(650)
   await p.screenshot({path:'work/'+f+'.png',fullPage:true})
 }
 const card=async tag=>{
   await p.click('#s1')
   await p.waitForSelector('.draft-sheet')
   await waitshot('thesis-'+tag)
   const [dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-go=savepaper]')])
   await dl.saveAs('work/card-'+tag+'.png')
   assert(fs.statSync('work/card-'+tag+'.png').size>15000)
   await p.keyboard.press('Escape')
 }
 await p.waitForTimeout(950)
 await p.click('#poke')
 assert((await p.locator('#say-frog').textContent()).includes('倒欠'))
 await waitshot('poked')
 await p.click('#poke')
 assert((await p.locator('#say-frog').textContent()).includes('谁走的'))
 await card('1')
 const packed=routes.allEnds.turtle
 await load({state:packed,archive:['turtle'],movies:['chapter','cow','deadline','turtle','failed']})
 await card('14')
 await p.setViewportSize({width:390,height:844})
 await waitshot('turtle-end-mobile')
 await card('mobile')
 const demo=routes.allDays.chapter
 await load({state:demo,movies:['chapter','cow','deadline','success','failed','turtle'],archive:Object.keys(g.endings)})
 await p.click('[data-go=book]');await waitshot('album-all')
 await p.click('[data-go=movies]');await waitshot('movie-all')
 await p.click('[data-id=chapter]')
 await p.waitForSelector('.cinema')
 await p.waitForSelector('.cinema',{state:'hidden',timeout:18000})
 await p.waitForSelector('#popup .cg-grid')
 await p.keyboard.press('Escape')
 await p.click('#poke');await waitshot('mobile-draft')
 const ua=await p.evaluate(()=>navigator.userAgent)
 console.log('Card export, poke, replay all the way to the end: passed in',ua)
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
