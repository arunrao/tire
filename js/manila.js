/* Back Lane Roller · manila.js
   The Manila street world, built on the city street engine in gully.js: painted concrete houses, some topped
   with a corrugated-sheet floor, sari-sari stores behind wire mesh, a vulcanizing shop, a bakery and walls with
   hand-painted warnings; tangled double wires hung with fiesta bunting; white-and-black kerbs; basketball hoops
   on the footpath; a bright, washed sky after rain.
   Hazards: stacks of plastic crates, a fishball cart, water drums, gas tanks, potholes, humps, and floods
   that slow the tire (soft). Traffic: jeepneys and tricycles come towards you, tricycles overtake (autos.js
   runs them). Roosters dart across the street; a hit slows you down but never ends the run.
   spawnManila() is this world's spawn function. updateRoosters() and clearRoosters() are called by game.js.
   Uses: scene.js, world.js, gully.js, hazards.js, dogs.js, autos.js; at run time s, x, v, st, jolt, shake, tire,
   pop(), puff() (game.js), cluck() (audio.js), say() (voice.js). The shop names are made up. */
/* ---------- the look ---------- */
const GC_MNL={road:0x75726d,mid:0x7e7a74,edge:0x8b867e,kerb:0xd9d4c8,gutter:0x3d4a42,foot:0x9c968b,lot:0x847c70,ground:0x6b655c};
const FAC_MNL=[
 {wall:'#f2e3a4',trim:'#2b6fd1',fl:2,board:'#2b6fd1',name:'ALING NENA SARI-SARI STORE',front:'sari'},
 {wall:'#b9dcc9',trim:'#7a3b2e',fl:3,board:'#d8402f',name:'CARINDERIA NI MANG ESTONG',tin:true},
 {wall:'#d9d4cc',trim:'#3d5a2a',fl:2,board:'#f2c94c',name:'KUYA JUN VULCANIZING',front:'tires'},
 {wall:'#f4c7b0',trim:'#264a73',fl:3,board:'#ee8a2a',name:'PANADERYA NI ATE LOI',front:'bread'},
 {wall:'#a9c4e8',trim:'#8a3b3b',fl:2,board:'',name:'',paint:'BAWAL UMIHI DITO',tin:true},
 {wall:'#e8d6f0',trim:'#2f6b73',fl:3,board:'#2f8a5a',name:'TINDAHAN NI KUYA BOY',front:'sari'},
 {wall:'#f0efe6',trim:'#2b4f8a',fl:2,board:'#2b6fd1',name:'WATER REFILLING STATION'},
 {wall:'#c9d79a',trim:'#6b3a63',fl:3,board:'',name:'',tin:true},
 {wall:'#f7d6a0',trim:'#2b4f8a',fl:2,board:'#d8402f',name:'GUPITAN NI PAREKOY'},
 {wall:'#cfe0e8',trim:'#a2452c',fl:3,board:'',name:'',paint:'BAWAL TUMAMBAY DITO'},
 {wall:'#f2b5a0',trim:'#2f6b73',fl:2,board:'#7a3fa0',name:'MARITES SARI-SARI',front:'sari'},
 {wall:'#e6dcc0',trim:'#3d5a2a',fl:3,board:'#2b2826',name:'LUGAWAN SA KANTO',tin:true}];
const mnl=new T.Group();scene.add(mnl);mnl.visible=false;

/* ---------- basketball hoops on the footpath, the backboard facing the street ---------- */
const hoopM={pole:ph(0x2b6fd1),board:ph(0xf6f2e8),line:ph(0xd8402f),rim:ph(0xee5a36),net:new T.MeshBasicMaterial({color:0xf6f2e8,wireframe:true})};
const hoops=[];let hoopLead=0;
for(let i=0;i<3;i++){const g=new T.Group(),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o;};
 add(new T.CylinderGeometry(.06,.07,3.6,8),hoopM.pole,0,1.8,0);add(new T.BoxGeometry(.75,.08,.08),hoopM.pole,-.37,3.4,0);
 add(new T.BoxGeometry(.05,.85,1.25),hoopM.board,-.76,3.35,0);add(new T.BoxGeometry(.06,.3,.42),hoopM.line,-.77,3.2,0);add(new T.BoxGeometry(.065,.24,.34),hoopM.board,-.775,3.2,0);
 const rim=add(new T.TorusGeometry(.22,.02,6,16),hoopM.rim,-1.02,3.05,0);rim.rotation.x=Math.PI/2;
 add(new T.CylinderGeometry(.22,.14,.36,10,1,true),hoopM.net,-1.02,2.86,0);
 mnl.add(g);hoops.push({g,s:-99});}
