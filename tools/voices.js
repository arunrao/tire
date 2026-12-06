/* Back Lane Roller · tools/voices.js
   Generates the voice clips in audio/voice/ from the lines in js/voice.js, with ElevenLabs text-to-speech.
   This is a one-off developer tool, not part of the game: the game only plays the MP3 files it ships with.
   Run from the repository root:  ELEVENLABS_API_KEY=... node tools/voices.js [id ...]
   With no ids it makes every clip that doesn't exist yet; name ids (e.g. auto-3 manila/best-1) to redo just those.
   A city whose voices are still null in SETS is skipped.
   Needs curl and ffmpeg. The key is read from the environment only; never commit it. */
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const KEY=process.env.ELEVENLABS_API_KEY;if(!KEY){console.error('Set ELEVENLABS_API_KEY first.');process.exit(1);}
/* each city's line set in js/voice.js, the folder for its clips, and two voices from the ElevenLabs voice library:
   driver speaks the drivers' lines (moments in DRIVER), crowd everyone else's */
const SETS=[
 {name:'Mumbai',lines:'LINES',dir:'',voices:{crowd:['Bunty','7b9mYhmnp0y2qSH1FnBL'],driver:['Raju','zT03pEAEi0VHKciJODfn']}},
 {name:'Manila',lines:'LINES_MNL',dir:'manila/',voices:{crowd:['Pocholo','XZXkjLOwX1a5QsrVLIzM'],driver:['Alexander','sXmQtIh1TPtty63PTU6Q']}}];
const DRIVER=new Set(['auto','autohit']);
const SETTINGS={stability:.35,similarity_boost:.8,style:.6},MODEL='eleven_multilingual_v2';
const src=fs.readFileSync('js/voice.js','utf8');
const grab=name=>{const a=src.indexOf('const '+name+'=')+name.length+7;return eval('('+src.slice(a,src.indexOf('};',a)+1)+')');};
const only=new Set(process.argv.slice(2)),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'blr-voice-'));
fs.mkdirSync('audio/voice',{recursive:true});
for(const set of SETS){if(!set.voices){console.log(set.name+': no voices chosen yet, skipped');continue;}
fs.mkdirSync('audio/voice/'+set.dir,{recursive:true});
for(const[k,L]of Object.entries(grab(set.lines)))L.forEach(([ro,spoken],i)=>{const id=set.dir+k+'-'+(i+1),out='audio/voice/'+id+'.mp3',raw=path.join(tmp,id.replace('/','-')+'.mp3');
 if(only.size?!only.has(id):fs.existsSync(out))return;
 const[voice,vid]=set.voices[DRIVER.has(k)?'driver':'crowd'],body=JSON.stringify({text:spoken,model_id:MODEL,voice_settings:SETTINGS});
 const code=execFileSync('curl',['-s','-o',raw,'-w','%{http_code}','-H','xi-api-key: '+KEY,'-H','Content-Type: application/json','-d',body,
  'https://api.elevenlabs.io/v1/text-to-speech/'+vid+'?output_format=mp3_44100_128']).toString();
 if(code!=='200'){console.log(id,'failed:',code,fs.readFileSync(raw,'utf8').slice(0,200));return;}
 /* trim silence at both ends; mono, 64 kbps */
 execFileSync('ffmpeg',['-y','-loglevel','error','-i',raw,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ac','1','-b:a','64k',out]);
 console.log(id.padEnd(20),voice.padEnd(8),ro);});}
fs.rmSync(tmp,{recursive:true,force:true});
