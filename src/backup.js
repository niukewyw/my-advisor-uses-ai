/* A portable archive only contains game decisions and collection IDs. */
(function(root){
  'use strict';
  const G=root.ResearchGame;
  const id='wu-thesis-comic/save-v1';
  const maxBytes=32768;
  function encode(state,archive,movies,readDay){
    return JSON.stringify({game:id,state:G.pack(state),endings:[...archive],movies:[...movies],read:readDay===G.day(state)});
  }
  function decode(text){
    if(typeof text!=='string'||text.length>maxBytes)return null;
    try{
      const d=JSON.parse(text.replace(/^\uFEFF/,''));
      if(d?.game!==id||!d.state||typeof d.read!=='boolean')return null;
      if(!Array.isArray(d.endings)||!Array.isArray(d.movies)||d.state.run>10000000)return null;
      if(d.endings.some(k=>typeof k!=='string'||!Object.hasOwn(G.endings,k)))return null;
      if(d.movies.some(k=>typeof k!=='string'||!root.ResearchCinema.has(k)))return null;
      const state=G.unpack(d.state);
      if(!state)return null;
      const canonical=G.pack(state);
      if(!Object.keys(canonical).every(k=>JSON.stringify(canonical[k])===JSON.stringify(d.state[k])))return null;
      const endings=new Set(d.endings),movies=new Set(d.movies);
      if(state.screen==='end')endings.add(state.end);
      return {state,endings,movies,readDay:d.read?G.day(state):0};
    }catch{return null}
  }
  root.ResearchBackup={encode,decode,maxBytes};
})(typeof window==='undefined'?globalThis:window);