function placeHoop(o,s0){o.s=s0;const side=hash(s0*3.7)<.5?-1:1,h=hw(s0);o.g.position.set(cx(s0)+side*(h+2.05),.15,-s0);
 o.g.rotation.y=Math.atan2(-(cx(s0+.5)-cx(s0-.5)),1)+(side>0?0:Math.PI);hoopLead=s0+80+hash(s0*5.1)*90;}

/* ---------- Manila road pieces (OB is in hazards.js) ---------- */
const crateM=ph(0xc8322a),crateD=ph(0x8f2019),bottleM=ph(0x3a2a14,{shininess:60});
/* a stack of red plastic bottle crates */
OB.crates={make:()=>{const g=new T.Group(),n=2+(Math.random()*2|0),cg=new T.BoxGeometry(.62,.3,.46),bg=new T.CylinderGeometry(.035,.035,.1,6);
 for(let i=0;i<n;i++){const c=new T.Mesh(cg,crateM);c.position.set((Math.random()-.5)*.06,.15+i*.31,(Math.random()-.5)*.06);c.rotation.y=(Math.random()-.5)*.2;c.castShadow=true;g.add(c);
  const band=new T.Mesh(new T.BoxGeometry(.64,.06,.48),crateD);band.position.set(c.position.x,c.position.y+.08,c.position.z);band.rotation.y=c.rotation.y;g.add(band);}
 for(let i=0;i<12;i++){const b=new T.Mesh(bg,bottleM);b.position.set(-.22+(i%4)*.15,n*.31+.03,-.15+(i/4|0)*.15);g.add(b);}
 g.rotation.y=(Math.random()-.5)*.5;return g;},hx:.42,hz:.34,y:0,crash:'Ran into a stack of crates'};
/* a fishball cart: steel box on bicycle wheels under a striped umbrella, with a wok of frying fishballs */
const umbT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=4;const x=c.getContext('2d'),cl=['#d8402f','#f2c94c','#2b6fd1','#fff6e4'];
 for(let i=0;i<8;i++){x.fillStyle=cl[i%4];x.fillRect(i*32,0,32,4);}return new T.CanvasTexture(c);})();
OB.fishball={make:()=>{const g=new T.Group(),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o;};
 const steel=ph(0xb9bec4,{shininess:70}),dark=ph(0x2b2826);
 add(new T.BoxGeometry(1.5,.6,.7),steel,0,.72,0);add(new T.BoxGeometry(1.55,.05,.75),ph(0x9aa0a6),0,1.04,0);
 const wh=new T.TorusGeometry(.32,.035,6,18);add(wh,dark,.35,.33,.4);add(wh,dark,.35,.33,-.4);add(new T.CylinderGeometry(.04,.04,.4,6),dark,-.6,.22,0);
 add(new T.CylinderGeometry(.3,.18,.12,14),dark,.3,1.12,0);
 const fb=new T.IcosahedronGeometry(.045,0),fm=[ph(0xd98a3a),ph(0xc96a2a),ph(0xe8b46a)];for(let i=0;i<14;i++){const a=i*2.4,r=.06+(i%3)*.06;add(fb,fm[i%3],.3+Math.cos(a)*r,1.19,Math.sin(a)*r);}
 add(new T.CylinderGeometry(.08,.08,.22,10),ph(0xd8402f),-.35,1.17,.15);add(new T.CylinderGeometry(.07,.07,.2,10),ph(0x6a3a20),-.15,1.16,.18);
 add(new T.CylinderGeometry(.025,.025,1.5,6),dark,-.55,1.8,0);
 const umb=add(new T.ConeGeometry(1.05,.42,8,1,true),new T.MeshLambertMaterial({map:umbT,side:T.DoubleSide}),-.55,2.5,0);umb.castShadow=true;
 g.rotation.y=(Math.random()-.5)*.2;return g;},hx:.85,hz:.55,y:0,crash:'Ran into a fishball cart'};
/* a flood: rainwater over most of the street (sky-grey, ringed by wet tarmac), leaving a dry strip on one side. Soft: it slows the tire.
   Its width comes from OB.flood.w, set by spawnManila() just before it's made */
