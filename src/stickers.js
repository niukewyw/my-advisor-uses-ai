/* The meme maker renders the local game cutouts in the browser.
   Captions never go into a save file, into HTML, or over the network. */
(function(root){
  'use strict';
  const jokes=[
    ['好消息，明天还开组会','收到老师，已经在笑了'],
    ['这句我没说过','别问它了，问我！'],
    ['辛苦老师转发了','收到，马上改回去'],
    ['导师和 AI 达成一致','已读乱回，学术版'],
    ['那我读的是谁的研','它俩先统一一下？'],
    ['我也想当个附件','毕业这事再议'],
    ['你第三章呢？','创新点在文件名里'],
    ['忘关上下文了','我又堵住了一个结论'],
    ['建议您也看一眼','这周主要在写周报'],
    ['已让 AI 劝过 AI 了','这条建议上周删的'],
    ['谁在替我提需求','老师，牛是隔壁组的'],
    ['好的老师，已破防','改完了，天也亮了']
  ];
  function html(names,art,icon){
    return '<div class="sticker-maker"><div class="sticker-frame"><img id="sticker-view" alt="奶娃表情预览"></div>'+
      '<div class="sticker-grid" role="group" aria-label="给奶娃换个表情">'+names.map((name,i)=>
        '<button type="button" data-face="'+i+'" title="'+name+'" aria-label="'+name+'"><img src="'+art('nw'+i)+'" draggable="false" alt=""></button>').join('')+'</div></div>'+
      '<div class="sticker-line"><input aria-label="奶娃配字" id="sticker-caption" spellcheck="false" maxlength="32" autocomplete="off" placeholder="自己配一句，留空可存无字版"><button id="joke">'+icon('refresh')+' 换句吐槽</button></div>'+
      '<div class="modal-actions sticker-actions"><button id="use-quote" class="small-btn">'+icon('chat')+' 用漫画原话</button><button id="save-sticker" class="primary">'+icon('save')+' 保存表情包</button></div>'+
      '<p class="footnote center" id="sticker-hint" role="status">可以改字或清空。图片在本机生成，手机也能长按预览图保存。</p>';
  }
  function bind(dialog,{face,text,portraitText,download,sound}){
    const find=q=>dialog.querySelector(q);
    const faces=[...dialog.querySelectorAll('[data-face]')];
    const view=find('#sticker-view'),input=find('#sticker-caption'),save=find('#save-sticker'),hint=find('#sticker-hint');
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=600;
    const ctx=canvas.getContext('2d'),hintText=hint.textContent;
    let chosen=face, index=0, generation=0, automatic=false;
    const segmenter=root.Intl?.Segmenter?new Intl.Segmenter('zh',{granularity:'grapheme'}):null;
    // Prefer similarly long lines. Keep punctuation attached to the preceding character.
    function breakLines(str){
      const units=segmenter?Array.from(segmenter.segment(str),s=>s.segment):Array.from(str);
      if(!units.length)return [];
      if(ctx.measureText(str).width<=735)return [str];
      let best=Infinity, result;
      for(let i=1;i<units.length;i++){
        const a=units.slice(0,i).join('').trimEnd(),b=units.slice(i).join('').trimStart();
        const diff=Math.abs(ctx.measureText(a).width-ctx.measureText(b).width)+
          (/^[，。！？、；：）”！,.!?]/.test(b)||/[（“]$/.test(a)?180:0)+
          (/\w$/.test(a)&&/^\w/.test(b)?40:0)-
          (/[，。！？；：,.!?”]$/.test(a)?195:0);
        if(diff<best){best=diff;result=[a,b]}
      }
      return result||[str];
    }
    async function paint(){
      const job=++generation, image=faces[chosen].firstElementChild, words=input.value.trim();
      save.disabled=true;
      hint.textContent=hintText;
      faces.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chosen)));
      try{
        if(image.decode)await image.decode();
        await document.fonts.ready;
        if(job!==generation||!view.isConnected)return;
        ctx.fillStyle='white';ctx.fillRect(0,0,600,600);
        let px=72;
        const setFont=()=>{ctx.font='920 '+px+'px Han, "Microsoft YaHei", sans-serif'};
        setFont();
        const lines=breakLines(words);
        while(lines.some(line=>ctx.measureText(line).width>554)&&px>26){px-=2;setFont()}
        const lh=px*1.12;
        const size=lines.length?Math.min(564,577-lh*lines.length):590;
        ctx.drawImage(image,(600-size)/2,4,size,size);
        ctx.fillStyle='#150f0b';ctx.textAlign='center';ctx.textBaseline='middle';
        lines.forEach((line,i)=>ctx.fillText(line,300,587-(lines.length-i-.5)*lh,562));
        view.src=canvas.toDataURL('image/png');
        view.alt='奶娃'+portraitText[chosen]+(words?'，'+words:'');
        save.disabled=false;
      }catch{
        if(job===generation)hint.textContent='当前浏览器未能生成图片。可用单文件版重新打开游戏。';
      }
    }
    function update(i,line){
      chosen=i;input.value=line;
      paint();sound('tap');
      if(!document.documentElement.classList.contains('still'))view.animate([{scale:.91,rotate:'-3deg'},{scale:1.02,offset:.6},{scale:1}],{duration:230});
    }
    faces.forEach((el,i)=>el.onclick=()=>{
      index=0;
      update(i,automatic?jokes[i][0]:input.value);
    });
    input.value=text;
    input.addEventListener('input',()=>{automatic=false;paint()});
    find('#joke').onclick=()=>{
      const lines=jokes[chosen];
      index=automatic?(index+1)%lines.length:0;
      if(lines[index]===input.value)index=(index+1)%lines.length;
      automatic=true;update(chosen,lines[index]);
    };
    find('#use-quote').onclick=()=>{automatic=false;update(face,text)};
    save.onclick=()=>{
      const filename='奶娃-'+portraitText[chosen]+'.png';
      sound('photo');
      canvas.toBlob(blob=>{
        if(!blob){hint.textContent='可以长按预览图或右键另存为。';return;}
        download(blob,filename);
        hint.textContent='已生成 600 × 600 的 PNG，配字只在这张图里。';
      },'image/png');
    };
    paint();
  }
  root.Stickers={html,bind};
})(window);
