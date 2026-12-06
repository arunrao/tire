/* Back Lane Roller · autos.js
   Autorickshaws in the gully: Mumbai's black-and-yellow autos, each with a driver in khaki.
   Traffic keeps left, so from the tire's point of view autos use the right half of the street.
   - Oncoming autos come down the right side, honking. If the tire is in their path they brake to a stop and the
     driver yells. Running into one ends the run.
   - Overtaking autos come from behind (out of sight): a "Pom pom!" horn warns first. They pass on the right;
     if the tire is in the way they hang back about 9 m, honking and yelling, and after 3.5 s squeeze past on the
     other side if there's room. They never hit the tire from behind; steering into one as it passes knocks the tire
     sideways and slows it.
   spawnOncoming() is called by spawn() in hazards.js; overtakers come on a timer in updateAutos().
   Uses: scene.js, world.js; at run time s, x, v, st, jolt, shake, tire, pop(), crash() (game.js),
   pom() and engine() (audio.js), say() (voice.js). */
const AW=.7,AL=1.3; /* half-width and half-length of an auto, m */
const autoM={body:ph(0x1f1e1c,{shininess:30}),hood:ph(0xf2c94c,{shininess:20}),seat:ph(0x5a3a22),metal:ph(0x9aa0a6),tyre:ph(0x2b2826),
 glass:new T.MeshPhongMaterial({color:0xbfe0ef,transparent:true,opacity:.45,shininess:90}),lamp:new T.MeshPhongMaterial({color:0xfff2c8,emissive:0xffe9a8}),
 khaki:ph(0xb59a6a),skin:ph(0x9a6a48),hair:ph(0x1d1a18)};
const autoWheelG=new T.CylinderGeometry(.24,.24,.14,12).rotateZ(Math.PI/2);
/* the model faces -z, wheels on the ground at y=0 */
function makeAuto(){const g=new T.Group(),add=(geo,m,x,y,z,par=g)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o;};
 add(new T.BoxGeometry(1.3,.42,1.5),autoM.body,0,.55,.45);                          /* rear tub */
 add(new T.BoxGeometry(1.2,.14,.9),autoM.seat,0,.82,.55);                            /* passenger bench */
 add(new T.BoxGeometry(1.2,.5,.12),autoM.seat,0,1.05,1.05);                          /* bench back */
 const nose=add(new T.CylinderGeometry(.3,.42,1.1,4,1),autoM.body,0,.62,-.85);nose.rotation.set(Math.PI/2,0,Math.PI/4);nose.scale.set(1.3,1,.8); /* front cowl */
 add(new T.BoxGeometry(1.32,.07,2.3),autoM.hood,0,1.78,.15);                         /* yellow canopy roof */
 const back=add(new T.BoxGeometry(1.32,1,.07),autoM.hood,0,1.3,1.27);back.scale.y=.95; /* canopy back */
 for(const sx of[-.64,.64])add(new T.BoxGeometry(.05,1.05,.05),autoM.metal,sx,1.27,-.55); /* front pillars */
 add(new T.BoxGeometry(1.15,.62,.03),autoM.glass,0,1.38,-.72).rotation.x=-.12;       /* windscreen */
 add(new T.CylinderGeometry(.1,.1,.06,10).rotateX(Math.PI/2),autoM.lamp,0,.88,-1.33);/* headlamp */
 add(new T.CylinderGeometry(.015,.015,.5,5),autoM.metal,0,1.12,-.95).rotation.x=.5;  /* handlebar stem */
 add(new T.BoxGeometry(.6,.04,.04),autoM.metal,0,1.25,-1.02);                         /* handlebar */
 const drv=new T.Group();drv.position.set(0,.85,-.35);g.add(drv);                     /* the driver */
 add(new T.BoxGeometry(.42,.5,.26),autoM.khaki,0,.35,0,drv);add(new T.SphereGeometry(.13,8,6),autoM.skin,0,.73,-.02,drv);add(new T.SphereGeometry(.135,8,6,0,Math.PI*2,0,Math.PI/2),autoM.hair,0,.76,0,drv);
 const wheels=[[0,-1.05],[-.62,.72],[.62,.72]].map(([wx,wz])=>{const w=add(autoWheelG,autoM.tyre,wx,.24,wz);return w;});
 scene.add(g);return{g,wheels,drv};}
