/* Back Lane Roller · tools/voices.js
   Generates the voice clips in audio/voice/ from the lines in js/voice.js, with ElevenLabs text-to-speech.
   This is a one-off developer tool, not part of the game: the game only plays the MP3 files it ships with.
   Run from the repository root:  ELEVENLABS_API_KEY=... node tools/voices.js [id ...]
   With no ids it makes every clip that doesn't exist yet; name ids (e.g. auto-3 best-1) to redo just those.
   Needs curl and ffmpeg. The key is read from the environment only; never commit it. */
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const KEY=process.env.ELEVENLABS_API_KEY;if(!KEY){console.error('Set ELEVENLABS_API_KEY first.');process.exit(1);}
/* ElevenLabs voice library: Raju (middle-aged, natural) for the auto drivers, Bunty (young, cheeky) for everyone else */
const VOICES={bunty:'7b9mYhmnp0y2qSH1FnBL',raju:'zT03pEAEi0VHKciJODfn'};
const DRIVER=new Set(['auto','autohit']);
const SETTINGS={stability:.35,similarity_boost:.8,style:.6},MODEL='eleven_multilingual_v2';
const src=fs.readFileSync('js/voice.js','utf8');
const LINES=eval('('+src.slice(src.indexOf('const LINES=')+12,src.indexOf('};',src.indexOf('const LINES='))+1)+')');
const only=new Set(process.argv.slice(2)),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'blr-voice-'));
fs.mkdirSync('audio/voice',{recursive:true});
for(const[k,L]of Object.entries(LINES))L.forEach(([ro,dev],i)=>{const id=k+'-'+(i+1),out='audio/voice/'+id+'.mp3',raw=path.join(tmp,id+'.mp3');
 if(only.size?!only.has(id):fs.existsSync(out))return;
 const voice=DRIVER.has(k)?'raju':'bunty',body=JSON.stringify({text:dev,model_id:MODEL,voice_settings:SETTINGS});
 const code=execFileSync('curl',['-s','-o',raw,'-w','%{http_code}','-H','xi-api-key: '+KEY,'-H','Content-Type: application/json','-d',body,
  'https://api.elevenlabs.io/v1/text-to-speech/'+VOICES[voice]+'?output_format=mp3_44100_128']).toString();
 if(code!=='200'){console.log(id,'failed:',code,fs.readFileSync(raw,'utf8').slice(0,200));return;}
 /* trim silence at both ends; mono, 64 kbps */
 execFileSync('ffmpeg',['-y','-loglevel','error','-i',raw,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ac','1','-b:a','64k',out]);
 console.log(id.padEnd(12),voice.padEnd(6),ro);});
fs.rmSync(tmp,{recursive:true,force:true});