const floodM=new T.MeshPhongMaterial({color:0x8fb0bc,specular:0xffffff,shininess:120,transparent:true,opacity:.92}),floodRim=new T.MeshLambertMaterial({color:0x4e4b44});
OB.flood={w:3,make:s=>{const g=new T.Group(),w=OB.flood.w,rim=new T.Mesh(ragged(1,16,.12),floodRim),wa=new T.Mesh(ragged(.92,16,.14),floodM);
 rim.scale.set(w/2,1,1.8);wa.scale.set(w/2,1,1.65);wa.position.y=.006;rim.receiveShadow=wa.receiveShadow=true;g.add(rim,wa);
 g.rotation.y=Math.atan2(-(cx(s+.5)-cx(s-.5)),1);g.userData.hx=w/2*.9;return g;},hx:1.5,hz:1.45,y:.014,soft:'flood'};

/* ---------- jeepneys and tricycles (VEH is in autos.js) ---------- */
const jm={chrome:ph(0xd5d9dd,{shininess:90,specular:0x666666}),roof:ph(0xc9cdd1,{shininess:40}),dark:ph(0x1d1b1a),tyre:ph(0x2b2826),
 glass:new T.MeshPhongMaterial({color:0xbfe0ef,transparent:true,opacity:.45,shininess:90}),lamp:new T.MeshPhongMaterial({color:0xfff2c8,emissive:0xffe9a8}),
 sando:ph(0xf3efe6),towel:ph(0xd8c27a),skin:ph(0x9a6a48),hair:ph(0x1d1a18)};
/* a jeepney livery, painted on the long sides: a striped roof edge, windows full of passengers, the body colour
   with a name, and a chrome skirt. Three liveries, made once */
const LIV=[['#d8402f','#f2c94c','KING OF THE ROAD'],['#2b6fd1','#f6e8d0','GOD BLESS OUR TRIP'],['#f2c94c','#2f8a5a','MAHAL KO SI INAY']];
const livT=LIV.map(([base,acc,name])=>{const c=document.createElement('canvas');c.width=512;c.height=192;const x=c.getContext('2d');
 x.fillStyle=base;x.fillRect(0,0,512,192);for(let i=0;i<512;i+=24){x.fillStyle=i%48?acc:'#fff6e4';x.fillRect(i,4,12,18);}
 x.fillStyle='#d5d9dd';x.fillRect(0,26,512,6);
 for(let wx=60;wx<500;wx+=56){x.fillStyle='#1d2228';x.fillRect(wx,36,46,54);if(Math.random()<.6){x.fillStyle='#5a3e2c';x.beginPath();x.arc(wx+23,62,11,0,7);x.fill();x.fillStyle='#1d1a18';x.fillRect(wx+12,48,22,8);
  x.fillStyle=['#d8402f','#2b6fd1','#f6e8d0','#2f8a5a'][Math.random()*4|0];x.fillRect(wx+9,74,28,16);}x.fillStyle='#d5d9dd';x.fillRect(wx+46,36,10,54);}
 x.fillStyle='#d5d9dd';x.fillRect(0,92,512,5);x.fillStyle=acc;x.fillRect(0,104,512,8);x.fillRect(0,150,512,5);
 x.font='900 30px "Arial Black",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#2b2826';x.fillText(name,258,132);x.fillStyle='#fff6e4';x.fillText(name,256,130);
 for(let i=0;i<512;i+=16){x.fillStyle=i%32?'#c4c8cc':'#e4e7ea';x.fillRect(i,160,16,32);}
 const t=new T.CanvasTexture(c);t.anisotropy=4;return t;});
const routeT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=56;const x=c.getContext('2d');x.fillStyle='#fff6e4';x.fillRect(0,0,256,56);
 x.font='900 22px "Arial Black",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#d8402f';x.fillText('DIVISORIA · CUBAO',128,29);return new T.CanvasTexture(c);})();
