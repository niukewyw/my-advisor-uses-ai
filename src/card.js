// Render a high-resolution local souvenir. The canvas uses text and original UI graphics only.
(function (root) {
  'use strict';
  function card(s,draft) {
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    const W=1080,margin=95,maxWidth=W-2*margin;
    const font=(size,weight=630,family='Han')=>weight+' '+size+'px '+family+', "Microsoft YaHei", sans-serif';
    function rows(text,size=36){
      ctx.font=font(size);
      let part='',run=[];
      for(const c of text){
        if(ctx.measureText(part+c).width>maxWidth && !'。，、”）！？：'.includes(c) && part.length){run.push(part);part='';}
        part+=c;
      }
      if(part)run.push(part);
      return run;
    }
    const lead=rows('摘　要　'+draft.intro+draft.methods);
    const guards=rows(draft.guards.length?draft.guards.join('，')+'，':'');
    const result=rows(draft.ending);
    const H=392+64*(lead.length+guards.length+result.length)+510;
    canvas.width=W; canvas.height=H;
    const ink='#1e1b18';
    const fill=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
    const text=(words,x,y,size,weight=630,color=ink,align='left',family='Han',w=W)=>{
      ctx.font=font(size,weight,family);ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(words,x,y,w);
    };
    const line=(x,y,x2,y2,width=4,col=ink)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.lineWidth=width;ctx.strokeStyle=col;ctx.stroke();};
    fill('#ffe399',0,0,W,H);
    for(let i=0;i<W;i+=22)for(let j=1;j<H;j+=22){ctx.beginPath();ctx.arc(i,j,3,0,2*Math.PI);ctx.fillStyle='#f5bf45';ctx.fill()}
    fill(ink,36,39,W-57,H-60);fill('#fffef7',28,28,W-58,H-58);
    fill('#ffd448',28,28,W-58,110);ctx.lineWidth=7;ctx.strokeStyle=ink;ctx.strokeRect(28,28,W-58,H-58);
    line(28,138,W-30,138,6);
    text('导师又在 AI 我！',70,106,57,850);
    text('第 '+root.ResearchGame.day(s)+' 天  /  研三存档',W-70,98,31,810,ink,'right');
    text(draft.title,W/2,245,56,920,ink,'center','Han',920);
    text('作者　我　　  指导教师　吴老师（转发）',W/2,309,31,600,'#655c4f','center');
    line(margin,355,W-margin,355,3);
    let cursor=426;
    for(const group of [lead,guards,result]){
      for(const row of group){
        ctx.font=font(36);
        if(group===guards)fill('#ffda61',margin-3,cursor-32,ctx.measureText(row).width+7,42);
        text(row,margin,cursor,36);
        cursor+=64;
      }
      if(group===lead)cursor+=16;
    }
    line(margin,cursor-8,W-margin,cursor-8,2,'#baa981');
    text('批注',margin,cursor+64,34,900,'#bd2b23');
    text(draft.aside,margin,cursor+126,42,400,'#bd2b23','left','Brush',maxWidth);
    ctx.save();ctx.translate(W-226,cursor+272);ctx.rotate(-.2);
    ctx.strokeStyle='#c13329';ctx.lineWidth=7;ctx.strokeRect(-134,-64,268,130);ctx.lineWidth=2.5;ctx.strokeRect(-124,-54,248,110);
    text(draft.guards.length>=4?'铁王八':'第 '+draft.guards.length+' 层',0,3,54,400,'#bc3026','center','Brush');
    text('学 术 防 御',0,39,26,800,'#bc3026','center');
    ctx.restore();
    text('论文 '+s.stats[1]+'%　 心情 '+s.stats[0]+'　 血压 '+s.stats[2],margin,cursor+265,34,840);
    text(s.screen==='end'?'结局 · '+root.ResearchGame.endings[s.end].name:draft.description,margin,cursor+333,40,900,ink,'left','Han',600);
    text('本页为游戏里的虚构论文',W/2,H-73,23,550,'#877a64','center');
    return canvas;
  }
  root.ThesisCard=card;
})(window);
