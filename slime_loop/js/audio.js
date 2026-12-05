// Original three-part chiptune scores. No recordings or melodies from existing games.
export const MUSIC={
 title:{bpm:104,lead:[69,0,72,76,74,72,71,0,69,0,64,67,69,0,0,0,65,0,69,72,71,69,67,0,64,67,71,74,72,71,69,0],roots:[45,41,43,40],chords:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,55,59,64]]},
 battle:{bpm:146,lead:[76,76,0,79,81,79,76,74,72,74,76,0,72,71,69,0,72,72,0,76,77,76,72,69,71,74,79,77,76,74,71,0,76,79,81,84,83,81,79,76,74,76,79,0,76,74,72,71,72,76,77,81,79,77,76,72,71,74,76,79,76,74,72,69],roots:[45,41,43,40,45,41,43,40],chords:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,55,59,64]]},
 result:{bpm:112,lead:[72,0,76,0,79,81,79,76,77,0,76,74,72,0,0,0,69,72,76,0,74,72,71,69,67,71,74,76,72,0,0,0],roots:[48,41,45,43],chords:[[60,64,67,72],[53,57,60,65],[57,60,64,69],[55,59,62,67]]}
};
export const midi=n=>440*2**((n-69)/12);
export class Sound{
 constructor(){this.ctx=null;this.master=null;this.noise=null;this.muted=true;this.timer=null;this.step=0;this.nextTime=0;this.mode='title';this.voices=new Set();this.hidden=false;}
 async wake(){try{if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=0;this.master.connect(this.ctx.destination);const count=Math.ceil(this.ctx.sampleRate*.12);this.noise=this.ctx.createBuffer(1,count,this.ctx.sampleRate);const samples=this.noise.getChannelData(0);let seed=1391;for(let i=0;i<count;i++){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;samples[i]=((seed>>>0)/2147483648-1)*(1-i/count);}}if(this.ctx.state!=='running')await this.ctx.resume();}catch{}}
 setMuted(muted){this.muted=muted;if(muted)this.stop();else void this.wake().then(()=>this.start());}
 setScene(phase){const mode=phase==='battle'||phase==='resolve'?'battle':phase==='result'?'result':'title';if(mode===this.mode)return;this.mode=mode;this.step=0;if(this.ctx)this.nextTime=this.ctx.currentTime+.04;}
 visibility(hidden){this.hidden=hidden;if(hidden)this.stop();else if(!this.muted)void this.wake().then(()=>this.start());}
 voice(source,gain,at,duration){source.connect(gain);gain.connect(this.master);this.voices.add(source);source.onended=()=>{this.voices.delete(source);try{source.disconnect();gain.disconnect();}catch{}};source.start(at);source.stop(at+duration+.025);}
 note(freq,duration,volume,at,type='square',endFreq=0){
  if(this.muted||this.hidden||!this.ctx||this.ctx.state!=='running'||!this.master)return;
  try{const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,at);if(endFreq)o.frequency.exponentialRampToValueAtTime(endFreq,at+duration);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(volume,at+.006);g.gain.setValueAtTime(volume*.65,at+Math.min(.04,duration*.5));g.gain.exponentialRampToValueAtTime(.0001,at+duration);this.voice(o,g,at,duration);}catch{}
 }
 drum(at,volume=.08,duration=.045){if(this.muted||this.hidden||!this.ctx||!this.noise)return;try{const source=this.ctx.createBufferSource(),g=this.ctx.createGain();source.buffer=this.noise;g.gain.setValueAtTime(volume,at);g.gain.exponentialRampToValueAtTime(.0001,at+duration);this.voice(source,g,at,duration);}catch{}}
 schedule(){
  if(this.muted||this.hidden||!this.ctx||this.ctx.state!=='running')return;
  const score=MUSIC[this.mode],beat=60/score.bpm/2;
  if(this.nextTime<this.ctx.currentTime-.2)this.nextTime=this.ctx.currentTime+.015;
  while(this.nextTime<this.ctx.currentTime+.13){
   const step=this.step++,at=this.nextTime,n=score.lead[step%score.lead.length],bar=Math.floor(step/8),root=score.roots[bar%score.roots.length],chord=score.chords[bar%score.chords.length];
   if(n)this.note(midi(n),beat*.77,this.mode==='battle'?.17:.13,at,'square');
   this.note(midi(root+(step%4===2?12:0)),beat*.8,.19,at,'triangle');
   if(step%2)this.note(midi(chord[step%4]),beat*.65,.045,at,'triangle');
   if(this.mode==='battle'){if(step%4===0)this.note(92,.075,.25,at,'sine',38);if(step%4===2)this.drum(at,.10,.065);if(step%2)this.drum(at,.025,.022);}
   else if(step%8===0)this.note(midi(root+12),beat*1.5,.06,at,'sine');
   this.nextTime+=beat;
  }
 }
 start(){if(this.timer||this.muted||this.hidden||!this.ctx||this.ctx.state!=='running')return;this.master.gain.cancelScheduledValues(this.ctx.currentTime);this.master.gain.setTargetAtTime(.22,this.ctx.currentTime,.025);this.nextTime=this.ctx.currentTime+.02;this.schedule();this.timer=setInterval(()=>this.schedule(),35);}
 stop(){if(this.timer)clearInterval(this.timer);this.timer=null;if(this.master&&this.ctx){this.master.gain.cancelScheduledValues(this.ctx.currentTime);this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.012);}for(const voice of this.voices){try{voice.stop();}catch{}}this.voices.clear();}
 tone(freq,time=.12,volume=.14,delay=0,type='triangle'){if(this.ctx)this.note(freq,time,volume,this.ctx.currentTime+delay,type);}
 tap(){this.tone(880,.045,.16,0,'square');this.tone(1318,.065,.1,.045,'square');}
 action(){[64,67,69,76].forEach((n,i)=>this.tone(midi(n),.1,.18,i*.065,'square'));}
 finish(effect){
  const fanfare=effect==='concert'?[67,72,74,76,72,79]:[72,76,79,84];
  fanfare.forEach((n,i)=>this.tone(midi(n),.25,.22,i*.1,'square'));this.tone(midi(48),.5,.2,0,'triangle');}
}