const jWheelG=new T.CylinderGeometry(.38,.38,.22,14).rotateZ(Math.PI/2),tWheelG=new T.CylinderGeometry(.27,.27,.12,12).rotateZ(Math.PI/2);
/* faces -z; the driver sits on the left */
function makeJeep(){const g=new T.Group(),k=Math.random()*LIV.length|0,body=ph(LIV[k][0]),side=new T.MeshLambertMaterial({map:livT[k]});
 const add=(geo,m,x,y,z,par=g)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o;};
 add(new T.BoxGeometry(1.9,1.5,3.6),[side,side,jm.roof,jm.dark,jm.dark,body],0,1.2,.5);                 /* the long body, open at the back */
 add(new T.BoxGeometry(2,.1,4.3),jm.roof,0,2,.25);                                                     /* roof */
 add(new T.BoxGeometry(1.7,.6,1.2),body,0,.95,-1.9);add(new T.BoxGeometry(1.74,.05,1.1),jm.chrome,0,1.27,-1.9); /* hood */
 add(new T.BoxGeometry(1.3,.45,.06),jm.chrome,0,.95,-2.52);for(const sx of[-.62,.62])add(new T.CylinderGeometry(.12,.12,.06,12).rotateX(Math.PI/2),jm.lamp,sx,1.02,-2.53);
 add(new T.BoxGeometry(2.05,.16,.16),jm.chrome,0,.45,-2.6);                                            /* bumper */
 add(new T.BoxGeometry(1.8,.6,.05),jm.glass,0,1.62,-1.33).rotation.x=-.1;                             /* windscreen */
 for(const sx of[-.32,.32]){add(new T.BoxGeometry(.06,.24,.26),jm.chrome,sx,1.42,-2.3);}               /* chrome horses on the hood */
 for(const sx of[-.92,.92]){add(new T.CylinderGeometry(.012,.012,.9,4),jm.chrome,sx,2.45,-1.6);add(new T.BoxGeometry(.02,.16,.24),ph(sx<0?0xd8402f:0x2b6fd1,{side:T.DoubleSide}),sx,2.82,-1.48);} /* antennas with pennants */
 add(new T.BoxGeometry(1.5,.32,.06),new T.MeshLambertMaterial({map:routeT}),0,2.22,-1.7);              /* route sign */
 const drv=new T.Group();drv.position.set(-.45,1,-.95);g.add(drv);
 add(new T.BoxGeometry(.42,.5,.26),jm.sando,0,.3,0,drv);add(new T.BoxGeometry(.12,.04,.3),jm.towel,.12,.56,0,drv);
 add(new T.SphereGeometry(.13,8,6),jm.skin,0,.69,-.02,drv);add(new T.SphereGeometry(.135,8,6,0,Math.PI*2,0,Math.PI/2),jm.hair,0,.72,0,drv);
 const wheels=[[-.86,-1.75],[.86,-1.75],[-.86,1.55],[.86,1.55]].map(([wx,wz])=>add(jWheelG,jm.tyre,wx,.38,wz));
 scene.add(g);return{g,wheels,drv};}
/* a tricycle: a motorbike with a roofed sidecar on its right; faces -z */
const TRK=[0x2b6fd1,0xd8402f,0x2f8a5a,0xf2c94c];
function makeTrike(){const g=new T.Group(),col=ph(TRK[Math.random()*TRK.length|0]),add=(geo,m,x,y,z,par=g)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o;};
 add(new T.BoxGeometry(.22,.3,1.1),col,-.38,.6,0);add(new T.BoxGeometry(.24,.08,.55),jm.dark,-.38,.82,.15);
 add(new T.CylinderGeometry(.02,.02,.55,5),jm.chrome,-.38,.85,-.5).rotation.x=.4;add(new T.BoxGeometry(.6,.03,.03),jm.chrome,-.38,1.08,-.58);
 add(new T.BoxGeometry(.85,.85,1.35),col,.32,.75,.05);add(new T.BoxGeometry(.87,.08,1.37),ph(0xfff6e4),.32,.95,.05);   /* sidecar, with a white band */
 add(new T.BoxGeometry(.8,.45,.04),jm.glass,.32,1.42,-.6);
 for(const[px,pz]of[[-.5,-.6],[.7,-.6],[-.5,.7],[.7,.7]])add(new T.BoxGeometry(.04,.62,.04),jm.chrome,px,1.42,pz);
 add(new T.BoxGeometry(1.45,.06,1.6),col,.1,1.74,.05);                                                /* roof over both */
 add(new T.CylinderGeometry(.1,.1,.06,10).rotateX(Math.PI/2),jm.lamp,-.38,.88,-.62);
 const drv=new T.Group();drv.position.set(-.38,.88,.12);g.add(drv);
 add(new T.BoxGeometry(.36,.46,.24),ph([0xf3efe6,0x2b6fd1,0xee5a36][Math.random()*3|0]),0,.27,0,drv);add(new T.SphereGeometry(.12,8,6),jm.skin,0,.62,-.02,drv);add(new T.SphereGeometry(.125,8,6,0,Math.PI*2,0,Math.PI/2),jm.hair,0,.65,0,drv);
 const wheels=[[-.38,-.55],[-.38,.45],[.72,.2]].map(([wx,wz])=>add(tWheelG,jm.tyre,wx,.27,wz));
 scene.add(g);return{g,wheels,drv};}
