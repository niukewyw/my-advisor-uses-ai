const fs=require('node:fs')
const assert=require('node:assert/strict')
require('../src/story.js')
require('../src/game.js')
const g=ResearchGame
let seed=62901
const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
const allEnds={},allDays={},allActions=new Set(),groups={}, matrix={}
function verify(s) {
  const t=g.unpack(JSON.parse(JSON.stringify(g.pack(s))))
  assert.deepEqual(t,s)
  assert(s.stats.every(n=>n>=0&&n<=100))
  assert(g.day(s)>0&&g.day(s)<=g.MAX_DAYS)
  assert(g.used(s)<=g.HELP_MAX)
  assert.equal(new Set(s.log.map(l=>l.id)).size,s.log.length)
}
for (const [id,e] of Object.entries(g.tales)) {
  assert.equal(e.id,id)
  assert.equal(e.choices.length,3)
  assert.equal(e.quiz.length,5)
  assert.equal(new Set(e.quiz.slice(1,4)).size,3)
  for(const line of [e,...e.choices]){
    assert.equal(line.art.length,3)
    line.art.forEach((v,i)=>assert(fs.existsSync('assets/art/'+['me','he','nw'][i]+v+'.webp')))
    if(line.change){assert.equal(line.change.length,3);assert(line.change.every(Number.isSafeInteger))}
  }
}
for(let i=0;i<25000;i++){
 const run=i%3, s=g.fresh(run)
 const aidCount=Math.floor(rand()*4)
 const win=rand()>.15
 const withUndo=i%5===0&&i<1200
 if(i<100)verify(s)
 while(s.screen!=='end'){
  if(!allDays[s.id])allDays[s.id]=g.pack(s)
  assert.equal(g.day(s),s.log.length+1)
  assert.deepEqual(g.quizOrder(s).sort(),[1,2,3])
  assert(!g.next(s))
  if(g.used(s)<aidCount && (rand()>.63 || g.day(s)>11)){
    assert(g.answer(s,win?1:rand()<.5?2:3))
    assert(!g.answer(s,1))
    if(i<500)verify(s)
  }
  const a=Math.floor(rand()*3)
  allActions.add(s.id+a)
  assert(g.choose(s,a))
  assert(!g.choose(s,a))
  assert(!g.answer(s,1))
  if(i<500)verify(s)
  if(withUndo&&!s.undone&&rand()<.27){
    const stats=g.last(s).before
    assert(g.undo(s))
    assert.deepEqual(stats,s.stats)
    verify(s);assert(g.choose(s,(a+1)%3))
    assert(!g.undo(s))
  }
  assert(g.next(s))
  if(i<500)verify(s)
 }
 assert(!g.choose(s,0))
 assert(!g.undo(s))
 if(!(s.end in allEnds)||s.run<allEnds[s.end].run)allEnds[s.end]=g.pack(s)
 matrix[run]??={}
 matrix[run][s.end]=(matrix[run][s.end]||0)+1
 groups[s.end]=(groups[s.end]||0)+1
 if(g.endings[s.end].win)assert(s.stats[0]>=60&&s.stats[1]===100&&s.stats[2]<100)
}
assert.equal(Object.keys(allDays).length,Object.keys(g.tales).length)
assert.equal(allActions.size,Object.keys(g.tales).length*3)
assert.deepEqual(Object.keys(allEnds).sort(),Object.keys(g.endings).sort())
for (let ob of [null,{},false,{v:1,run:-1},{v:1,log:false},{v:1,run:0,log:[[7,0]],screen:'result'}, {v:1,run:0,log:[],screen:'end'},{v:1,run:0,log:[[0,1],[2,1],[2,1],[1,1]],screen:'choice'}])assert.equal(g.unpack(ob),null)
fs.mkdirSync('work',{recursive:true})
fs.writeFileSync('work/routes.json',JSON.stringify({allEnds,allDays},null,2))
console.log('25,000 games passed. Unique scenes:',Object.keys(allDays).length,'unique choices:',allActions.size)
console.table(matrix)
console.log('End routes',Object.fromEntries(Object.entries(allEnds).map(([k,v])=>[k,(v.run+1)+' '+v.log.map(([idx,h])=>'ABC'[idx]+(['','*','-','-'][h])).join(' ')])))
