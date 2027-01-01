// Motion comic cutscenes. Camera moves are timed with scene-specific canvas effects and comic SFX.
(function (root) {
  'use strict';
  const scenes={
    chapter:{title:'第三章大迁徙',lock:'第 4 天',mark:'再搬！',at:[.74,.68],sfx:['notice','turn','stamp'],beats:[
      ['23:58　吴老师','“第三章全挪到附录，正文要简洁。”',.81,.23,1.88],
      ['次日 00:23　我','拖过去，重排目录，改完四十七处交叉引用。',.33,.5,1.66],
      ['次日 10:03　吴老师','“你第三章呢？”',.5,.5,1.07]]},
    cow:{title:'师兄的牛插队了',lock:'第 5 天',mark:'哞？',at:[.4,.56],sfx:['tick','moo','stamp'],beats:[
      ['一食堂　午高峰','今天多了一个没带校园卡的样本。',.79,.38,1.82],
      ['一号窗口　新来宾','它咀嚼着我的开题报告。非常从容。',.31,.36,1.96],
      ['导师的 AI　记忆已更新','“已为您合并两个课题组的上下文。”',.5,.5,1.04]]},
    turtle:{title:'论文装甲化',lock:'把壳焊厚一点',mark:'铛！！',at:[.48,.62],sfx:['turn','stamp','wow'],beats:[
      ['实验室　凌晨两点','每收到一条“潜在质疑”，我就往论文上焊一块铁。',.41,.28,1.83],
      ['导师的 AI　施工中','“建议增加一条局限，说明局限性分析仍有局限。”',.65,.5,1.74],
      ['合格证　防御等级 MAX','审稿人确实没能进去。我的结论也没能出来。',.5,.5,1.07]]},
    deadline:{title:'最后一厘米',lock:'走到第 14 天',mark:'等下！',at:[.64,.63],sfx:['tick','tick','stamp'],beats:[
      ['23:56　研究生院系统','截止前四分钟。老师的鼠标终于动了。',.5,.27,1.8],
      ['23:56　我的工位','三年了。我离毕业只差这最后一厘米。',.47,.74,1.76],
      ['23:56　吴老师','“等一下。我再问问 AI。”',.5,.5,1.06]]},
    success:{title:'已送审',lock:'送审成功',mark:'过啦！',at:[.61,.53],sfx:['notice','wow','stamp'],beats:[
      ['研究生院系统','提交成功。文件大小 4.2 MB。',.45,.22,1.75],
      ['一食堂门口　清晨','三年，四十二个终稿。最后还没一张自拍大。',.77,.51,1.7],
      ['奶娃　新消息','“先去吃饭。今天不掐表。”',.5,.5,1.06]]},
    failed:{title:'今晚先到这儿',lock:'本轮遗憾收场',mark:'叮！',at:[.79,.43],sfx:['turn','notice','tap'],beats:[
      ['实验室　夜里','又一封“请查收”的邮件。',.8,.51,1.68],
      ['我的工位','这次递来的，终于不是修改意见。',.56,.56,1.97],
      ['奶娃　未读消息','“纸巾。还有半杯牛奶。今天不许改了。”',.5,.5,1.04]]}
  };
  const limit=(x,lo=0,hi=1)=>Math.max(lo,Math.min(x,hi));
  const PI=Math.PI;
  function sparkle(ctx,x,y,r,alpha){
    if(r<=0)return;
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=alpha;ctx.fillStyle='#fffbe4';ctx.strokeStyle='#3d2822';ctx.lineWidth=1.8;
    ctx.beginPath();ctx.moveTo(0,-r);ctx.quadraticCurveTo(2,-1,r*.77,0);ctx.quadraticCurveTo(2,1,0,r);ctx.quadraticCurveTo(-2,1,-r*.77,0);ctx.quadraticCurveTo(-2,-1,0,-r);ctx.stroke();ctx.fill();ctx.restore();
  }
  // A tumbling page projected from four moving vertices. The rotation changes the projected area.
  function page(ctx,x,y,scale,angle,flip){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
    ctx.fillStyle='#fff7db';ctx.strokeStyle='#251e19';ctx.lineWidth=2.4;
    const f=Math.cos(flip);
    ctx.beginPath();ctx.moveTo(-30*f,-35);ctx.quadraticCurveTo(4,-34,28*f,-41);
    ctx.quadraticCurveTo(37*f,-2,29*f,37);ctx.quadraticCurveTo(-7,27,-33*f,40);ctx.quadraticCurveTo(-26*f,5,-30*f,-35);
    ctx.closePath();ctx.fill();ctx.stroke();
    if(Math.abs(f)>.25){
      for(let i=0;i<5;i++){
        const a=-24+i*9;ctx.beginPath();ctx.moveTo(-16*f,a);
        ctx.quadraticCurveTo(3,a+2,(i===4?5:21)*f,a-2);ctx.stroke();
      }
    }
    ctx.restore();
  }
  function frameFX(ctx,key,time,part,beat){
    ctx.clearRect(0,0,1280,720);
    const t=time/1000;
    if(key==='chapter'||key==='success'){
      const total=key==='chapter'?12:54;
      for(let i=0;i<total;i++){
        const z=((i*17)%23)/23, f=(t*(.24+.14*z)+i*.317)%1;
        if(key==='chapter'){
          const x=1500-(1750*f),y=10+((i*113)%720)+75*Math.sin(t*3+i)+60*f*f;
          if(y>200 && y<490 && x>210 && x<1000)continue;
          page(ctx,x,y,.31+z*.75,t*(1.67+z)+i*5,t*(3.5+z)+i);
        }else{
          const x=(i*153.7)%1245+42*Math.sin(i+2.7*t),y=820*(f*.58+f*f*.42)-50;
          ctx.save();ctx.translate(x,y);ctx.rotate(i+t*(4+z));
          ctx.fillStyle=['#ff545b','#4abce6','#fcee5d','#fffce2'][i%4];
          ctx.strokeStyle='#372417';ctx.lineWidth=1;
          const w=(4+z*10)*Math.cos(i+t*6);
          ctx.fillRect(-4,-3,w,11);ctx.strokeRect(-4,-3,w,11);ctx.restore();
        }
      }
    }else if(key==='turtle'){
      for(let i=0;i<37;i++){
        const a=i*2.381, q=(t*1.85+i/27)%1;
        const r=q*(70+(i*23)%150);
        const x=720+Math.cos(a)*r, y=327+Math.sin(a)*r+q*q*135;
        ctx.strokeStyle=i%2?'#fef15b':'#fff1c4';ctx.lineWidth=4*(1-q);
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*10,y+Math.sin(a)*11+q*9);ctx.stroke();
      }
      const r=34+Math.sin(t*39)*9;
      sparkle(ctx,720,327,r,.95);
    }else if(key==='deadline'){
      if(part===0){
        ctx.save();ctx.translate(646,164);ctx.rotate(t*1.76-3.1);ctx.lineWidth=4;ctx.strokeStyle='#de3b26';
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-105);ctx.stroke();ctx.restore();
      }else{
        sparkle(ctx,581,496,26+Math.sin(t*8)*10,.9);
      }
    }else if(key==='cow'){
      for(let i=0;i<19;i++){
        const f=(t*.91+i*.33)%1;
        ctx.save();ctx.translate(770-i*3.1+f*(30-i*10),590-540*f+650*f*f);ctx.rotate(t*6+i);
        ctx.fillStyle='#fffdf3';ctx.strokeStyle='#38271c';ctx.lineWidth=1.5;
        ctx.beginPath();ctx.ellipse(0,0,6,3,0,0,2*PI);ctx.fill();ctx.stroke();ctx.restore();
      }
      for(let i=0;i<4;i++)sparkle(ctx,418+i*47,76+Math.sin(i)*90,12*Math.max(0,Math.sin(t*5+i)),1);
    }else{
      for(let i=0;i<9;i++)sparkle(ctx,630+i*76,20+(i*83)%160,6*Math.max(0,Math.sin(t*2+i*6.8)),.85);
      for(let i=0;i<3;i++){
        const f=(t*.43+i/3)%1;ctx.save();ctx.globalAlpha=.58*(1-f);
        ctx.lineWidth=4+15*f;ctx.lineCap='round';ctx.strokeStyle='#f4fbff';
        ctx.beginPath();ctx.moveTo(1088+Math.sin(7*f)*19,474-f*115);ctx.quadraticCurveTo(1093+Math.cos(f*7)*35,450-f*113,1070+Math.cos(f*10)*25,435-117*f);ctx.stroke();ctx.restore();
      }
    }
    const impact = part===2?1-limit(beat*3.5):0;
    if(impact>0){
      ctx.save();ctx.translate(640,360);ctx.globalAlpha=impact*.82;
      for(let i=0;i<64;i++){
        ctx.rotate(PI/32);ctx.beginPath();
        ctx.moveTo(-10,780);ctx.lineTo(0,210+(i*37%109)+180*(1-impact));ctx.lineTo(12,781);
        ctx.fillStyle=i%3?'#fffce9':'#1b1513';ctx.fill();
      }
      ctx.restore();
    }
  }
  function play(key,{ART,sound,still,onClose}){
    const entry=scenes[key];
    const d=document.createElement('dialog');
    d.className='cinema'; d.setAttribute('aria-label','剧情 CG · '+entry.title);
    d.innerHTML='<div class="movie"><div class="viewer"><div class="lens"><img class="cel" alt="'+entry.title+'" draggable="false"><canvas width="1280" height="720"></canvas></div><div class="impact"></div><div class="movie-head"><b></b><button class="skip" type="button">跳过 »</button></div></div>'+
       '<div class="movie-foot"><div class="timing"><i></i><i></i><i></i></div><div class="captions" aria-live="polite"><b></b><p></p></div>'+
       '<div class="movie-actions"><button class="pause" type="button">暂停</button><button class="forward" type="button">下一格 ›</button></div></div></div>';
    document.body.appendChild(d);
    const $=q=>d.querySelector(q),lens=$('.lens'), caption=$('.captions'),holder=$('.impact'),button=$('.pause'), img=$('img');
    const bars=[...d.querySelectorAll('.timing i')];
    const ctx=$('canvas').getContext('2d');
    const lengths=entry.beats.map((b,i)=>Math.max(i===2?3050:2270,b[1].length*111));
    let paused=still, time=0, segment=-1, shown=0, prior=performance.now(), raf=0, closed=false;
    $('.movie-head b').textContent=entry.title;
    button.hidden=still;
    holder.textContent=entry.mark;
    holder.style.left=(entry.at[0]*100)+'%';holder.style.top=(entry.at[1]*100)+'%';
    img.src=ART('cg-'+key);
    function close(){
      if(closed)return;closed=true;cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange',visibility);
      d.close();d.remove();onClose();
    }
    function paint(){
      const b=entry.beats[shown], f=limit(time/lengths[shown]);
      if(shown!==segment){
        segment=shown;
        if(!still)sound(entry.sfx[shown]);
        caption.querySelector('b').textContent=b[0];
        caption.querySelector('p').textContent=b[1];
        $('.forward').textContent=shown===2?'继续 ›':'下一格 ›';
        if(!still)caption.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:210});
        holder.hidden=shown!==2||still;
        if(shown===2&&!still)holder.animate([{opacity:0,transform:'translate(-50%,-50%) rotate(-16deg) scale(2)'},{opacity:1,transform:'translate(-50%,-50%) rotate(-9deg) scale(.83)',offset:.16},{opacity:1,transform:'translate(-50%,-50%) rotate(-10deg) scale(1)',offset:.27},{opacity:1,offset:.66},{opacity:0}],{duration:1550,fill:'both'});
      }
      bars.forEach((el,i)=>el.style.setProperty('--progress',(i<shown?100:i===shown?(still?100:f*100):0)+'%'));
      if(still)return;
      const zoom=b[4]+(shown===2?-.06*f:(1-f)*.12);
      const dx=limit(.5-b[2]*zoom,1-zoom,0)*100, dy=limit(.5-b[3]*zoom,1-zoom,0)*100;
      const kick=shown===2?Math.exp(-f*25)*.8*Math.sin(time*.081):0;
      lens.style.transform='translate('+(dx+kick)+'%,'+(dy-kick*.66)+'%) scale('+zoom+')';
      if(ctx)frameFX(ctx,key,lengths.slice(0,shown).reduce((n,v)=>n+v,0)+time,shown,f);
    }
    function loop(now){
      if(closed||paused)return;
      const dt=Math.min(85,Math.max(0,now-prior));
      prior=now;time+=dt;
      if(time>=lengths[shown]){
        if(shown===2){close();return;}
        shown++;time=0;
      }
      paint();
      raf=requestAnimationFrame(loop);
    }
    function nav(dir){
      if(shown===2&&dir===1){close();return;}
      shown=Math.max(0,shown+dir);time=0;paint();
    }
    function pause(){
      if(still||closed)return;
      paused=!paused;
      button.textContent=paused?'播放':'暂停';
      if(paused){cancelAnimationFrame(raf);d.getAnimations({subtree:true}).forEach(a=>a.pause());}
      else {d.getAnimations({subtree:true}).forEach(a=>{if(a.playState==='paused')a.play()});prior=performance.now();raf=requestAnimationFrame(loop);}
    }
    function visibility(){if(document.hidden&&!paused)pause();}
    document.addEventListener('visibilitychange',visibility);
    $('.skip').onclick=close;
    $('.forward').onclick=()=>nav(1);button.onclick=pause;
    $('.viewer').onclick=e=>{if(!e.target.closest('button'))nav(1)};
    d.addEventListener('cancel',e=>{e.preventDefault();close()});
    d.addEventListener('keydown',e=>{
      if(e.repeat)return;
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();nav(e.key==='ArrowRight'?1:-1)}
      if(e.key===' '){e.preventDefault();still?nav(1):pause()}
    });
    d.showModal();
    $('.forward').focus({preventScroll:true});
    paint();
    if(!paused)raf=requestAnimationFrame(loop);
    return {close};
  }
  root.ResearchCinema={has:k=>Object.hasOwn(scenes,k),total:Object.keys(scenes).length,entries:()=>Object.entries(scenes),play};
})(window);
