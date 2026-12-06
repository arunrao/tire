/* Back Lane Roller · scene.js
   Renderer, scene, sky, fog, lights, the material helper ph(), the colour table C,
   and the country backdrop (sun disc, far hills, base field) that follows the camera.
   Sky, fog, light colours and the field colour are swapped per world by setWorld() in gully.js.
   Uses: $ (kit.js), THREE. */
$('boot').remove();
const T=THREE;
const C={meadow:0x7fa845,meadowDeep:0x6a9339,verge:0xa9b05a,dust:0xd9a96c,rut:0xb57f4b,crown:0xe2bb84,mud:0x4a2f1b,rubber:0x2b2826,ember:0xee5a36,hay:0xf2c94c,stone:0x9a958c,wood:0xb5804a,bark:0x6b4a2e,water:0x6fb3d2,leaf:0x5d8f33,leaf2:0x7aa83e,skin:0xe9b48c};
const stage=$('stage'),cv=$('c');
const ren=new T.WebGLRenderer({canvas:cv,antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio||1,2));
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();
scene.fog=new T.Fog(0xf3d6a8,55,175);
const skyTex=stops=>{const g=document.createElement('canvas');g.width=4;g.height=512;const x=g.getContext('2d');const gr=x.createLinearGradient(0,0,0,512);for(const[c,a]of stops)gr.addColorStop(a,c);x.fillStyle=gr;x.fillRect(0,0,4,512);return new T.CanvasTexture(g);};
scene.background=skyTex([['#78b8de',0],['#b7dbe6',.45],['#f7dcae',.62],['#f3c98e',1]]);
const cam=new T.PerspectiveCamera(60,1,.1,400);
const hemi=new T.HemisphereLight(0xfff1d6,0x5f7d38,.62);scene.add(hemi);
const sun=new T.DirectionalLight(0xffdca0,.78);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:140});
scene.add(sun,sun.target);
const ph=(c,o={})=>new T.MeshPhongMaterial(Object.assign({color:c,flatShading:true,shininess:4},o));
/* sun disc + hills, carried with the camera as a backdrop */
const back=new T.Group();scene.add(back);
{const d=new T.Mesh(new T.CircleGeometry(9,32),new T.MeshBasicMaterial({color:0xfff2c8,fog:false}));d.position.set(-40,26,-190);back.add(d);
const hg=new T.SphereGeometry(1,18,10);
[[-120,0xc4cf92,60,14,-180],[-50,0xb5c785,50,11,-185],[30,0xc4cf92,70,16,-182],[110,0xb5c785,55,12,-178],[-85,0xa3bd6e,40,8,-150],[70,0xa3bd6e,45,9,-152],[0,0x9cb866,38,6,-145]].forEach(([x,c,w,h,z])=>{const m=new T.Mesh(hg,new T.MeshBasicMaterial({color:c,fog:false}));m.scale.set(w,h,22);m.position.set(x,-1,z);back.add(m);});}
const field=new T.Mesh(new T.PlaneGeometry(600,600),new T.MeshLambertMaterial({color:C.meadowDeep}));
field.rotation.x=-Math.PI/2;field.position.y=-.75;field.receiveShadow=true;scene.add(field);

