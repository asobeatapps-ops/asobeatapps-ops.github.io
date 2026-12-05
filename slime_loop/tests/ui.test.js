import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {ENDINGS,BY_ID,parseLetter,shareText} from '../js/endings.js';
import {readRecord,writeRecord,cleanRecord} from '../js/storage.js';
import {Adventure} from '../js/engine.js';
class Element{
 constructor(){this.hidden=false;this.value='';this.attrs={};this.style={};this.children=[];this.events={};this.disabled=false;this.textContent='';}
 addEventListener(type,fn){(this.events[type]||=[]).push(fn)}
 append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=[...nodes]}
 setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}focus(){this.focused=true}blur(){this.focused=false}
 showModal(){this.open=true}close(){this.open=false}
 fire(type,event={}){for(const fn of this.events[type]||[])fn({preventDefault(){},...event})}
}
const source=fs.readFileSync(new URL('../js/main.js',import.meta.url),'utf8').replace(/^import .*;\n/gm,'');
function fixture({bundled=false}={}){
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');const ids=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new Element()]));
 const store={raw:'{}',getItem(){return this.raw},setItem(k,v){this.raw=v}};const opened=[];let frame,time=0;
 class Scene{constructor(){this.ctx={}}set(phase,effect,progress){this.phase=phase;this.effect=effect;this.progress=progress}resize(){}draw(){}}
 class Sound{tap(){}finish(){}action(){}setMuted(){} }
 const c={ENDINGS,BY_ID,parseLetter,shareText,readRecord,writeRecord,cleanRecord,Adventure,Scene,Sound,URLSearchParams,document:{getElementById:id=>ids[id],createElement:tag=>Object.assign(new Element(),{tag}),addEventListener(){},removeEventListener(){},hidden:false},window:{localStorage:store,matchMedia:()=>({matches:false,addEventListener(){}}),addEventListener(){},open(...x){opened.push(x)}},performance:{now:()=>time},requestAnimationFrame(fn){frame=fn},setTimeout(){return 1},clearTimeout(){}};
 vm.runInNewContext(bundled?fs.readFileSync(new URL('../portable/スライムが現れた.html',import.meta.url),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]:source,c);return {ids,store,opened,advance(ms=80){time+=ms;frame(time)},c};
}
function assertRuby(target,letter,reading){
 const ruby=target.children.find(node=>node.tag==='ruby');
 assert(ruby);
 assert.equal(ruby.children[0],letter);
 assert.equal(ruby.children[1].tag,'rt');
 assert.equal(ruby.children[1].textContent,reading);
}
test('title, IME entry, skip, result, retry and collection stay connected',()=>{
 const f=fixture(),e=f.ids;assert(!e.titleScreen.hidden);assert(e.battleScreen.hidden);e.startGame.fire('click');assert(!e.battleScreen.hidden);assert(e.executeCommand.disabled);
 for(const invalid of ['に','贈','茂','陰','漢']){e.letterInput.value=invalid;e.letterInput.fire('input');assert(e.executeCommand.disabled);}
 e.letterInput.fire('compositionstart');e.letterInput.value='逃';e.letterInput.fire('input');e.executeCommand.fire('click');assert(e.resolveScreen.hidden);
 e.letterInput.fire('compositionend');assert(!e.executeCommand.disabled);e.commandForm.fire('submit');assert(e.resolveScreen.hidden);assert.equal(e.turnCount.textContent,'経過 0刻');e.executeCommand.fire('click');assert.equal(e.turnCount.textContent,'経過 1刻');assert(!e.resolveScreen.hidden);assertRuby(e.chosenWord,'逃','に');
 e.skipAnimation.fire('click');assert(!e.resultScreen.hidden);assertRuby(e.resultCommand,'逃','に');assert.equal(e.headerCount.textContent,'1 / 25');e.skipAnimation.fire('click');assert.equal(JSON.parse(f.store.raw).attempts,1);
 e.shareX.fire('click');assert.equal(f.opened.length,1);assert(f.opened[0][0].startsWith('https://x.com/intent/post?'));
 e.resultCollection.fire('click');assert.equal(e.endingGrid.children.length,25);e.openCollection.fire('click');e.collectionBack.fire('click');assert(!e.resultScreen.hidden);
 e.tryAgain.fire('click');assert.equal(e.letterInput.value,'');assert(!e.battleScreen.hidden);
});
test('automatic animation completion, saved discoveries and reset confirmation work together',()=>{
 const f=fixture(),e=f.ids;e.startGame.fire('click');e.letterInput.value='上';e.letterInput.fire('input');e.executeCommand.fire('click');for(let i=0;i<45;i++)f.advance();assert(!e.resultScreen.hidden);assert.equal(e.endingTitle.textContent,BY_ID['level-up'].title);
 e.resultCollection.fire('click');e.openReset.fire('click');assert(e.resetDialog.open);e.cancelReset.fire('click');assert(!e.resetDialog.open);assert.equal(e.headerCount.textContent,'1 / 25');e.openReset.fire('click');e.confirmReset.fire('click');assert.equal(e.headerCount.textContent,'0 / 25');assert.equal(JSON.parse(f.store.raw).attempts,0);e.collectionBack.fire('click');assert(!e.titleScreen.hidden);
});

test('all endings trigger the completion celebration once, and the bundled game works without Canvas',()=>{
 const f=fixture({bundled:true}),e=f.ids;assert(!e.sceneFallback.hidden);
 for(const ending of ENDINGS){e.startGame.fire('click');e.letterInput.value=ending.letter;e.letterInput.fire('input');e.executeCommand.fire('click');e.skipAnimation.fire('click');}
 assert.equal(e.headerCount.textContent,'25 / 25');assert(e.completeDialog.open);assert(JSON.parse(f.store.raw).completeShown);
 e.closeComplete.fire('click');assert(!e.completeDialog.open);assert(!e.collectionScreen.hidden);e.collectionBack.fire('click');assert(!e.resultScreen.hidden);
 e.tryAgain.fire('click');e.letterInput.value='逃';e.executeCommand.fire('click');e.skipAnimation.fire('click');assert(!e.completeDialog.open);assert.equal(e.headerCount.textContent,'25 / 25');
});

test('100 consecutive battles preserve a single clock increment and do not add UI listeners',()=>{
 const f=fixture(),e=f.ids,before=Object.values(e).reduce((n,el)=>n+Object.values(el.events).reduce((sum,arr)=>sum+arr.length,0),0);
 for(let i=0;i<100;i++){e.startGame.fire('click');e.letterInput.value=i%2?'逃':'投';e.letterInput.fire('input');e.executeCommand.fire('click');e.executeCommand.fire('click');e.skipAnimation.fire('click');e.skipAnimation.fire('click');}
 const record=JSON.parse(f.store.raw);assert.equal(record.attempts,100);assert.equal(record.seen.length,2);assert.equal(e.turnCount.textContent,'経過 100刻');assert.equal(record.pending,null);
 const after=Object.values(e).reduce((n,el)=>n+Object.values(el.events).reduce((sum,arr)=>sum+arr.length,0),0);assert.equal(after,before);
});
