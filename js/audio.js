/* Back Lane Roller · audio.js
   Sound, all synthesized with Web Audio: moo, push tocks, crash thud, rough-road bumps and the flood splash, dog barks, rooster squawks, vehicle horns and engines; the sound button and M key.
   Uses: $ (kit.js); streak (game.js) when a sound plays. */
/* ---------- sound: all synthesized with Web Audio, nothing to download ---------- */
let snd=true;try{snd=localStorage.getItem('blr-sound')!=='off'}catch(e){}
let ac=null,master=null,armed=false;
function audio(){if(!snd||!armed)return null;
if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();master=ac.createGain();master.gain.value=.7;master.connect(ac.destination);}
if(ac.state==='suspended')ac.resume().catch(()=>{});return ac;}
const arm=()=>{armed=true;audio();if(typeof loadVoices==='function')loadVoices();};
function moo(pan,vol){const a=audio();if(!a)return;const t=a.currentTime+.02,d=1.15;
const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.45*vol,t+.14);g.gain.setValueAtTime(.45*vol,t+d-.35);g.gain.exponentialRampToValueAtTime(.0001,t+d);
const f=a.createBiquadFilter();f.type='lowpass';f.Q.value=5;f.frequency.setValueAtTime(300,t);f.frequency.linearRampToValueAtTime(950,t+.35);f.frequency.linearRampToValueAtTime(480,t+d);
const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=5.5;lg.gain.value=3;lfo.connect(lg);lfo.start(t);lfo.stop(t+d+.05);
for(const det of[0,8]){const o=a.createOscillator();o.type='sawtooth';o.detune.value=det;o.frequency.setValueAtTime(100,t);o.frequency.linearRampToValueAtTime(136,t+.28);o.frequency.linearRampToValueAtTime(90,t+d);lg.connect(o.frequency);o.connect(f);o.start(t);o.stop(t+d+.05);}
f.connect(g);if(a.createStereoPanner){const pn=a.createStereoPanner();pn.pan.value=pan;g.connect(pn);pn.connect(master);}else g.connect(master);}
function tock(kind){const a=audio();if(!a)return;const t=a.currentTime;
const fr={perfect:880,good:620,early:170,plain:460,auto:380}[kind]||460;
const o=a.createOscillator(),g=a.createGain();o.type=kind==='early'?'square':'triangle';o.frequency.setValueAtTime(fr,t);o.frequency.exponentialRampToValueAtTime(fr*.6,t+.09);
g.gain.setValueAtTime(kind==='early'?.12:kind==='auto'?.14:.3,t);g.gain.exponentialRampToValueAtTime(.0001,t+.12);o.connect(g);g.connect(master);o.start(t);o.stop(t+.14);
if(kind==='perfect'){const o2=a.createOscillator(),g2=a.createGain();o2.type='sine';o2.frequency.value=1320+Math.min(streak,8)*70;g2.gain.setValueAtTime(.0001,t);g2.gain.exponentialRampToValueAtTime(.12,t+.03);g2.gain.exponentialRampToValueAtTime(.0001,t+.28);o2.connect(g2);g2.connect(master);o2.start(t);o2.stop(t+.3);}}
function thud(){const a=audio();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*.45),b=a.createBuffer(1,n,a.sampleRate),ch=b.getChannelData(0);
for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n)**2;
const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=b;f.type='lowpass';f.frequency.value=260;g.gain.value=.9;src.connect(f);f.connect(g);g.connect(master);src.start(t);}
/* rough road: a rattle of clicks over pebbles, a hollow clunk in a pothole, a thump over a breaker */
function bump(kind){const a=audio();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*(kind==='pebbles'?.3:kind==='splash'?.5:.22)),b=a.createBuffer(1,n,a.sampleRate),ch=b.getChannelData(0);
if(kind==='splash'){/* a wash of noise that swells and fades, through a band that sweeps down */
 for(let i=0;i<n;i++){const u=i/n;ch[i]=(Math.random()*2-1)*Math.min(1,u*12)*(1-u)**2;}
 const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=b;f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(2400,t);f.frequency.exponentialRampToValueAtTime(700,t+.45);
 g.gain.value=.6;src.connect(f);f.connect(g);g.connect(master);src.start(t);return;}
if(kind==='pebbles'){for(let k=0;k<9;k++){const at=Math.floor(Math.random()*(n-400));for(let i=0;i<300;i++)ch[at+i]+=(Math.random()*2-1)*(1-i/300)**3*.8;}}
else for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n)**3;
const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=b;f.type=kind==='pebbles'?'bandpass':'lowpass';f.frequency.value=kind==='pebbles'?2600:kind==='pothole'?420:190;
g.gain.value=kind==='pebbles'?.45:kind==='pothole'?.7:.9;src.connect(f);f.connect(g);g.connect(master);src.start(t);}
/* a street dog: two quick, rough barks; yelp is a single higher one, for a nip */
function bark(pan,yelp){const a=audio();if(!a)return;const t0=a.currentTime;
for(const k of yelp?[0]:[0,1]){const t=t0+k*.17,o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();o.type='sawtooth';
 o.frequency.setValueAtTime(yelp?900:560,t);o.frequency.exponentialRampToValueAtTime(yelp?520:250,t+.11);f.type='bandpass';f.frequency.value=yelp?1400:900;f.Q.value=1.4;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(yelp?.35:.5,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.13);
 o.connect(f);f.connect(g);if(a.createStereoPanner){const pn=a.createStereoPanner();pn.pan.value=pan;g.connect(pn);pn.connect(master);}else g.connect(master);o.start(t);o.stop(t+.15);}}
