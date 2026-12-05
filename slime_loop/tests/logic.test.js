import test from 'node:test';
import assert from 'node:assert/strict';
import {ENDINGS,parseLetter,shareText} from '../js/endings.js';
import {cleanRecord,readRecord,writeRecord,discover} from '../js/storage.js';
import {Adventure} from '../js/engine.js';

test('seventeen endings resolve to distinct effects',()=>{
 assert.equal(ENDINGS.length,17);assert.equal(new Set(ENDINGS.map(e=>e.id)).size,17);assert.equal(new Set(ENDINGS.map(e=>e.effect)).size,17);
 for(const e of ENDINGS.filter(e=>e.letter)){const seen=e.after?[e.after]:[];const c=parseLetter(e.letter,seen);assert(c.ok);assert.equal(c.ending.id,e.id);assert.equal(c.word,e.word);assert.equal(parseLetter(e.letter.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60)),seen).ending.id,e.id);assert(e.text.length>50);assert(e.hint);}
 for(const letter of 'そひむすたゆわ'){
  const choice=parseLetter(letter);assert(choice.ok);assert.equal(choice.ending.id,'unknown');assert.equal(choice.word,null);
 }
 const oldSave=cleanRecord({seen:['escape','attach','beard'],attempts:3,muted:true,pending:{id:'beard'}});
 assert.deepEqual(oldSave.seen,['escape']);assert.equal(oldSave.attempts,3);assert.equal(oldSave.muted,true);assert.equal(oldSave.pending,null);
 assert.equal(parseLetter('漢').ending.id,'unknown');assert.equal(parseLetter('A').ending.id,'unknown');
});
test('the encore follows forest discovery, and kanji replay and branching work without losing discoveries',()=>{
 const game=new Adventure(cleanRecord({seen:['escape']}));
 const play=letter=>{game.battle();assert(game.choose(letter).ok);return game.finish();};
 assert.equal(play('し').choice.ending.id,'forest');
 assert.equal(play('シ').choice.ending.id,'encore');
 assert.equal(play('茂').choice.ending.id,'forest');
 assert.equal(play('あ').choice.ending.id,'gift');
 assert.equal(play('上').choice.ending.id,'level-up');
 assert.equal(play('揚').choice.ending.id,'tempura');
 assert.deepEqual(game.record.seen,['escape','forest','encore','gift','level-up','tempura']);

 const previous=ENDINGS.filter(e=>!['encore','level-up','tempura'].includes(e.id)).map(e=>e.id);
 const record=cleanRecord({seen:previous,attempts:14,completeShown:true});
 assert.deepEqual(record.seen,previous);
 assert.equal(record.completeShown,false);
});
test('single-character validation handles IME results, half-width kana and emoji without truncating input',()=>{
 assert.equal(parseLetter('ﾆ').ending.id,'escape');assert.equal(parseLetter(' ナ ').word,'なげる');assert.equal(parseLetter('か\u3099').letter,'が');
 for(const value of ['',' ','にげ','逃げる','a\nb','\u202e','\u200b','\u200d','\ufe0f'])assert(!parseLetter(value).ok,JSON.stringify(value));
 assert(parseLetter('👨‍👩‍👧‍👦').ok);assert(parseLetter('🌱').ok);assert(!parseLetter('🌱🌱').ok);
});
test('invalid commands do not start a scene; duplicate submissions and skips cannot duplicate a record',()=>{
 const game=new Adventure(cleanRecord({}));assert(!game.choose('に').ok);game.battle();assert(!game.choose('にげ').ok);assert.equal(game.phase,'battle');
 assert(game.choose('に').ok);assert(!game.choose('な').ok);assert.equal(game.record.attempts,1);const result=game.finish();assert(result.fresh);assert.equal(game.phase,'result');assert.equal(game.record.attempts,1);assert.equal(game.finish(),null);assert.equal(game.record.attempts,1);
 game.battle();game.choose('に');const again=game.finish();assert(!again.fresh);assert.equal(game.record.seen.length,1);assert.equal(game.record.attempts,2);
});
test('animation progress pauses in background, clamps large frame jumps and completes at the expected duration',()=>{
 const game=new Adventure(cleanRecord({}));game.battle();game.choose('し');assert.equal(game.advance(1000,true),null);assert.equal(game.elapsed,0);
 game.advance(100000);assert.equal(game.elapsed,80);let result;for(let i=0;i<50;i++){result=game.advance(80);if(result)break;}assert(result);assert.equal(result.choice.ending.id,'forest');assert.equal(game.advance(80),null);
 game.battle();game.choose('な',true);assert.equal(game.duration,600);for(let i=0;i<8;i++)game.advance(80);assert.equal(game.phase,'result');
});
test('all endings complete exactly once; arbitrary unrecognized letters do not create infinite new discoveries',()=>{
 let record=cleanRecord({});for(const e of ENDINGS){const r=discover(record,e.id);record=r.record;assert.equal(r.complete,record.seen.length===17);}
 assert.equal(record.seen.length,17);assert(!discover(record,'unknown').complete);assert.throws(()=>discover(record,'<bad>'));
});
test('malformed storage and access denial fall back safely; only ending IDs and settings are persisted',()=>{
 const bad={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};assert(!readRecord(bad).available);assert(!writeRecord(bad,cleanRecord({})));
 const memory={value:'not JSON',getItem(){return this.value},setItem(k,v){this.value=v}};assert(!readRecord(memory).available);
 const clean=cleanRecord({seen:['escape','escape','no','unknown'],attempts:-5,muted:'no',completeShown:1,name:'secret',lastLetter:'秘'});assert.deepEqual(clean.seen,['escape','unknown']);assert.equal(clean.attempts,0);assert.equal(clean.muted,false);assert.equal(cleanRecord({muted:true}).muted,true);assert.equal(clean.completeShown,false);
 assert(writeRecord(memory,clean));assert(!memory.value.includes('secret'));assert(!memory.value.includes('lastLetter'));assert.deepEqual(readRecord(memory).record,clean);
});
test('sharing identifies the selected command, ending and progress without automatically publishing',()=>{
 const choice=parseLetter('な'),text=shareText(choice.ending,choice.word,3);assert(text.includes('なげる'));assert(text.includes(choice.ending.title));assert(text.includes('3 / 17'));assert(text.includes('#スライムが現れた'));
});

