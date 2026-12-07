/* Back Lane Roller · hof.js
   The high-score tables and challenge links.
   High scores: a top-10 table with 3-letter initials for each world and tire, kept only in this browser,
   like an arcade cabinet's table. Saved as blr-hof-<key> (key as in game.js: 'cycle', 'gully-cycle' ...), each row
   {n: initials, s: score, d: when it was set in ms, or 0 for a best carried over from before the tables};
   the initials last typed are saved as blr-initials and reused on the next run.
   Challenge links: '#c=ARU-12345-gully-cycle-x1y2' carries a score to a friend. Anyone can edit a link, so a
   challenge is only ever shown as a score to beat: it never goes into a table. The check code at the end only
   makes a hand-edited link get ignored; it is not a signature (anyone reading this file can make a valid one).
   Everything read from storage or a link is checked against strict patterns, and all text is shown with
   textContent, never as HTML.
   Uses: kit.js ($), gully.js (WORLDS), tires.js (TIRES), game.js (bestKey, fmt, WORLD_IDS, chooseWorld,
   chooseTire), all called at run time only. Loaded just before game.js. */
const HOF_N=10,HOF_SHOW=5,INI_RE=/^[A-Z]{1,3}$/;
let hofMine=null,chal=null,runPts=0,runKey='';   /* hofMine: {key,row} of the score just set; runPts and runKey: the last run's
   score and table; chal: the challenge from a link */
const hofLoad=k=>{try{const a=JSON.parse(localStorage.getItem('blr-hof-'+k)||'[]');if(!Array.isArray(a))return [];
 return a.filter(r=>r&&(INI_RE.test(r.n)||r.n==='???')&&Number.isInteger(r.s)&&r.s>0&&r.s<1e8&&Number.isInteger(r.d)&&r.d>=0).sort((a,b)=>b.s-a.s).slice(0,HOF_N);}catch(e){return [];}};
const hofSave=(k,a)=>{try{localStorage.setItem('blr-hof-'+k,JSON.stringify(a))}catch(e){}};
const getIni=()=>{try{const n=localStorage.getItem('blr-initials')||'';return INI_RE.test(n)?n:''}catch(e){return ''}};
/* a table for a world and tire; a best from before the tables existed becomes its first row */
function hofTable(k){const a=hofLoad(k),b=bests[k]||0;
 if(b>0&&!a.some(r=>r.s>=b)){a.push({n:'???',s:b,d:0});a.sort((p,q)=>q.s-p.s);a.length=Math.min(a.length,HOF_N);hofSave(k,a);}
 return a;}
/* puts a finished run into the table; returns the row (kept by reference so initials can be changed) or null */
function hofAdd(k,pts){if(pts<=0)return null;const a=hofTable(k);
 if(a.length>=HOF_N&&pts<=a[a.length-1].s)return null;
 const row={n:getIni()||'???',s:pts,d:Date.now()};a.push(row);a.sort((p,q)=>q.s-p.s);a.length=Math.min(a.length,HOF_N);hofSave(k,a);return row;}

/* ---------- drawing the table ---------- */
function hofDraw(){const k=bestKey(),a=hofTable(k),ol=$('hofList');ol.textContent='';
 const mine=hofMine&&hofMine.key===k?a.findIndex(r=>r.s===hofMine.row.s&&r.d===hofMine.row.d):-1;
 $('hofH').textContent=`Top scores · ${tire.name.toLowerCase()}${WORLDS[WID].inTxt}`;
 $('hof').hidden=!a.length;$('ovS').hidden=a.length>0;   /* the table's top row is the best score */
 a.forEach((r,i)=>{if(i>=HOF_SHOW&&i!==mine)return;
  if(i>=HOF_SHOW&&i===mine&&mine>HOF_SHOW){const gap=document.createElement('li');gap.className='gap';gap.setAttribute('aria-hidden','true');gap.textContent='⋯';ol.append(gap);}
  const li=document.createElement('li');li.value=i+1;if(i===mine)li.className='me';
  const p=document.createElement('span');p.className='rk';p.textContent=i+1;
  const n=document.createElement('span');n.className='nm';n.textContent=r.n;
  const s=document.createElement('span');s.className='sc';s.textContent=fmt(r.s);
  li.append(p,n,s);ol.append(li);});}

/* ---------- initials ---------- */
const iniIn=$('iniIn');
iniIn.addEventListener('input',()=>{const v=iniIn.value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,3);if(iniIn.value!==v)iniIn.value=v;
 if(!INI_RE.test(v))return;try{localStorage.setItem('blr-initials',v)}catch(e){}
 if(hofMine){const a=hofTable(hofMine.key),r=a.find(r=>r.s===hofMine.row.s&&r.d===hofMine.row.d);
  if(r){r.n=v;hofSave(hofMine.key,a);}hofMine.row.n=v;hofDraw();}});
