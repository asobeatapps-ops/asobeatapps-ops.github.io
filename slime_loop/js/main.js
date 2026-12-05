import {ENDINGS, BY_ID, parseLetter, shareText} from './endings.js?v=1.0.10';
import {readRecord,writeRecord,cleanRecord} from './storage.js?v=1.0.10';
import {Adventure} from './engine.js?v=1.0.10';
import {Scene} from './scene.js?v=1.0.10';
import {Sound} from './audio.js?v=1.0.4';

const $=id=>document.getElementById(id);
const screens=['title','battle','resolve','result','collection'];
const URL_GAME='https://asobeatapps-ops.github.io/slime_loop/';
let storage;try{storage=window.localStorage;}catch{}
const saved=readRecord(storage),game=new Adventure(saved.record),sound=new Sound(),scene=new Scene($('scene'),{art:{slime:$('slimeArt'),hero:$('heroArt'),vest:$('vestArt')}});
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let active='title',collectionReturn='title',composing=false,toastTimer,storageWarningShown=false,lastFrame=performance.now();
scene.reduced=motion.matches;
function notify(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,4500);}
function save(){if(!writeRecord(storage,game.record)&&!storageWarningShown){storageWarningShown=true;notify('記録を保存できません。今回は遊べますが、画面を閉じると図鑑が失われる場合があります。');}}
function progress(){const count=game.record.seen.length;$('turnCount').textContent=`経過 ${game.record.attempts}刻`;$('headerCount').textContent=`${count} / ${ENDINGS.length}`;$('collectionCount').textContent=`${count} / ${ENDINGS.length}`;$('collectionBar').style.width=(count/ENDINGS.length*100)+'%';}
function show(name,{focus=true}={}){
 active=name;sound.setScene?.(name);for(const key of screens)$(key+'Screen').hidden=key!==name;
 $('sceneShell').hidden=name==='collection';$('backTitle').hidden=name==='title';$('backTitle').disabled=name==='resolve';$('openCollection').disabled=name==='resolve';
 if(name==='title'){scene.set('title');$('sceneLabel').textContent='はじまりの草原';}
 else if(name==='battle'){scene.set('battle');$('sceneLabel').textContent='たたかう、その前に。';}
 else if(name==='result')$('sceneLabel').textContent='一文字ぶんの、その先。';
 if(name!=='resolve')$('commandBubble').hidden=true;
 if(name==='collection'){renderCollection();}
 if(!$('sceneShell').hidden)scene.resize();
 if(focus){const title=name==='title'?$('gameTitle'):name==='battle'?$('battleTitle'):name==='result'?$('endingTitle'):name==='collection'?$('collectionTitle'):$('actionLine');title.tabIndex=-1;title.focus({preventScroll:true});}
}
function validate(){
 if(composing)return;
 const raw=$('letterInput').value,p=parseLetter(raw);
 $('executeCommand').disabled=!p.ok||game.phase!=='battle';
 $('inputError').textContent=raw&&!p.ok?p.error:'';
 $('letterInput').setAttribute('aria-invalid',String(!!raw&&!p.ok));
}
function begin(){if(!game.battle())return;sound.tap();$('letterInput').value='';$('inputError').textContent='';show('battle',{focus:false});validate();$('letterInput').focus();}
function openCollection(){if(active==='resolve'||active==='collection')return;sound.tap();collectionReturn=active;show('collection');}
function showResult(result){
 if(!result)return;save();progress();const {choice,fresh}=result,e=choice.ending;
 scene.set('result',e.effect,1);$('scene').setAttribute('aria-label',e.line+' '+e.last);
 $('newBadge').hidden=!fresh;$('endingNumber').textContent=`結果発表　結末 ${String(ENDINGS.indexOf(e)+1).padStart(2,'0')} / ${ENDINGS.length}`;
 $('resultCommand').textContent=`あなたが選んだのは「${choice.word}」`;
 $('endingTitle').textContent=e.title;$('endingStory').textContent=e.text;$('endingLast').textContent=e.last;
 $('progressText').textContent=`見つけた結末 ${game.record.seen.length} / ${ENDINGS.length}`;
 show('result');sound.finish(e.effect);
 openEpilogueIfReady();
}
function renderCollection(){
 progress();const root=$('endingGrid');root.replaceChildren();
 ENDINGS.forEach((e,i)=>{
  const found=game.record.seen.includes(e.id),card=document.createElement('details');card.className='ending-card'+(found?'':' locked');
  const summary=document.createElement('summary'),glyph=document.createElement('span'),box=document.createElement('span'),title=document.createElement('h3'),status=document.createElement('span');
  glyph.className='ending-glyph';glyph.textContent=found?e.letter:'？';glyph.setAttribute('aria-hidden','true');
  title.textContent=found?e.title:`まだ見つけていない結末 ${String(i+1).padStart(2,'0')}`;
  status.className='card-status';status.textContent=found?'タップして振り返る':'タップしてヒントを見る';
  box.append(title,status);summary.append(glyph,box);card.append(summary);
  const copy=document.createElement('p');copy.className='card-copy';
  if(found){const label=document.createElement('strong');label.className='card-hint-label';label.textContent=`「${e.word}」の結末`;const text=document.createElement('span');text.textContent=e.text+'\n\n'+e.last;copy.append(label,text);}
  else{const label=document.createElement('strong');label.className='card-hint-label';label.textContent='小さなヒント';const text=document.createElement('span');text.textContent=e.hint;copy.append(label,text);}
  card.append(copy);root.append(card);
 });
}
function shareCollection(){
 const count=game.record.seen.length,text=count===ENDINGS.length?`『スライムが現れた』で全${ENDINGS.length}の結末を発見！\n一文字ぶんの冒険、ぜんぶ見届けました。\n#スライムが現れた #ASOBEAT`:`『スライムが現れた』で${count} / ${ENDINGS.length}の結末を発見！\n「〇げる」にひらがな一文字。次は何を入れてみる？\n#スライムが現れた #ASOBEAT`;
 share(text);
}
function share(text){
 const url='https://x.com/intent/post?'+new URLSearchParams({text,url:URL_GAME});
 // noopener may return null even on success. Do not duplicate the window or show a false error.
 window.open(url,'_blank','noopener,noreferrer');
}
function openDialog(dialog){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}
function closeDialog(dialog){if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');}
const epiloguePages=['epilogueReveal','epilogueWalk','epilogueThanks'];
function showEpiloguePage(page){
 for(const id of epiloguePages)$(id).hidden=id!==page;
 const title=page+'Title';
 $('completeDialog').setAttribute('aria-labelledby',title);
 return $(title);
}
function openEpilogueIfReady(){
 if(game.record.seen.length!==ENDINGS.length||game.record.completeShown)return;
 const heading=showEpiloguePage('epilogueReveal');
 openDialog($('completeDialog'));
 heading.focus();
}
$('startGame').addEventListener('click',begin);
$('tryAgain').addEventListener('click',begin);
$('letterInput').addEventListener('compositionstart',()=>{composing=true;$('executeCommand').disabled=true;});
$('letterInput').addEventListener('compositionend',()=>{composing=false;validate();});
$('letterInput').addEventListener('input',validate);
$('commandForm').addEventListener('submit',event=>event.preventDefault());
$('executeCommand').addEventListener('click',()=>{
 if(composing)return;
 const result=game.choose($('letterInput').value,motion.matches);
 if(!result.ok){$('inputError').textContent=result.error;return;}
 $('executeCommand').disabled=true;$('letterInput').blur();save();progress();
 const commandLabel=result.word;
 $('chosenWord').textContent=commandLabel;$('commandBubble').textContent=commandLabel;$('commandBubble').hidden=false;
 $('actionLine').textContent=result.ending.line;$('sceneLabel').textContent='その一文字を、選んだ。';
 $('scene').setAttribute('aria-label',result.ending.line);scene.set('resolve',result.ending.effect,0);show('resolve');sound.action();
});
$('skipAnimation').addEventListener('click',()=>showResult(game.finish()));
$('openCollection').addEventListener('click',openCollection);
$('resultCollection').addEventListener('click',openCollection);
$('collectionBack').addEventListener('click',()=>{sound.tap();show(collectionReturn);if(collectionReturn==='battle')validate();});
$('backTitle').addEventListener('click',()=>{if(!game.title())return;sound.tap();show('title');});
$('soundToggle').addEventListener('click',()=>{game.record.muted=!game.record.muted;sound.setMuted(game.record.muted);updateSoundButton();save();});
function updateSoundButton(){$('soundToggle').textContent=game.record.muted?'音なし':'音あり';$('soundToggle').setAttribute('aria-pressed',String(!game.record.muted));}
// Audio must start only after an intentional gesture, including when a saved setting is on.
function unlockAudio(){if(!game.record.muted&&(!sound.ctx||sound.ctx.state!=='running'))sound.setMuted(false);}
document.addEventListener('click',unlockAudio,true);
document.addEventListener('keydown',unlockAudio,true);
$('shareX').addEventListener('click',()=>{if(game.lastResult){const c=game.lastResult.choice;share(shareText(c.ending,game.record.seen.length));}});
$('collectionShare').addEventListener('click',shareCollection);
$('epilogueContinue').addEventListener('click',()=>showEpiloguePage('epilogueWalk').focus());
$('epilogueFinish').addEventListener('click',()=>{
 showEpiloguePage('epilogueThanks').focus();
 game.record.completeShown=true;save();
});
$('completeShare').addEventListener('click',shareCollection);
$('closeComplete').addEventListener('click',()=>{closeDialog($('completeDialog'));collectionReturn=active;show('collection');});
$('openReset').addEventListener('click',()=>openDialog($('resetDialog')));
$('cancelReset').addEventListener('click',()=>closeDialog($('resetDialog')));
$('confirmReset').addEventListener('click',()=>{const muted=game.record.muted;game.record=cleanRecord({muted});game.lastResult=null;game.title();collectionReturn='title';save();progress();renderCollection();closeDialog($('resetDialog'));notify('図鑑を最初からにしました。');});
$('scene').addEventListener('contextmenu',e=>e.preventDefault());
function applyMotion(){scene.reduced=motion.matches;}
if(motion.addEventListener)motion.addEventListener('change',applyMotion);else motion.addListener?.(applyMotion);
window.addEventListener('resize',()=>scene.resize());
document.addEventListener('visibilitychange',()=>{lastFrame=performance.now();sound.visibility?.(document.hidden);});
if(typeof ResizeObserver==='function')new ResizeObserver(()=>scene.resize()).observe($('sceneShell'));
function tick(now){
 const dt=Math.max(0,Math.min(now-lastFrame,80));lastFrame=now;
 if(!document.hidden){
  const result=game.advance(dt);
  if(result)showResult(result);
  if(active==='resolve')scene.progress=game.elapsed/game.duration;
  if(!$('sceneShell').hidden)scene.draw(now);
 }
 requestAnimationFrame(tick);
}
updateSoundButton();progress();if(game.recovered)showResult(game.lastResult);else{show('title',{focus:false});openEpilogueIfReady();}scene.resize();
if(!scene.ctx){$('scene').hidden=true;$('sceneFallback').hidden=false;}
if(!saved.available){storageWarningShown=true;notify('記録を保存できませんが、ゲームは遊べます。この画面を閉じると図鑑が失われる場合があります。');}
requestAnimationFrame(tick);