test('world time advances on a valid explicit action only, independently of visual elapsed time',()=>{
 const game=new Adventure(cleanRecord({}));assert.equal(game.record.attempts,0);game.battle();game.advance(9999);assert.equal(game.record.attempts,0);assert(!game.choose('二文字').ok);assert.equal(game.record.attempts,0);game.choose('に');assert.equal(game.record.attempts,1);game.advance(60,true);game.advance(60);assert.equal(game.record.attempts,1);assert(!game.title());assert(!game.battle());assert(!game.choose('あ').ok);game.finish();game.finish();assert.equal(game.record.attempts,1);game.battle();game.choose('あ');assert.equal(game.record.attempts,2);
});
test('reloading a committed action restores its result with the same time and discovery count',()=>{
 const original=new Adventure(cleanRecord({}));original.battle();original.choose('な');const saved=cleanRecord(JSON.parse(JSON.stringify(original.record)));const loaded=new Adventure(saved);assert(loaded.recovered);assert.equal(loaded.phase,'result');assert.equal(loaded.lastResult.choice.word,'なげる');assert.equal(loaded.record.attempts,1);assert.equal(loaded.record.seen.length,1);assert.equal(loaded.record.pending,null);assert.equal(loaded.finish(),null);
 const unknown=new Adventure(cleanRecord({}));unknown.battle();unknown.choose('秘');const raw=JSON.stringify(unknown.record);assert(!raw.includes('秘'));const recovered=new Adventure(cleanRecord(JSON.parse(raw)));assert.equal(recovered.lastResult.choice.ending.id,'unknown');assert.equal(recovered.record.attempts,1);assert.equal(recovered.lastResult.choice.word,'');
});
