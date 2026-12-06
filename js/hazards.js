/* Back Lane Roller · hazards.js
   Obstacles and spawn(): rock, bale, crate, log and puddle in the country; crate, puddle, water drum,
   gas cylinder and handcart in the gully. Cows, crossing signs and updateCows() (country only).
   Uses: scene.js, world.js (WID says which world). */
/* ---------- obstacles ---------- */
const OB={rock:{g:new T.DodecahedronGeometry(.72,0),m:ph(C.stone),hx:.62,hz:.62,y:.38,crash:'Clipped a rock'},
bale:{g:new T.CylinderGeometry(.72,.72,1.5,16).rotateZ(Math.PI/2),m:ph(C.hay),hx:.75,hz:.72,y:.72,crash:'Bounced off a hay bale'},
crate:{g:new T.BoxGeometry(1.1,1.1,1.1),m:ph(C.wood),hx:.55,hz:.55,y:.55,crash:'Ran into a crate'},
log:{g:new T.CylinderGeometry(.32,.34,3,9).rotateZ(Math.PI/2),m:ph(C.bark),hx:1.5,hz:.34,y:.3,crash:'Tripped over a log'},
puddle:{g:new T.CircleGeometry(1.15,22).rotateX(-Math.PI/2),m:new T.MeshPhongMaterial({color:C.water,shininess:80,transparent:true,opacity:.85}),hx:1.05,hz:.95,y:.04},
/* gully pieces */
drum:{g:new T.CylinderGeometry(.44,.44,1.05,14),m:ph(0x2a62c9),hx:.46,hz:.46,y:.53,crash:'Banged into a water drum'},
gas:{g:new T.LatheGeometry([[0,0],[.3,0],[.3,.72],[.26,.86],[.12,.92],[.1,1.02],[.14,1.06],[.14,1.12],[0,1.12]].map(([a,b])=>new T.Vector2(a,b)),14),m:ph(0xc8322a,{shininess:30}),hx:.32,hz:.32,y:0,crash:'Clanged into a gas cylinder'},
cart:{make:()=>{const g=new T.Group(),wd=ph(0x9a6a3a),add=(geo,m,x,y,z,rx=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.x=rx;o.castShadow=true;g.add(o);return o;};
 add(new T.BoxGeometry(2.5,.12,1.15),wd,0,.78,0);add(new T.BoxGeometry(2.5,.22,.06),wd,0,.92,.56);add(new T.BoxGeometry(2.5,.22,.06),wd,0,.92,-.56);
 add(new T.CylinderGeometry(.035,.035,.6,6),wd,1.5,.8,.42).rotation.z=Math.PI/2;add(new T.CylinderGeometry(.035,.035,.6,6),wd,1.5,.8,-.42).rotation.z=Math.PI/2;
 const wh=new T.TorusGeometry(.42,.05,6,18),wm=ph(0x2b2826);add(wh,wm,0,.42,.64);add(wh,wm,0,.42,-.64);add(new T.CylinderGeometry(.03,.03,1.3,6),ph(0x8a8f96),0,.42,0,Math.PI/2);
 add(new T.CylinderGeometry(.04,.04,.75,6),wd,-1.1,.38,.45);add(new T.CylinderGeometry(.04,.04,.75,6),wd,-1.1,.38,-.45);
 const fruit=[ph(0xf2c94c),ph(0xee8a2a),ph(0x6aa83a),ph(0xd8402f)],fg=new T.IcosahedronGeometry(.13,0);
 for(let i=0;i<34;i++){const fx=-1.05+(i%9)*.26,fz=-.4+((i/9|0)%4)*.27;add(fg,fruit[(i*7+(i/9|0))%4],fx,.92+(i>=27?.18:0)+((i*13)%5)*.012,fz);}
 return g;},hx:1.25,hz:.62,y:0,crash:'Ran into a fruit cart'}};
