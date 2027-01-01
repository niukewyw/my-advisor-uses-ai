const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
;(async()=>{
 const browser=await chromium.launch({headless:true,channel:'msedge'})
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1})
  page.on('console',c=>{if(c.type()==='error')console.log(c.text().slice(0,220))})
  page.on('pageerror',e=>console.log('ERR',e))
  await page.goto(pathToFileURL(path.resolve(process.env.GAME_FILE||'index.html')).href)
  const capture=async (tag)=>{
    await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(process.env.DELAY?Number(process.env.DELAY):90)
    const geom=await page.evaluate(()=>[document.title,document.body.scrollWidth,document.body.scrollHeight,...[...document.querySelectorAll('.frame,.balloon,.option')].map(n=>[n.offsetWidth,n.offsetHeight].join('x'))])
    console.log(tag,geom.join(' '))
    await page.screenshot({path:'work/'+tag+'.png',fullPage:true,animations:'disabled'})
  }
  let sizes = (process.env.SIZES||'1440x900 1280x720 375x800').split(' ')
  for(let size of sizes){
    const [width,height]=size.split('x').map(Number);await page.setViewportSize({width,height});await capture('screen-'+size)
  }
  if(process.env.ALLVIEWS){
    for(const [tag,k] of [['chat','chat'],['assist','assist'],['book','book'],['menu','menu']]){
      await page.click('[data-go="'+k+'"]')
      await capture(tag);await page.keyboard.press('Escape')
    }
    await page.click('.option')
    await capture('firstresult')
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
