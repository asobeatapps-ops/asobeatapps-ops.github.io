// Optional build-time tooling. The released browser game has no package dependencies.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Scene} from '../js/scene.js';
import {ENDINGS} from '../js/endings.js';
const require=createRequire(import.meta.url);
const {createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
fs.mkdirSync(path.join(root,'qa'),{recursive:true});
const font=process.env.SLIME_COVER_FONT||'/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc';
if(fs.existsSync(font)){GlobalFonts.registerFromPath(font,'cover-jp');GlobalFonts.registerFromPath(font,'RpgDot');}
globalThis.window={devicePixelRatio:1};
const art=Object.fromEntries(await Promise.all(['hero','slime','vest'].map(async name=>[name,await loadImage(path.join(root,'assets',name+'.webp'))])));
function surface(width,height){const canvas=createCanvas(width,height);canvas.getBoundingClientRect=()=>({width,height});const scene=new Scene(canvas,{createSurface:createCanvas,art});scene.resize();scene.reduced=false;return {canvas,scene};}
const {canvas,scene}=surface(1200,630);scene.hero=()=>{};scene.set('title');scene.draw(0);
const c=canvas.getContext('2d');c.resetTransform();
const gradient=c.createLinearGradient(0,0,760,0);gradient.addColorStop(0,'#111e2a');gradient.addColorStop(.75,'#111e2af5');gradient.addColorStop(1,'#111e2a00');c.fillStyle=gradient;c.fillRect(0,0,800,630);
c.textBaseline='top';c.textAlign='left';
c.font='700 23px cover-jp';c.fillStyle='#bfd8c4';c.fillText('アソビートの一文字アドベンチャー',60,42);
c.font='900 82px cover-jp';c.fillStyle='#edf1df';c.fillText('スライムが',54,122);c.fillText('現れた',54,219);
c.fillStyle='#ccf28a';c.font='900 88px cover-jp';c.fillText('〇げる',57,352);
c.font='700 26px cover-jp';c.fillStyle='#d6e5cf';c.fillText('ひらがな一文字で、運命が変わる。',62,493);
c.font='700 21px cover-jp';c.fillStyle='#b3c8b7';c.fillText(ENDINGS.length+'の予想外の結末を探そう。',64,545);
fs.writeFileSync(path.join(root,'assets/ogp.png'),canvas.toBuffer('image/png'));
const cols=3,cw=390,ch=310,sheet=createCanvas(cw*cols,ch*Math.ceil(ENDINGS.length/cols)),ctx=sheet.getContext('2d');ctx.fillStyle='#101d29';ctx.fillRect(0,0,sheet.width,sheet.height);
let frames=0;
for(const [index,e] of ENDINGS.entries()){
 for(const [w,h] of [[320,225],[390,270],[960,380]]){
  const item=surface(w,h);
  for(const p of [0,.25,.5,.8,1]){item.scene.set(p===1?'result':'resolve',e.effect,p);item.scene.draw(1200);frames++;}
  const pixels=item.canvas.getContext('2d').getImageData(0,0,w,h).data;const colors=new Set();for(let i=0;i<pixels.length;i+=160)colors.add(`${pixels[i]},${pixels[i+1]},${pixels[i+2]}`);if(colors.size<15)throw Error(e.id+' did not render');
  if(w===390){const x=index%cols*cw,y=Math.floor(index/cols)*ch;ctx.drawImage(item.canvas,x,y);ctx.font='700 15px cover-jp';ctx.fillStyle='#edf1df';ctx.fillText((e.word||'未知の文字')+'：'+e.title.slice(0,17),x+12,y+282);}
 }
}
fs.writeFileSync(path.join(root,'qa/ending-scenes.png'),sheet.toBuffer('image/png'));
fs.writeFileSync(path.join(root,'qa/render-results.json'),JSON.stringify({endings:ENDINGS.length,dimensions:[[320,225],[390,270],[960,380]],renderedFrames:frames,status:'PASS',note:'Native 2D Canvas render checks, not a browser/device test.'},null,2));
console.log(`PASS: ${ENDINGS.length} endings rendered at 3 sizes, ${frames} frames; OGP 1200×630 generated.`);
