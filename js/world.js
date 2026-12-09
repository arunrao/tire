/* Back Lane Roller · world.js
   The lane: centre line cx(), half-width hw(), height elev(), slope(), ground height groundY(),
   the recycled ground strips (chunks, fill), and country scenery (trees, fence posts and rails).
   Each lane function has two shapes: the country lane (rolling hills, ditches) or a city street
   (flat, narrow, kerbs and open gutters), used by every city world ('gully' is Mumbai, 'manila' is Manila).
   WID names the world and STREET is true in a city; setWorld() in gully.js changes both, and GC, the street colours.
   Uses: scene.js. */
let WID='country',STREET=false;
/* ---------- the lane ---------- */
const cx=s=>STREET?2.4*Math.sin(s/64)+1.1*Math.sin(s/27+2)-1.1*Math.sin(2):7*Math.sin(s/90)+3*Math.sin(s/37+1)-3*Math.sin(1);
const hw=s=>STREET?Math.max(1.9,2.7-s/2000)+.2*Math.sin(s/41):Math.max(2.15,3.4-s/1600)+.35*Math.sin(s/53);
const hash=n=>{const v=Math.sin(n)*43758.5453;return v-Math.floor(v)};
/* hills: flat for 60 m, rolling hills up to about 7 m high by 400 m */
const sm=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
const elev=s=>STREET?0:sm((s-60)/340)*(2.3*(1+Math.sin(s/47-1.5))+1.4*(1+Math.sin(s/23+.7)));
const slope=s=>elev(s+.5)-elev(s-.5);
const GRAV=25; /* m/s² of speed change per unit of slope, about 2.5× real gravity so hills matter */
/* cross-section: [offset, height, colour, mode] mode 0 follows the lane, 1 follows 60% of it, 2 is absolute */
/* street colours (Mumbai's here; each city sets its own in WORLDS): road, its middle and edges, painted kerb,
   open gutter, footpath, the lots behind the houses, far ground */
let GC={road:0x4e5054,mid:0x55575b,edge:0x66645f,kerb:0xd6cdbb,gutter:0x4b5537,foot:0xb19f86,lot:0x8a7f72,ground:0x6e655b};
const gullySection=h=>{const L=[[-90,-.75,GC.ground,2],[-44,.15,GC.lot,0],[-(h+2.9),.15,GC.foot,0],[-(h+1.4),.15,GC.foot,0],[-(h+1.3),-.45,GC.gutter,0],[-(h+.85),-.45,GC.gutter,0],[-(h+.75),.12,GC.kerb,0],[-h,0,GC.edge,0],[-h*.5,0,GC.road,0],[0,0,GC.mid,0]];
return L.concat(L.slice(0,9).reverse().map(([o,y,c,m])=>[-o,y,c,m]));};
const section=h=>{if(STREET)return gullySection(h);const L=[[-90,-.75,C.meadowDeep,2],[-44,-.06,C.meadowDeep,1],[-(h+2.9),0,C.meadow,0],[-(h+2.3),-.5,C.mud,0],[-(h+.85),-.5,C.mud,0],[-(h+.3),.02,C.verge,0],[-h,0,C.dust,0],[-h*.6,-.01,C.rut,0],[-h*.3,0,C.dust,0],[0,.02,C.crown,0]];
return L.concat(L.slice(0,9).reverse().map(([o,y,c,m])=>[-o,y,c,m]));};
const groundY=(s,off)=>{if(STREET){const a=Math.abs(off),h=hw(s);return a<=h+.8?0:a<h+1.35?-.45:.15;}const e=elev(s),h=hw(s),a=Math.abs(off);if(a<=h+2.9)return e;if(a>=44)return e*.6;return e+(e*.6-e)*(a-(h+2.9))/(44-(h+2.9));};
const LEN=40,ROWS=LEN+1,NC=19,NCH=6;
const groundMat=new T.MeshLambertMaterial({vertexColors:true});
const tc=new T.Color();
const chunks=[];
for(let i=0;i<NCH;i++){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(ROWS*NC*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(ROWS*NC*3),3));
const idx=[];for(let r=0;r<ROWS-1;r++)for(let k=0;k<NC-1;k++){const a=r*NC+k,b=a+1,c=a+NC,d=c+1;idx.push(a,b,c,b,d,c);}g.setIndex(idx);
const m=new T.Mesh(g,groundMat);m.receiveShadow=true;scene.add(m);chunks.push({m,start:0});}
function fill(ch,start){ch.start=start;const g=ch.m.geometry,p=g.attributes.position.array,c=g.attributes.color.array;
for(let r=0;r<ROWS;r++){const s=start+r,x0=cx(s),cs=section(hw(s)),e=elev(s);
for(let k=0;k<NC;k++){const[o,y,hex,md]=cs[k],i=(r*NC+k)*3,j=.93+.12*hash(s*12.9+k*78.2);
p[i]=x0+o;p[i+1]=md===2?y:y+(md===1?e*.6:e);p[i+2]=-s;tc.setHex(hex);c[i]=tc.r*j;c[i+1]=tc.g*j;c[i+2]=tc.b*j;}}
g.attributes.position.needsUpdate=true;g.attributes.color.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();}

/* ---------- scenery: trees and a fence ---------- */
const trunkG=new T.CylinderGeometry(.18,.26,1.6,6),blobG=new T.IcosahedronGeometry(1.5,0),popG=new T.ConeGeometry(1,4.6,7);
const trunkM=ph(C.bark),leafM=[ph(C.leaf),ph(C.leaf2),ph(0x4b7a2b)];
const trees=[];
for(let i=0;i<44;i++){const g=new T.Group(),tr=new T.Mesh(trunkG,trunkM);tr.position.y=.8;tr.castShadow=true;g.add(tr);
const pop=i%3===0,cn=new T.Mesh(pop?popG:blobG,leafM[i%3]);cn.position.y=pop?3.6:2.6;cn.castShadow=true;g.add(cn);scene.add(g);trees.push({g,s:0,side:0,off:0});}
const placeTree=(t,s)=>{t.s=s;t.side=hash(s*3.3)<.5?-1:1;t.off=4.2+hash(s*7.1)*20;const sc=.75+hash(s*1.9)*.7;t.g.scale.set(sc,sc,sc);t.g.rotation.y=hash(s)*6;t.g.position.set(cx(s)+t.side*(hw(s)+t.off),groundY(s,hw(s)+t.off)-.05,-s);};
const postG=new T.BoxGeometry(.14,1,.14),railG=new T.BoxGeometry(.07,.09,1),postM=ph(0x8a5d36);
const posts=[];const PS=3.5;
for(let i=0;i<70;i++){const p=new T.Mesh(postG,postM),r=new T.Mesh(railG,postM),r2=new T.Mesh(railG,postM);p.castShadow=r.castShadow=true;scene.add(p,r,r2);posts.push({p,r,r2,s:0});}
const placePost=(o,s)=>{o.s=s;const x1=cx(s)+hw(s)+3,x2=cx(s+PS)+hw(s+PS)+3,dx=x2-x1,len=Math.hypot(dx,PS);
const e1=elev(s),e2=elev(s+PS);o.p.position.set(x1,.5+e1,-s);[o.r,o.r2].forEach((r,k)=>{r.position.set((x1+x2)/2,(k?.45:.82)+(e1+e2)/2,-s-PS/2);r.rotation.set(Math.atan2(e2-e1,PS),Math.atan2(-dx,PS),0,'YXZ');r.scale.z=Math.hypot(len,e2-e1);});};

