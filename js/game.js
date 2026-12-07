/* Back Lane Roller · game.js
   Dust puffs, game state, timed pushes and scoring, input, the main loop (physics, collisions,
   camera, stick pose, Moo bubble, HUD), the world and tire pickers, best scores per world and tire (the
   top-10 tables and challenge links are in hof.js),
   voice-line moments, the Bhow! and horn (Pom pom!, Beep beep!, Meep meep!) bubbles, and start-up.
   Uses: every file before it. The chosen tire (tire, from tire.js) scales the physics. */
/* ---------- dust puffs ---------- */
const puffG=new T.IcosahedronGeometry(.16,0),puffs=[];
for(let i=0;i<26;i++){const m=new T.Mesh(puffG,new T.MeshLambertMaterial({color:0xf0cf9a,transparent:true,opacity:0}));m.visible=false;scene.add(m);puffs.push({m,t:9});}
let pi=0;const puff=(x,y,z,n=1)=>{for(let k=0;k<n;k++){const p=puffs[pi++%puffs.length];p.t=0;p.vx=(Math.random()-.5)*1.2;p.vy=.5+Math.random()*.6;p.m.position.set(x+(Math.random()-.5)*.3,y+elev(-z),z);p.m.visible=true;}};

/* ---------- state ---------- */
/* best score per world and tire, keyed 'cycle' (country), 'gully-cycle' (Mumbai), 'manila-cycle' and so on;
   saved as blr-best-<key>. A best from before tires existed came from the car tire, so it moves there */
const WORLD_IDS=Object.keys(WORLDS),bests={},keyFor=(w,t)=>(w==='country'?'':w+'-')+t,bestKey=()=>keyFor(WID,tire.id);
const allKeys=()=>WORLD_IDS.flatMap(w=>TIRES.map(t=>keyFor(w,t.id)));
try{for(const k of allKeys())bests[k]=+localStorage.getItem('blr-best-'+k)||0;
 const old=+localStorage.getItem('blr-best-score')||0;if(old){if(old>bests.car){bests.car=old;localStorage.setItem('blr-best-car',old);}localStorage.removeItem('blr-best-score');}}catch(e){for(const k of allKeys())bests[k]=bests[k]||0;}
let best=0;
let jolt=0,score=0,mult=1,since=9,streak=0,perfects=0,topStreak=0;
let hop=0,hopV=0,sink=0,slowSay=0,st='title',s=0,x=0,v=6,steer=0,lean=0,yaw=0,base=0,lowT=0,wob=0,pushA=0,pushCd=0,next=45,crashT=0,why='',dir=1,puffT=0,shake=0;
const keys={l:false,r:false,p:false};
function reset(){score=0;mult=1;since=9;streak=0;perfects=0;topStreak=0;herd.forEach(c=>scene.remove(c.g));herd=[];signs.forEach(g=>scene.remove(g));signs=[];clearDogs();clearAutos();clearRoosters();$('moo').hidden=true;$('bhow').hidden=true;$('pom').hidden=true;s=0;x=cx(0);v=st==='play'?7.5:6;steer=0;lean=0;yaw=0;base=0;lowT=0;crashT=0;next=st==='play'?40:30;pushA=0;hop=hopV=sink=0;
obs.forEach(o=>scene.remove(o.m));obs=[];
chunks.forEach((c,i)=>fill(c,(i-1)*LEN));trees.forEach((t,i)=>placeTree(t,-10+i*5.4+hash(i)*3));posts.forEach((p,i)=>placePost(p,-10+i*PS));gullyReset();}
function vmax(){return Math.min(23,14+s/120)}
function pop(txt,cls){const e=$('pop');e.className='pop';void e.offsetWidth;e.textContent=txt;e.className='pop go '+cls;}
function push(auto){if(st!=='play'||pushCd>0)return;
let g;const t=since;
let snd_k='plain';
if(auto){g=1;streak=0;snd_k='auto';}
else if(t<.34){g=-.4;streak=0;jolt=(Math.random()<.5?-1:1)*.22*tire.jolt;pop('Too early','early');snd_k='early';if(Math.random()<.3)say('early');}
else if(t>=tire.pw[0]&&t<=tire.pw[1]){g=3.2;streak++;perfects++;topStreak=Math.max(topStreak,streak);score+=5*Math.min(streak,10)*mult;pop(streak>1?`Perfect ×${streak}`:'Perfect','perfect');snd_k='perfect';if(streak===3||streak===6||streak%10===0)say('perfect');}
else if(t<.95){g=2.4;pop('Good','good');snd_k='good';}
else{g=2.2;streak=0;}
pushCd=auto?.9:.12;since=0;tock(snd_k);if(g>0)g*=tire.push;v=g>0?Math.max(v,Math.min(vmax(),v+g)):Math.max(0,v+g);pushA=1;puff(x,.15,-s+.5,3);
const b=$('kp');b.classList.add('on');setTimeout(()=>keys.p||b.classList.remove('on'),130);}
function start(){st='play';reset();jolt=0;slowSay=3;say('start',true);$('mult').className='mult';$('ov').hidden=true;hofStart();cv.focus?.();}
/* rough road in the cities: pebbles rattle the tire, small potholes jolt and slow it, speed breakers bounce it,
   floods (Manila) drag it with a splash.
   Each piece acts once. Jolts and losses scale with the tire's toughness (tire.jolt). */