VEH.jeep={make:makeJeep,aw:1,al:2.6,wr:.38,horn:'jeep',honk:'Beep beep!',eng:46,cruise:[4.5,6],crash:'Ran into a jeepney'};
VEH.trike={make:makeTrike,aw:.78,al:1,wr:.27,horn:'trike',honk:'Meep meep!',eng:92,cruise:[5,7],crash:'Ran into a tricycle'};

/* ---------- roosters ----------
   A rooster scratches about on the footpath. As the tire comes within 12–22 m it squawks and dashes across the
   street, sometimes stopping in the middle to peck. Hitting one costs speed and a jolt, then it flaps off. */
const roostM={body:ph(0xa0462a),neck:ph(0xd0782e),tail:ph(0x1f3a2a,{shininess:40}),comb:ph(0xd8202a),beak:ph(0xf2c94c),leg:ph(0xe0b040)};
let roosters=[];
function makeRooster(){const g=new T.Group(),body=new T.Group();g.add(body);const add=(geo,m,x,y,z,par=body)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o;};
 add(new T.SphereGeometry(.16,8,6),roostM.body,0,.42,0).scale.set(1.3,1,.9);
 const head=new T.Group();head.position.set(.17,.6,0);body.add(head);
 add(new T.SphereGeometry(.085,8,6),roostM.neck,0,0,0,head);add(new T.BoxGeometry(.09,.07,.025),roostM.comb,0,.09,0,head);add(new T.BoxGeometry(.03,.06,.02),roostM.comb,.05,-.07,0,head);
 add(new T.ConeGeometry(.025,.07,4).rotateZ(-Math.PI/2),roostM.beak,.1,0,0,head);
 for(let i=0;i<3;i++){const t=add(new T.BoxGeometry(.04,.32,.08),roostM.tail,-.2,.58,(i-1)*.05);t.rotation.z=.5+i*.25;}
 const wings=[-1,1].map(sd=>add(new T.BoxGeometry(.22,.12,.03),roostM.neck,-.02,.46,sd*.15));
 const legs=[-1,1].map(sd=>add(new T.CylinderGeometry(.015,.015,.26,4),roostM.leg,0,.13,sd*.05));
 scene.add(g);return{g,body,head,wings,legs};}
function spawnRooster(at){const side=Math.random()<.5?-1:1,m=makeRooster(),c=cx(at),h=hw(at);
 roosters.push(Object.assign(m,{s:at,side,dir:-side,x:c+side*(h+1.9),mode:'peck',trig:12+Math.random()*10,spd:2.6+Math.random()*1.1,stopT:Math.random()<.35?.7:0,
  ph:Math.random()*6,y:.15,vy:0,hit:false}));}
