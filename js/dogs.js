/* Back Lane Roller · dogs.js
   Street dogs in the gully. A dog dozes on the footpath; as the tire comes past it wakes, barks and chases,
   running alongside the tire and lunging at it. A nip costs speed and knocks the tire sideways, but never
   ends the run. Outrun the dog (most top out at 8–10 m/s) or steer away from a lunge. A dog gives up after
   three nips, about 7 s, or once it's left 7 m behind, then trots back to the footpath and lies down.
   spawnDogs() is called by spawn() in hazards.js; updateDogs() and clearDogs() by game.js.
   Uses: scene.js, world.js; at run time s, x, v, st, jolt, shake, tire, pop() (game.js), bark() (audio.js), say() (voice.js). */
const COATS=[[0xc8935a,0xe6c79a],[0x8a5a36,0xc9a27a],[0xe8dcc8,0xc8935a],[0x2e2824,0xc8935a]].map(([a,b])=>[ph(a),ph(b)]);
const noseM=ph(0x1d1a18);
const dLegG=new T.CylinderGeometry(.035,.028,.44,5);dLegG.translate(0,-.22,0);
let dogs=[];
function makeDog(coat){const[mA,mB]=COATS[coat],g=new T.Group(),body=new T.Group();g.add(body);
 const add=(geo,m,x,y,z,par=body)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o;};
 add(new T.BoxGeometry(.72,.26,.25),mA,0,.56,0);add(new T.BoxGeometry(.3,.3,.27),mA,.27,.57,0);add(new T.BoxGeometry(.2,.1,.22),mB,.27,.42,0);
 const head=new T.Group();head.position.set(.46,.74,0);body.add(head);
 add(new T.BoxGeometry(.25,.21,.2),mA,0,0,0,head);add(new T.BoxGeometry(.17,.1,.12),mB,.18,-.04,0,head);add(new T.BoxGeometry(.04,.05,.06),noseM,.27,-.01,0,head);
 const ear=new T.ConeGeometry(.05,.14,4);add(ear,mA,-.03,.15,.07,head);add(ear,mA,-.03,.15,-.07,head);
 const tail=new T.Group();tail.position.set(-.36,.64,0);body.add(tail);
 const tm=new T.Mesh(new T.TorusGeometry(.09,.025,5,8,Math.PI*1.4),mA);tm.position.set(-.02,.08,0);tm.castShadow=true;tail.add(tm);
 const legs=[[.27,.09],[.27,-.09],[-.28,.09],[-.28,-.09]].map(([lx,lz])=>{const l=new T.Group();l.position.set(lx,.46,lz);body.add(l);add(dLegG,mA,0,0,0,l);return l;});
 scene.add(g);return{g,body,head,tail,legs};}
/* one dog (two after 500 m, 30% of the time) lying on the footpath at distance at */
function spawnDogs(at){const side=Math.random()<.5?-1:1,n=at>500&&Math.random()<.3?2:1;
 for(let i=0;i<n;i++){const ds=at+i*2.2,m=makeDog(Math.random()*COATS.length|0);
  dogs.push(Object.assign(m,{s:ds,side,x:cx(ds)+side*(hw(ds)+2.1),v:0,mode:'lie',trig:9+Math.random()*6,t:0,lunge:0,lungeCd:.8,bit:false,nips:0,
   max:8+Math.random()*2+Math.min(1.5,at/1200),ph:Math.random()*6,barkT:0,y:0}));}}
const clearDogs=()=>{dogs.forEach(d=>scene.remove(d.g));dogs=[];};
function nip(d){d.bit=true;d.nips++;v=Math.max(0,v-1.3*tire.jolt);jolt=-d.side*.26*tire.jolt;shake=Math.max(shake,.1);pop('Nip!','early');bark(d.side*.5,true);}
function woof(d){d.barkT=.7;bark(Math.max(-1,Math.min(1,(d.x-x)/4)),false);}
function updateDogs(dt){for(const d of dogs){const c=cx(d.s),h=hw(d.s);
 if(d.mode==='lie'){if(d.s-s<d.trig&&d.s-s>-1.5&&st!=='crash'){d.mode='chase';d.t=0;woof(d);if(st==='play'&&Math.random()<.5)say('dog',false,false,300);}}
 else if(d.mode==='chase'){d.t+=dt;d.lungeCd-=dt;
  const want=Math.max(0,Math.min(d.max,(s+.5-d.s)*3+v));d.v+=Math.max(-12*dt,Math.min(12*dt,want-d.v));d.s+=d.v*dt;
  const tx=x+d.side*(d.lunge>0?.2:.85),k=(d.lunge>0?6:3.5)*dt;d.x+=Math.max(-k,Math.min(k,tx-d.x));
  if(d.lunge>0){d.lunge-=dt;if(st==='play'&&!d.bit&&Math.abs(d.s-s)<.8&&Math.abs(d.x-x)<.42+tire.hit)nip(d);}
  else if(d.lungeCd<=0&&Math.abs(d.s-s)<1.5&&Math.abs(d.x-x)<1.5){d.lunge=.4;d.bit=false;d.lungeCd=1.3+Math.random()*.6;woof(d);}
  if(d.t>7||s-d.s>7||d.nips>=3||st==='crash')d.mode='back';}
 else if(d.mode==='back'){d.v=Math.max(0,d.v-6*dt);d.s+=d.v*dt;const tx=c+d.side*(h+2.1),k=1.6*dt;d.x+=Math.max(-k,Math.min(k,tx-d.x));
  if(d.v===0&&Math.abs(tx-d.x)<.05)d.mode='done';}
 d.barkT=Math.max(0,d.barkT-dt);
 /* pose: legs and body follow speed; the tail always wags */
 const run=Math.min(1,d.v/4),moving=d.v>.2||(d.mode==='back'&&Math.abs(d.x-(c+d.side*(h+2.1)))>.05);
 d.ph+=dt*(moving?7+d.v*1.4:0);const sw=moving?Math.sin(d.ph)*(.35+.4*run):0;
 const resting=d.mode==='lie'||d.mode==='done';
 d.legs[0].rotation.z=d.legs[3].rotation.z=resting?1.35:sw;d.legs[1].rotation.z=d.legs[2].rotation.z=resting?-1.35:-sw;
 d.body.position.y=resting?-.33:Math.abs(Math.sin(d.ph))*.05*run;d.head.rotation.z=resting?-.25:d.barkT>0?.25*Math.sin(d.barkT*30):.05;
 d.tail.rotation.x=Math.sin(performance.now()/(resting?400:90)+d.s)*.5;
 const off=Math.abs(d.x-c),gy=off>h+.8&&off<h+1.35?.2:groundY(d.s,d.x-c);d.y+=(gy-d.y)*Math.min(1,dt*10);
 const yaw=resting?Math.PI/2+d.side*.9:Math.PI/2+Math.atan2(-(d.x-(d.px??d.x))/Math.max(dt,1e-3),Math.max(d.v,1))*.6;d.px=d.x;
 d.g.position.set(d.x,d.y,-d.s);d.g.rotation.y=yaw;}
dogs=dogs.filter(d=>{if(d.s<s-15&&d.mode!=='chase'){scene.remove(d.g);return false}return true;});}
const bhowV=new T.Vector3();
