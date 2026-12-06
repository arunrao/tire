/* Back Lane Roller · voice.js
   Cheeky Bambaiya (Mumbai street Hindi) commentary. Every line shows in a speech bubble (#say) with an
   English gloss, sound on or off. With sound on, the browser's own text-to-speech also says it:
   a Hindi voice reads the Devanagari, an Indian-English voice reads the romanised line,
   and with neither installed the bubble is all you get. Nothing is recorded or downloaded.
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
 cow:[['Arre, gaay! Side se le!','अरे, गाय! साइड से ले!','Oi, a cow! Go round it!'],['Gaay ko thokega kya?','गाय को ठोकेगा क्या?','Gonna hit the cow, are you?']],
 best:[['Apun ka naya record!','अपुन का नया रिकॉर्ड!','A new record for us!'],['Tu toh hero nikla, re!','तू तो हीरो निकला, रे!','You turned out a hero!'],['Ek number! Naya record!','एक नंबर! नया रिकॉर्ड!','Top class! New record!']]};
/* the best installed voice: Hindi first, then Indian English */
const tts=window.speechSynthesis||null;let vHi=null,vIn=null;
const pickVoices=()=>{if(!tts)return;const vs=tts.getVoices();vHi=vs.find(v=>/^hi([-_]|$)/i.test(v.lang))||null;vIn=vs.find(v=>/^en[-_]IN$/i.test(v.lang))||null;};
pickVoices();tts?.addEventListener?.('voiceschanged',pickVoices);
let sayT=0,sayHide=0;const lastLine={};
/* kind: a key of LINES. Lines are at least 2.2 s apart unless force is set. cut stops a line still being spoken;
   without it the new line waits its turn. delay (ms) holds the line back. */
function say(kind,force=false,cut=force,delay=0){const L=LINES[kind];if(!L)return false;const now=performance.now();
 if(!force&&now-sayT<2200)return false;sayT=now+delay;
 let i=Math.random()*L.length|0;if(L.length>1&&i===lastLine[kind])i=(i+1)%L.length;lastLine[kind]=i;const[ro,dv,en]=L[i];
 const show=()=>{const b=$('say');b.querySelector('b').textContent=ro;b.querySelector('small').textContent=en;b.className='say';void b.offsetWidth;b.className='say go';b.hidden=false;
  clearTimeout(sayHide);sayHide=setTimeout(()=>{b.hidden=true;},2600);
  if(tts&&snd&&armed&&(vHi||vIn)){if(cut)tts.cancel();const u=new SpeechSynthesisUtterance(vHi?dv:ro);u.voice=vHi||vIn;u.lang=u.voice.lang;u.rate=1.08;u.pitch=1.15;u.volume=1;tts.speak(u);}};
 delay?setTimeout(show,delay):show();return true;}
const hush=()=>{tts?.cancel();clearTimeout(sayHide);$('say').hidden=true;};
