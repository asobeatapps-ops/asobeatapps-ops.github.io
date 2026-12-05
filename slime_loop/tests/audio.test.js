import test from 'node:test';
import assert from 'node:assert/strict';
import {Sound,MUSIC,midi} from '../js/audio.js';
class Param{constructor(){this.value=0;this.events=[]}setValueAtTime(...v){this.events.push(['set',...v])}linearRampToValueAtTime(...v){this.events.push(['linear',...v])}exponentialRampToValueAtTime(...v){this.events.push(['exp',...v])}cancelScheduledValues(...v){this.events.push(['cancel',...v])}setTargetAtTime(...v){this.events.push(['target',...v])}}
class Audio{
 constructor(){this.currentTime=0;this.sampleRate=16000;this.state='running';this.destination={};this.started=[];this.gains=[];}
 createGain(){const gain={gain:new Param(),connect(){},disconnect(){}};this.gains.push(gain);return gain;}
 createOscillator(){return this.source(true)}createBufferSource(){return this.source(false)}
 source(oscillator){const node={frequency:new Param(),type:'',connect(){},disconnect(){},start:at=>{node.at=at;this.started.push(node)},stop:at=>{node.end=at}};node.oscillator=oscillator;return node;}
 createBuffer(channels,length,rate){const values=new Float32Array(length);return{getChannelData:()=>values,length,sampleRate:rate}}
 async resume(){this.state='running'}
}
test('original title, battle and ending scores contain harmony, bass and distinct tempos',()=>{
 assert.equal(midi(69),440);assert(MUSIC.battle.bpm>MUSIC.title.bpm);assert.notDeepEqual(MUSIC.battle.lead,MUSIC.title.lead);
 for(const s of Object.values(MUSIC)){assert(s.lead.length>=32);assert(s.roots.length>=4);assert(s.chords.every(c=>c.length===4));assert(s.lead.every(n=>n===0||n>40&&n<100));}
});
test('gesture-started audio schedules multiple tracks, changes scene, and mutes without duplicate loops',async()=>{
 const old=globalThis.window;globalThis.window={AudioContext:Audio};const s=new Sound();
 try{assert(s.muted);assert.equal(s.ctx,null);await s.wake();assert.equal(s.noise.length,1920);assert.equal(s.ctx.started.length,0);s.setMuted(false);await Promise.resolve();await Promise.resolve();assert(s.timer);const timer=s.timer;s.start();assert.equal(s.timer,timer);assert(s.ctx.started.filter(n=>n.oscillator).length>=3);
  s.setScene('battle');assert.equal(s.mode,'battle');s.schedule();assert(s.ctx.started.some(n=>n.type==='sine'));s.ctx.currentTime=.4;s.schedule();s.ctx.currentTime=.7;s.schedule();assert(s.ctx.started.some(n=>!n.oscillator));
  s.setScene('result');assert.equal(s.mode,'result');s.finish();assert(s.ctx.started.some(n=>n.frequency.events.some(e=>e[1]>1000)));
  s.visibility(true);assert.equal(s.timer,null);assert.equal(s.voices.size,0);const n=s.ctx.started.length;s.schedule();assert.equal(s.ctx.started.length,n);s.visibility(false);await Promise.resolve();await Promise.resolve();assert(s.timer);const afterRestart=s.ctx.started.length;s.setMuted(true);assert.equal(s.timer,null);assert.equal(s.voices.size,0);s.tap();assert.equal(s.ctx.started.length,afterRestart);
 }finally{s.stop();globalThis.window=old;}
});
test('missing browser audio support is non-fatal',async()=>{const old=globalThis.window;globalThis.window={};const s=new Sound();try{await s.wake();s.start();s.action();s.finish();assert.equal(s.timer,null);}finally{globalThis.window=old;s.stop();}});