function rough(o){if(o.hit)return;o.hit=true;const sd=Math.random()<.5?-1:1;
 if(o.d.soft==='pebbles'){jolt=sd*.16*tire.jolt;v=Math.max(0,v-.45*tire.jolt);hopV=Math.max(hopV,.6);bump('pebbles');puff(x,.1,-s,3);}
 else if(o.d.soft==='pothole'){jolt=sd*.3*tire.jolt;v*=1-.2*tire.jolt;hop=-.14;hopV=2.2;shake=.12;bump('pothole');puff(x,.1,-s,4);}
 else if(o.d.soft==='flood'){v*=1-.28*tire.puddle;jolt=sd*.06*tire.jolt;shake=.08;bump('splash');puff(x,.15,-s,6);if(Math.random()<.6)say('flood');}
 else if(o.d.soft==='breaker'){const fast=v>9;hopV=fast?1.2+v*.07:.9;v*=fast?.7:.9;jolt=sd*(fast?.14:.05)*tire.jolt;shake=fast?.2:.06;bump('breaker');if(fast&&Math.random()<.6)say('bump');}}
function crash(msg,ditch){if(st!=='play')return;st='crash';why=msg;crashT=0;dir=(x-cx(s))>=0||lean<0?-1:1;if(lean>.05)dir=1;
if(ditch){dir=(x-cx(s))>0?-1:1;}shake=.35;thud();puff(x,.3,-s,8);
say(ditch?(STREET?'gutter':'ditch'):/topple/.test(msg)?'topple':/pothole/.test(msg)?'pothole':/auto|jeepney|tricycle/.test(msg)?'autohit':'hit',true);}
const fmt=n=>Math.floor(n).toLocaleString('en-US');
function endCard(){const pts=Math.floor(score),nb=pts>best;hofEnd(pts);if(nb){best=bests[bestKey()]=pts;try{localStorage.setItem('blr-best-'+bestKey(),best)}catch(e){}say('best',true,false);}
$('ovT').textContent=nb?`New best: ${fmt(pts)}`:`Scored ${fmt(pts)}`;
$('ovP').textContent=`${why}. Rolled ${fmt(s)} m with ${perfects?perfects:'no'} perfect push${perfects===1?'':'es'}${topStreak>1?`, best streak ×${topStreak}`:''}.`;
$('ovS').textContent=bestTxtFor();$('go').textContent='Roll again';$('ov').hidden=false;}

/* ---------- world and tire pickers (on the start and end cards) ---------- */
const bestTxtFor=()=>`Best with the ${tire.name.toLowerCase()}${WORLDS[WID].inTxt}: ${fmt(best)}`;
function chooseWorld(id,save=true){if(st==='play')return;setWorld(id);loadVoices();
for(const el of document.querySelectorAll('#wpick .wopt')){const on=el.dataset.id===WID;el.classList.toggle('sel',on);el.querySelector('input').checked=on;}
if(save)try{localStorage.setItem('blr-world',WID)}catch(e){}
best=bests[bestKey()]||0;st='title';v=6;base=0;reset();
if($('go').textContent==='Roll again')$('ovS').textContent=bestTxtFor();else $('ovT').textContent=WORLDS[WID].title;hofPick();}
$('wpick').addEventListener('change',e=>{if(e.target.name==='world')chooseWorld(e.target.value);});
addEventListener('keydown',e=>{if(e.code==='KeyG'&&!e.repeat&&st!=='play'&&!(e.target.closest&&e.target.closest('.kit')))chooseWorld(WORLD_IDS[(WORLD_IDS.indexOf(WID)+1)%WORLD_IDS.length]);});
$('pick').innerHTML=TIRES.map(t=>tireCard(t,true)).join('');
function chooseTire(id,save=true){showTire(id);best=bests[bestKey()]||0;
for(const el of document.querySelectorAll('#pick .tcard')){const on=el.dataset.id===tire.id;el.classList.toggle('sel',on);el.querySelector('input').checked=on;}
$('tdesc').textContent=tire.blurb;if(save)try{localStorage.setItem('blr-tire',tire.id)}catch(e){}
if(st!=='play'&&!$('ov').hidden&&$('go').textContent==='Roll again')$('ovS').textContent=bestTxtFor();hofPick();}
$('pick').addEventListener('change',e=>{if(e.target.name==='tire')chooseTire(e.target.value);});
addEventListener('keydown',e=>{const n=['Digit1','Digit2','Digit3'].indexOf(e.code);if(n>=0&&st!=='play'&&!(e.target.closest&&e.target.closest('.kit'))){chooseTire(TIRES[n].id);}});

