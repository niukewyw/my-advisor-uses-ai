// Exercise the same generator that players use and collect its preset PNGs.
const {chromium}=require('playwright')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({headless:true,channel:'msedge'})
 try{
  const folder='work/stickers'
  fs.mkdirSync(folder,{recursive:true})
  const p=await b.newPage({viewport:{width:1350,height:1040},offline:true,acceptDownloads:true,reducedMotion:'reduce'})
  p.setDefaultTimeout(6500)
  await p.goto(pathToFileURL(path.resolve('导师又在AI我.html')).href)
  await p.click('nav [data-go=book]');await p.click('[data-go=stickers]')
  const names=[]
  for(let i=0;i<12;i++){
    await p.click('[data-face="'+i+'"]')
    for(let j=0;j<2;j++){
      if(i===0||j===1)await p.click('#joke')
      if(i===6&&j===0)assert.equal(await p.locator('#sticker-caption').inputValue(),'你第三章呢？')
      const title=await p.locator('#sticker-caption').inputValue()
      const file=String(i*2+j+1).padStart(2,'0')+' '+title+'.png'
      assert(!/[\\/:*?"<>|]/.test(file))
      const [download]=await Promise.all([p.waitForEvent('download'),p.click('#save-sticker')])
      await download.saveAs(folder+'/'+file)
      names.push(file)
    }
  }
  assert.equal(new Set(names).size,24)
  fs.writeFileSync('work/pack-list.json',JSON.stringify(names))
  const images=names.map(name=>'data:image/png;base64,'+fs.readFileSync(folder+'/'+name).toString('base64'))
  await p.setViewportSize({width:1350,height:984})
  await p.setContent('<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;padding:24px;background:#ffdc64;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px}img{display:block;width:100%;border:3px solid #1c1711;border-radius:9px;box-shadow:3px 4px #1c1711}</style>'+images.map(src=>'<img src="'+src+'">').join(''))
  await p.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode()));document.title='奶娃科研表情包'})
  await p.setViewportSize({width:1350,height:915})
  await p.screenshot({path:'work/pack-preview.png',fullPage:true})
  console.log('Collected 24 stickers and preview')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
