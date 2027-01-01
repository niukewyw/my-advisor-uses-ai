(function (root) {
  'use strict';
  const strokes = {
    chat:'<path d="M11 14h20a7 7 0 0 1 7 7v3c0 4-2 6-6 7l1 6-8-5H16a6 6 0 0 1-5-7Z" fill="#68d8ae"/><path d="M10 4h13a8 8 0 0 1 8 8v5a8 8 0 0 1-8 8h-9L6 31l1-7a8 8 0 0 1-5-7v-5a8 8 0 0 1 8-8Z" fill="#fff"/><path d="M10 14h.5m6 0h.5m6 0h.5" stroke-width="4"/>',
    cup:'<path d="M10 8H3c0 10 4 13 11 13M30 8h7c0 10-4 13-11 13" fill="#ffdd46"/><path d="M18 24v5l-5 3v3h14v-3l-5-3v-5" fill="#f5a62a"/><path d="M9 5h22c0 10-3 21-11 21S9 15 9 5Z" fill="#ffd53e"/><path d="m20 9 2.2 4.4 4.8.6-3.5 3.4.8 4.6-4.3-2.3-4.3 2.3.8-4.6L13 14l4.8-.6Z" stroke="none" fill="#ff9c22"/><path d="M13 9l1 5" stroke="white"/><path d="M11 33h18v4H11z" fill="#cb7843"/>',
    sound:'<path d="M4 15h7l10-9v28l-10-9H4Z" fill="currentColor"/><path d="M26 13q7 7 0 14m5-20q13 13 0 26" stroke-width="3.5"/>',
    mute:'<path d="M4 15h7l10-9v28l-10-9H4Z" fill="currentColor"/><path d="m27 15 10 10m0-10L27 25" stroke-width="3.6"/>',
    gear:'<path d="m16 3 8-.1 1.3 4.6 3 1.4 4.5-1.5 4.1 6.6-3.4 3.5v5l3.4 3.5-4.1 6.6-4.5-1.5-3 1.4L24 37h-8l-1.3-4.5-3-1.4-4.5 1.5L3 26l3.5-3.5v-5L3 14l4.2-6.6 4.5 1.5 3-1.4Z" fill="currentColor"/><circle cx="20" cy="20" r="6" fill="white" stroke="none"/>',
    heart:'<path d="M20 36C16 32 2 23 2 14 2 5 13 1 20 11 27 1 38 5 38 14 38 23 24 33 20 36Z" fill="#ff5c62"/><path d="M8 15q0-4 4-4" stroke="#fff9df" stroke-width="3.5"/><path d="M12 26q7 8 8 8l5-5q-4 1-13-3Z" fill="#e7374e" stroke="none"/>',
    paper:'<g transform="rotate(8 20 20)"><path d="M4 8h25v29H4Z" fill="#4d9bff"/><path d="M10 3h17l8 8v22H10Z" fill="#99d8ff"/><path d="M26 3v9h9" fill="#fff"/><path d="M16 16h13m-13 6h13m-13 6h7" stroke-width="2.8"/></g>',
    pressure:'<path d="M13 36c-6-2-12-10-8-20q3 3 6 3C9 11 19 8 19 2c4 2 11 10 9 17l6-7c5 8 4 21-7 24Z" fill="#ff9243"/><path d="M16 37c-4-4-4-8 1-14l2 3q4-3 3-8 13 11 2 19Z" fill="#ffdf34" stroke-width="2"/>',
    cal:'<rect x="3" y="6" width="34" height="31" rx="4" fill="#fffdf0"/><path d="M3 14V9q0-3 4-3h26q4 0 4 3v6H3" fill="#ff6254"/><path d="M12 3v6m16-6v6" stroke-width="3.6"/><path d="M10 22h2m7 0h2m7 0h2m-20 7h2m7 0h2" stroke-width="3.2"/><path d="m26 28 2 2 4-5" stroke="#f44f39" stroke-width="2.5"/>',
    spark:'<path d="m15 5 4 12 11 4-11 4-4 12-4-12-10-4 10-4ZM31 1l2 6 6 2-6 2-2 7-2-7-6-2 6-2Z" fill="currentColor" stroke-width="1.8"/>',
    next:'<path d="m14 8 12 12-12 12" stroke-width="4.5"/>',
    arrow:'<path d="M4 20h31m-12-12 12 12-12 12" stroke-width="4"/>',
    go:'<path d="m7 32 25-25M12 7h20v20" stroke-width="4"/>',
    refresh:'<path d="M6 16a15 15 0 1 1 1 12M4 5v12h12" stroke-width="3.7"/>',
    back:'<path d="m16 6-12 12 12 12M4 18h18q12 0 12 16" stroke-width="3.8"/>',
    save:'<path d="M5 3h22l8 8v25H5Z" fill="#fffaf2"/><path d="M12 3v11h15V3m-16 33V21h18v15m-6-29v3"/>',
    ok:'<circle cx="20" cy="20" r="16"/><path d="m12 20 6 6L29 14" stroke-width="3.6"/>',
    help:'<circle cx="20" cy="20" r="17"/><path d="M14 15c0-8 13-8 13 0 0 5-7 4-7 9m0 5v.5" stroke-width="3.8"/>',
    x:'<path d="m8 8 24 24m0-24L8 32" stroke-width="4.7"/>',
    lock:'<path d="M11 19v-7a9 9 0 0 1 18 0v7"/><rect x="6" y="17" width="28" height="20" rx="4" fill="#e9ded1"/><path d="M20 24v6" stroke-width="4"/>',
    bolt:'<path d="M19 2h15L23 16l12-1L7 39l8-17H5Z" fill="#ffda19"/>',
    book:'<path d="M3 6q10-2 17 4 7-6 17-4v27q-10-2-17 3-7-5-17-3z" fill="#fff"/><path d="M20 10v26M8 14l6 1m-6 6 6 1m12-7 6-1m-6 8 6-1"/>',
    clock:'<circle cx="20" cy="20" r="16" fill="#fff"/><path d="M20 10v11l7 4" stroke-width="3"/>',
    eye:'<path d="M3 20Q20-4 37 20 20 44 3 20Z" fill="#fff"/><circle cx="20" cy="20" r="6" fill="currentColor"/>',
    check:'<path d="m5 20 10 10L35 9" stroke-width="4"/>',
    send:'<path d="M3 18 37 4l-9 32-9-11-8 7 2-10Z" fill="#fff"/><path d="M14 22 34 7"/>'
  };
  strokes.point='<path d="M34 16 28 9c-4-4-6-1-5 3l-7-1c-5-1-6 1-5 5L5 17c-5 1-5 8 0 8l12-.5-2 2c-4 3 0 8 5 6l9-4h5Z" fill="#ffdf52"/><path d="m11 16 6-1m-1-4v4m7-3v3m9 0h6v15h-6z" fill="white"/>';
  strokes.calendar=strokes.cal;
  const svg = (d, cls='') => '<svg class="ink '+cls+'" viewBox="0 0 40 40" aria-hidden="true" focusable="false" stroke="currentColor" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round" fill="none">'+d+'</svg>';
  const icon = (name,cls) => svg(strokes[name]||'', cls);
  function addInk() {
    document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
    document.querySelectorAll('.balloon').forEach((el,i)=>{
      el.insertAdjacentHTML('beforeend','<svg class="tail" aria-hidden="true" viewBox="0 0 50 31" preserveAspectRatio="none"><path d="'+(i===1?'M4 0Q9 18 43 26Q28 16 28 0':'M18 0Q21 14 5 26Q36 19 42 0')+'" stroke="#171717" fill="#fffef9" stroke-linecap="round" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>');
    });
    let rays = '';
    for(let i=0;i<40;i++){
      const a=i*9+(i%3)*2, length=76-(i*17%45);
      rays += '<path transform="rotate('+a+')" fill="'+(i%5===0?'#27191b':i%2===0?'#fff4e8':'#f53858')+'" d="M-3 -155 L0 -'+length+' L'+(4+i%7)+' -155Z"/>';
    }
    document.querySelector('.burst').innerHTML='<svg aria-hidden="true" viewBox="-65 -98 130 168" preserveAspectRatio="none">'+rays+'</svg>';
    document.querySelector('.asides').innerHTML='<svg viewBox="0 0 300 340" aria-hidden="true" fill="none" preserveAspectRatio="none" stroke="#151313" stroke-linejoin="round" stroke-linecap="round"><path d="m59 155-23-19 10-5zm12-9-17-32 14 1zM51 169l-25-5-1 11Z" fill="#ffdf2d" stroke-width="3"/><path d="M260 124q0 20 14 21-14 1-14 22-3-20-16-21 16-5 16-22ZM39 239q-1 14 11 18-9 0-12 17 0-15-10-17 11-2 11-18Z" stroke-width="2.6" fill="#fff"/><path d="M268 204q12 5 5 13t5 12-1 14" stroke-width="4"/></svg>';
    document.querySelector('.margin-sketch').innerHTML='<svg aria-hidden="true" viewBox="0 0 1420 940" preserveAspectRatio="none" stroke="#bd9758" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M57 293q1 32-23 38 21-2 25 32 0-29 21-32-20 1-23-38ZM35 363v19m-9-8h19M1372 586l13 38 26-3-22 18 4 24-21-19-22 10 15-21-15-20 22 8ZM11 728l40-8-12 21 33-5-58 70 20-48H8Zm1364-480q24 7 11 30t17 20q18-10 8-23-9-12-28 11t8 46"/></svg>';
  }
  root.ResearchInk={icon,addInk};
})(window);