/* ---------- input ---------- */
const hold=(el,k)=>{const on=e=>{e.preventDefault();keys[k]=true;el.classList.add('on');if(k==='p')push();},off=()=>{keys[k]=false;el.classList.remove('on');};
el.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(t=>el.addEventListener(t,off));};
hold($('kl'),'l');hold($('kr'),'r');hold($('kp'),'p');
cv.addEventListener('pointerdown',()=>push());
$('go').addEventListener('click',start);
addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat&&!(e.target.closest&&e.target.closest('.kit'))){setSnd(!snd);}});
const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',Space:'p',ArrowUp:'p',KeyW:'p'};
addEventListener('keydown',e=>{const k=KM[e.code];
if(e.code==='Enter'&&st!=='play'){e.preventDefault();if(!$('ov').hidden)start();return;}
if(!k)return;if(e.target.closest&&e.target.closest('.kit,.pick'))return;e.preventDefault();
if(k==='p'&&st!=='play'){if(!e.repeat&&e.target===document.body&&!$('ov').hidden)start();return;}
if(k==='p'&&!keys.p)push();keys[k]=true;});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)keys[k]=false;});
addEventListener('blur',()=>{keys.l=keys.r=keys.p=false;});

/* ---------- loop ---------- */
const ro=new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1?72:60;cam.updateProjectionMatrix();});ro.observe(stage);
let last=performance.now(),distTxt='',bestTxt='';
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
const c0=cx(s),h0=hw(s),off=x-c0;
if(st==='play'){
  pushCd-=dt;if(keys.p&&pushCd<=0&&since>.9)push(true);
  v=Math.max(0,v-(.75+.035*v)*tire.fric*dt);
  v=Math.max(0,Math.min(vmax()+5,v-GRAV*tire.grav*slope(s)*dt));
  const want=(keys.r?1:0)-(keys.l?1:0);steer+=(want-steer)*Math.min(1,dt*9);
  const vx=steer*(1.7+v*.3)*tire.steer;x+=vx*dt;s+=v*dt;
  mult=v>=13?3:v>=8?2:1;score+=v*dt*mult;
  const slow=Math.max(0,Math.min(1,(tire.slowV-v)/tire.slowV));wob+=dt*(3+v*.6);
  jolt*=Math.max(0,1-dt*5);lean+=((-steer*.22)+slow*.42*Math.sin(wob)+jolt-lean)*Math.min(1,dt*6);yaw=Math.atan2(-vx,Math.max(v,1))*.8;
  if(v<tire.topV){lowT+=dt;if(lowT>.9)crash('Ran out of push and toppled');}else lowT=Math.max(0,lowT-dt);
  if(Math.abs(off)>h0+.62)crash(WORLDS[WID].ditch,true);
  for(const o of obs){if(Math.abs(o.s-s)<o.d.hz+.5&&Math.abs(o.x-x)<o.hx+tire.hit){
    if(o.d.soft){rough(o);}
    else if(o.type==='puddle'){v=Math.max(0,v-v*2.2*tire.puddle*dt);if(!o.hit){o.hit=true;puff(x,.2,-s,4);}}
    else{if(o.d.sink)sink=o.d.sink;crash(o.d.crash);v=0;break;}}}
  for(const o of herd){const[hx,hz]=cowHit(o);if(Math.abs(o.s-s)<hz+.5&&Math.abs(o.x-x)<hx+tire.hit){crash('Ran into a cow');v=0;break;}}
  while(s+125>next){spawn(next);const g=Math.max(9,(13+Math.random()*13)*(1-Math.min(.45,s/3500)));next+=g;}
}else if(st==='title'){
  let tgt=cx(s+5);for(const o of herd){const d=o.s-s;if(d>0&&d<18&&o.mode!=='graze'&&o.mode!=='done'&&Math.abs(o.x-tgt)<2.2){tgt=o.x+(o.x>o.c?-1:1)*2.2;break;}}
  for(const a of autos){const d=a.s-s;if(a.kind==='on'&&d>0&&d<26&&Math.abs(a.x-tgt)<a.aw+.9){tgt=a.x-(a.aw+1.1);break;}}
  for(const o of obs){const d=o.s-s;if(d>0&&d<16&&o.type!=='puddle'&&!o.d.soft&&Math.abs(o.x-tgt)<o.hx+.9){tgt=o.x+(o.x>cx(o.s)?-1:1)*(o.hx+1.1);break;}}
  const vx=Math.max(-4,Math.min(4,(tgt-x)*2));x+=vx*dt;s+=v*dt;steer=vx/4;lean+=(-steer*.2-lean)*Math.min(1,dt*5);yaw=Math.atan2(-vx,v)*.8;
  if(since>.58){since=0;pushA=1;}
  while(s+125>next){spawn(next);next+=16+Math.random()*12;}
}else{
  crashT+=dt;v=Math.max(0,v-dt*8);s+=v*dt;
  const ditch=Math.abs(off)>h0+.4;if(ditch)base+=(-.55-base)*Math.min(1,dt*5);else if(sink)base+=(sink-base)*Math.min(1,dt*6);
  lean+=(dir*1.42-lean)*Math.min(1,dt*(crashT<.25?2:5));
  if(crashT>1.1&&$('ov').hidden)endCard();
}
pushA=Math.max(0,pushA-dt*3.2);since+=dt;updateCows(dt);updateDogs(dt);updateAutos(dt);updateRoosters(dt);
/* tire pose */
/* hop: the tire's bounce off breakers, pebbles and potholes; it lands, bounces once more if it fell fast, then settles */
if(hop||hopV){hopV-=16*dt;hop+=hopV*dt;if(hop<=0&&hopV<0){hop=0;hopV=hopV<-1.4?-hopV*.3:0;}}
const y=elev(s)+base+hop+R*Math.cos(lean)+tire.half*Math.abs(Math.sin(lean));
yawG.position.set(x,y,-s);yawG.rotation.y=yaw;leanG.rotation.z=lean;spinG.rotation.x-=v*dt/R;
puffT-=dt;if(v>5&&puffT<=0&&st!=='crash'){puffT=.09;puff(x,.08,-s+.45);}
for(const p of puffs){if(p.t>1)continue;p.t+=dt*1.3;const k=p.t;p.m.position.x+=p.vx*dt;p.m.position.y+=p.vy*dt*.5;p.m.scale.setScalar(.4+k*1.3);p.m.material.opacity=.45*(1-k);if(k>=1)p.m.visible=false;}
/* recycle world */
for(const c of chunks)if(c.start+LEN<s-14){fill(c,Math.max(...chunks.map(q=>q.start))+LEN);}
for(const t of trees)if(t.s<s-12)placeTree(t,t.s+44*5.4);
for(const p of posts)if(p.s<s-12)placePost(p,p.s+70*PS);
obs=obs.filter(o=>{if(o.s<s-10){scene.remove(o.m);return false}return true;});
/* camera, light, stick */
shake=Math.max(0,shake-dt);
const camX=x*.75+cx(s+6)*.25;
const ce=(elev(s-5.6)+elev(s))/2;
cam.position.set(camX+(Math.random()-.5)*shake*.4,ce+2.9+(Math.random()-.5)*shake*.3,-s+5.6);
cam.lookAt(x*.6+cx(s+10)*.4,elev(s+9)+.6,-s-9);
back.position.set(cam.position.x,ce*.5,cam.position.z);gullyUpdate(s,cam.position.x,0,cam.position.z);field.position.x=cam.position.x;field.position.z=cam.position.z-150;
sun.target.position.set(x,elev(s),-s-8);sun.position.set(x-28,34+elev(s),-s-40);
vA.set(camX+.95,1.25+(elev(s-3.6)+elev(s))/2,-s+3.6-pushA*.7);
const cyc=since<.18?since/.18:since<.5?1-(since-.18)/.32:0;
const tipLag=st==='crash'?Math.min(1.2,crashT*2):cyc*.55;
vB.set(x+Math.sin(lean)*.1,y+.05,-s+R+.02+tipLag);
vD.subVectors(vB,vA);const len=vD.length();stick.position.copy(vA);stick.quaternion.setFromUnitVectors(UP,vD.normalize());stick.scale.set(1,len,1);
hand.position.copy(vA);tip.position.copy(vB);
const ready=st==='play'&&since>=tire.pw[0]&&since<=tire.pw[1];tipM.color.setHex(ready?C.hay:0x3a3531);tipM.emissive.setHex(ready?0x6b5200:0);$('kp').classList.toggle('ready',ready);
/* moo bubble over the nearest cow that is starting to cross */
let mc=null;for(const o of herd){const d=o.s-s;if(o.mode==='walk'&&d>4&&d<70&&Math.abs(o.x-o.c)>o.h-.5){mc=o;break;}}
const mb=$('moo');if(mc){mooV.set(mc.x+(mc.dir>0?.9:-.9),2+elev(mc.s),-mc.s).project(cam);
 if(mooV.z<1){mb.hidden=false;if(!mc.mooed){mc.mooed=true;moo(Math.max(-1,Math.min(1,mooV.x)),Math.max(.35,1-(mc.s-s)/80));if(st==='play'&&Math.random()<.5)say('cow',false,false,700);}mb.style.left=((mooV.x+1)/2*stage.clientWidth)+'px';mb.style.top=((1-mooV.y)/2*stage.clientHeight)+'px';}else mb.hidden=true;}else mb.hidden=true;
