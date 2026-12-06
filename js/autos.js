/* Back Lane Roller · autos.js
   City traffic. VEH lists the vehicle types: here Mumbai's black-and-yellow autorickshaw, with a driver in khaki;
   manila.js adds the jeepney and the tricycle. Each type gives its model (make), half-width aw and half-length al
   in metres, wheel radius wr, horn sound and bubble text, engine pitch, cruising speed and crash line.
   A city's WORLDS entry says which types come towards you (traffic.on) and which overtake (traffic.over).
   The rules are the same for every type (below they say "auto"); distances are for an auto and grow with a longer vehicle.
   Traffic keeps to one side, so from the tire's point of view vehicles use the right half of the street.
   - Oncoming autos come down the right side, honking. If the tire is in their path they brake to a stop and the
     driver yells. Running into one ends the run.
   - Overtaking autos come from behind (out of sight): a "Pom pom!" horn warns first. They pass on the right;
     if the tire is in the way they hang back about 9 m, honking and yelling, and after 3.5 s squeeze past on the
     other side if there's room. They never hit the tire from behind; steering into one as it passes knocks the tire
     sideways and slows it.
   spawnOncoming(at, type) is called by a city's spawn function; overtakers come on a timer in updateAutos().
   Uses: scene.js, world.js; at run time s, x, v, st, jolt, shake, tire, pop(), crash() (game.js),
   pom() and engine() (audio.js), say() (voice.js). */
const autoM={body:ph(0x1f1e1c,{shininess:30}),hood:ph(0xf2c94c,{shininess:20}),seat:ph(0x5a3a22),metal:ph(0x9aa0a6),tyre:ph(0x2b2826),
 glass:new T.MeshPhongMaterial({color:0xbfe0ef,transparent:true,opacity:.45,shininess:90}),lamp:new T.MeshPhongMaterial({color:0xfff2c8,emissive:0xffe9a8}),
 khaki:ph(0xb59a6a),skin:ph(0x9a6a48),hair:ph(0x1d1a18)};
const autoWheelG=new T.CylinderGeometry(.24,.24,.14,12).rotateZ(Math.PI/2);
/* the model faces -z, wheels on the ground at y=0; it returns {g, wheels, drv} like every vehicle model */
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
const VEH={auto:{make:makeAuto,aw:.7,al:1.3,wr:.24,horn:'auto',honk:'Pom pom!',eng:68,cruise:[6,8],crash:'Ran into an auto'}};
let autos=[],overT=12;
const pick=a=>a[Math.random()*a.length|0];
const autoLane=(as,side,aw)=>cx(as)+side*(hw(as)-aw-.25);
/* is the tire clear of a vehicle of half-width aw travelling at lane offset lx? */
const tireClear=(lx,aw)=>Math.abs(x-lx)>aw+tire.hit+.3;
function newVehicle(type,kind,as,extra){const V=VEH[type],m=V.make();
 return Object.assign(m,{type,kind,s:as,side:1,aw:V.aw,al:V.al,wr:V.wr,horn:V.horn,honkTxt:V.honk,eng:V.eng,crashMsg:V.crash,x:autoLane(as,1,V.aw),honkT:0,honked:false,yelled:false,hit:false,pomT:0},extra);}
function spawnOncoming(at,type){if(autos.some(a=>a.kind==='on'&&Math.abs(a.s-at)<60))return;const c=VEH[type].cruise;
 autos.push(newVehicle(type,'on',at,{cruise:-(c[0]+Math.random()*(c[1]-c[0])),v:-7}));}
function spawnOvertaker(type){autos.push(newVehicle(type,'over',s-45,{v:Math.max(9,v+5),wait:0}));}
const clearAutos=()=>{autos.forEach(a=>scene.remove(a.g));autos=[];overT=10+Math.random()*8;};
function honk(a){a.pomT=.6;a.honkT=1.1;pom(Math.max(-1,Math.min(1,(a.x-x)/3)),a.horn);}
function updateAutos(dt){
 const over=STREET&&TH.traffic?TH.traffic.over:null;
 if(over&&st==='play'&&s>80){overT-=dt;if(overT<=0&&!autos.some(a=>a.kind==='over')){spawnOvertaker(pick(over));overT=14+Math.random()*14;}}
 let near=99,nearA=null;
 for(const a of autos){const lx=autoLane(a.s,a.side,a.aw),AW=a.aw,AL=a.al;a.honkT-=dt;a.pomT=Math.max(0,a.pomT-dt);
  if(a.kind==='on'){const gap=a.s-s,blocked=st!=='crash'&&gap>-1&&gap<22.7+AL&&!tireClear(a.x,AW);
   if(!a.honked&&gap<38){a.honked=true;honk(a);}
   if(blocked){a.v=Math.min(0,a.v+9*dt);if(a.honkT<=0)honk(a);if(!a.yelled&&gap<18&&st==='play'){a.yelled=true;say('auto',true);}}
   else a.v=Math.max(a.cruise,a.v-4*dt);
   a.s+=a.v*dt;a.x+=Math.max(-1.5*dt,Math.min(1.5*dt,lx-a.x));
   if(st==='play'&&Math.abs(a.s-s)<AL+.5&&Math.abs(a.x-x)<AW+tire.hit){crash(a.crashMsg);v=0;}}
  else{const gap=s-a.s;
   if(!a.honked&&gap<30){a.honked=true;honk(a);if(st==='play'&&!tireClear(a.x,AW))say('autoback',false,false,500);}
   const ahead=gap<-AL;
   if(!ahead&&gap<11.7+AL&&!tireClear(lx,AW)){ /* stuck behind the tire: hang back, honk, yell, then try the left */
    a.wait+=dt;a.v=Math.max(0,v-(9.5+AL-1.3-gap)*1.5);if(a.honkT<=0)honk(a);
    if(!a.yelled&&a.wait>.6&&st==='play'){a.yelled=true;say('auto',true);}
    if(a.wait>3.5&&tireClear(autoLane(a.s,-a.side,AW),AW)){a.side=-a.side;a.wait=0;}}
   else a.v+=(Math.max(9,v+5)-a.v)*Math.min(1,dt*2);
   a.s+=a.v*dt;a.x+=Math.max(-2*dt,Math.min(2*dt,lx-a.x));
   if(st==='play'&&!a.hit&&Math.abs(a.s-s)<AL+.3&&Math.abs(a.x-x)<AW+tire.hit){a.hit=true;const sd=x>a.x?1:-1;jolt=sd*.35*tire.jolt;v*=.75;shake=.25;pop('Bump!','early');thud();}}
  for(const w of a.wheels)w.rotation.x-=Math.abs(a.v)*dt/a.wr;
  a.g.position.set(a.x,0,-a.s);a.g.rotation.y=(a.kind==='on'?Math.PI:0)+Math.atan2(-(cx(a.s+.5)-cx(a.s-.5)),1);
  a.drv.rotation.z=a.pomT>0?.08*Math.sin(a.pomT*40):0;
  const dn=Math.hypot(a.s-s,a.x-x);if(dn<near){near=dn;nearA=a;}}
 /* oncoming autos go once 20 m behind; overtakers start 45 m back, so they only go if they fall 60 m behind */
 autos=autos.filter(a=>{if(a.s<s-(a.kind==='on'?20:60)||a.s>s+145){scene.remove(a.g);return false}return true;});
 engine(near<45?Math.max(0,1-near/45):0,nearA?nearA.eng:68);}
const pomV=new T.Vector3();
