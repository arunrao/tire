/* Back Lane Roller · tire.js
   The tire model (yawG → leanG → spinG), the stick, its tip and the hand.
   Uses: scene.js. */
/* ---------- the tire ---------- */
const R=.7;
const yawG=new T.Group(),leanG=new T.Group(),spinG=new T.Group();yawG.add(leanG);leanG.add(spinG);scene.add(yawG);
{const body=new T.Mesh(new T.TorusGeometry(.5,.21,10,30),ph(C.rubber,{shininess:12}));body.rotation.y=Math.PI/2;body.castShadow=true;spinG.add(body);
const wall=ph(0x6d6760);[-.17,.17].forEach(x=>{const w=new T.Mesh(new T.TorusGeometry(.5,.03,6,30),wall);w.rotation.y=Math.PI/2;w.position.x=x;spinG.add(w);});
const trG=new T.BoxGeometry(.4,.1,.13),trM=ph(0x3a3531);
for(let i=0;i<20;i++){const a=i/20*Math.PI*2,t=new T.Mesh(trG,trM);t.position.set(0,Math.cos(a)*.68,Math.sin(a)*.68);t.rotation.x=a;t.castShadow=true;spinG.add(t);}}
/* the stick and the hand holding it */
const stick=new T.Group();scene.add(stick);
{const sg=new T.CylinderGeometry(.03,.045,1,7);sg.translate(0,.5,0);const sm=new T.Mesh(sg,ph(0x9a6a3c));sm.castShadow=true;stick.add(sm);
const gg=new T.CylinderGeometry(.055,.055,.13,8);gg.translate(0,.08,0);stick.add(new T.Mesh(gg,ph(C.ember)));}
const tipM=ph(0x3a3531),tip=new T.Mesh(new T.SphereGeometry(.075,8,6),tipM);scene.add(tip);
const hand=new T.Mesh(new T.SphereGeometry(.13,10,8),ph(C.skin));hand.scale.set(1,.8,1.2);scene.add(hand);
const UP=new T.Vector3(0,1,0),vA=new T.Vector3(),vB=new T.Vector3(),vD=new T.Vector3();

