(function (root) {
  'use strict';
  const { tales, endings } = root.ResearchStory;
  const MAX_DAYS = 14, START = [55, 28, 36], HELP_MAX = 3;
  const clamp = (n, max = 100) => Math.min(max, Math.max(0, n));
  const change = (stats, delta, cap = 100) => stats.map((n, i) => clamp(n + delta[i], i === 2 ? cap : 100));
  const diff = (before, after) => before.map((n, i) => after[i] - n);
  const route = row => tales[row.id].choices[row.index].route;
  const count = (s, tag) => s.log.filter(row => route(row) === tag).length;
  const saved = s => s.log.filter(row => row.aid && row.aid.correct).length;
  const used = s => s.log.filter(row => row.aid).length + Number(!!s.aid);
  const charges = s => HELP_MAX - used(s);
  const replied = s => s.screen !== 'choice';
  const day = s => s.log.length + (replied(s) ? 0 : 1);
  const last = s => s.log[s.log.length - 1];

  // Each branch is derived only from completed choices. Reloading never rerolls the scene or the quiz.
  function nextId(s) {
    const turn = s.log.length + 1;
    const kind = i => s.log[i - 1] && route(s.log[i - 1]);
    const r = s.run % 3;
    switch (turn) {
      case 1: return 'logic';
      case 2: return ({shell:'retreat',direct:'scope',ai:'mirror'})[kind(1)];
      case 3: return 'shell';
      case 4: return 'chapter';
      case 5: return 'cow';
      case 6: return ['meeting','weekly','boss'][r];
      case 7: return (kind(5)==='direct' || kind(5)==='ai') && r!==1 ? 'cowback' : r===1 ? 'field' : 'variable';
      case 8: return ['negative','cite','negative'][r];
      case 9: return kind(4)==='direct' || (kind(4)==='paper' && r===0) ? 'appendix' : 'aiTaste';
      case 10: return r===0 && kind(1)!=='ai' ? 'cite' : count(s,'ai')>=2 || r===1 ? 'rebuttal' : 'pdf';
      case 11: return kind(3)==='shell' || count(s,'shell')>=2 ? 'turtle' : 'owner';
      case 12: return 'prompt';
      case 13: return 'form';
      case 14: return 'deadline';
      default: throw new Error('已经到截止日了');
    }
  }
  function endingFor(s) {
    const [mood, paper, pressure] = s.stats;
    if (pressure >= 100) return 'pressure';
    if (mood <= 0) return 'cold';
    if (s.log.length < MAX_DAYS) return null;
    if (paper < 100) return count(s, 'shell') >= 4 ? 'turtle' : 'late';
    if (mood < 60) return 'unsigned';
    if (mood >= 85 && pressure <= 45) return 'human';
    if (count(s,'ai') >= 3) return 'machine';
    if (saved(s) === HELP_MAX) return 'evidence';
    return 'normal';
  }
  function fresh(run = 0) {
    return { run, log: [], stats: START.slice(), screen: 'choice', aid: null, undone:false, id: 'logic', end: null };
  }
  function quizOrder(s) {
    const orders=[[1,3,2],[3,1,2],[2,3,1],[2,1,3],[1,2,3],[3,2,1]];
    const num = (day(s)*7 + s.run*11 + s.id.charCodeAt(0) + s.id.length*7) % orders.length;
    return orders[num];
  }
  function answer(s, key) {
    if (s.screen !== 'choice' || s.aid || charges(s)<=0 || ![1,2,3].includes(key)) return false;
    const correct = key===1;
    const before = s.stats;
    s.stats = change(before, correct ? [6,4,-12] : [0,0,4], 99);
    s.aid = { key, correct, delta: diff(before,s.stats) };
    return true;
  }
  function choose(s, index) {
    if (s.screen !== 'choice' || ![0,1,2].includes(index)) return false;
    const item = tales[s.id].choices[index];
    const after = change(s.stats, item.change);
    s.log.push({id:s.id, before:s.stats, after, index, aid:s.aid, delta:diff(s.stats,after)});
    s.stats = after;
    s.aid = null;
    s.screen = 'result';
    s.end = endingFor(s);
    return true;
  }
  function undo(s) {
    if (s.screen!=='result' || s.undone) return false;
    const row = s.log.pop();
    s.undone = true;
    s.stats = row.before;
    s.aid = row.aid;
    s.screen = 'choice';
    s.end = null;
    return true;
  }
  function next(s) {
    if (s.screen !== 'result') return false;
    if (s.end) s.screen = 'end';
    else { s.id = nextId(s); s.screen = 'choice'; }
    return true;
  }
  // Save the player's actions only. Replaying reconstructs scores instead of trusting arbitrary values from storage.
  function pack(s) {
    return { v:1, run:s.run, log:s.log.map(r=>[r.index,r.aid?.key || 0]), a:s.aid?.key||0, u:s.undone, screen:s.screen };
  }
  function unpack(obj) {
    if (!obj || obj.v!==1 || !Number.isSafeInteger(obj.run) || obj.run < 0 || !Array.isArray(obj.log) || obj.log.length>MAX_DAYS) return null;
    const s=fresh(obj.run);
    for (const row of obj.log) {
      if (!Array.isArray(row) || row.length!==2) return null;
      if (s.screen==='result' && !next(s)) return null;
      if (row[1] && !answer(s,row[1])) return null;
      if (!choose(s,row[0])) return null;
    }
    if (s.screen==='result' && obj.screen!=='result') next(s);
    if (obj.a && !answer(s,obj.a)) return null;
    if (s.screen!==obj.screen) return null;
    s.undone=!!obj.u;
    return s;
  }
  root.ResearchGame = { MAX_DAYS, HELP_MAX, START, tales, endings, fresh, choose, answer, undo, next, day, used, charges, quizOrder, last, pack, unpack, count, saved, endingFor, change, diff };
})(typeof window === 'undefined' ? globalThis : window);
