import test from 'node:test';
import assert from 'node:assert/strict';
import {ENDINGS,parseLetter,shareText} from '../js/endings.js';
import {cleanRecord,readRecord,writeRecord,discover} from '../js/storage.js';
import {Adventure} from '../js/engine.js';

test('25 endings resolve to distinct effects and the old save filters only unsupported IDs',()=>{
 assert.equal(ENDINGS.length,25);
 assert.equal(new Set(ENDINGS.map(e=>e.id)).size,25);
 assert.equal(new Set(ENDINGS.map(e=>e.effect)).size,25);
 for(const ending of ENDINGS.filter(e=>e.letter)){
  const choice=parseLetter(ending.letter,ending.after?[ending.after]:[]);
  assert(choice.ok);assert.equal(choice.ending.id,ending.id);assert.equal(choice.word,ending.letter+'げる');
  assert.match(ending.reading,/^[ぁ-ゖ]+$/u);assert(ending.text.length>50);assert(ending.hint);
 }
 const oldSave=cleanRecord({seen:['escape','attach','beard'],attempts:3,muted:true,pending:{id:'beard'}});
 assert.deepEqual(oldSave.seen,['escape']);assert.equal(oldSave.attempts,3);assert.equal(oldSave.muted,true);assert.equal(oldSave.pending,null);
});
test('the encore follows level-up; retired endings are filtered out of saves',()=>{
 const game=new Adventure(cleanRecord({seen:['escape']}));
 const play=letter=>{game.battle();assert(game.choose(letter).ok);return game.finish();};
 assert.equal(play('上').choice.ending.id,'level-up');
 const encore=play('上');
 assert.equal(encore.choice.ending.id,'encore');
 assert.equal(encore.choice.word,'上げる');
 assert.deepEqual(game.record.seen,['escape','level-up','encore']);

 const retired=['gift','forest','eclipse','unknown','bald','break','lantern','sky','connect','row','scent','weather'];
 const record=cleanRecord({seen:['escape','encore',...retired],attempts:10,muted:true,pending:{id:'forest'}});
 assert.deepEqual(record.seen,['escape','encore']);
 assert.equal(record.attempts,10);assert(record.muted);assert.equal(record.pending,null);
 const savedEncore=cleanRecord({seen:['encore'],attempts:1,pending:{id:'encore'}});
 assert.equal(new Adventure(savedEncore).lastResult.choice.word,'上げる');
});
test('only supported single kanji that form a registered command execute',()=>{
 assert.equal(parseLetter(' 逃 ').ending.id,'escape');
 for(const value of ['',' ','に','シ','ﾆ','逃げる','逃投','A','２','🌱','〇','㊤','⼈','逃\uFE00','逃\u200d','贈','茂','繁','陰','翳','漢','𠮷','捥','禿','提','仰','繋','漕','嗅','凌']){
  assert(!parseLetter(value).ok,JSON.stringify(value));
 }
});
test('invalid commands do not start a scene; duplicate submissions and skips cannot duplicate a record',()=>{
 const game=new Adventure(cleanRecord({}));assert(!game.choose('逃').ok);game.battle();assert(!game.choose('にげ').ok);assert.equal(game.phase,'battle');
 assert(game.choose('逃').ok);assert(!game.choose('投').ok);assert.equal(game.record.attempts,1);const result=game.finish();assert(result.fresh);assert.equal(game.phase,'result');assert.equal(game.record.attempts,1);assert.equal(game.finish(),null);assert.equal(game.record.attempts,1);
 game.battle();game.choose('逃');const again=game.finish();assert(!again.fresh);assert.equal(game.record.seen.length,1);assert.equal(game.record.attempts,2);
});
test('animation progress pauses in background, clamps large frame jumps and completes at the expected duration',()=>{
 const game=new Adventure(cleanRecord({}));game.battle();game.choose('上');assert.equal(game.advance(1000,true),null);assert.equal(game.elapsed,0);
 game.advance(100000);assert.equal(game.elapsed,80);let result;for(let i=0;i<50;i++){result=game.advance(80);if(result)break;}assert(result);assert.equal(result.choice.ending.id,'level-up');assert.equal(game.advance(80),null);
 game.battle();game.choose('投',true);assert.equal(game.duration,600);for(let i=0;i<8;i++)game.advance(80);assert.equal(game.phase,'result');
});
test('all endings complete exactly once',()=>{
 let record=cleanRecord({});for(const e of ENDINGS){const r=discover(record,e.id);record=r.record;assert.equal(r.complete,record.seen.length===25);}
 assert.equal(record.seen.length,25);assert(!discover(record,'escape').complete);assert.throws(()=>discover(record,'<bad>'));
});
test('malformed storage and access denial fall back safely; only ending IDs and settings are persisted',()=>{
 const bad={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};assert(!readRecord(bad).available);assert(!writeRecord(bad,cleanRecord({})));
 const memory={value:'not JSON',getItem(){return this.value},setItem(k,v){this.value=v}};assert(!readRecord(memory).available);
 const clean=cleanRecord({seen:['escape','escape','no','unknown'],attempts:-5,muted:'no',completeShown:1,name:'secret',lastLetter:'秘'});assert.deepEqual(clean.seen,['escape']);assert.equal(clean.attempts,0);assert.equal(clean.muted,false);assert.equal(cleanRecord({muted:true}).muted,true);assert.equal(clean.completeShown,false);
 assert(writeRecord(memory,clean));assert(!memory.value.includes('secret'));assert(!memory.value.includes('lastLetter'));assert.deepEqual(readRecord(memory).record,clean);
});
test('sharing identifies the selected command, ending and progress without automatically publishing',()=>{
 const choice=parseLetter('投'),text=shareText(choice.ending,3);assert(text.includes('投げる'));assert(text.includes(choice.ending.title));assert(text.includes('3 / 25'));assert(text.includes('#スライムが現れた'));
});

test('world time advances on a valid explicit action only, independently of visual elapsed time',()=>{
 const game=new Adventure(cleanRecord({}));assert.equal(game.record.attempts,0);game.battle();game.advance(9999);assert.equal(game.record.attempts,0);assert(!game.choose('二文字').ok);assert.equal(game.record.attempts,0);game.choose('逃');assert.equal(game.record.attempts,1);game.advance(60,true);game.advance(60);assert.equal(game.record.attempts,1);assert(!game.title());assert(!game.battle());assert(!game.choose('焦').ok);game.finish();game.finish();assert.equal(game.record.attempts,1);game.battle();game.choose('焦');assert.equal(game.record.attempts,2);
});
test('reloading a committed action restores its result with the same time and discovery count',()=>{
 const original=new Adventure(cleanRecord({}));original.battle();original.choose('投');const saved=cleanRecord(JSON.parse(JSON.stringify(original.record)));const loaded=new Adventure(saved);assert(loaded.recovered);assert.equal(loaded.phase,'result');assert.equal(loaded.lastResult.choice.word,'投げる');assert.equal(loaded.record.attempts,1);assert.equal(loaded.record.seen.length,1);assert.equal(loaded.record.pending,null);assert.equal(loaded.finish(),null);
});