/* Bhow! bubble over the dog that barked last */
let bd=null;for(const d of dogs)if(d.barkT>0&&(!bd||d.barkT>bd.barkT))bd=d;
const bb=$('bhow');if(bd){bhowV.set(bd.x,1.25+bd.y,-bd.s).project(cam);if(bhowV.z<1&&Math.abs(bhowV.x)<1.1){bb.hidden=false;bb.style.left=((bhowV.x+1)/2*stage.clientWidth)+'px';bb.style.top=((1-bhowV.y)/2*stage.clientHeight)+'px';}else bb.hidden=true;}else bb.hidden=true;
/* Pom pom! bubble: over a honking auto, or at the bottom edge on its side while it's still behind the camera */
let ha=null;for(const a of autos)if(a.pomT>0&&(!ha||a.pomT>ha.pomT))ha=a;
const pb=$('pom');if(ha){if(pb.textContent!==ha.honkTxt)pb.textContent=ha.honkTxt;if(ha.s<s-5){pb.hidden=false;pb.style.left=(ha.x>x-.2?84:16)+'%';pb.style.top=(stage.clientHeight-40)+'px';}
 else{pomV.set(ha.x,2.2,-ha.s).project(cam);if(pomV.z<1&&Math.abs(pomV.x)<1.1){pb.hidden=false;pb.style.left=((pomV.x+1)/2*stage.clientWidth)+'px';pb.style.top=((1-pomV.y)/2*stage.clientHeight)+'px';}else pb.hidden=true;}}else pb.hidden=true;