let autos=[],overT=12;
const autoLane=(as,side)=>cx(as)+side*(hw(as)-AW-.25);
/* is the tire clear of an auto travelling at lane offset lx? */
const tireClear=lx=>Math.abs(x-lx)>AW+tire.hit+.3;
function spawnOncoming(at){if(autos.some(a=>a.kind==='on'&&Math.abs(a.s-at)<60))return;const m=makeAuto();
 autos.push(Object.assign(m,{kind:'on',s:at,side:1,x:autoLane(at,1),cruise:-(6+Math.random()*2),v:-7,honkT:0,honked:false,yelled:false,hit:false,pomT:0}));}
function spawnOvertaker(){const m=makeAuto(),as=s-45;
 autos.push(Object.assign(m,{kind:'over',s:as,side:1,x:autoLane(as,1),v:Math.max(9,v+5),honkT:0,honked:false,yelled:false,wait:0,hit:false,pomT:0}));}
const clearAutos=()=>{autos.forEach(a=>scene.remove(a.g));autos=[];overT=10+Math.random()*8;};
function honk(a){a.pomT=.6;a.honkT=1.1;pom(Math.max(-1,Math.min(1,(a.x-x)/3)));}
function updateAutos(dt){
 if(WID==='gully'&&st==='play'&&s>80){overT-=dt;if(overT<=0&&!autos.some(a=>a.kind==='over')){spawnOvertaker();overT=14+Math.random()*14;}}
 let near=99;
 for(const a of autos){const lx=autoLane(a.s,a.side);a.honkT-=dt;a.pomT=Math.max(0,a.pomT-dt);
  if(a.kind==='on'){const gap=a.s-s,blocked=st!=='crash'&&gap>-1&&gap<24&&!tireClear(a.x);
   if(!a.honked&&gap<38){a.honked=true;honk(a);}
   if(blocked){a.v=Math.min(0,a.v+9*dt);if(a.honkT<=0)honk(a);if(!a.yelled&&gap<18&&st==='play'){a.yelled=true;say('auto',true);}}
   else a.v=Math.max(a.cruise,a.v-4*dt);
   a.s+=a.v*dt;a.x+=Math.max(-1.5*dt,Math.min(1.5*dt,lx-a.x));
   if(st==='play'&&Math.abs(a.s-s)<AL+.5&&Math.abs(a.x-x)<AW+tire.hit){crash('Ran into an auto');v=0;}}
  else{const gap=s-a.s;
   if(!a.honked&&gap<30){a.honked=true;honk(a);if(st==='play'&&!tireClear(a.x))say('autoback',false,false,500);}
   const ahead=gap<-AL;
   if(!ahead&&gap<13&&!tireClear(lx)){ /* stuck behind the tire: hang back, honk, yell, then try the left */
    a.wait+=dt;a.v=Math.max(0,v-(9.5-gap)*1.5);if(a.honkT<=0)honk(a);
    if(!a.yelled&&a.wait>.6&&st==='play'){a.yelled=true;say('auto',true);}
    if(a.wait>3.5&&tireClear(autoLane(a.s,-a.side))){a.side=-a.side;a.wait=0;}}
   else a.v+=(Math.max(9,v+5)-a.v)*Math.min(1,dt*2);
   a.s+=a.v*dt;a.x+=Math.max(-2*dt,Math.min(2*dt,lx-a.x));
   if(st==='play'&&!a.hit&&Math.abs(a.s-s)<AL+.3&&Math.abs(a.x-x)<AW+tire.hit){a.hit=true;const sd=x>a.x?1:-1;jolt=sd*.35*tire.jolt;v*=.75;shake=.25;pop('Bump!','early');thud();}}
  for(const w of a.wheels)w.rotation.x-=Math.abs(a.v)*dt/.24;
  a.g.position.set(a.x,0,-a.s);a.g.rotation.y=(a.kind==='on'?Math.PI:0)+Math.atan2(-(cx(a.s+.5)-cx(a.s-.5)),1);
  a.drv.rotation.z=a.pomT>0?.08*Math.sin(a.pomT*40):0;
  near=Math.min(near,Math.hypot(a.s-s,a.x-x));}
 /* oncoming autos go once 20 m behind; overtakers start 45 m back, so they only go if they fall 60 m behind */
 autos=autos.filter(a=>{if(a.s<s-(a.kind==='on'?20:60)||a.s>s+145){scene.remove(a.g);return false}return true;});
 engine(near<45?Math.max(0,1-near/45):0);}
const pomV=new T.Vector3();
