# Voice lines

The neighbours in Back Lane Roller shout these lines. The game shows each one as a speech bubble with its English meaning and, when sound is on, plays its clip from `audio/voice/`. Each world speaks its own street language: Bambaiya (Mumbai street Hindi) in the country and in Mumbai, Taglish (Manila's mix of Tagalog and English) in Manila.

The clips are made once with ElevenLabs text-to-speech, in two voices per city from its voice library: an older voice for the drivers' lines (`auto` and `autohit`) and a young, cheeky one for everyone else. The MP3s ship with the game; nothing is generated or fetched from ElevenLabs while playing.

This file is generated from `js/voice.js` by `node tools/voicedoc.js`.

## Mumbai (and the country lane)

Voices: *Raju* (middle-aged, natural) for the auto drivers, *Bunty* (young and cheeky) for everyone else, speaking the Devanagari text. Each clip lasts 0.5–2.1 s.

### A run starts

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `start-1.mp3` | Chal, shuru kar! | चल, शुरू कर! | Go on, get started! |
| `start-2.mp3` | Chalo bantai, dhakka maar! | चलो बंटाई, धक्का मार! | Come on mate, give it a push! |
| `start-3.mp3` | Chal bhidu, dikha de! | चल भिडू, दिखा दे! | Go on pal, show them! |

### A Perfect streak of 3, 6, 10, 20…

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `perfect-1.mp3` | Ekdum jhakaas! | एकदम झकास! | Absolutely fantastic! |
| `perfect-2.mp3` | Ek number, bhidu! | एक नंबर, भिडू! | Top class, pal! |
| `perfect-3.mp3` | Kya baat hai, boss! | क्या बात है, बॉस! | Nice one, boss! |
| `perfect-4.mp3` | Bindaas chala raha hai! | बिंदास चला रहा है! | Rolling it like a boss! |
| `perfect-5.mp3` | Solid, re! | सॉलिड, रे! | Solid! |

### Pushed too early (30% of the time)

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `early-1.mp3` | Arre dheere, itni jaldi kya hai? | अरे धीरे, इतनी जल्दी क्या है? | Easy! What’s the rush? |
| `early-2.mp3` | Aaram se, bhai! | आराम से, भाई! | Easy does it, bro! |
| `early-3.mp3` | Abey, ruk na thoda! | अबे, रुक ना थोड़ा! | Oi, wait a sec! |

### Speed gauge reads Push! (at most every 5 s)

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `slow-1.mp3` | Dhakka de na, zor se! | धक्का दे ना, ज़ोर से! | Push it, harder! |
| `slow-2.mp3` | Soya hai kya? Chala! | सोया है क्या? चला! | Fallen asleep? Roll it! |
| `slow-3.mp3` | Dhakka maarna bhool gaya kya? | धक्का मारना भूल गया क्या? | Forgot how to push, or what? |

### Crashed into something

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `hit-1.mp3` | Abey, gir gaya! | अबे, गिर गया! | Oi, it fell over! |
| `hit-2.mp3` | Waat lag gayi! | वाट लग गई! | Well, that’s wrecked! |
| `hit-3.mp3` | Arre baap re! | अरे बाप रे! | Oh my god! |
| `hit-4.mp3` | Dikhta nahi kya, re? | दिखता नहीं क्या, रे? | Can’t you see? |

### The tire toppled over

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `topple-1.mp3` | Abey, gir gaya! | अबे, गिर गया! | Oi, it fell over! |
| `topple-2.mp3` | Theek se chala na, gadhe! | ठीक से चला ना, गधे! | Roll it properly, you donkey! |
| `topple-3.mp3` | Kya kar raha hai re, gadhe! | क्या कर रहा है रे, गधे! | What are you doing, you donkey! |
| `topple-4.mp3` | Bas? Itna hi dum tha? | बस? इतना ही दम था? | That’s it? That’s all you had? |

### Rolled into the gutter (in a city)

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `gutter-1.mp3` | Gutter mein gaya! Ab naha ke aa! | गटर में गया! अब नहा के आ! | Into the gutter! Go have a bath now! |
| `gutter-2.mp3` | Chhee! Gutter mein daal diya! | छी! गटर में डाल दिया! | Eww! Straight in the gutter! |
| `gutter-3.mp3` | Theek se chala na, gadhe! | ठीक से चला ना, गधे! | Roll it properly, you donkey! |

### Rolled into the ditch (country)

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `ditch-1.mp3` | Khadde mein gaya! | खड्डे में गया! | Into the ditch! |
| `ditch-2.mp3` | Theek se chala na, gadhe! | ठीक से चला ना, गधे! | Roll it properly, you donkey! |
| `ditch-3.mp3` | Waat lag gayi! | वाट लग गई! | Well, that’s wrecked! |

### Fell into a big pothole

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `pothole-1.mp3` | Gaddhe mein gaya! | गड्ढे में गया! | Into the pothole! |
| `pothole-2.mp3` | Gaddha nahi dikha kya, re? | गड्ढा नहीं दिखा क्या, रे? | Didn’t you see the pothole? |
| `pothole-3.mp3` | Sarkari gaddha, bhidu! | सरकारी गड्ढा, भिडू! | A government pothole, pal! |
| `pothole-4.mp3` | Pura tire andar! | पूरा टायर अंदर! | The whole tire went in! |

### Went over a speed breaker fast (60% of the time)

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `bump-1.mp3` | Uchhal gaya, re! | उछल गया, रे! | Up it flew! |
| `bump-2.mp3` | Breaker dekh ke, bhai! | ब्रेकर देख के, भाई! | Watch the breaker, bro! |
| `bump-3.mp3` | Arre arre, dheere! | अरे अरे, धीरे! | Whoa, whoa, slow down! |

### A street dog starts to chase (half the time)

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `dog-1.mp3` | Kutta peeche pada hai, bhaag! | कुत्ता पीछे पड़ा है, भाग! | The dog’s after you, run! |
| `dog-2.mp3` | Bhaag, Moti aa raha hai! | भाग, मोती आ रहा है! | Run, Moti’s coming! |
| `dog-3.mp3` | Tommy, chhod de usko! | टॉमी, छोड़ दे उसको! | Tommy, leave him alone! |

### A vehicle is held up by you (its driver yells)

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `auto-1.mp3` | Abey, road pe kyu khel raha hai? | अबे, रोड पे क्यों खेल रहा है? | Oi, why are you playing on the road? |
| `auto-2.mp3` | Hat na bhai, side de! | हट ना भाई, साइड दे! | Move, bro, give way! |
| `auto-3.mp3` | Road tere baap ka hai kya? | रोड तेरे बाप का है क्या? | Does your dad own the road or what? |
| `auto-4.mp3` | Chal hat, chhote! Ghar ja! | चल हट, छोटे! घर जा! | Out of the way, kid! Go home! |
| `auto-5.mp3` | Ae tyre-wale, side mein chal! | ऐ टायर-वाले, साइड में चल! | Hey, tyre boy, keep to the side! |

### An overtaking vehicle honks and you are in its way

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `autoback-1.mp3` | Peeche auto hai, side ho ja! | पीछे ऑटो है, साइड हो जा! | Auto behind you, move aside! |
| `autoback-2.mp3` | Left le, left! Auto aa raha hai! | लेफ्ट ले, लेफ्ट! ऑटो आ रहा है! | Keep left, left! An auto’s coming! |

### Ran into a vehicle

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `autohit-1.mp3` | Auto se bhid gaya! | ऑटो से भिड़ गया! | Crashed into an auto! |
| `autohit-2.mp3` | Baith ja, meter chalu hai! | बैठ जा, मीटर चालू है! | Hop in, the meter’s running! |
| `autohit-3.mp3` | Dikhta nahi kya? Auto hai, auto! | दिखता नहीं क्या? ऑटो है, ऑटो! | Can’t you see? It’s an auto! |

### A cow starts to cross (half the time)

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `cow-1.mp3` | Arre, gaay! Side se le! | अरे, गाय! साइड से ले! | Oi, a cow! Go round it! |
| `cow-2.mp3` | Gaay ko thokega kya? | गाय को ठोकेगा क्या? | Gonna hit the cow, are you? |

### A new best score (plays after the crash line)

| File | Say | Devanagari | Meaning |
|---|---|---|---|
| `best-1.mp3` | Apun ka naya record! | अपुन का नया रिकॉर्ड! | A new record for us! |
| `best-2.mp3` | Tu toh hero nikla, re! | तू तो हीरो निकला, रे! | You turned out a hero! |
| `best-3.mp3` | Ek number! Naya record! | एक नंबर! नया रिकॉर्ड! | Top class! New record! |

Some lines appear under more than one moment, for example *Theek se chala na, gadhe!* (`topple-2`, `gutter-3`, `ditch-2`). Each has its own file, so the takes differ slightly.

## Manila

Voices: *Alexander* (loud and clear) for the jeepney and tricycle drivers, *Pocholo* (friendly and youthful) for everyone else. Clips are in `audio/voice/manila/`; each lasts 0.6–1.6 s. The spoken text (in `js/voice.js`) spells out contractions like *’yan* as *yan* so the voice reads them cleanly.

### A run starts

| File | Say | Meaning |
|---|---|---|
| `manila/start-1.mp3` | Sige, tulak na! | Go on, push it! |
| `manila/start-2.mp3` | Tara na, pare! | Let’s go, mate! |
| `manila/start-3.mp3` | Kaya mo ’yan, bata! | You can do it, kid! |

### A Perfect streak of 3, 6, 10, 20…

| File | Say | Meaning |
|---|---|---|
| `manila/perfect-1.mp3` | Ang galing! | Brilliant! |
| `manila/perfect-2.mp3` | Lodi! | My idol! |
| `manila/perfect-3.mp3` | Petmalu, pare! | Awesome, mate! |
| `manila/perfect-4.mp3` | Ayos ’yan! | Nice one! |
| `manila/perfect-5.mp3` | Solid, pare! | Solid, mate! |

### Pushed too early (30% of the time)

| File | Say | Meaning |
|---|---|---|
| `manila/early-1.mp3` | Dahan-dahan lang! | Easy, slowly now! |
| `manila/early-2.mp3` | Teka lang, pare! | Hold on, mate! |
| `manila/early-3.mp3` | Bakit ka nagmamadali? | What’s the rush? |

### Speed gauge reads Push! (at most every 5 s)

| File | Say | Meaning |
|---|---|---|
| `manila/slow-1.mp3` | Tulak pa, bilis! | Push more, quick! |
| `manila/slow-2.mp3` | Tulog ka ba? | Are you asleep? |
| `manila/slow-3.mp3` | O, ano na? Tulak! | Well? Push! |

### Crashed into something

| File | Say | Meaning |
|---|---|---|
| `manila/hit-1.mp3` | Ay, nako! | Oh no! |
| `manila/hit-2.mp3` | Aray ko! | Ouch! |
| `manila/hit-3.mp3` | Ano ba ’yan! | Oh, come on! |
| `manila/hit-4.mp3` | Hindi mo ba nakita? | Didn’t you see it? |

### The tire toppled over

| File | Say | Meaning |
|---|---|---|
| `manila/topple-1.mp3` | Ay, natumba! | Oh, it fell over! |
| `manila/topple-2.mp3` | Ayusin mo naman! | Do it properly! |
| `manila/topple-3.mp3` | ’Yun na ’yon? | That’s it? |
| `manila/topple-4.mp3` | Sayang! | What a waste! |

### Rolled into the gutter (in a city)

| File | Say | Meaning |
|---|---|---|
| `manila/gutter-1.mp3` | Sa kanal! Maligo ka muna! | Into the gutter! Go take a bath! |
| `manila/gutter-2.mp3` | Kadiri! Sa kanal pa! | Gross! Into the gutter! |
| `manila/gutter-3.mp3` | Ayusin mo naman! | Do it properly! |

### Fell into a big pothole

| File | Say | Meaning |
|---|---|---|
| `manila/pothole-1.mp3` | Nahulog sa lubak! | Fell in the pothole! |
| `manila/pothole-2.mp3` | Lubak na naman! | Another pothole! |
| `manila/pothole-3.mp3` | Hindi mo nakita ’yung butas? | Didn’t you see the hole? |
| `manila/pothole-4.mp3` | Ang laki ng butas! | What a huge hole! |

### Went over a speed breaker fast (60% of the time)

| File | Say | Meaning |
|---|---|---|
| `manila/bump-1.mp3` | Lumipad, pare! | It flew, mate! |
| `manila/bump-2.mp3` | Dahan-dahan sa humps! | Slow down for the humps! |
| `manila/bump-3.mp3` | Uy, uy, uy! | Whoa, whoa, whoa! |

### A street dog starts to chase (half the time)

| File | Say | Meaning |
|---|---|---|
| `manila/dog-1.mp3` | Takbo! May aso! | Run! A dog! |
| `manila/dog-2.mp3` | Bantay, tama na! | Bantay, that’s enough! |
| `manila/dog-3.mp3` | Hala, hinahabol ka! | Uh-oh, it’s chasing you! |

### A vehicle is held up by you (its driver yells)

| File | Say | Meaning |
|---|---|---|
| `manila/auto-1.mp3` | Hoy, tabi! Tabi! | Oi, move! Move! |
| `manila/auto-2.mp3` | Pare, gilid ka lang! | Mate, keep to the side! |
| `manila/auto-3.mp3` | Sa’yo ba ’tong kalsada? | Is this your road? |
| `manila/auto-4.mp3` | Uwi na, bata! | Go home, kid! |
| `manila/auto-5.mp3` | Bulag ka ba, pare? | Are you blind, mate? |

### An overtaking vehicle honks and you are in its way

| File | Say | Meaning |
|---|---|---|
| `manila/autoback-1.mp3` | Uy, may sasakyan sa likod! | Hey, there’s a vehicle behind you! |
| `manila/autoback-2.mp3` | Tabi, tabi! Dadaan! | Move aside! Coming through! |

### Ran into a vehicle

| File | Say | Meaning |
|---|---|---|
| `manila/autohit-1.mp3` | Ay, bumangga! | Oh, a crash! |
| `manila/autohit-2.mp3` | Bayad po, isa! | One fare, please! |
| `manila/autohit-3.mp3` | Para! Para! | Stop! Stop! |

### A rooster dashes across (half the time)

| File | Say | Meaning |
|---|---|---|
| `manila/manok-1.mp3` | Uy, manok! Iwasan mo! | Hey, a chicken! Dodge it! |
| `manila/manok-2.mp3` | Ingat sa manok ni Mang Tonyo! | Careful with Mang Tonyo’s rooster! |

### Splashed through a flood (60% of the time)

| File | Say | Meaning |
|---|---|---|
| `manila/flood-1.mp3` | Baha na naman! | Flooded again! |
| `manila/flood-2.mp3` | Lusong, pare! | Wade on through, mate! |

### A new best score (plays after the crash line)

| File | Say | Meaning |
|---|---|---|
| `manila/best-1.mp3` | Bagong record! Lodi! | New record! Idol! |
| `manila/best-2.mp3` | Ikaw na, pare! | You’re the man, mate! |
| `manila/best-3.mp3` | Grabe, bagong record! | Wow, a new record! |

## Changing or adding lines

1. Edit the line in `js/voice.js` (`LINES` for Mumbai, `LINES_MNL` for Manila). A new line takes the next number in its moment.
2. Regenerate its clip from the repository root: `ELEVENLABS_API_KEY=... node tools/voices.js hit-2` or `... manila/hit-2` (name the ids to redo; with no ids it makes every clip that's missing). It needs curl and ffmpeg, and trims the silence at both ends. The voices for each city are set in `SETS` in that file. The key is read from the environment only: never commit it.
3. Regenerate this file: `node tools/voicedoc.js`.
4. Listen to the new clip. Text-to-speech can misread a word; rerunning gives a different take. Rewording the spoken text also helps.

To use your own recordings instead, save a mono MP3 under the same name. To leave a city unvoiced, take its line set out of `VOICED` in `js/voice.js`; its lines then show as bubbles only.
