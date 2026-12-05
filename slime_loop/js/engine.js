import {parseLetter,BY_ID} from './endings.js?v=1.0.4';
import {discover} from './storage.js?v=1.0.4';
export class Adventure {
 constructor(record){
  this.record=record;this.phase='title';this.choice=null;this.elapsed=0;this.duration=3100;this.lastResult=null;this.resolution=null;this.recovered=false;
  // A committed command survives closing/reloading during its presentation.
  if(record.pending){
   const pending=record.pending,ending=BY_ID[pending.id];
   if(ending){this.choice={ok:true,letter:ending.letter,word:ending.word||'',ending};this.lastResult={record:this.record,fresh:pending.fresh,complete:pending.complete,choice:this.choice};this.record.pending=null;this.phase='result';this.recovered=true;}
  }
 }
 battle(){if(this.phase==='resolve')return false;this.phase='battle';this.choice=null;this.resolution=null;this.elapsed=0;return true;}
 choose(value,reduced=false){
  if(this.phase!=='battle')return {ok:false,error:'今の行動が終わってから、もう一度試してください。'};
  const choice=parseLetter(value,this.record.seen);if(!choice.ok)return choice;
  const result=discover(this.record,choice.ending.id);
  this.record={...result.record,pending:{id:choice.ending.id,fresh:result.fresh,complete:result.complete}};
  this.choice=choice;this.resolution={...result,record:this.record,choice};this.elapsed=0;this.duration=reduced?600:3100;this.phase='resolve';
  return choice;
 }
 advance(ms,paused=false){
  if(this.phase!=='resolve'||paused)return null;
  this.elapsed=Math.min(this.duration,this.elapsed+Math.max(0,Math.min(ms,80)));
  return this.elapsed>=this.duration?this.finish():null;
 }
 finish(){
  if(this.phase!=='resolve'||!this.resolution)return null;
  this.record.pending=null;this.phase='result';this.lastResult={...this.resolution,record:this.record};this.resolution=null;return this.lastResult;
 }
 title(){if(this.phase==='resolve')return false;this.phase='title';this.choice=null;this.elapsed=0;return true;}
}
