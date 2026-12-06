/* Back Lane Roller · gully.js
   The Mumbai gully world: chawl buildings with painted facades (drawn on canvases, with lit windows
   and shop boards), tarpaulin awnings, water tanks and dish antennas, overhead wires with stuck kites,
   black-and-yellow kerb stones, a hazy high-rise skyline, and the dusk look.
   Also WORLDS (the look of each world) and setWorld(), which swaps between the country lane and the gully.
   gullyReset() lays the scenery out for a new run; gullyUpdate() recycles it as the tire rolls on.
   Uses: scene.js, world.js. The shop names are made up. */
/* ---------- facades ---------- */
/* a small seeded random, so each facade looks the same every time */
const seeded=n=>()=>{n=(n*16807)%2147483647;return(n-1)/2147483646;};
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16),f=c=>Math.max(0,Math.min(255,Math.round(c*(1+k))));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`;};
/* wall, trim, floors, shop board colour and name ('' means a closed shutter) */
const FAC=[['#e9a7a0','#2f6b73',3,'#d8402f','OM SAI KIRANA STORES'],['#9fd0c7','#7a3b2e',4,'#f2c94c','SHREE GANESH CHAI'],
['#e8d07a','#2b4f8a',3,'#2b6fd1','BOMBAY CYCLE REPAIR'],['#a9c4e8','#8a3b3b',4,'',''],['#d9b4e0','#3d5a2a',3,'#ee5a36','RAJU PAV BHAJI'],
['#f0b77a','#264a73',4,'#2f8a5a','GUPTA GENERAL STORES'],['#c9d79a','#6b3a63',3,'',''],['#f2ead8','#a2452c',4,'#7a3fa0','MAHALAKSHMI'],
['#b8e0d2','#7a3b2e',3,'#d8402f','CHOTEY CYCLEWALA'],['#f7d6a0','#2b4f8a',4,'#2b2826','RAMBO'],['#cfc1e8','#2f6b73',3,'#2f8a5a','BADE BHAI'],
['#e8b4a0','#3d5a2a',4,'#2b6fd1','GHANSHAAM']];
const PX=64; /* canvas pixels per metre */
function drawFacade(k){const[wall,trim,fl,board,name]=FAC[k],R=seeded(k*977+13),W=8*PX,F=3.2*PX,P=.6*PX,H=Math.round(P+fl*F);
const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=W;a.height=b.height=H;
const x=a.getContext('2d'),g=b.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);
x.fillStyle=wall;x.fillRect(0,0,W,H);
/* monsoon stains running down from the ledges */
for(let i=0;i<16;i++){const sx=R()*W,sw=10+R()*46,top=R()*H*.7,len=60+R()*H*.45,gr=x.createLinearGradient(0,top,0,top+len);
 gr.addColorStop(0,'rgba(45,35,25,0)');gr.addColorStop(.25,'rgba(45,35,25,.13)');gr.addColorStop(1,'rgba(45,35,25,0)');x.fillStyle=gr;x.fillRect(sx,top,sw,len);}
x.fillStyle=shade(wall,-.22);x.fillRect(0,P-10,W,12);
const win=(wx,wy,ww,wh)=>{const lit=R()<.35;x.fillStyle=trim;x.fillRect(wx-6,wy-6,ww+12,wh+12);
 x.fillStyle=lit?'#ffd27a':'#2c3440';x.fillRect(wx,wy,ww,wh);if(lit){g.fillStyle='#e0a040';g.fillRect(wx,wy,ww,wh);}
 x.fillStyle='rgba(30,30,30,.85)';for(let gx=wx+10;gx<wx+ww;gx+=13)x.fillRect(gx,wy,3,wh);x.fillRect(wx,wy+wh/2-2,ww,4);
 x.fillStyle=shade(wall,-.3);x.fillRect(wx-14,wy-20,ww+28,10);};
const laundry=(lx,ly,lw)=>{x.strokeStyle='#3a3a3a';x.lineWidth=2;x.beginPath();x.moveTo(lx,ly);x.quadraticCurveTo(lx+lw/2,ly+8,lx+lw,ly);x.stroke();
 const cl=['#d8402f','#2b6fd1','#f2c94c','#ffffff','#2f8a5a','#e07ab0','#7a3fa0'];for(let cx2=lx+6;cx2<lx+lw-14;cx2+=16+R()*10){x.fillStyle=cl[R()*cl.length|0];x.fillRect(cx2,ly+3,12+R()*8,18+R()*22);}};
for(let f=0;f<fl;f++){const y0=P+f*F,ground=f===fl-1;
 x.fillStyle=shade(wall,-.18);x.fillRect(0,y0+F-12,W,12);
 if(!ground){
  if(R()<.35){/* a balcony with a railing and washing */
   x.fillStyle='#3a2f2a';x.fillRect(150,y0+40,212,F-60);x.fillStyle=trim;x.fillRect(176,y0+48,64,F-70);
   x.fillStyle=shade(wall,-.35);x.fillRect(110,y0+F-74,292,8);x.fillStyle='#2b2826';for(let rx=112;rx<402;rx+=14)x.fillRect(rx,y0+F-66,3,52);x.fillRect(110,y0+F-20,292,5);
   laundry(118,y0+F-80,280);
   x.fillStyle='#4f8a3a';for(let i=0;i<3;i++){x.beginPath();x.arc(36+i*26,y0+F-34,13,0,7);x.fill();}x.fillStyle='#a0522d';x.fillRect(24,y0+F-24,78,12);
  }else{const n=R()<.5?2:3,ww=n===2?104:84,gap=(W-n*ww)/(n+1);
   for(let i=0;i<n;i++){const wx=gap+i*(ww+gap),wy=y0+46;win(wx,wy,ww,108);
    if(R()<.4){x.fillStyle='#e6e3da';x.fillRect(wx+ww+10,wy+58,58,40);x.fillStyle='#9a958c';for(let ay=wy+64;ay<wy+94;ay+=6)x.fillRect(wx+ww+14,ay,50,2);}
    if(R()<.35)laundry(wx-10,wy+122,ww+20);}}
 }else{/* ground floor: a shop with a board, or a rolling shutter */
  const sh=name&&R()<.6;
  if(name){x.fillStyle=board;x.fillRect(16,y0+14,W-32,58);x.strokeStyle='#2b2826';x.lineWidth=4;x.strokeRect(16,y0+14,W-32,58);
   g.fillStyle=shade(board,-.35);g.fillRect(16,y0+14,W-32,58);
   let fs=46;x.font=`900 ${fs}px "Arial Black",Impact,sans-serif`;while(x.measureText(name).width>W-60&&fs>16){fs-=2;x.font=`900 ${fs}px "Arial Black",Impact,sans-serif`;}
   x.textAlign='center';x.textBaseline='middle';x.fillStyle=board==='#f2c94c'?'#2b2826':'#fff6e4';x.fillText(name,W/2,y0+44);g.font=x.font;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#806040';g.fillText(name,W/2,y0+44);}
  const top=y0+(name?84:30),bot=H;
  if(sh||!name){x.fillStyle='#8d9096';x.fillRect(40,top,W-80,bot-top);x.fillStyle='#6e7177';for(let sy=top+6;sy<bot;sy+=10)x.fillRect(40,sy,W-80,3);
   if(!name){x.strokeStyle='#fff6e4';x.lineWidth=4;for(const sx of[70,86,102]){x.beginPath();x.moveTo(sx,bot-20);x.lineTo(sx,bot-90);x.stroke();}x.beginPath();x.moveTo(66,bot-90);x.lineTo(106,bot-90);x.stroke();}
  }else{x.fillStyle='#2a221d';x.fillRect(40,top,W-80,bot-top);g.fillStyle='#5a3a10';g.fillRect(40,top,W-80,bot-top);
   const cl=['#d8402f','#f2c94c','#2b6fd1','#2f8a5a','#e07ab0','#f6e8d0'];for(let sy=top+12;sy<bot-20;sy+=30)for(let sx=52;sx<W-60;sx+=18+R()*10){x.fillStyle=cl[R()*cl.length|0];x.fillRect(sx,sy,12,20);}}
 }}
/* a drain pipe */
x.fillStyle='#5d6066';x.fillRect(W-22,0,9,H);
const tex=c=>{const t=new T.CanvasTexture(c);t.anisotropy=4;return t;};
return{map:tex(a),glow:tex(b),h:fl*3.2+.6};}
const FACADES=FAC.map((f,k)=>{const d=drawFacade(k);d.mat=new T.MeshLambertMaterial({map:d.map,emissive:0xffffff,emissiveMap:d.glow,emissiveIntensity:.8});d.side=new T.MeshLambertMaterial({color:new T.Color(f[0]).multiplyScalar(.78)});return d;});
const roofM=new T.MeshLambertMaterial({color:0x8f8a82});

/* ---------- buildings ---------- */
const gully=new T.Group();scene.add(gully);gully.visible=false;
const boxG=new T.BoxGeometry(1,1,1),FRONT=3,DEPTH=7,NB=22;
const awnG=new T.BoxGeometry(1.5,.05,1),awnM=[0x2f6fd0,0x2a8a6a,0xd8592f,0x2f6fd0].map(c=>ph(c,{side:T.DoubleSide}));
const tankG=new T.CylinderGeometry(.62,.62,1.3,12),tankM=ph(0x1f1d1c),dishG=new T.CircleGeometry(.42,14),dishM=ph(0xc9cdd1,{side:T.DoubleSide});
const blocks=[];
for(const side of[-1,1])for(let i=0;i<NB;i++){const g=new T.Group(),box=new T.Mesh(boxG,[]);box.castShadow=box.receiveShadow=true;g.add(box);
 const awn=new T.Mesh(awnG,awnM[0]);awn.castShadow=true;g.add(awn);
 const tank=new T.Mesh(tankG,tankM);tank.castShadow=true;g.add(tank);
 const dish=new T.Mesh(dishG,dishM);g.add(dish);
 gully.add(g);blocks.push({g,box,awn,tank,dish,side,s:0,w:8});}
const lead={'-1':0,'1':0};
function placeBlock(b,s0){const k=hash(s0*1.7+b.side*31)*FAC.length|0,f=FACADES[k],gap=hash(s0*3.1+b.side)<.22?1.4:0,w=6.5+hash(s0*5.3+b.side*7)*2.5;
 b.s=s0;b.w=w+gap;const sm=s0+w/2,h=hw(sm),d=DEPTH;
 b.box.material=b.side<0?[f.mat,f.side,roofM,f.side,f.side,f.side]:[f.side,f.mat,roofM,f.side,f.side,f.side];
 b.box.scale.set(d,f.h,w);b.box.position.set(b.side*d/2,f.h/2-.2,0);
 b.g.position.set(cx(sm)+b.side*(h+FRONT),0,-sm);b.g.rotation.y=Math.atan2(-(cx(sm+.5)-cx(sm-.5)),1);
 const aw=hash(s0*7.7+b.side)<.55;b.awn.visible=aw;if(aw){b.awn.material=awnM[hash(s0*9.1)*awnM.length|0];b.awn.scale.set(1,1,w*(.55+hash(s0*2.3)*.35));b.awn.position.set(-b.side*.72,3.05,0);b.awn.rotation.set(0,0,b.side*.28);}
 const tk=hash(s0*4.4+b.side*3)<.5;b.tank.visible=tk;if(tk)b.tank.position.set(b.side*1.1,f.h-.2+.65,(hash(s0*6.6)-.5)*w*.6);
 const di=hash(s0*8.8+b.side*5)<.35;b.dish.visible=di;if(di){b.dish.position.set(b.side*.5,f.h+.5,(hash(s0*3.9)-.5)*w*.5);b.dish.rotation.set(-.5,-b.side*1.2,0);}
 lead[b.side]=s0+b.w;}

/* ---------- overhead wires and kites ---------- */
const NW=14,WP=16,wireM=new T.LineBasicMaterial({color:0x2b2826});
const kiteG=new T.PlaneGeometry(.55,.55),kiteM=[0xe0457b,0xf2c94c,0x2f8a5a,0xee5a36,0x7a3fa0].map(c=>new T.MeshLambertMaterial({color:c,side:T.DoubleSide}));
const wires=[];let wireLead=0;
for(let i=0;i<NW;i++){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array(WP*3),3));
 const line=new T.Line(geo,wireM);line.frustumCulled=false;gully.add(line);
 const kite=new T.Mesh(kiteG,kiteM[i%kiteM.length]);gully.add(kite);
 const tg=new T.BufferGeometry();tg.setAttribute('position',new T.BufferAttribute(new Float32Array(6),3));const tail=new T.Line(tg,wireM);tail.frustumCulled=false;gully.add(tail);
 wires.push({line,kite,tail,s:0});}
function placeWire(o,s0){o.s=s0;const s1=s0+(hash(s0*2.9)-.5)*7,y0=7.6+hash(s0*1.3)*1.6,y1=7.6+hash(s0*4.1)*1.6,sag=.8+hash(s0*5.7)*1.1;
 const xa=cx(s0)-(hw(s0)+FRONT-.1),xb=cx(s1)+(hw(s1)+FRONT-.1),p=o.line.geometry.attributes.position.array;
 const at=u=>[xa+(xb-xa)*u,y0+(y1-y0)*u-sag*4*u*(1-u),-(s0+(s1-s0)*u)];
 for(let i=0;i<WP;i++){const q=at(i/(WP-1));p[i*3]=q[0];p[i*3+1]=q[1];p[i*3+2]=q[2];}
 o.line.geometry.attributes.position.needsUpdate=true;
 const ki=hash(s0*6.3)<.4;o.kite.visible=o.tail.visible=ki;
 if(ki){const u=.3+hash(s0*7.9)*.4,q=at(u);o.kite.position.set(q[0],q[1]-.3,q[2]);o.kite.rotation.set(0,(hash(s0)-.5)*.8,Math.PI/4+(hash(s0*3)-.5)*.5);
  const tp=o.tail.geometry.attributes.position.array;tp[0]=q[0];tp[1]=q[1]-.68;tp[2]=q[2];tp[3]=q[0]+.15;tp[4]=q[1]-1.7;tp[5]=q[2];o.tail.geometry.attributes.position.needsUpdate=true;}
 wireLead=s0+9+hash(s0*8.1)*10;}

/* ---------- kerb stones, painted black and yellow ---------- */
const KB=80,KA=-8,kerbG=new T.BoxGeometry(.22,.2,.96);
const kerbs=[0,1].map(k=>{const m=new T.InstancedMesh(kerbG,ph(k?0x2b2826:0xf2c94c),KB);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;gully.add(m);return m;});
const km=new T.Object3D();let kerbAt=NaN;
function placeKerbs(s){const s0=Math.floor(s/2)*2;if(s0===kerbAt)return;kerbAt=s0;const n=[0,0];
 for(let i=0;i<KB;i++){const si=s0+KA+i+.5,c=cx(si),h=hw(si),yaw=Math.atan2(-(cx(si+.5)-cx(si-.5)),1);
  for(const side of[-1,1]){const k=(i+(side>0?1:0))&1;if(n[k]>=KB)continue;km.position.set(c+side*(h+.79),.1,-si);km.rotation.set(0,yaw,0);km.updateMatrix();kerbs[k].setMatrixAt(n[k]++,km.matrix);}}
 kerbs.forEach((m,k)=>{m.count=n[k];m.instanceMatrix.needsUpdate=true;});}

/* ---------- skyline: hazy high-rises far away, carried with the camera ---------- */
const gback=new T.Group();scene.add(gback);gback.visible=false;
{const d=new T.Mesh(new T.CircleGeometry(10,32),new T.MeshBasicMaterial({color:0xffc27a,fog:false}));d.position.set(28,10,-200);gback.add(d);
 const R=seeded(42),cols=[0xb39fb3,0xa592ab,0xc1aab3,0x9d8da6];
 for(let i=0;i<26;i++){const w=8+R()*16,h=18+R()*70,m=new T.Mesh(boxG,new T.MeshBasicMaterial({color:cols[i%4],fog:false}));m.scale.set(w,h,6);m.position.set(-170+i*13+R()*6,h/2-2,-178-R()*14);gback.add(m);}}

/* ---------- worlds ---------- */
const WORLDS={
 country:{name:'Country lane',title:'Roll it down the lane',ditch:'Rolled into the ditch',sky:scene.background,fog:[0xf3d6a8,55,175],hemi:[0xfff1d6,0x5f7d38,.62],sun:[0xffdca0,.78],field:C.meadowDeep,puddle:C.water,
  label:'Game view: a tire rolling down a country lane'},
 gully:{name:'Mumbai gully',title:'Roll it down the gully',ditch:'Rolled into the gutter',sky:skyTex([['#5f8fcf',0],['#a9a6c6',.36],['#f2b08a',.58],['#f6c48c',1]]),fog:[0xe9b48a,28,120],hemi:[0xffe0c2,0x6a5646,.7],sun:[0xffb070,.8],field:GC.ground,puddle:0x7d9a8c,
  label:'Game view: a tire rolling down a narrow Mumbai street between old chawl buildings'}};
function setWorld(id){WID=WORLDS[id]?id:'country';const L=WORLDS[WID],g=WID==='gully';
 scene.background=L.sky;scene.fog.color.setHex(L.fog[0]);scene.fog.near=L.fog[1];scene.fog.far=L.fog[2];
 hemi.color.setHex(L.hemi[0]);hemi.groundColor.setHex(L.hemi[1]);hemi.intensity=L.hemi[2];sun.color.setHex(L.sun[0]);sun.intensity=L.sun[1];
 field.material.color.setHex(L.field);back.visible=!g;gback.visible=g;gully.visible=g;
 for(const t of trees)t.g.visible=!g;for(const p of posts)p.p.visible=p.r.visible=p.r2.visible=!g;
 OB.puddle.m.color.setHex(L.puddle); /* OB is in hazards.js; setWorld only runs once every file has loaded */
 cv.setAttribute('aria-label',L.label);}
/* lay the gully out from the start of the lane (only while the gully is showing) */
function gullyReset(){if(WID!=='gully')return;lead[-1]=lead[1]=-16;wireLead=4;kerbAt=NaN;
 for(const b of blocks)placeBlock(b,lead[b.side]);for(const o of wires)placeWire(o,wireLead);placeKerbs(0);}
function gullyUpdate(s,camX,camY,camZ){if(WID!=='gully')return;
 for(const b of blocks)if(b.s+b.w<s-14)placeBlock(b,lead[b.side]);
 for(const o of wires)if(o.s<s-14)placeWire(o,wireLead);
 placeKerbs(s);gback.position.set(camX,0,camZ);}
