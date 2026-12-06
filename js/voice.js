/* Back Lane Roller · voice.js
   Cheeky Bambaiya (Mumbai street Hindi) commentary. Every line shows in a speech bubble (#say) with an
   English gloss, sound on or off. A line with a recorded clip listed in CLIPS is also played when sound is on.
   say(kind) picks a line for a moment in the game; lines don't repeat back to back.
   Uses: $ (kit.js), snd and armed (audio.js). */
/* each line: [romanised, Devanagari, English] */
const LINES={
 start:[['Chal, shuru kar!','चल, शुरू कर!','Go on, get started!'],['Chalo bantai, dhakka maar!','चलो बंटाई, धक्का मार!','Come on mate, give it a push!'],['Chal bhidu, dikha de!','चल भिडू, दिखा दे!','Go on pal, show them!']],
 perfect:[['Ekdum jhakaas!','एकदम झकास!','Absolutely fantastic!'],['Ek number, bhidu!','एक नंबर, भिडू!','Top class, pal!'],['Kya baat hai, boss!','क्या बात है, बॉस!','Nice one, boss!'],['Bindaas chala raha hai!','बिंदास चला रहा है!','Rolling it like a boss!'],['Solid, re!','सॉलिड, रे!','Solid!']],
 early:[['Arre dheere, itni jaldi kya hai?','अरे धीरे, इतनी जल्दी क्या है?','Easy! What’s the rush?'],['Aaram se, bhai!','आराम से, भाई!','Easy does it, bro!'],['Abey, ruk na thoda!','अबे, रुक ना थोड़ा!','Oi, wait a sec!']],
 slow:[['Dhakka de na, zor se!','धक्का दे ना, ज़ोर से!','Push it, harder!'],['Soya hai kya? Chala!','सोया है क्या? चला!','Fallen asleep? Roll it!'],['Dhakka maarna bhool gaya kya?','धक्का मारना भूल गया क्या?','Forgot how to push, or what?']],
 hit:[['Abey, gir gaya!','अबे, गिर गया!','Oi, it fell over!'],['Waat lag gayi!','वाट लग गई!','Well, that’s wrecked!'],['Arre baap re!','अरे बाप रे!','Oh my god!'],['Dikhta nahi kya, re?','दिखता नहीं क्या, रे?','Can’t you see?']],
 topple:[['Abey, gir gaya!','अबे, गिर गया!','Oi, it fell over!'],['Theek se chala na, gadhe!','ठीक से चला ना, गधे!','Roll it properly, you donkey!'],['Kya kar raha hai re, gadhe!','क्या कर रहा है रे, गधे!','What are you doing, you donkey!'],['Bas? Itna hi dum tha?','बस? इतना ही दम था?','That’s it? That’s all you had?']],
 gutter:[['Gutter mein gaya! Ab naha ke aa!','गटर में गया! अब नहा के आ!','Into the gutter! Go have a bath now!'],['Chhee! Gutter mein daal diya!','छी! गटर में डाल दिया!','Eww! Straight in the gutter!'],['Theek se chala na, gadhe!','ठीक से चला ना, गधे!','Roll it properly, you donkey!']],
 ditch:[['Khadde mein gaya!','खड्डे में गया!','Into the ditch!'],['Theek se chala na, gadhe!','ठीक से चला ना, गधे!','Roll it properly, you donkey!'],['Waat lag gayi!','वाट लग गई!','Well, that’s wrecked!']],
 pothole:[['Gaddhe mein gaya!','गड्ढे में गया!','Into the pothole!'],['Gaddha nahi dikha kya, re?','गड्ढा नहीं दिखा क्या, रे?','Didn\u2019t you see the pothole?'],['Sarkari gaddha, bhidu!','सरकारी गड्ढा, भिडू!','A government pothole, pal!'],['Pura tire andar!','पूरा टायर अंदर!','The whole tire went in!']],
 bump:[['Uchhal gaya, re!','उछल गया, रे!','Up it flew!'],['Breaker dekh ke, bhai!','ब्रेकर देख के, भाई!','Watch the breaker, bro!'],['Arre arre, dheere!','अरे अरे, धीरे!','Whoa, whoa, slow down!']],
 dog:[['Kutta peeche pada hai, bhaag!','कुत्ता पीछे पड़ा है, भाग!','The dog\u2019s after you, run!'],['Bhaag, Moti aa raha hai!','भाग, मोती आ रहा है!','Run, Moti\u2019s coming!'],['Tommy, chhod de usko!','टॉमी, छोड़ दे उसको!','Tommy, leave him alone!']],
 cow:[['Arre, gaay! Side se le!','अरे, गाय! साइड से ले!','Oi, a cow! Go round it!'],['Gaay ko thokega kya?','गाय को ठोकेगा क्या?','Gonna hit the cow, are you?']],
 best:[['Apun ka naya record!','अपुन का नया रिकॉर्ड!','A new record for us!'],['Tu toh hero nikla, re!','तू तो हीरो निकला, रे!','You turned out a hero!'],['Ek number! Naya record!','एक नंबर! नया रिकॉर्ड!','Top class! New record!']]};
/* Recorded clips. The browser's own text-to-speech sounded robotic and silly, so it isn't used.
   To add a voice, record a line as audio/voice/<id>.mp3, where id is the moment and the line's number
   from 1 (start-2 is "Chalo bantai, dhakka maar!"; docs/VOICE-LINES.md lists them all), then add the id here.
   Lines without a clip show as a bubble only, and the game never asks for a file that isn't listed. */
const CLIPS=new Set([]);
let clip=null;
const stopVoice=()=>{if(clip){clip.pause();clip=null;}};
function playClip(id,cut){if(!CLIPS.has(id)||!snd||!armed)return;
 const go=()=>{const a=new Audio('audio/voice/'+id+'.mp3');a.volume=.9;clip=a;a.play().catch(()=>{});};
 if(clip&&!clip.ended&&!clip.paused&&!cut){const c=clip;c.addEventListener('ended',()=>{if(clip===c)go();},{once:true});}else{stopVoice();go();}}
let sayT=0,sayHide=0;const lastLine={};
/* kind: a key of LINES. Lines are at least 2.2 s apart unless force is set. cut stops a clip still playing;
   without it the new clip waits its turn. delay (ms) holds the line back. */
function say(kind,force=false,cut=force,delay=0){const L=LINES[kind];if(!L)return false;const now=performance.now();
 if(!force&&now-sayT<2200)return false;sayT=now+delay;
 let i=Math.random()*L.length|0;if(L.length>1&&i===lastLine[kind])i=(i+1)%L.length;lastLine[kind]=i;const[ro,,en]=L[i];
 const show=()=>{const b=$('say');b.querySelector('b').textContent=ro;b.querySelector('small').textContent=en;b.className='say';void b.offsetWidth;b.className='say go';b.hidden=false;
  clearTimeout(sayHide);sayHide=setTimeout(()=>{b.hidden=true;},2600);playClip(kind+'-'+(i+1),cut);};
 delay?setTimeout(show,delay):show();return true;}
const hush=()=>{stopVoice();clearTimeout(sayHide);$('say').hidden=true;};
