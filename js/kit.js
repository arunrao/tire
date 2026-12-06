/* Back Lane Roller · kit.js
   Shared helper $ and the content of the Lane kit (design system) section, including the tire cards from tires.js.
   Then, if three.js loaded, loads the game scripts in order; otherwise shows a message.
   The game files are classic scripts that share one global scope, in this order:
   scene → world → tire → hazards → audio → game. Each file may use names from the files before it. */
const $=id=>document.getElementById(id);
/* ---------- design kit content ---------- */
const SW=[['Sky','#8ec5e0','Backdrop, focus rings'],['Haze','#f6d7a6','Horizon and fog'],['Meadow','#86b24a','Verges, full speed'],['Dust','#e0b276','The lane itself'],['Mud','#5a3a22','Ditches: danger'],['Rubber','#2b2826','Tire, outlines, ink'],['Ember','#ee5a36','Push, warnings, grip'],['Hay','#f2c94c','Bales, best score']];
$('sw').innerHTML=SW.map(([n,h,r])=>`<div><i style="background:${h}"></i><p><b>${n}</b>${h}<br>${r}</p></div>`).join('');
const PC=[['Rock','Ends the run',`<path d="M6 36l6-16 14-8 12 8 4 16z" fill="#9a958c" stroke="#2b2826" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 20l14-8 4 10z" fill="#c4bfb4"/>`],
['Hay bale','Ends the run',`<rect x="5" y="12" width="38" height="24" rx="8" fill="#f2c94c" stroke="#2b2826" stroke-width="2.5"/><path d="M15 13v22M24 13v22M33 13v22" stroke="#c99a25" stroke-width="2"/>`],
['Crate','Ends the run',`<rect x="9" y="9" width="30" height="30" rx="3" fill="#b5804a" stroke="#2b2826" stroke-width="2.5"/><path d="M11 11l26 26M37 11L11 37" stroke="#7d532b" stroke-width="2.5"/>`],
['Log','Blocks half the lane',`<rect x="4" y="18" width="40" height="13" rx="6.5" fill="#6b4a2e" stroke="#2b2826" stroke-width="2.5"/><circle cx="38" cy="24.5" r="4" fill="#d9a86b"/>`],
['Puddle','Slows you down',`<ellipse cx="24" cy="27" rx="19" ry="9" fill="#6fb3d2" stroke="#2b2826" stroke-width="2.5"/><path d="M14 25q5-3 10 0" stroke="#d8f0fa" stroke-width="2.5" fill="none" stroke-linecap="round"/>`],
['Cow','Crosses the lane; ends the run',`<rect x="8" y="16" width="28" height="15" rx="4" fill="#f4efe6" stroke="#2b2826" stroke-width="2.5"/><path d="M14 17h7v8h-7zM26 22h6v8h-6z" fill="#2b2826"/><rect x="34" y="12" width="9" height="10" rx="2" fill="#f4efe6" stroke="#2b2826" stroke-width="2.5"/><rect x="38" y="18" width="6" height="5" rx="2" fill="#e8a0a0"/><path d="M12 31v9M18 31v9M28 31v9M33 31v9" stroke="#2b2826" stroke-width="3" stroke-linecap="round"/>`],
['Crossing sign','Cows ahead, about 26 m',`<path d="M24 4l18 18-18 18L6 22z" fill="#f2c94c" stroke="#2b2826" stroke-width="2.5" stroke-linejoin="round"/><rect x="16" y="18" width="14" height="7" rx="2" fill="#2b2826"/><rect x="29" y="16" width="5" height="5" fill="#2b2826"/><path d="M24 40v6" stroke="#2b2826" stroke-width="3"/>`],
['Ditch','Ends the run',`<path d="M2 18h12l6 14h8l6-14h12v24H2z" fill="#86b24a"/><path d="M14 18l6 14h8l6-14" fill="#5a3a22" stroke="#2b2826" stroke-width="2.5" stroke-linejoin="round"/>`]];
$('pc').innerHTML=PC.map(([n,d,s])=>`<div><svg viewBox="0 0 48 48">${s}</svg><p><b>${n}</b><br>${d}</p></div>`).join('');
const TK=[['Radius','10 small · 18 cards and keys · 26 the game frame · round chips'],['Outline','2–3px rubber on every control; 6px on the frame'],['Press shadow','A hard 4px rubber edge, no blur; it collapses to 1px when pressed'],['Spacing','4 · 8 · 12 · 16 · 24 · 32'],['Targets','48px buttons, 64px touch keys']];
$('tk').innerHTML=TK.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('');
const MO=[['Press','120ms drop of 3px on buttons and keys'],['Card','240ms rise on start and result cards'],['Tire pick','The chosen tire card turns hay and presses down; the tire behind the card switches at once'],['Warning','The speed gauge bobs when you must push'],['Timing','Perfect, Good and Too early pop up over the tire for 0.7s'],['Moo','A speech bubble and a moo (when sound is on) as a cow starts to cross'],['Hills','The gauge reads Uphill or Downhill; it turns hay yellow above top speed'],['World','Tire spin, lean and dust follow real speed'],['Reduced motion','UI bobbing and rises switch off']];
$('mo').innerHTML=MO.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('');
$('kt').innerHTML=TIRES.map(t=>tireCard(t,false)).join('');

/* ---------- load the game ---------- */
if(!window.THREE){$('boot').textContent='Could not load the 3D library. Check your connection and reload.';}
else{for(const n of['scene','world','tire','hazards','audio','game']){const sc=document.createElement('script');sc.src='js/'+n+'.js';sc.async=false;document.body.appendChild(sc);}}