/* HUD */
const dTxt=fmt(score)+'|'+mult;if(dTxt!==distTxt){distTxt=dTxt;$('score').textContent=fmt(score);const me=$('mult');me.textContent='×'+mult;me.className='mult m'+mult;}
const bTxt=fmt(best);if(bTxt!==bestTxt){bestTxt=bTxt;$('best').textContent=bTxt;}
$('fill').style.width=Math.round(Math.min(1,v/vmax())*100)+'%';
const low=st==='play'&&v<tire.slowV+.2,sl=slope(s),over=v>vmax()+.05;$('gauge').classList.toggle('low',low);$('gauge').classList.toggle('over',over&&!low);
slowSay-=dt;if(low&&slowSay<=0&&say('slow'))slowSay=5;
$('glab').textContent=low?'Push!':sl>.035?'Uphill':sl<-.035?'Downhill':'Speed';
ren.render(scene,cam);requestAnimationFrame(frame);}
const boot=d=>{if(d&&d.bests)for(const k in d.bests)if(d.bests[k]>(bests[k]||0))bests[k]=d.bests[k];
let id='cycle',w='country';try{id=localStorage.getItem('blr-tire')||id;w=localStorage.getItem('blr-world')||w;}catch(e){}chooseTire(id,false);chooseWorld(w,false);takeChal();requestAnimationFrame(t=>{last=t;frame(t);});};
window.claude?.hot?.snapshot?.(()=>({bests}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
