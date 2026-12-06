/* Back Lane Roller · voice.js
   Cheeky street commentary: Bambaiya (Mumbai street Hindi) in the country and in Mumbai, Taglish (Manila's mix of
   Tagalog and English) in Manila. Every line shows in a speech bubble (#say) with an
   English gloss, sound on or off. A line with a recorded clip listed in CLIPS is also played when sound is on.
   say(kind) picks a line for a moment in the game; lines don't repeat back to back.
   Uses: $ (kit.js), WID (world.js), audio(), ac and master (audio.js). */
/* each line: [as shown, as spoken (Devanagari for Hindi), English] */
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
 auto:[['Abey, road pe kyu khel raha hai?','अबे, रोड पे क्यों खेल रहा है?','Oi, why are you playing on the road?'],['Hat na bhai, side de!','हट ना भाई, साइड दे!','Move, bro, give way!'],['Road tere baap ka hai kya?','रोड तेरे बाप का है क्या?','Does your dad own the road or what?'],['Chal hat, chhote! Ghar ja!','चल हट, छोटे! घर जा!','Out of the way, kid! Go home!'],['Ae tyre-wale, side mein chal!','ऐ टायर-वाले, साइड में चल!','Hey, tyre boy, keep to the side!']],
 autoback:[['Peeche auto hai, side ho ja!','पीछे ऑटो है, साइड हो जा!','Auto behind you, move aside!'],['Left le, left! Auto aa raha hai!','लेफ्ट ले, लेफ्ट! ऑटो आ रहा है!','Keep left, left! An auto\u2019s coming!']],
 autohit:[['Auto se bhid gaya!','ऑटो से भिड़ गया!','Crashed into an auto!'],['Baith ja, meter chalu hai!','बैठ जा, मीटर चालू है!','Hop in, the meter\u2019s running!'],['Dikhta nahi kya? Auto hai, auto!','दिखता नहीं क्या? ऑटो है, ऑटो!','Can\u2019t you see? It\u2019s an auto!']],
 cow:[['Arre, gaay! Side se le!','अरे, गाय! साइड से ले!','Oi, a cow! Go round it!'],['Gaay ko thokega kya?','गाय को ठोकेगा क्या?','Gonna hit the cow, are you?']],
 best:[['Apun ka naya record!','अपुन का नया रिकॉर्ड!','A new record for us!'],['Tu toh hero nikla, re!','तू तो हीरो निकला, रे!','You turned out a hero!'],['Ek number! Naya record!','एक नंबर! नया रिकॉर्ड!','Top class! New record!']]};
/* Manila: Taglish, as said on the street */
const LINES_MNL={
 start:[['Sige, tulak na!','Sige, tulak na!','Go on, push it!'],['Tara na, pare!','Tara na, pare!','Let\u2019s go, mate!'],['Kaya mo \u2019yan, bata!','Kaya mo yan, bata!','You can do it, kid!']],
 perfect:[['Ang galing!','Ang galing!','Brilliant!'],['Lodi!','Lodi!','My idol!'],['Petmalu, pare!','Petmalu, pare!','Awesome, mate!'],['Ayos \u2019yan!','Ayos yan!','Nice one!'],['Solid, pare!','Solid, pare!','Solid, mate!']],
 early:[['Dahan-dahan lang!','Dahan-dahan lang!','Easy, slowly now!'],['Teka lang, pare!','Teka lang, pare!','Hold on, mate!'],['Bakit ka nagmamadali?','Bakit ka nagmamadali?','What\u2019s the rush?']],
 slow:[['Tulak pa, bilis!','Tulak pa, bilis!','Push more, quick!'],['Tulog ka ba?','Tulog ka ba?','Are you asleep?'],['O, ano na? Tulak!','O, ano na? Tulak!','Well? Push!']],
 hit:[['Ay, nako!','Ay, nako!','Oh no!'],['Aray ko!','Aray ko!','Ouch!'],['Ano ba \u2019yan!','Ano ba yan!','Oh, come on!'],['Hindi mo ba nakita?','Hindi mo ba nakita?','Didn\u2019t you see it?']],
 topple:[['Ay, natumba!','Ay, natumba!','Oh, it fell over!'],['Ayusin mo naman!','Ayusin mo naman!','Do it properly!'],['\u2019Yun na \u2019yon?','Yun na yon?','That\u2019s it?'],['Sayang!','Sayang!','What a waste!']],
 gutter:[['Sa kanal! Maligo ka muna!','Sa kanal! Maligo ka muna!','Into the gutter! Go take a bath!'],['Kadiri! Sa kanal pa!','Kadiri! Sa kanal pa!','Gross! Into the gutter!'],['Ayusin mo naman!','Ayusin mo naman!','Do it properly!']],
 pothole:[['Nahulog sa lubak!','Nahulog sa lubak!','Fell in the pothole!'],['Lubak na naman!','Lubak na naman!','Another pothole!'],['Hindi mo nakita \u2019yung butas?','Hindi mo nakita yung butas?','Didn\u2019t you see the hole?'],['Ang laki ng butas!','Ang laki ng butas!','What a huge hole!']],
 bump:[['Lumipad, pare!','Lumipad, pare!','It flew, mate!'],['Dahan-dahan sa humps!','Dahan-dahan sa humps!','Slow down for the humps!'],['Uy, uy, uy!','Uy, uy, uy!','Whoa, whoa, whoa!']],
 dog:[['Takbo! May aso!','Takbo! May aso!','Run! A dog!'],['Bantay, tama na!','Bantay, tama na!','Bantay, that\u2019s enough!'],['Hala, hinahabol ka!','Hala, hinahabol ka!','Uh-oh, it\u2019s chasing you!']],
 auto:[['Hoy, tabi! Tabi!','Hoy, tabi! Tabi!','Oi, move! Move!'],['Pare, gilid ka lang!','Pare, gilid ka lang!','Mate, keep to the side!'],['Sa\u2019yo ba \u2019tong kalsada?','Sa iyo ba itong kalsada?','Is this your road?'],['Uwi na, bata!','Uwi na, bata!','Go home, kid!'],['Bulag ka ba, pare?','Bulag ka ba, pare?','Are you blind, mate?']],
 autoback:[['Uy, may sasakyan sa likod!','Uy, may sasakyan sa likod!','Hey, there\u2019s a vehicle behind you!'],['Tabi, tabi! Dadaan!','Tabi, tabi! Dadaan!','Move aside! Coming through!']],
 autohit:[['Ay, bumangga!','Ay, bumangga!','Oh, a crash!'],['Bayad po, isa!','Bayad po, isa!','One fare, please!'],['Para! Para!','Para! Para!','Stop! Stop!']],
 manok:[['Uy, manok! Iwasan mo!','Uy, manok! Iwasan mo!','Hey, a chicken! Dodge it!'],['Ingat sa manok ni Mang Tonyo!','Ingat sa manok ni Mang Tonyo!','Careful with Mang Tonyo\u2019s rooster!']],
 flood:[['Baha na naman!','Baha na naman!','Flooded again!'],['Lusong, pare!','Lusong, pare!','Wade on through, mate!']],
 best:[['Bagong record! Lodi!','Bagong record! Lodi!','New record! Idol!'],['Ikaw na, pare!','Ikaw na, pare!','You\u2019re the man, mate!'],['Grabe, bagong record!','Grabe, bagong record!','Wow, a new record!']]};
