// Local-only game controller. No network or AI calls.
(function () {
  'use strict';
  const G = window.ResearchGame, { icon, addInk } = window.ResearchInk;
  const $ = id => document.getElementById(id);
  const ART = name => window.__ART__?.[name] || 'assets/art/' + name + '.webp';
  const STORE = 'wu-thesis-comic/1';
  const names = ['导师心情','论文进度','我的血压'], statIcons = ['heart','paper','pressure'];
  const colors = ['#ff5863','#55b5ff','#ff983e'];
  const portraitText = ['双 V 大笑','气鼓鼓','吐舌比心','捧腹大笑','托腮思考','泪流满面','指着你笑','扶额','抱臂无语','刷手机笑出声','斜眼嫌弃','含泪点赞'];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const steps = n => String(n).padStart(2,'0');
  const sign = n => n>0?'+'+n:n<0?'−'+String(-n):'0';
  const plain = str => str.replaceAll('*','').replace(/[|\n]/g,'');
  const safe = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const fmt = t => safe(t).replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\||\n/g,'<br>');
  const intro = ['你是研三学生，论文研究一食堂午高峰要排多久。','离送盲审还有 14 天。吴老师把你发的每句话都转给 AI，连其他同学的课题也在同一个对话框里。'];
  const pop = $('popup'), main = $('lower');
  let transient = false, focusFrom = null, noteTimer = 0, numRAF = 0, dingTimers = [], lastAction = 0;
  let data = {};
  try { data = JSON.parse(localStorage.getItem(STORE)) || {}; } catch { transient = true; }
  let s = G.unpack(data.state) || G.fresh();
  const archive = new Set((Array.isArray(data.archive)?data.archive:[]).filter(k=>Object.hasOwn(G.endings,k)));
  const movies = new Set((Array.isArray(data.movies)?data.movies:[]).filter(k=>window.ResearchCinema?.has(k)));
  const opts={ sound:data.sound!==false, still:typeof data.still==='boolean'?data.still:reduced.matches, cinema:data.cinema!==false };
  let readDay = data.readDay===G.day(s)?data.readDay:0;
  let menuMode=null, chatPage=0, movie=null, pendingSave=null;
  let draftShowing=false, regularFrog=null;
  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify({state:G.pack(s), archive:[...archive], movies:[...movies], readDay, ...opts}));
      transient=false;
    } catch {transient=true;}
    $('save-note').innerHTML=icon(transient?'help':'ok') + (transient?'仅本次有效，浏览器未允许存档':'进度已自动保存');
  }
  function notice(msg) {
    const el=$('notice'); el.textContent=msg; el.hidden=false; clearTimeout(noteTimer);
    noteTimer=setTimeout(()=>el.hidden=true,2150);
  }
  let ac;
  // Short, original interface sounds: key taps, paper rustle, comic impact, shutter. No soundtrack.
  function sound(which='tap'){
    if(!opts.sound)return;
    try{
      ac ||= new (window.AudioContext||window.webkitAudioContext)();
      if(ac.state==='suspended')ac.resume().catch(()=>{});
      function popTone(a,b,d,amp=.08,type='sine',lag=0) {
        const at=ac.currentTime+lag, src=ac.createOscillator(), gain=ac.createGain();
        src.type=type;src.frequency.setValueAtTime(a,at);src.frequency.exponentialRampToValueAtTime(b,at+d);
        gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(amp,at+.007);gain.gain.exponentialRampToValueAtTime(.0001,at+d);
        src.connect(gain);gain.connect(ac.destination);src.start(at);src.stop(at+d+.01);
      }
      function dust(len,frequency,amp=.07,lag=0) {
        const at=ac.currentTime+lag, buf=ac.createBuffer(1,Math.floor(ac.sampleRate*len),ac.sampleRate);
        const bufdata=buf.getChannelData(0);for(let i=0;i<bufdata.length;i++)bufdata[i]=Math.random()*2-1;
        const src=ac.createBufferSource(), gain=ac.createGain(), f=ac.createBiquadFilter();
        f.type='bandpass';f.frequency.value=frequency;src.buffer=buf;
        gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(amp,at+len*.17);gain.gain.exponentialRampToValueAtTime(.0001,at+len);
        src.connect(f);f.connect(gain);gain.connect(ac.destination);src.start(at);
      }
      if(which==='turn'){dust(.32,3000,.11);dust(.2,1400,.12,.09);popTone(180,50,.15,.05,'triangle',.13);}
      else if(which==='stamp'){popTone(180,38,.28,.21);dust(.16,1100,.22);dust(.06,2400,.1,.09);}
      else if(which==='fail'){popTone(280,69,.32,.07,'triangle');dust(.16,440);}
      else if(which==='send'){popTone(370,980,.12,.06);popTone(570,1210,.1,.04,'sine',.05);}
      else if(which==='notice'){popTone(780,768,.22,.04);popTone(1220,1130,.2,.035,'sine',.06);}
      else if(which==='photo'){dust(.1,2700,.18);dust(.085,1800,.16,.12);popTone(630,250,.05,.04);}
      else if(which==='wow'){popTone(245,900,.21,.1,'triangle');popTone(870,880,.2,.03,'sine',.14);}
      else if(which==='tick'){popTone(810,670,.047,.026,'triangle');dust(.035,5000,.035);}
      else if(which==='moo'){popTone(115,74,.92,.07,'triangle');popTone(166,123,.95,.048,'triangle');}
      else{popTone(560,236,.085,.047,'triangle');dust(.032,1300,.07);}
    }catch{ /* Browsers without audio support can still play silently. */ }
  }
  function soundSettings(){
    $('sound').innerHTML=icon(opts.sound?'sound':'mute');
    $('sound').setAttribute('aria-pressed',String(opts.sound));
    $('sound').title=opts.sound?'关闭音效':'打开音效';
    $('sound').setAttribute('aria-label',$('sound').title);
    document.documentElement.classList.toggle('still', opts.still);
  }
  function setupStats(){
    $('readings').innerHTML=names.map((label,i)=>'<div class="stat" id="s'+i+'" style="--hue:'+colors[i]+'">'+icon(statIcons[i])+
      '<div class="stat-main"><div class="stat-head">'+(i===1?'<button class="draft-btn" data-go="paper" aria-label="论文进度，查看当前论文">'+label+icon('next')+'</button>':label)+'<span class="num"><b id="n'+i+'">'+s.stats[i]+'</b><small>'+(i===1?'%':'/100')+'</small></span></div>'+
      '<div class="progress" id="p'+i+'" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="'+label+'"><div class="fill" id="bar'+i+'"></div></div></div></div>').join('');
  }
  function hud(diff){
    const d=G.day(s);
    $('day').textContent=d;
    $('time-left').innerHTML=s.screen==='end'?'本轮已结束':d===14?'今晚截止送审':'距送审<span class="wide-only">还剩</span> '+(G.MAX_DAYS-d+1)+' 天';
    $('new-msg').hidden=readDay===d||s.screen!=='choice';
    const initial=s.stats.map((n,i)=>Number($('n'+i).textContent));
    s.stats.forEach((n,i)=>{
      const bar=$('bar'+i), wrap=$('s'+i);
      $('p'+i).setAttribute('aria-valuenow',String(n));
      bar.style.width=n+'%';bar.classList.toggle('zero',n===0);bar.classList.toggle('full',n===100);
      wrap.classList.toggle('warn',(i===0&&n<=25)||(i===2&&n>=80)||(i===1&&d>=12&&n<83));
      wrap.classList.toggle('done',i===1&&n===100);
      wrap.title=['送审时需要至少 60，降到 0 直接结束。','查看你写的论文 · 第 14 天结束前写到 100%。','这是游戏里的压力值，涨到 100 就得休息。'][i];
      wrap.querySelector('.stat-bonus')?.remove();
      if(diff?.[i]&&!opts.still){
        const chip=document.createElement('span');
        chip.className='stat-bonus'+((i===2?diff[i]>0:diff[i]<0)?' bad':'');
        chip.textContent=sign(diff[i]);
        wrap.append(chip);
        chip.addEventListener('animationend',()=>chip.remove(),{once:true});
      }
    });
    cancelAnimationFrame(numRAF);
    const tick=performance.now();
    function update(now){
      const x=!diff||opts.still?1:Math.min(1,Math.max(0,(now-tick)/600));
      s.stats.forEach((n,i)=>$('n'+i).textContent=Math.round(n+(initial[i]-n)*(1-x)**3));
      if(x<1)numRAF=requestAnimationFrame(update);
    }
    update(tick);
  }
  function effects(changes,labels=false){
    return '<div class="effects">'+changes.map((n,i)=>{
      const good=i===2?n<0:n>0;
      return '<span class="eff'+(labels&&n!==0?(good?' good':' bad'):'')+'" title="'+names[i]+' '+sign(n)+'" aria-label="'+names[i]+' '+sign(n)+'">'+icon(statIcons[i])+(labels?'<span>'+names[i]+'</span>':'')+'<b>'+sign(n)+(i===1?'%':'')+'</b></span>';
    }).join('')+'</div>';
  }
  function promptLine(title, right=''){
    return '<div class="decision-line"><h2 class="choice-heading">'+icon('bolt')+title+'</h2><div class="rule"></div>'+right+'</div>';
  }
  function helpButton(){
    let iconId=s.aid?(s.aid.correct?2:7):4;
    return '<button class="assist'+(s.aid?.correct?' solved':'')+'" data-go="assist"'+(!s.aid&&!G.charges(s)?' disabled':'')+'><img draggable="false" src="'+ART('nw'+iconId)+'" alt="">'+
     (s.aid?(s.aid.correct?'救场成功':'救场复盘'):'奶娃救场')+'<b>× '+G.charges(s)+'</b></button>';
  }
  function choiceScreen(ep) {
    main.innerHTML=promptLine('你怎么回？',helpButton())+'<div class="choices">'+ep.choices.map((a,i)=>
      '<button class="option" data-go="choose" data-idx="'+i+'" aria-keyshortcuts="'+('ABC'[i])+'"><span class="opt-top"><span class="key">'+('ABC'[i])+'</span><strong>'+a.name+'</strong>'+icon('go')+'</span>'+
      '<span class="opt-quote">'+safe(a.line)+'</span>'+effects(a.change)+'</button>').join('')+'</div>';
  }
  function resultScreen(answer){
    const canUndo = !s.undone;
    const desc=s.end?'查看结局':'下一天';
    main.innerHTML=promptLine('导师已回复',canUndo?'<button class="small-btn rewind" data-go="undo">'+icon('back')+'撤回消息（仅一次）</button>':'<span class="rewound">撤回机会已用完</span>')+
      '<div class="result-row"><div class="receipt"><p>'+answer.note+'</p>'+effects(G.last(s).delta,true)+'</div><button class="primary" data-go="next">'+desc+icon('arrow')+'</button></div>';
  }
  function endScreen(ep) {
    main.innerHTML = promptLine('<span><span class="wide-only">本轮结局 · </span>'+ep.name+'</span>','<button class="small-btn" data-go="book" aria-label="结局图鉴">'+icon('cup')+'<span class="wide-only">结局图鉴</span> '+archive.size+' / '+Object.keys(G.endings).length+'</button>')+
    '<div class="ending-box"><div class="stamp">'+ep.tag+'</div><div style="flex:1"><h3>'+fmt(ep.quote).replace('<br>','')+'</h3><p>'+ep.text+'</p><small>'+ep.hint+'</small></div><div class="end-actions"><button class="primary" data-go="again">'+icon('refresh')+'再来一轮</button><button class="small-btn" data-go="review">'+icon('book')+'本轮回顾</button></div></div>';
  }
  const closing = {
    pressure:['我能晚点再回吗？','好的。那先把这条回复一下。','这次我替你|把网拔了。'],
    cold:['老师，您还在吗？','消息已发出，但被对方拒收了。','上下文已彻底清空。'],
    turtle:['我现在可以说什么？','你这篇论文，已经找不到|任何可以质疑的地方了。','你也没给人家|留任何地方。'],
    late:['怎么没有提交按钮了？','我刚给你发了点小建议，|不多。你看看。','再续一个学期，|送六个月周报。'],
    unsigned:['老师，签字的事……','原则上是同意的。|具体问题下学期具体分析。','这口气，|我先存起来。'],
    normal:['老师，提交成功了！','辛苦了。现在可以休息了。|明天早上八点，组会。','我要加个鸡腿！'],
    machine:['老师，您拉我进什么群了？','以后新生的 AI 培训就交给你，|把你的提示词也给我一份。','人肉插件，|上线！'],
    evidence:['老师，截图按日期排好了。','以后……要不咱们打电话吧。','好的。|已切换到录音。'],
    human:['老师，这两分钟我给您讲讲？','好。我把论文打出来了。|你慢慢说，我听着。','真人上线。|这次不笑了。']
  };
  function setFrog(face,text){
    $('frog').src=ART('nw'+face);
    $('frog').className='mascot '+([1,3,4,5,6,7,8].includes(face)?'tall':[10,9,11].includes(face)?'wide':'');
    $('frog').alt='奶娃'+portraitText[face];
    $('frog').dataset.mood=String(face);
    $('say-frog').innerHTML=fmt(text);
    $('poke').firstElementChild.innerHTML=icon('point')+(draftShowing?'收起':'戳我');
    $('poke').setAttribute('aria-pressed',String(draftShowing));
    $('poke').setAttribute('aria-label',draftShowing?'收起没敢发出去的那句话':'戳奶娃，偷看没敢发出去的话');
    const panel=$('poke').closest('.sidekick');
    panel.classList.toggle('draft',draftShowing);
    panel.querySelector('.slip').textContent=draftShowing?'仅自己可见':'奶娃';
  }
  function poke(){
    if(s.screen==='end')return;
    draftShowing=!draftShowing;
    const [face,text]=draftShowing?window.Drafts[s.id]:regularFrog;
    setFrog(face,text);fitText();
    $('live').textContent=(draftShowing?'没敢发出去的话':'奶娃')+'，'+plain(text);
    sound(draftShowing?'wow':'tap');
    if(!opts.still){
      $('frog').animate([{scale:.86,rotate:'-7deg',opacity:.6},{scale:1.045,rotate:'3deg',opacity:1,offset:.46},{scale:1,rotate:'0deg',opacity:1}],{duration:350,easing:'ease-out'});
      $('say-frog').parentElement.animate([{scale:.8,opacity:0},{scale:1.03,opacity:1,offset:.65},{scale:1}],{duration:285});
    }
  }
  function comic(lines, art){
    $('me').src=ART('me'+art[0]);$('he').src=ART('he'+art[1]);
    draftShowing=false;regularFrog=[art[2],lines[2]];
    setFrog(...regularFrog);$('poke').hidden=s.screen==='end';
    ['me','he','frog'].forEach((id,i)=>{
      const el=$('say-'+id);
      if(i!==2)el.innerHTML=fmt(lines[i]);
      el.parentElement.classList.toggle('long',plain(lines[i]).length>[25,43,20][i]);
    });
    $('more-text').textContent=s.screen==='choice'?'AI 原文':'看记录';
    $('scene-title').textContent='第 '+G.day(s)+' 天 · '+G.tales[s.id].title;
    $('live').textContent=$('scene-title').textContent+'。我说，'+plain(lines[0])+'。导师说，'+plain(lines[1])+'。奶娃说，'+plain(lines[2]);
  }
  function playIn(reason){
    const stage=document.querySelector('main');
    stage.classList.remove('enter','respond','arrive','ending');
    if(opts.still || !reason)return;
    void stage.offsetWidth;
    stage.classList.add('enter',reason);
    if(reason==='respond'){
      const delta=G.last(s).delta;
      dingTimers.push(setTimeout(()=>sound(delta[0]<=-8?'fail':'notice'),260));
    }
  }
  function render(reason, diff) {
    dingTimers.forEach(clearTimeout);dingTimers=[];
    document.body.dataset.page=s.screen;
    const ep=G.tales[s.id];
    hud(diff);
    if(s.screen==='choice'){
      comic([ep.me,ep.he,ep.frog],ep.art);choiceScreen(ep);
    }else if(s.screen==='result'){
      const a=ep.choices[G.last(s).index];
      comic([a.line,a.reply,a.aside],a.art);resultScreen(a);
    }else{
      const ending=G.endings[s.end];
      comic(closing[s.end],ending.art);endScreen(ending);
    }
    save();
    playIn(reason);
    fitText();
    if(reason&&window.scrollY>16)window.scrollTo({top:0,behavior:'instant'});
  }
  function fitText(){
    const mobile=matchMedia('(max-width: 740px)').matches;
    for(const bubble of document.querySelectorAll('.balloon')){
      const lettering=bubble.firstElementChild;
      lettering.style.fontSize='';
      const maxH=bubble.parentElement.clientHeight*(mobile?.89:.354);
      const base=parseFloat(getComputedStyle(lettering).fontSize);
      let size=base;
      while((bubble.offsetHeight>maxH||lettering.scrollWidth>bubble.clientWidth-5) && size>Math.max(12,base*.77)){
        size-=.5;
        lettering.style.fontSize=size+'px';
      }
    }
  }
  function modal(kind,title,html,cls=''){
    if(!pop.open)focusFrom=document.activeElement;
    if(kind!=='restore')pendingSave=null;
    menuMode=kind;
    pop.className=cls; $('pop-title').innerHTML=title;$('pop-body').innerHTML=html;
    if(!pop.open)pop.showModal();
    $('pop-body').scrollTop=0;
    const target=pop.querySelector('[data-autofocus]')||pop.querySelector('.x');
    target?.focus({preventScroll:true});
  }
  function closePop(){
    pendingSave=null;menuMode=null;pop.close();
    if(focusFrom?.isConnected)focusFrom.focus({preventScroll:true});
  }
  function btn(action,label,main=false,attrs=''){
    return '<button class="'+(main?'primary':'small-btn')+'" data-go="'+action+'" '+attrs+'>'+label+'</button>';
  }
  function showChat(which=G.day(s)){
    readDay=G.day(s);$('new-msg').hidden=true;save();
    chatPage=Math.max(1,Math.min(which,G.day(s)));
    const row=s.log[chatPage-1], ep=G.tales[row?.id||s.id], a=row&&ep.choices[row.index];
    const msg=(mine,text,img=0)=>'<div class="message '+(mine?'mine':'')+'"><img alt="" class="pfp" src="'+ART((mine?'me':'he')+img)+'"><div class="bubble-msg">'+fmt(text).replaceAll('<br>','\n')+'</div></div>';
    const tabs=Array.from({length:G.day(s)},(_,k)=>'<button class="day-tab'+(chatPage===k+1?' active':'')+'" data-go="day" data-idx="'+(k+1)+'">'+(k+1===G.day(s)?'今天':'第 '+(k+1)+' 天')+'</button>').join('');
    const body='<div class="days">'+tabs+'</div><div class="chat-content"><p class="chat-time">'+ep.title+'　'+ep.time+'</p>'+
      msg(true,plain(ep.me),ep.art[0])+msg(false,ep.raw,ep.art[1])+msg(false,ep.tail,ep.art[1])+
      (a?msg(true,a.line,a.art[0])+msg(false,plain(a.reply),a.art[1])+'<p class="chat-time">奶娃：'+plain(a.aside)+'</p>':'<p class="chat-time">等你回复</p>')+
      '</div><div class="chat-foot">'+(chatPage<G.day(s)?btn('today','回到今天'):s.screen==='choice'?helpButton():'')+btn('close',s.screen==='choice'?'回去回复':'回到漫画',true)+'</div>';
    modal('chat',icon('chat')+' 吴老师',''+body,'chat-modal');
    const tabsEl=pop.querySelector('.days');
    tabsEl.scrollLeft=pop.querySelector('.day-tab.active').offsetLeft-(tabsEl.clientWidth/2-38);
  }
  function showAssist(){
    const quiz=G.tales[s.id].quiz;
    if(s.screen!=='choice' || (!s.aid&&!G.charges(s)))return;
    if(s.aid){
      const won=s.aid.correct;
      modal('assist',icon(won?'ok':'help')+(won?' 奶娃救场成功！':' 奶娃截歪了'),
        '<div class="quiz-result"><img alt="" src="'+ART(won?'nw2':'nw7')+'"><div><b>'+quiz[1]+'</b><p>'+(won?quiz[4]:'你选的是“'+quiz[s.aid.key]+'” 奶娃默默删掉了这张截图。')+'</p></div></div>'+
        effects(s.aid.delta,true)+'<div class="modal-actions">'+btn('close','继续回消息 '+icon('arrow'),true,'data-autofocus')+'</div>');
      return;
    }
    modal('assist',icon('bolt')+' 奶娃救场',
      '<p class="kicker">今天不消耗回合 · 还可救场 '+G.charges(s)+' 次</p><div class="quiz-hero"><img src="'+ART('nw4')+'" alt="奶娃思考中"><h3>'+quiz[0]+'</h3></div>'+
      '<div class="answers">'+G.quizOrder(s).map((key,i)=>'<button data-go="answer" data-idx="'+key+'"><span>'+'ABC'[i]+'</span>'+quiz[key]+'</button>').join('')+'</div>'+
      '<p class="footnote">选一条让奶娃截图。答对后心情 +6，论文 +4%，血压 −12。答错血压 +4，最高到 99。每天限一次。</p>'+
      '<div class="modal-actions">'+btn('chat',icon('eye')+' 再看 AI 原文')+'</div>');
  }
  function guide(){
    modal('guide',icon('book')+' 这研怎么读？',
     '<p>'+intro.join('')+'</p><div class="rules">'+
     names.map((name,i)=>'<div class="guide-line">'+icon(statIcons[i])+'<div><strong>'+name+' '+['≥ 60','达到 100%','低于 100'][i]+'</strong><p>'+['送审要他签字。掉到 0，他就彻底不回你了。','每天选一句回复，14 天内把论文写完。','这是游戏里的压力值。满格就得放下手机休息。'][i]+'</p></div></div>').join('')+'</div>'+
     '<p>点「AI 原文」翻完整对话。戳一下奶娃，偷看你没敢发出去的话。点「奶娃救场」做判断题，一轮有三次机会。选完回复还可撤回一次，整轮共用。</p>'+
     '<p>点「论文进度」看摘要是怎么被你改成铁王八的。点奖杯，在「表情包」里给奶娃配字，存张图留念。</p>'+
     '<p class="footnote">按 A / B / C 或 1 / 2 / 3 选回复，回车进下一天。Esc 关闭弹窗。进度保存在当前浏览器。人物与课题均属虚构，AI 回复均为预写剧情。</p>'+
     '<details class="credits"><summary>制作名单与使用许可</summary>'+
     '<p>创意与创作方向　niukewyw<br>自主开发与测试　GPT-6.3 Astra<br>版本　1.0.0　·　简体中文</p>'+
     '<p>程序代码采用 MIT 许可。可授权的原创内容采用 CC BY 4.0。奶娃形象及第三方内容的权利归各自权利人所有。三款字体使用 SIL OFL 1.1。</p>'+
     '<p><a target="_blank" rel="noreferrer noopener" href="https://github.com/niukewyw/my-advisor-uses-ai">查看源码及完整许可说明 ↗</a></p></details>'+
     '<div class="modal-actions">'+btn('close','懂了，回去读研',true)+'</div>');
  }
  function menu(){
    const toggle=(action,title,on)=>'<button class="setting" data-go="'+action+'" role="switch" aria-checked="'+on+'"><span>'+title+'</span><i></i></button>';
    modal('menu',icon('gear')+' 玩法与设置',
      '<div class="settings">'+toggle('sound','游戏音效',opts.sound)+toggle('motion','减弱动效',opts.still)+toggle('cinema','自动播放新剧情 CG',opts.cinema)+'</div>'+
      '<div class="modal-actions setting-actions">'+btn('guide',icon('help')+' 玩法说明')+btn('backup',icon('save')+' 存档管理')+btn('restart',icon('refresh')+' 重新开始')+'</div>'+
      '<p class="footnote center">'+(transient?'当前浏览器无法自动存档。关闭前请导出一份进度。':'游戏可以离线运行。换设备前可在存档管理中导出进度。')+'</p>');
  }
  function saveSummary(st){
    const label=st.screen==='end'?G.endings[st.end].name:st.screen==='result'?'导师已回复':'等你回复';
    return '<div class="save-summary"><b>第 '+G.day(st)+' 天 · '+label+'</b><span>心情 '+st.stats[0]+'　论文 '+st.stats[1]+'%　血压 '+st.stats[2]+'</span></div>';
  }
  function backup(){
    modal('backup',icon('save')+' 存档管理',
      saveSummary(s)+'<p>已收集 '+archive.size+' 个结局、'+movies.size+' 段 CG。导出后，用另一台设备打开游戏，选择「导入存档」就能接着玩。</p>'+
      '<p class="footnote">文件只记录游戏选择和图鉴，不含设备信息。导入前可先核对进度。</p>'+
      '<input type="file" accept=".json,application/json" id="backup-file" hidden>'+
      '<p class="save-response" id="save-response" role="status"></p>'+
      '<div class="modal-actions">'+btn('menu','返回')+btn('import','导入存档')+btn('export','导出存档',true)+'</div>');
    const input=$('backup-file'),hint=$('save-response');
    input.onchange=async()=>{
      const file=input.files[0];
      if(!file)return;
      input.value='';
      let imported=null;
      try{if(file.size<=window.ResearchBackup.maxBytes)imported=window.ResearchBackup.decode(await file.text());}catch{}
      if(!input.isConnected||menuMode!=='backup')return;
      if(!imported){hint.textContent='读不出这份存档。请选择游戏导出的 JSON 文件，当前进度已保留。';return;}
      const plus=(a,b)=>[...a].filter(k=>!b.has(k)).length;
      pendingSave=imported;
      modal('restore',icon('save')+' 载入这份进度？',
        saveSummary(imported.state)+'<p>将替换当前第 '+G.day(s)+' 天的进度。已有收藏全部保留，另补入 '+plus(imported.endings,archive)+' 个结局、'+plus(imported.movies,movies)+' 段 CG。</p>'+
        '<div class="modal-actions">'+btn('backup','先不导入')+btn('restore','确认载入',true)+'</div>');
    };
  }
  function download(blob,name){
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download=name;
    pop.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function restore(){
    if(!pendingSave||menuMode!=='restore')return;
    s=pendingSave.state;readDay=pendingSave.readDay;
    pendingSave.endings.forEach(k=>archive.add(k));
    pendingSave.movies.forEach(k=>movies.add(k));
    closePop();render('arrive');notice('已接回第 '+G.day(s)+' 天的进度。');
  }
  function review(){
    modal('review',icon('book')+' 本轮回顾',
      '<p class="review-intro">你在一食堂待了 '+G.day(s)+' 天。把导师哄高兴的回复有 '+s.log.filter(x=>x.delta[0]>0).length+' 条，奶娃救场成功 '+G.saved(s)+' 次。</p>'+
      btn('paper',icon('paper')+' 查看我的论文')+
      '<div class="review-log">'+s.log.map((r,i)=>'<button data-go="day" data-idx="'+(i+1)+'"><small>第 '+(i+1)+' 天</small><b>'+G.tales[r.id].title+'</b><span>'+G.tales[r.id].choices[r.index].name+'</span>'+icon('next')+'</button>').join('')+'</div>');
  }
  function showPaper(){
    const draft=window.Thesis.get(s);
    const fileTitle=icon('paper')+' 论文进度 '+draft.pct+'%';
    const caveats=draft.guards.map(str=>'<mark>'+str+'，</mark>').join('');
    modal('paper',fileTitle,
      '<div class="paper-info"><span>'+draft.name+'</span><strong>'+draft.guards.length+' 层防御</strong></div>'+
      '<div class="draft-sheet"><h3>'+draft.title+'</h3><p class="byline">作者　我　｜　指导教师　吴老师（转发）</p>'+
      '<p class="abstract"><b>摘　要　</b>'+draft.intro+draft.methods+'</p><p class="abstract">'+caveats+draft.ending+'</p>'+
      '<div class="annotation">'+draft.aside+'</div></div>'+
      '<div class="mini-nai"><img src="'+ART(draft.guards.length>=4?'nw3':'nw4')+'" alt=""><div><b>'+draft.description+'</b><p>每次加上新的免责条件，摘要就多一段高亮。你的回复会改变这篇论文。</p></div></div>'+
      '<div class="modal-actions">'+btn('savepaper',icon('save')+' 存为图片')+btn('close','回到漫画',true)+'</div>','paper-modal');
  }
  async function savePaper(){
    const button=pop.querySelector('[data-go=savepaper]');
    if(!button || button.disabled)return;
    button.disabled=true;
    try{
      await document.fonts.load('400 42px Brush','学术防御');
      await document.fonts.ready;
      const card=window.ThesisCard(s,window.Thesis.get(s));
      const blob=await new Promise(resolve=>card.toBlob(resolve,'image/png'));
      if(!blob)throw Error('PNG');
      download(blob,'导师又在AI我-第'+G.day(s)+'天-论文.png');
      button.textContent='再次保存';
    }catch{button.textContent='未能保存，重试';}
    finally{button.disabled=false;}
  }


  function book(tab='endings'){
    let list='';
    const titleTabs='<div class="book-tabs">'+[['book','endings','结局 '+archive.size+' / '+Object.keys(G.endings).length],['movies','movies','剧情 CG '+movies.size+' / '+window.ResearchCinema.total],['stickers','stickers','奶娃表情包']].map(([id,key,label])=>'<button data-go="'+id+'" aria-pressed="'+(tab===key)+'" class="'+(tab===key?'current':'')+'">'+label+'</button>').join('')+'</div>';
    if(tab==='endings'){
      const tips={pressure:'血压拉满',cold:'导师破防',turtle:'猛加限定，没写完',late:'未能按时完稿',unsigned:'稿子写完了，他呢？',normal:'平稳送审',machine:'多用几次 AI 反击',evidence:'奶娃三次全中',human:'高心情，低血压'};
      list='<div class="album">'+Object.entries(G.endings).map(([key,e],i)=>{
        const got=archive.has(key);
        return '<button class="album-tile '+(got?(e.win?'won':'lost'):'locked')+'" data-go="showend" data-id="'+key+'" '+(got?'':'disabled')+'><span>NO. '+steps(i+1)+'</span>'+
        (got?'<img src="'+ART('nw'+e.art[2])+'" alt="">':icon('lock'))+'<strong>'+(got?e.name:'？？？')+'</strong><small>'+(got?e.tag:tips[key])+'</small></button>';
      }).join('')+'</div>';
    }else if(tab==='movies'){
      list='<div class="cg-grid">'+window.ResearchCinema.entries().map(([key,e],i)=>{
        const got=movies.has(key);
        return '<button class="still-tile" data-go="playcg" data-id="'+key+'" '+(got?'':'disabled')+'><div>'+
          (got?'<img src="'+ART('cg-'+key)+'" alt="">':icon('lock'))+'</div><strong>'+steps(i+1)+'　'+(got?e.title:e.lock)+'</strong></button>';
      }).join('')+'</div>';
    }else{
      list=window.Stickers.html(portraitText,ART,icon);
    }
    const foot=tab==='stickers'?'':'<div class="modal-actions album-bottom">'+(s.log.length?btn('review',icon('book')+' 本轮回顾'):'')+btn('close','返回游戏',true)+'</div>';
    modal('book',icon('cup')+' 结局图鉴',titleTabs+list+foot,'book-modal');
    if(tab==='stickers'){
      const face=Number($('frog').dataset.mood);
      const text=plain(draftShowing?window.Drafts[s.id][1]:regularFrog[1]);
      window.Stickers.bind(pop,{face,text,portraitText,download,sound});
    }
  }
  function endInfo(id){
    if(!archive.has(id))return;
    const ep=G.endings[id];
    modal('detail',icon('cup')+' '+ep.name,'<p class="end-lead">'+fmt(ep.quote)+'</p><p>'+ep.text+'</p><p class="footnote">'+ep.hint+'</p><div class="modal-actions">'+btn('book',icon('back')+' 返回图鉴')+'</div>');
  }
  function reset(){
    const n=s.run+1;s=G.fresh(n);readDay=0;
    if(pop.open)closePop();
    render('arrive');
  }
  function cinema(key, replay=false){
    const player=window.ResearchCinema;
    if(!player?.has(key))return;
    const fresh=!movies.has(key);
    movies.add(key);save();
    if(!replay && (!fresh || !opts.cinema))return;
    if(pop.open)closePop();
    movie=player.play(key,{ART,sound,still:opts.still, onClose:()=>{
      movie=null;
      if(replay)book('movies');else playIn('arrive');
    }});
  }
  function advance(){
    if(!G.next(s))return;
    let cut;
    if(s.screen==='end'){
      archive.add(s.end);
      cut=G.endings[s.end].win?'success':'failed';
      sound('stamp');
    }else{
      cut=s.id;readDay=0;sound('turn');
    }
    render(s.screen==='end'?'ending':'arrive');
    if(s.end==='turtle'&&!movies.has('turtle'))movies.add('turtle');
    cinema(cut);
  }
  function dispatch(action,idx,id){
    if(movie)return;
    switch(action){
      case 'choose':{
        if(!G.choose(s,idx))return;
        sound('send');
        lastAction=performance.now();
        render('respond',G.last(s).delta);
        break;
      }
      case 'next':if(performance.now()-lastAction>260)advance();break;
      case 'poke':poke();break;
      case 'undo':
        if(G.undo(s)){sound('turn');render('arrive');notice('消息已撤回。本轮的撤回机会用掉了。');}
        break;
      case 'close':closePop();break;
      case 'sound':
        opts.sound=!opts.sound;soundSettings();sound('notice');save();
        if(menuMode==='menu')menu();else notice('音效已'+(opts.sound?'打开':'关闭'));
        break;
      case 'motion':opts.still=!opts.still;soundSettings();save();menu();break;
      case 'cinema':opts.cinema=!opts.cinema;save();menu();break;
      case 'menu':menu();break;
      case 'backup':backup();break;
      case 'export':{
        const text=window.ResearchBackup.encode(s,archive,movies,readDay);
        download(new Blob([text],{type:'application/json'}),'导师又在AI我-第'+G.day(s)+'天-存档.json');
        $('save-response').textContent='已生成存档，请在浏览器下载记录里查收。';
        break;
      }
      case 'import':$('backup-file').click();break;
      case 'restore':restore();break;
      case 'guide':guide();break;
      case 'chat':case 'today':showChat();break;
      case 'day':showChat(idx);break;
      case 'book':book();break;
      case 'movies':book('movies');break;
      case 'stickers':book('stickers');break;
      case 'showend':endInfo(id);break;
      case 'playcg':if(movies.has(id))cinema(id,true);break;
      case 'review':review();break;
      case 'paper':showPaper();break;
      case 'savepaper':savePaper();break;
      case 'assist':showAssist();break;
      case 'answer':
        if(G.answer(s,idx)){
          sound(s.aid.correct?'photo':'fail');hud(s.aid.delta);choiceScreen(G.tales[s.id]);save();showAssist();
        }
        break;
      case 'restart':
        modal('restart','重新开一轮？','<p>本轮会从第 1 天重新开始。已经解锁的结局和 CG 都会保留。</p><div class="modal-actions">'+btn('menu','先不重开')+btn('again','确定重开',true)+'</div>');
        break;
      case 'again':sound('turn');reset();break;
    }
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button[data-go]');
    if(!b||b.disabled)return;
    const {go,idx,id}=b.dataset;
    if(!['choose','next','again','undo','answer','sound','playcg','poke'].includes(go))sound('tap');
    dispatch(go,Number(idx),id);
  });
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.isComposing||movie)return;
    if(pop.open){
      if(menuMode==='chat'&&['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();showChat(chatPage+(e.key==='ArrowLeft'?-1:1));
      }
      return;
    }
    const key=e.key.toLowerCase();
    if(s.screen==='choice'&&['1','2','3','a','b','c'].includes(key)){
      e.preventDefault();dispatch('choose','123abc'.indexOf(key)%3);
    }else if(key==='enter'&&s.screen==='result'&&!e.target.closest('button')){
      e.preventDefault();dispatch('next');
    }
  });
  pop.addEventListener('cancel',e=>{e.preventDefault();closePop();});
  pop.addEventListener('click',e=>{if(e.target===pop)closePop();});
  addInk();
  soundSettings();
  setupStats();
  render('arrive');
  document.fonts.ready.then(fitText);
  window.addEventListener('resize',fitText,{passive:true});
  const preload=()=>{
    const art=G.tales[s.id].choices.flatMap(c=>c.art.map((v,i)=>['me','he','nw'][i]+v));
    new Set(art).forEach(name=>{const img=new Image();img.src=ART(name);});
  };
  if('requestIdleCallback' in window)requestIdleCallback(preload,{timeout:3000});else setTimeout(preload,1500);
})();
