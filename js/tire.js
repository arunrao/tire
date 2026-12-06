/* Back Lane Roller · tire.js
   The three tire models (car, scooter, cycle) under yawG → leanG → spinG, showTire(), the stick, its tip and the hand.
   Uses: scene.js, tires.js. */
/* ---------- the tire ---------- */
/* yawG turns the tire, leanG tilts it, spinG rolls it. All three models hang off spinG;
   only the chosen one is visible. R (rolling radius) and tire (its TIRES entry) follow the choice. */
const yawG=new T.Group(),leanG=new T.Group(),spinG=new T.Group();yawG.add(leanG);leanG.add(spinG);scene.add(yawG);
const tireModels={};
{const rub=ph(C.rubber,{shininess:12}),tread=ph(0x3a3531),wall=ph(0x6d6760),metal=ph(0xc9ced3,{shininess:70,specular:0x777777}),dark=ph(0x6f767d);
const ring=(r,tube,m,rs,ts)=>{const o=new T.Mesh(new T.TorusGeometry(r,tube,rs,ts),m);o.rotation.y=Math.PI/2;o.castShadow=true;return o;};
const treads=(g,n,r,geo)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2,o=new T.Mesh(geo,tread);o.position.set(0,Math.cos(a)*r,Math.sin(a)*r);o.rotation.x=a;o.castShadow=true;g.add(o);}};
/* car: fat tire with sidewall rings and 20 tread blocks (the original tire) */
{const g=new T.Group();g.add(ring(.5,.21,rub,10,30));
[-.17,.17].forEach(x=>{const w=ring(.5,.03,wall,6,30);w.position.x=x;g.add(w);});
treads(g,20,.68,new T.BoxGeometry(.4,.1,.13));tireModels.car=g;}
/* scooter: small chunky tire on a bolted metal hub */
{const g=new T.Group();g.add(ring(.36,.14,rub,10,28));
const hub=new T.Mesh(new T.CylinderGeometry(.25,.25,.2,18),metal);hub.rotation.z=Math.PI/2;hub.castShadow=true;g.add(hub);
const cap=new T.Mesh(new T.CylinderGeometry(.08,.08,.24,10),dark);cap.rotation.z=Math.PI/2;g.add(cap);
const bG=new T.BoxGeometry(.22,.04,.04);for(let i=0;i<5;i++){const a=i/5*Math.PI*2,b=new T.Mesh(bG,dark);b.position.set(0,Math.cos(a)*.15,Math.sin(a)*.15);g.add(b);}
treads(g,16,.49,new T.BoxGeometry(.26,.07,.09));tireModels.scooter=g;}
/* cycle: thin tire on a bare rim with no spokes, the way kids roll it with a stick */
{const g=new T.Group();g.add(ring(.66,.05,rub,8,48));g.add(ring(.6,.035,metal,6,48));
[-.03,.03].forEach(x=>{const e=ring(.57,.012,dark,4,48);e.position.x=x;g.add(e);});
const valve=new T.Mesh(new T.CylinderGeometry(.015,.015,.09,6),metal);valve.position.y=.53;g.add(valve);tireModels.cycle=g;}
for(const k in tireModels){tireModels[k].visible=false;spinG.add(tireModels[k]);}}
let tire=TIRES[0],R=tire.R;
function showTire(id){tire=tireById(id);R=tire.R;for(const k in tireModels)tireModels[k].visible=k===tire.id;}
/* the stick and the hand holding it */
const stick=new T.Group();scene.add(stick);
{const sg=new T.CylinderGeometry(.03,.045,1,7);sg.translate(0,.5,0);const sm=new T.Mesh(sg,ph(0x9a6a3c));sm.castShadow=true;stick.add(sm);
const gg=new T.CylinderGeometry(.055,.055,.13,8);gg.translate(0,.08,0);stick.add(new T.Mesh(gg,ph(C.ember)));}
const tipM=ph(0x3a3531),tip=new T.Mesh(new T.SphereGeometry(.075,8,6),tipM);scene.add(tip);
const hand=new T.Mesh(new T.SphereGeometry(.13,10,8),ph(C.skin));hand.scale.set(1,.8,1.2);scene.add(hand);
const UP=new T.Vector3(0,1,0),vA=new T.Vector3(),vB=new T.Vector3(),vD=new T.Vector3();