$('ini').addEventListener('submit',e=>{e.preventDefault();$('go').focus();});
/* typing initials must not steer, push, switch worlds or start a run: the game's keys listen on window, so stop them here */
$('ini').addEventListener('keydown',e=>e.stopPropagation());

/* ---------- challenge links ---------- */
const chk=str=>{let h=5381;for(const c of 'blr1|'+str)h=(Math.imul(h,33)^c.charCodeAt(0))>>>0;return h.toString(36).padStart(4,'0').slice(-4);};
const chalBody=(n,s,w,t)=>`${n}-${s}-${w}-${t}`;
function readChal(){const m=/^#c=([A-Z]{1,3})-(\d{1,8})-([a-z]{1,12})-([a-z]{1,12})-([0-9a-z]{4})$/.exec(location.hash);
 if(!m)return null;const[,n,sTxt,w,t,c]=m,s=+sTxt;
 if(!WORLD_IDS.includes(w)||!TIRES.some(x=>x.id===t)||s<=0||chk(chalBody(n,s,w,t))!==c)return null;
 return {n,s,w,t};}
const wName=w=>w==='country'?'country lane':WORLDS[w].name;   /* 'down the country lane', 'down the Mumbai gully' */
const chalWhere=c=>`the ${wName(c.w)} with the ${TIRES.find(x=>x.id===c.t).name.toLowerCase()}`;
function showChal(){const el=$('chal');if(!chal){el.hidden=true;return;}el.hidden=false;
 const same=chal.w===WID&&chal.t===tire.id;
 let txt=`${chal.n} rolled ${fmt(chal.s)} down ${chalWhere(chal)}.`;
 if(same&&runPts>0&&runKey===bestKey())txt=runPts>chal.s?`You beat ${chal.n}’s ${fmt(chal.s)}!`:`${chal.n}’s ${fmt(chal.s)} still stands: ${fmt(chal.s-runPts+1)} to go.`;
 else txt+=same?' Beat it!':' Switch back to take it on.';
 el.textContent=txt;}
function takeChal(){const c=readChal();if(!c)return;chal=c;runPts=0;runKey='';hofStart();
 if(st==='play')return;chooseWorld(c.w,false);chooseTire(c.t,false);
 if($('go').textContent!=='Roll again')$('ovT').textContent=`${c.n} challenges you`;showChal();}
addEventListener('hashchange',takeChal);
function shareLink(){const n=INI_RE.test(iniIn.value)?iniIn.value:'';
 if(!n){$('hofMsg').textContent='Type your initials first.';iniIn.focus();return;}
 const body=chalBody(n,runPts,WID,tire.id),url=location.href.split('#')[0]+'#c='+body+'-'+chk(body);
 const text=`I rolled ${fmt(runPts)} in Back Lane Roller down the ${wName(WID)} with the ${tire.name.toLowerCase()}. Beat it!`;
 const show=()=>{$('hofMsg').textContent='Copy this link: '+url;};
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({title:'Back Lane Roller',text,url}).catch(()=>{});return;}
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(text+' '+url).then(()=>{$('hofMsg').textContent='Challenge link copied. Paste it to a friend.';},show);
 else show();}
$('share').addEventListener('click',shareLink);
$('share').addEventListener('keydown',e=>e.stopPropagation());   /* Enter and Space press the button, not Roll again */

/* ---------- hooks called by game.js ---------- */
/* end of a run: file the score, offer initials and a challenge link */
function hofEnd(pts){runPts=pts;runKey=bestKey();const k=runKey,row=hofAdd(k,pts);hofMine=row?{key:k,row:{...row}}:null;
 $('hofMsg').textContent='';const ini=getIni();iniIn.value=ini;
 $('ini').hidden=pts<=0;$('share').hidden=pts<=0;
 $('iniL').textContent=row?'New high score! Your initials':'Your initials';
 hofDraw();showChal();
 if(row&&!ini&&matchMedia('(pointer:fine)').matches)setTimeout(()=>{if(!$('ov').hidden)iniIn.focus();},60);}
/* world or tire changed on a card: the score just set belongs to another table, so stop offering to name it */
function hofPick(){const on=runPts>0&&runKey===bestKey();$('ini').hidden=!on;$('share').hidden=!on;if(!on)$('hofMsg').textContent='';hofDraw();showChal();}
function hofStart(){$('ini').hidden=true;$('share').hidden=true;$('hofMsg').textContent='';hofMine=null;}