/* the line set for the current world, and the folder its clips are in */
const voiceSet=()=>WID==='manila'?{L:LINES_MNL,dir:'manila/'}:{L:LINES,dir:''};
/* Clips: one per line, audio/voice/<dir><id>.mp3, where id is the moment and the line's number from 1
   (start-2 is "Chalo bantai, dhakka maar!", manila/start-2 is "Tara na, pare!"; docs/VOICE-LINES.md lists them all).
   They were generated once with ElevenLabs (drivers in one voice, everyone else in another) and ship with the game;
   nothing is generated or fetched from a voice service while playing. The browser's own text-to-speech sounded
   robotic, so it isn't used. A world's clips load and decode in the background on the first tap that turns sound on
   (or when you switch to that world), then play through the game's Web Audio mix with no delay. A line whose clip
   hasn't loaded (or failed) shows as a bubble only. VOICED lists the line sets that have clips. */
const VOICED=[[LINES,''],[LINES_MNL,'manila/']];
const CLIPS=new Set(VOICED.flatMap(([L,dir])=>Object.entries(L).flatMap(([k,ls])=>ls.map((_,i)=>dir+k+'-'+(i+1)))));
const VBUF={},vReq=new Set();let vSrcs=[],vEnd=0;
function loadVoices(){if(!ac)return;const{dir}=voiceSet();
 for(const id of CLIPS){if(vReq.has(id)||(dir?!id.startsWith(dir):id.includes('/')))continue;vReq.add(id);
  fetch('audio/voice/'+id+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status))
   .then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no))).then(d=>{VBUF[id]=d;}).catch(()=>{});}}
const stopVoice=()=>{for(const v of vSrcs)try{v.stop()}catch(e){}vSrcs=[];vEnd=0;};
/* a clip waits for the one playing to finish unless cut is set */
function playClip(id,cut){const a=audio();if(!a||!CLIPS.has(id))return;loadVoices();const b=VBUF[id];if(!b)return;
 const now=a.currentTime;let at=now;if(vEnd>now&&!cut)at=vEnd;else stopVoice();
 const src=a.createBufferSource(),g=a.createGain();src.buffer=b;g.gain.value=1.2;src.connect(g);g.connect(master);src.start(at);
 vSrcs.push(src);src.onended=()=>{vSrcs=vSrcs.filter(v=>v!==src);};vEnd=at+b.duration;}
let sayT=0,sayHide=0;const lastLine={};
/* kind: a key of the current world's lines (LINES or LINES_MNL); a moment a world has no lines for stays quiet. Lines are at least 2.2 s apart unless force is set. cut stops a clip still playing;
   without it the new clip waits its turn. delay (ms) holds the line back. */
function say(kind,force=false,cut=force,delay=0){const{L:set,dir}=voiceSet(),L=set[kind];if(!L)return false;const now=performance.now();
 if(!force&&now-sayT<2200)return false;sayT=now+delay;
 const lk=dir+kind;let i=Math.random()*L.length|0;if(L.length>1&&i===lastLine[lk])i=(i+1)%L.length;lastLine[lk]=i;const[ro,,en]=L[i];
 const show=()=>{const b=$('say');b.querySelector('b').textContent=ro;b.querySelector('small').textContent=en;b.className='say';void b.offsetWidth;b.className='say go';b.hidden=false;
  clearTimeout(sayHide);sayHide=setTimeout(()=>{b.hidden=true;},2600);playClip(lk+'-'+(i+1),cut);};
 delay?setTimeout(show,delay):show();return true;}
const hush=()=>{stopVoice();clearTimeout(sayHide);$('say').hidden=true;};