/* horns: kind 'auto' is an auto's rubber bulb horn, two nasal honks ("pom pom"); 'jeep' a jeepney's two-tone
   blare ("beep beep"), two notes sounding together; 'trike' a tricycle's thin, quick "meep meep" */
const HORN={auto:{f:[410,370],f2:[414,372],d:.17,gap:.2,bp:1100,q:2.5,g:.3},jeep:{f:[330,312],f2:[415,394],d:.25,gap:.3,bp:900,q:1.6,g:.32},
 trike:{f:[660,620],f2:[664,624],d:.1,gap:.15,bp:1700,q:3,g:.22}};
function pom(pan,kind='auto'){const a=audio();if(!a)return;const t0=a.currentTime,H=HORN[kind]||HORN.auto;
for(const k of[0,1]){const t=t0+k*H.gap,o=a.createOscillator(),o2=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();o.type='square';o2.type='sawtooth';
 o.frequency.setValueAtTime(H.f[0],t);o.frequency.linearRampToValueAtTime(H.f[1],t+H.d-.02);o2.frequency.setValueAtTime(H.f2[0],t);o2.frequency.linearRampToValueAtTime(H.f2[1],t+H.d-.02);
 f.type='bandpass';f.frequency.value=H.bp;f.Q.value=H.q;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(H.g,t+.02);g.gain.setValueAtTime(H.g,t+H.d-.06);g.gain.exponentialRampToValueAtTime(.0001,t+H.d);
 o.connect(f);o2.connect(f);f.connect(g);if(a.createStereoPanner){const pn=a.createStereoPanner();pn.pan.value=pan;g.connect(pn);pn.connect(master);}else g.connect(master);o.start(t);o2.start(t);o.stop(t+H.d+.02);o2.stop(t+H.d+.02);}}
/* a startled rooster: three quick squawks */
function cluck(pan){const a=audio();if(!a)return;const t0=a.currentTime;
for(let k=0;k<3;k++){const t=t0+k*.11,o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();o.type='sawtooth';
 o.frequency.setValueAtTime(720+k*60,t);o.frequency.exponentialRampToValueAtTime(1250+k*80,t+.05);o.frequency.exponentialRampToValueAtTime(800,t+.09);f.type='bandpass';f.frequency.value=1500;f.Q.value=2;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.28,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.09);
 o.connect(f);f.connect(g);if(a.createStereoPanner){const pn=a.createStereoPanner();pn.pan.value=pan;g.connect(pn);pn.connect(master);}else g.connect(master);o.start(t);o.stop(t+.1);}}
/* the engine of the nearest vehicle: level 0–1 sets the volume, hz the pitch (an auto's two-stroke put-put is 68,
   a jeepney's diesel lower, a tricycle's motorbike higher); the nodes are made once and kept */
let eng=null;
function engine(level,hz=68){if(!eng&&!level)return;const a=audio();if(!a)return;
if(!eng){const o=a.createOscillator(),f=a.createBiquadFilter(),am=a.createGain(),lfo=a.createOscillator(),lg=a.createGain(),g=a.createGain();
 o.type='sawtooth';o.frequency.value=68;f.type='lowpass';f.frequency.value=340;am.gain.value=.5;lfo.type='square';lfo.frequency.value=13;lg.gain.value=.5;g.gain.value=0;
 o.connect(f);f.connect(am);lfo.connect(lg);lg.connect(am.gain);am.connect(g);g.connect(master);o.start();lfo.start();eng={g,o,lfo};}
eng.g.gain.setTargetAtTime(level*.22,a.currentTime,.1);eng.o.frequency.setTargetAtTime(hz,a.currentTime,.2);eng.lfo.frequency.setTargetAtTime(hz*.19,a.currentTime,.2);}
function setSnd(on,user=true){snd=on;try{localStorage.setItem('blr-sound',on?'on':'off')}catch(e){}$('snd').setAttribute('aria-pressed',String(on));$('snd').setAttribute('aria-label',on?'Sound on':'Sound off');if(on&&user)arm();else if(!on){if(ac)ac.suspend().catch(()=>{});if(typeof stopVoice==='function')stopVoice();}}
$('snd').addEventListener('click',e=>{e.stopPropagation();setSnd(!snd);});
$('snd').addEventListener('pointerdown',e=>e.stopPropagation());
setSnd(snd,false);
addEventListener('pointerdown',arm,{capture:true});addEventListener('keydown',arm,{capture:true});

