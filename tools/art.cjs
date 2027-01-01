// Prepare the generated sheets for the static client; 1x1 tiles or 2x2 and 3x2 grids.
const sharp=require('sharp')
const fs=require('node:fs')
const out='assets/art/'
fs.mkdirSync(out,{recursive:true})
async function sheet(src,cols,rows,names,padding=0,size=1100){
 if(!fs.existsSync('work/'+src+'.png'))return
 const buf=fs.readFileSync('work/'+src+'.png')
 const {width,height}=await sharp(buf).metadata()
 const w=width/cols,h=height/rows
 if(w%1||h%1)throw Error('not divisible '+src+' '+w+' '+h)
 for(const [i,name] of names.entries()){
   const l=(i%cols)*w+padding,t=Math.floor(i/cols)*h+padding
   await sharp(buf).extract({left:l,top:t,width:w-2*padding,height:h-2*padding})
      .resize({width:size,withoutEnlargement:true})
      .webp({quality:91,effort:5,alphaQuality:96,smartSubsample:true}).toFile(out+name+'.webp')
 }
}
;(async()=>{
 await sheet('student',1,1,['me0'],0,900)
 await sheet('prof',1,1,['he0'])
 await sheet('students',2,2,['me1','me2','me3','me4'],3)
 await sheet('profs',2,2,['he1','he2','he3','he4'],3)
 await sheet('memes',3,1,['nw0','nw1','nw2'],0,570)
 await sheet('moods',3,2,['nw3','nw4','nw5','nw6','nw7','nw8'])
 await sheet('extra',3,1,['nw9','nw10','nw11'],0,570)
 for(const name of ['chapter','cow','turtle','deadline','success','failed']){
   const file='work/'+name+(['turtle','deadline'].includes(name)?'2':'')+'.png'
   if(fs.existsSync(file))await sharp(file).webp({quality:87,effort:5,smartSubsample:true}).toFile(out+'cg-'+name+'.webp')
 }
})()