let obs=[];
function addOb(type,x,s){const d=OB[type],m=d.make?d.make():new T.Mesh(d.g,d.m);m.position.set(x,d.y+elev(s),-s);
if(type==='rock'){m.rotation.set(hash(s)*3,hash(s*2)*3,0);m.scale.set(1,.7,1);}
if(type==='crate'||type==='cart')m.rotation.y=(hash(s)-.5)*(type==='cart'?.2:.5);
m.castShadow=type!=='puddle';m.receiveShadow=true;m.traverse(o=>{if(o.isMesh)o.receiveShadow=true;});scene.add(m);obs.push({type,x,s,m,d,hit:false});}
function spawn(at){const h=hw(at),c=cx(at),r=Math.random();
if(WID==='gully'){
 if(at>240&&r<.2&&h>2.3){addOb('drum',c-h+.6,at);addOb('crate',c+h-.7,at);return;}
 const ty=at<160?['crate','puddle','drum','gas']:['crate','puddle','drum','gas','cart','drum'];const t=ty[Math.random()*ty.length|0];
 if(t==='cart'){const sd=Math.random()<.5?-1:1;addOb('cart',c+sd*(h-1.2),at);return;}
 const room=Math.max(0,h-OB[t].hx-.25);addOb(t,c+(Math.random()*2-1)*room,at);return;}
if(at>110&&Math.random()<.16){spawnCows(at);return;}
if(at>240&&r<.2&&h>2.55){addOb('bale',c-h+.85,at);addOb('rock',c+h-.75,at);return;}
const ty=at<160?['rock','bale','crate','puddle']:['rock','bale','crate','puddle','log','rock'];const t=ty[Math.random()*ty.length|0];
if(t==='log'){const sd=Math.random()<.5?-1:1;addOb('log',c+sd*(h-1.45),at);return;}
const room=Math.max(0,h-OB[t].hx-.25);addOb(t,c+(Math.random()*2-1)*room,at);}

