/* Back Lane Roller · tools/voicedoc.js
   Writes docs/VOICE-LINES.md from the line sets in js/voice.js. Run from the repository root after changing a line:
   node tools/voicedoc.js */
const fs=require('fs'),src=fs.readFileSync('js/voice.js','utf8');
const grab=name=>{const a=src.indexOf('const '+name+'=')+name.length+7;return eval('('+src.slice(a,src.indexOf('};',a)+1)+')');};
const voiced=name=>new RegExp('const VOICED=\\[[^;]*\\['+name+',').test(src);
const when={start:'A run starts',perfect:'A Perfect streak of 3, 6, 10, 20…',early:'Pushed too early (30% of the time)',slow:'Speed gauge reads Push! (at most every 5 s)',
 hit:'Crashed into something',topple:'The tire toppled over',gutter:'Rolled into the gutter (in a city)',ditch:'Rolled into the ditch (country)',pothole:'Fell into a big pothole',
 bump:'Went over a speed breaker fast (60% of the time)',dog:'A street dog starts to chase (half the time)',auto:'A vehicle is held up by you (its driver yells)',
 autoback:'An overtaking vehicle honks and you are in its way',autohit:'Ran into a vehicle',cow:'A cow starts to cross (half the time)',
 manok:'A rooster dashes across (half the time)',flood:'Splashed through a flood (60% of the time)',best:'A new best score (plays after the crash line)'};
const table=(L,dir,cols)=>{let o='';for(const k in L){o+=`### ${when[k]||k}\n\n| File | Say |${cols.devanagari?' Devanagari |':''} Meaning |\n|---|---|${cols.devanagari?'---|':''}---|\n`;
 L[k].forEach(([r,d,e],i)=>o+=`| \`${dir}${k}-${i+1}.mp3\` | ${r} |${cols.devanagari?` ${d} |`:''} ${e} |\n`);o+='\n';}return o;};
let o=`# Voice lines

The neighbours in Back Lane Roller shout these lines. The game shows each one as a speech bubble with its English meaning and, when sound is on, plays its clip from \`audio/voice/\`. Each world speaks its own street language: Bambaiya (Mumbai street Hindi) in the country and in Mumbai, Taglish (Manila's mix of Tagalog and English) in Manila.

The clips are made once with ElevenLabs text-to-speech, in two voices per city from its voice library: an older voice for the drivers' lines (\`auto\` and \`autohit\`) and a young, cheeky one for everyone else. The MP3s ship with the game; nothing is generated or fetched from ElevenLabs while playing.

This file is generated from \`js/voice.js\` by \`node tools/voicedoc.js\`.

## Mumbai (and the country lane)

Voices: *Raju* (middle-aged, natural) for the auto drivers, *Bunty* (young and cheeky) for everyone else, speaking the Devanagari text. Each clip lasts 0.5–2.1 s.

${table(grab('LINES'),'',{devanagari:true})}Some lines appear under more than one moment, for example *Theek se chala na, gadhe!* (\`topple-2\`, \`gutter-3\`, \`ditch-2\`). Each has its own file, so the takes differ slightly.

## Manila

${voiced('LINES_MNL')?'Voices: *Alexander* (loud and clear) for the jeepney and tricycle drivers, *Pocholo* (friendly and youthful) for everyone else. Clips are in `audio/voice/manila/`; each lasts 0.6–1.6 s.':'**Not voiced yet:** these lines show as bubbles only until their clips are made and `LINES_MNL` is added to `VOICED` in `js/voice.js`. Clips go in `audio/voice/manila/`.'} The spoken text (in \`js/voice.js\`) spells out contractions like *’yan* as *yan* so the voice reads them cleanly.

${table(grab('LINES_MNL'),'manila/',{devanagari:false})}## Changing or adding lines

1. Edit the line in \`js/voice.js\` (\`LINES\` for Mumbai, \`LINES_MNL\` for Manila). A new line takes the next number in its moment.
2. Regenerate its clip from the repository root: \`ELEVENLABS_API_KEY=... node tools/voices.js hit-2\` or \`... manila/hit-2\` (name the ids to redo; with no ids it makes every clip that's missing). It needs curl and ffmpeg, and trims the silence at both ends. The voices for each city are set in \`SETS\` in that file. The key is read from the environment only: never commit it.
3. Regenerate this file: \`node tools/voicedoc.js\`.
4. Listen to the new clip. Text-to-speech can misread a word; rerunning gives a different take. Rewording the spoken text also helps.

To use your own recordings instead, save a mono MP3 under the same name. To leave a city unvoiced, take its line set out of \`VOICED\` in \`js/voice.js\`; its lines then show as bubbles only.
`;
fs.writeFileSync('docs/VOICE-LINES.md',o);console.log('wrote docs/VOICE-LINES.md');
