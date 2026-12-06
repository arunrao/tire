/* Back Lane Roller · tires.js
   The three tires as data: name, description, 1–5 ratings for the picker, physics multipliers
   and an icon. No three.js needed, so the Lane kit can show tires even if the 3D library fails.
   Loaded by index.html before kit.js. Used by kit.js (Lane kit), tire.js (models) and game.js (physics, picker).

   Physics fields (1 = the original tire's behaviour):
   R, half   rolling radius and half-thickness of the model (m)
   hit       half-width used for collisions (m)
   push      multiplier on every speed-adding push
   fric      multiplier on rolling friction (lower holds speed longer)
   steer     multiplier on sideways steering speed
   grav      multiplier on the hill effect (heavier tires climb harder and run faster downhill)
   slowV     speed (m/s) below which the tire wobbles; "Push!" shows just above it
   topV      speed (m/s) below which, for 0.9 s, the tire topples
   pw        Perfect window, seconds after the last push
   jolt      multiplier on sideways jolts (too-early pushes, later pebbles and potholes)
   puddle    multiplier on puddle drag */
const TIRES=[
 {id:'cycle',name:'Cycle tire',blurb:'Light and quick: fast to speed up, sharp steering and a forgiving rhythm, but it gets knocked about and wobbles sooner.',
  stats:{'Pick-up':5,Steering:5,Toughness:2,Glide:2},
  R:.71,half:.05,hit:.12,push:1.15,fric:1.15,steer:1.25,grav:.9,slowV:3.8,topV:1.5,pw:[.46,.70],jolt:1.4,puddle:1.3},
 {id:'scooter',name:'Scooter tire',blurb:'The all-rounder: middle of the road at everything.',
  stats:{'Pick-up':3,Steering:3,Toughness:3,Glide:3},
  R:.52,half:.14,hit:.17,push:1,fric:1,steer:1,grav:1,slowV:3.4,topV:1.3,pw:[.48,.68],jolt:1,puddle:1},
 {id:'car',name:'Car tire',blurb:'Heavy and fat: holds its speed, shrugs off knocks and flies downhill, but slow to get going, wide in turns and hard work up hills.',
  stats:{'Pick-up':2,Steering:2,Toughness:5,Glide:5},
  R:.7,half:.21,hit:.22,push:.85,fric:.7,steer:.8,grav:1.12,slowV:3,topV:1.1,pw:[.5,.66],jolt:.6,puddle:.7}];
const tireById=id=>TIRES.find(t=>t.id===id)||TIRES[0];

/* side-view icons, 48 × 48 */
{const ring=(r)=>`M${24-r} 24a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`;
 const around=(n,r,f)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return f(24+Math.sin(a)*r,24-Math.cos(a)*r,a*180/Math.PI);}).join('');
 const ICON={
  cycle:`<circle cx="24" cy="24" r="19.5" fill="none" stroke="#2b2826" stroke-width="3.5"/><circle cx="24" cy="24" r="16" fill="none" stroke="#a9afb5" stroke-width="2.6"/><circle cx="24" cy="24" r="14.2" fill="none" stroke="#6f767d" stroke-width="1"/><rect x="23.1" y="9.5" width="1.8" height="3.6" rx=".6" fill="#a9afb5"/>`,
  scooter:`${around(16,17.6,(x,y,d)=>`<rect x="${(x-1.6).toFixed(1)}" y="${(y-1.4).toFixed(1)}" width="3.2" height="2.8" rx=".6" fill="#2b2826" transform="rotate(${d.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`)}<circle cx="24" cy="24" r="16.5" fill="#2b2826"/><circle cx="24" cy="24" r="9.5" fill="#c9cdd1" stroke="#2b2826" stroke-width="1.5"/>${around(5,5.6,(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.2" fill="#6f767d"/>`)}<circle cx="24" cy="24" r="2.4" fill="#6f767d"/>`,
  car:`${around(20,21.4,(x,y,d)=>`<rect x="${(x-1.7).toFixed(1)}" y="${(y-1.5).toFixed(1)}" width="3.4" height="3" rx=".6" fill="#2b2826" transform="rotate(${d.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`)}<path fill-rule="evenodd" fill="#2b2826" d="${ring(20.5)}${ring(10)}"/><circle cx="24" cy="24" r="15" fill="none" stroke="#6d6760" stroke-width="1.4"/>`};
 for(const t of TIRES)t.icon=`<svg viewBox="0 0 48 48" aria-hidden="true">${ICON[t.id]}</svg>`;}

/* one tire card: a radio button in the game's picker, or a static card in the Lane kit */
function tireCard(t,picker){
 const bars=Object.entries(t.stats).map(([k,n])=>`<span>${k}</span><span class="pips" role="img" aria-label="${n} out of 5">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(5-n)}</span>`).join('');
 const inner=`${t.icon}<b>${t.name}</b><span class="bars">${bars}</span>`;
 return picker?`<label class="tcard" data-id="${t.id}"><input type="radio" name="tire" value="${t.id}" aria-describedby="tdesc">${inner}</label>`
              :`<div class="tcard">${inner}<p>${t.blurb}</p></div>`;}