/* ---------- cows and crossing signs ---------- */
const cowW=ph(0xfffaf0),cowB=ph(0x2b2826),cowP=ph(0xe8a0a0),hornM=ph(0xf3e3c0);
const legG=new T.CylinderGeometry(.09,.08,.72,6);legG.translate(0,-.36,0);
const hoofG=new T.CylinderGeometry(.095,.1,.12,6);hoofG.translate(0,-.72,0);
let herd=[],signs=[];
function makeCow(){const g=new T.Group(),body=new T.Group();g.add(body);
const add=(geo,m,x,y,z,par=body)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o;};
add(new T.BoxGeometry(1.7,.85,.8),cowW,0,1.08,0);
add(new T.BoxGeometry(.62,.5,.04),cowB,-.25,1.12,.41);add(new T.BoxGeometry(.45,.42,.04),cowB,.42,.98,-.41);add(new T.BoxGeometry(.5,.04,.4),cowB,.15,1.51,.05);
const head=new T.Group();head.position.set(.82,1.3,0);body.add(head);
add(new T.BoxGeometry(.5,.46,.42),cowW,.25,0,0,head);add(new T.BoxGeometry(.2,.26,.4),cowP,.52,-.1,0,head);
add(new T.BoxGeometry(.08,.1,.22),cowB,.12,.12,.29,head);add(new T.BoxGeometry(.08,.1,.22),cowB,.12,.12,-.29,head);
const hg=new T.ConeGeometry(.04,.16,5);add(hg,hornM,.2,.3,.14,head);add(hg,hornM,.2,.3,-.14,head);
const tail=new T.Group();tail.position.set(-.86,1.4,0);body.add(tail);add(new T.BoxGeometry(.05,.6,.05),cowW,0,-.3,0,tail);add(new T.BoxGeometry(.09,.14,.09),cowB,0,-.62,0,tail);
const legs=[[.6,.27],[.6,-.27],[-.6,.27],[-.6,-.27]].map(([lx,lz])=>{const l=new T.Group();l.position.set(lx,.74,lz);body.add(l);add(legG,cowW,0,0,0,l);add(hoofG,cowB,0,0,0,l);return l;});
scene.add(g);return{g,head,tail,legs};}
function makeSign(at,side){const h=hw(at),g=new T.Group();
const post=new T.Mesh(new T.CylinderGeometry(.05,.05,1.5,6),postM);post.position.y=.75;post.castShadow=true;g.add(post);
const plate=new T.Group();plate.position.y=1.55;g.add(plate);
const rim=new T.Mesh(new T.BoxGeometry(.78,.78,.04),cowB);rim.rotation.z=Math.PI/4;plate.add(rim);
const face=new T.Mesh(new T.BoxGeometry(.68,.68,.06),ph(C.hay));face.rotation.z=Math.PI/4;plate.add(face);
const sil=new T.Mesh(new T.BoxGeometry(.34,.16,.08),cowB);sil.position.set(-.03,0,0);plate.add(sil);
const sh=new T.Mesh(new T.BoxGeometry(.12,.12,.08),cowB);sh.position.set(.17,.06,0);plate.add(sh);
g.position.set(cx(at)+side*(h+2.75),elev(at),-at);g.rotation.y=-side*.25;scene.add(g);signs.push(g);g.userData.s=at;}
function addCow(at,side,delay){const h=hw(at),c=cx(at),m=makeCow();
const o=Object.assign(m,{s:at,c,h,side,dir:-side,x:c+side*(side>0?h+2.45:h+4),mode:'graze',
spd:1.45+Math.min(.8,at/1500)+Math.random()*.35,trig:38+Math.random()*20-delay,stopT:Math.random()<.3?1.6:0,ph:Math.random()*6,yr:Math.PI/2,y:0,mooed:false});
herd.push(o);return o;}
function spawnCows(at){const side=Math.random()<.5?-1:1;makeSign(at-26,-1);addCow(at,side,0);
if(at>600&&Math.random()<.3)addCow(at+4.5,side,9);}
const cowGround=o=>{const d=Math.abs(o.x-o.c);return d>o.h+.9&&d<o.h+2.25?-.5:0;};
function updateCows(dt){for(const o of herd){const d=o.s-s;
if(o.mode==='graze'&&d<o.trig){o.mode='walk';}
if(o.mode==='walk'){o.x+=o.dir*o.spd*dt;
 if(o.stopT>0&&Math.abs(o.x-o.c)<.35){o.mode='stop';}
 if((o.x-o.c)*o.dir>(o.dir>0?o.h+2.45:o.h+4)){o.mode='done';}}
else if(o.mode==='stop'){o.stopT-=dt;if(o.stopT<=0)o.mode='walk';}
const walking=o.mode==='walk';o.ph+=dt*(walking?7*o.spd/1.5:0);
const sw=walking?Math.sin(o.ph)*.45:0;o.legs[0].rotation.z=o.legs[3].rotation.z=sw;o.legs[1].rotation.z=o.legs[2].rotation.z=-sw;
const tyr=o.mode==='graze'||o.mode==='done'?Math.PI/2:(o.dir>0?0:Math.PI);o.yr+=(tyr-o.yr)*Math.min(1,dt*4);
o.head.rotation.z=o.mode==='graze'||o.mode==='stop'||o.mode==='done'?-.55+Math.sin(o.ph*.0+performance.now()/300)*.05:.05*Math.sin(o.ph*2);
o.tail.rotation.x=Math.sin(performance.now()/260+o.s)*.35;
o.y+=(cowGround(o)-o.y)*Math.min(1,dt*6);o.g.position.set(o.x,o.y+groundY(o.s,o.x-o.c),-o.s);o.g.rotation.y=o.yr;}
herd=herd.filter(o=>{if(o.s<s-12){scene.remove(o.g);return false}return true;});
signs=signs.filter(g=>{if(g.userData.s<s-12){scene.remove(g);return false}return true;});}
const cowHit=o=>{const along=o.mode==='graze'||o.mode==='done';return along?[.45,1.2]:[1.15,.45];};
const mooV=new T.Vector3();