const clearRoosters=()=>{roosters.forEach(r=>scene.remove(r.g));roosters=[];};
function updateRoosters(dt){for(const r of roosters){const c=cx(r.s),h=hw(r.s),off=r.x-c;
 if(r.mode==='peck'&&r.s-s<r.trig&&r.s-s>-1&&st!=='crash'){r.mode='run';cluck(Math.max(-1,Math.min(1,(r.x-x)/4)));if(st==='play'&&Math.random()<.5)say('manok',false,false,250);}
 if(r.mode==='run'){r.x+=r.dir*r.spd*dt;if(r.stopT>0&&Math.abs(off)<.4){r.mode='stop';}if(off*r.dir>h+1.9)r.mode='done';}
 else if(r.mode==='stop'){r.stopT-=dt;if(r.stopT<=0)r.mode='run';}
 else if(r.mode==='flee'){r.x+=r.dir*5.5*dt;r.s+=2*dt;r.vy-=14*dt;r.y+=r.vy*dt;const gy=groundY(r.s,r.x-c);if(r.y<gy){r.y=gy;r.vy=0;}if(off*r.dir>h+1.9)r.mode='done';}
 if(st==='play'&&!r.hit&&(r.mode==='run'||r.mode==='stop')&&Math.abs(r.s-s)<.45&&Math.abs(r.x-x)<.22+tire.hit){
  r.hit=true;r.mode='flee';r.vy=4.2;v=Math.max(0,v-1.4*tire.jolt);jolt=(x>r.x?1:-1)*.2*tire.jolt;shake=Math.max(shake,.1);pop('Squawk!','early');cluck(0);puff(r.x,.5,-r.s,5);}
 /* pose */
 const moving=r.mode==='run'||r.mode==='flee';r.ph+=dt*(moving?22:3);
 r.legs[0].rotation.z=moving?Math.sin(r.ph)*.7:0;r.legs[1].rotation.z=moving?-Math.sin(r.ph)*.7:0;
 const flap=r.mode==='flee'?Math.sin(r.ph*1.6)*1.1:moving?Math.sin(r.ph)*.25:0;r.wings[0].rotation.x=flap;r.wings[1].rotation.x=-flap;
 r.head.position.y=r.mode==='peck'||r.mode==='stop'||r.mode==='done'?.6-Math.max(0,Math.sin(r.ph*2))*.22:.6;
 if(r.mode!=='flee'){const a=Math.abs(off),gy=a>h+.8&&a<h+1.35?.22:groundY(r.s,off);r.y+=(gy-r.y)*Math.min(1,dt*12);}
 r.g.position.set(r.x,r.y,-r.s);r.g.rotation.y=moving||r.mode==='stop'?(r.dir>0?0:Math.PI):Math.PI/2+r.side*.6;}
 roosters=roosters.filter(r=>{if(r.s<s-15){scene.remove(r.g);return false}return true;});}

/* ---------- spawning ---------- */
function spawnManila(at){const h=hw(at),c=cx(at),r=Math.random(),sd=Math.random()<.5?-1:1;
 if(at>240&&r<.18&&h>2.3){addOb('drum',c-h+.6,at);addOb('crates',c+h-.55,at);return;}
 if(at>130&&Math.random()<.1)spawnDogs(at+3);
 if(at>90&&Math.random()<.12)spawnRooster(at+5);
 if(at>100&&Math.random()<.1)spawnOncoming(at+8,pick(WORLDS.manila.traffic.on));
 if(at>80&&r>.9){addOb('breaker',c,at);return;}
 if(at>150&&r>.82){const w=2*h*(.55+Math.random()*.25);OB.flood.w=w;addOb('flood',c+sd*(h-w/2+.05),at);return;}
 if(Math.random()<.35)addOb('pebbles',c+(Math.random()*2-1)*Math.max(0,h-.9),at+6);
 const ty=at<160?['crates','puddle','drum','gas','pothole','pothole']:['crates','puddle','drum','gas','fishball','crates','pothole','pothole',...(at>200?['bigpothole','bigpothole']:[])],t=pick(ty);
 if(t==='fishball'){addOb('fishball',c+sd*(h-.95),at);return;}
 const room=Math.max(0,h-OB[t].hx-.25);addOb(t,c+(Math.random()*2-1)*room,at);}

/* ---------- the world ---------- */
WORLDS.manila={name:'Manila street',title:'Roll it down the kalye',inTxt:' in Manila',ditch:'Rolled into the gutter',street:true,gc:GC_MNL,fac:makeFacades(FAC_MNL,100),
 awn:awnMats([0x9aa3a8,0xa0623a,0x2f6fd0,0x5aa07a]),roof:0x9b5a3a,kerb:[0xf4f1e8,0x2b2826],bunting:true,wires2:true,
 skyline:[0x9fb0bf,0x8ea1b2,0xaab8c4,0x95a3ad],disc:0xfff0c0,traffic:{on:['jeep','jeep','trike'],over:['trike']},
 sky:skyTex([['#3f86d6',0],['#93c0e2',.38],['#e2e6dc',.6],['#f3dcae',1]]),fog:[0xe2e2d4,30,125],hemi:[0xf4f6ff,0x5c6a5a,.74],sun:[0xfff0c8,.86],field:GC_MNL.ground,puddle:0x6f7f7a,
 label:'Game view: a tire rolling down a busy Manila street between sari-sari stores, under tangled wires and fiesta bunting',
 group:mnl,spawn:spawnManila,reset:()=>{hoopLead=30+Math.random()*40;for(const o of hoops)placeHoop(o,hoopLead);},update:s=>{for(const o of hoops)if(o.s<s-14)placeHoop(o,hoopLead);}};
