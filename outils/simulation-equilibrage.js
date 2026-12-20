// Simulation d'équilibrage. Usage : [DIFF=facile|normal|difficile|legende] [YEARS=25] [N=100] [SEED=1000] node simulation-equilibrage.js ./core.js [a b c m]
const C = global.__C || require(process.argv[2]);
function bot(seed, smart) {
  const s = C.newGame(seed, Object.assign({}, process.env.YEARS ? {years:+process.env.YEARS} : {}, process.env.DIFF ? {diff:process.env.DIFF} : {}));
  while (!s.over && s.phase !== 'victory') {
    // play loot card (mandatory) then one hand card
    const tryPlay = (h) => {
      const id = C.cardAt(s,h), c = C.CARDS[id]; if (c.demo) return false;
      if (c.kind==='sort') { if (!c.target) return C.play(s,h);
        const t = s.grid.findIndex((b,i)=>C.canPlay(s,h,i) && C.CARDS[b.id] && C.CARDS[b.id].kind==='bat'); if (t>=0) return C.play(s,h,t);
        const t2 = s.grid.findIndex((b,i)=>C.canPlay(s,h,i)); return t2>=0 && C.play(s,h,t2); }
      let i = s.grid.findIndex((b,i)=>b && b.id===id && C.canPlay(s,h,i));
      if (i<0) { let best=-1,bs=-1; for (let k=0;k<25;k++){ if(!C.canPlay(s,h,k)) continue; let sc=0; C.neighbours(k).forEach(n=>{const b=s.grid[n]; if(!b||!C.CARDS[b.id])return; const kk=C.CARDS[b.id].kind; if(smart && ((c.kind==='aura'&&kk==='bat')||(c.kind==='bat'&&kk==='aura'))) sc++;}); if (smart) sc += 2*C.linkGain(s,h,k); if(sc>bs){bs=sc;best=k;} } i=best; }
      return i>=0 && C.play(s,h,i);
    };
    if (s.loot) { if (!tryPlay('L')) { const k=[...Array(25).keys()].find(k=>C.canUnlock(s,k)); if (k!=null) C.unlock(s,k); if (!tryPlay('L')) C.discardLoot(s); } }
    let done = false;
    const pr = id => { const c = C.CARDS[id]; return c.kind==='bat'?3:c.kind==='aura'?2:c.kind==='tour'?2:c.kind==='eco'&&s.year<12?2.5:1; };
    const order = s.hand.map((id,h)=>[h,pr(id)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
    for (const h of order) { if (tryPlay(h)) { done = true; break; } }
    if (!done) C.pass(s);
    // spend gold
    for (let it=0; it<10; it++) {
      const free = s.grid.filter((b,i)=>s.unlocked[i]&&!b).length;
      if (free<2) { const k=[...Array(25).keys()].find(k=>C.canUnlock(s,k)); if (k!=null && C.unlock(s,k)) continue; }
      let bi=-1,bc=1e9; s.grid.forEach((b,i)=>{ if(b&&b.id!=='chateau'&&b.lvl<5&&C.CARDS[b.id].kind!=='eco'){const c=C.upgradeCost(b); if(c<bc){bc=c;bi=i;}}});
      if (bi>=0 && s.gold>=bc) { C.upgrade(s,bi); continue; }
      break;
    }
    const b = C.makeBattle(s); const w = b.run(90);
    const r = C.resolve(s, w, b.pillage);
    if (s.over) break;
    if (r.loot) { const pick = r.loot.find(id=>C.CARDS[id].kind==='bat') || r.loot[0]; C.takeLoot(s, pick); }
    C.autoEvents(s);
    C.nextYear(s);
  }
  global.LR=global.LR||{}; s.log.forEach(l=>{const key=l.r.startsWith('b_')?l.r+l.y:l.r; const o=(LR[key]=LR[key]||[0,0]); o[l.w?0:1]++;}); return { year: s.year, won: s.won, lives: s.lives, losses: s.log.filter(l=>!l.w).map(l=>l.y) };
}
const args=process.argv.slice(3).map(Number); if(args.length) Object.assign(C.K,{a:args[0],b:args[1],c:args[2],m:args[3]});
for (const smart of [false,true]) {
  const res=[]; for (let i=0;i<(+process.env.N||60);i++) res.push(bot((+process.env.SEED||1000)+i, smart));
  const wins=res.filter(r=>r.won).length; const ys=res.map(r=>r.won?26:r.year).sort((a,b)=>a-b);
  const firstLoss = res.map(r=>r.losses[0]||99).sort((a,b)=>a-b);
  console.log(smart?'smart':'naive','wins',wins+'/'+res.length,'median year',ys[30],'p10',ys[6],'p90',ys[54],'median 1st loss',firstLoss[30]);
}
console.log(JSON.stringify(LR))
