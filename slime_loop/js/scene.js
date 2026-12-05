import {makeSlime,makeHero,paintLandscape} from './pixels.js?v=1.0.0';
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
const ink='#172c37';
const kanjiColors={lift:'#ebca87',spread:'#ded8a6',water:'#93d7e5',dash:'#f2c290',
 glow:'#ffe2a0',shield:'#b4dcc2',link:'#c3c4f0',reveal:'#f5bdad'};
export class Scene {
 constructor(canvas,{createSurface,art={}}={}){
  this.canvas=canvas;
  this.factory=createSurface||((w,h)=>{
   const surface=typeof OffscreenCanvas==='function'?new OffscreenCanvas(w,h):canvas.ownerDocument.createElement('canvas');
   surface.width=w;surface.height=h;return surface;
  });
  try { this.ctx=canvas.getContext('2d',{alpha:false}); } catch { this.ctx=null; }
  this.art=art;this.w=0;this.h=0;this.phase='title';this.effect='';this.progress=0;
  this.reduced=false;this.sprites=new Map();this.background=null;
 }

 set(phase,effect='',progress=0){
  this.phase=phase;this.effect=effect;this.progress=progress;
  this.kanjiEffect=effect.startsWith('kanji:')?effect.split(':').slice(1):null;
 }
 resize(){
  if(!this.ctx)return;
  const box=this.canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  if(box.width<1||box.height<1)return;
  const width=384,height=Math.max(1,Math.round(box.height/box.width*width));
  if(width!==this.w||height!==this.h){
   this.w=width;this.h=height;
   this.background=this.factory(width,height);
   paintLandscape(this.background.getContext('2d'),width,height);
  }
  const pixelWidth=Math.round(box.width*dpr),pixelHeight=Math.round(box.height*dpr);
  if(this.canvas.width!==pixelWidth)this.canvas.width=pixelWidth;
  if(this.canvas.height!==pixelHeight)this.canvas.height=pixelHeight;
  this.ctx.setTransform(pixelWidth/width,0,0,pixelHeight/height,0,0);
 }
 sprite(key,build){if(!this.sprites.has(key))this.sprites.set(key,build());return this.sprites.get(key);}

 rect(x,y,w,h,color){this.ctx.fillStyle=color;this.ctx.fillRect(x,y,w,h);}
 round(x,y,w,h,r,color,stroke=ink,lw=3){const c=this.ctx;c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 text(text,x,y,size=18,color='#f6f2dd',align='center'){const c=this.ctx;c.font=`700 ${size}px RpgDot, monospace`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(text,x,y);}
 line(points,color,width=3){const c=this.ctx;c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();}
 illustration(name){
  const image=this.art[name];
  return image&&(image.naturalWidth??image.width)>0?image:null;
 }

 shadow(width){
  const c=this.ctx;
  c.fillStyle='rgba(12,35,36,.55)';
  c.beginPath();
  c.ellipse(0,1,width*.41,Math.max(1,width*.038),0,0,Math.PI*2);
  c.fill();
 }

 slime(x,y,s=1,mood='normal',rotation=0){
  const c=this.ctx,image=this.illustration('slime');
  c.save();c.translate(x,y);c.rotate(rotation);
  this.shadow(151*s);
  if(image){
   c.imageSmoothingEnabled=true;
   const width=151*s,height=width*478/673;
   c.drawImage(image,-width/2,-height,width,height);
   if(mood==='blush'){
    for(const side of [-1,1]){
     c.fillStyle='rgba(255,155,167,.63)';
     c.beginPath();c.ellipse(side*width*.24,-height*.53,width*.075,height*.043,0,0,Math.PI*2);c.fill();
    }
   }
   if(mood==='sleep'||mood==='soft'){
    for(const side of [-1,1]){
     const eye=side*width*.117;
     c.drawImage(image,32,70,58,48,eye-width*.055,-height*.705,width*.11,height*.105);
     this.line([[eye-width*.026,-height*.656],[eye,-height*.674],[eye+width*.026,-height*.656]],'#194c60',Math.max(.5,s*2));
    }
   }
   if(mood==='wise'){
    c.fillStyle='#fff2d2';
    c.beginPath();c.moveTo(-width*.20,-height*.38);
    c.quadraticCurveTo(0,-height*.48,width*.20,-height*.38);
    c.quadraticCurveTo(width*.11,-height*.08,0,height*.025);
    c.quadraticCurveTo(-width*.11,-height*.08,-width*.20,-height*.38);c.fill();
   }
  }else{
   const fallback=this.sprite('slime-'+mood,()=>makeSlime(this.factory,mood));
   c.drawImage(fallback,-84*s,-126*s,168*s,147*s);
  }
  c.restore();
 }

 hero(x,y,s=1,opts={}){
  const c=this.ctx,image=this.illustration('hero');
  c.save();c.translate(x,y);if(opts.rotate)c.rotate(opts.rotate);
  this.shadow(81*s);
  if(image){
   const height=158*s,width=height*(image.naturalWidth??image.width)/(image.naturalHeight??image.height);
   c.imageSmoothingEnabled=true;
   if(opts.burn)c.filter='sepia(.75) brightness(.75)';
   if(opts.light)c.filter='saturate(.48)';
   if(opts.noSword){
    // The raised sword is in the top right of the mirrored artwork.
    c.beginPath();c.rect(-width/2,-height,width*.57,height);c.rect(width*.07,-height*.68,width*.43,height*.68);c.clip();
   }
   c.drawImage(image,-width/2,-height,width,height);
   c.filter='none';
  }else{
   const key='hero-'+Number(!!opts.burn)+Number(!!opts.light)+Number(!!opts.bald)+Number(!!opts.noSword);
   const fallback=this.sprite(key,()=>makeHero(this.factory,opts));
   c.drawImage(fallback,-53*s,-145*s,106*s,150*s);
  }
  c.restore();
 }
 heart(x,y,s){const c=this.ctx;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#f589a8';c.beginPath();c.moveTo(0,7);c.bezierCurveTo(-20,-5,-10,-19,0,-10);c.bezierCurveTo(11,-19,20,-4,0,7);c.fill();c.restore();}
 star(x,y,s,color='#f3d56d'){const c=this.ctx;c.save();c.translate(x,y);c.fillStyle=color;c.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.3:s,a=i*Math.PI/4;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fill();c.restore();}
 plant(x,y,s,tall=false){const c=this.ctx;this.line([[x,y],[x+s*4,y-s*(tall?150:65)]],tall?'#4c7862':'#73b881',tall?12*s:4*s);for(let i=0;i<(tall?5:3);i++){const yy=y-s*(20+i*(tall?25:18)),side=i%2?-1:1;c.fillStyle=tall?'#438d72':'#97cc7b';c.beginPath();c.ellipse(x+side*17*s,yy,25*s,10*s,side*.6,0,Math.PI*2);c.fill();}}
 spotlight(x,y,width,p){
  const c=this.ctx;
  this.rect(0,0,this.w,this.h,`rgba(15,13,41,${.43*p})`);
  c.fillStyle=`rgba(255,229,149,${.32*p})`;
  c.beginPath();c.moveTo(x-11,0);c.lineTo(x+11,0);
  c.lineTo(x+width,y);c.lineTo(x-width,y);c.closePath();c.fill();
 }
 concertProps(x,y,u,p,t){
  const c=this.ctx,micX=x-36*u,micY=y-69*u;
  this.line([[micX,y],[micX,micY]],'#b9c8cd',3*u);
  this.line([[micX-9*u,y],[micX+9*u,y]],'#80919f',4*u);
  this.round(micX-6*u,micY-6*u,13*u,9*u,4*u,'#e5ebec',ink,2*u);
  for(let i=0;i<5;i++){
   const xx=x+(i-2)*24*u;
   const yy=Math.max(18*u,y-(91+i%3*22+8*Math.sin(t*4+i))*u);
   c.fillStyle=i%2?'#ffd882':'#ffc3d9';
   c.beginPath();c.ellipse(xx,yy,4*u*p,3*u*p,-.25,0,Math.PI*2);c.fill();
   this.line([[xx+3*u,yy],[xx+3*u,yy-12*u*p],[xx+8*u,yy-9*u*p]],c.fillStyle,2*u);
  }
 }
 fryingPan(x,y,u,p){
  const c=this.ctx,cloudY=y-(17+Math.max(0,1-2*p)*90+Math.sin(Math.PI*p)*22)*u;
  this.line([[x+18*u,y],[x+43*u,y-7*u]],'#5f565a',7*u);
  this.round(x-28*u,y-6*u,56*u,15*u,5*u,'#675862',ink,3*u);
  const crust=p>.48?'#e9a247':'#ebf4f1',inside=p>.48?'#ffe094':'#fffdfa';
  this.round(x-20*u,cloudY-8*u,40*u,15*u,8*u,crust,ink,2*u);
  this.round(x-13*u,cloudY-13*u,25*u,12*u,6*u,inside);
  if(p>.48){
   for(let i=0;i<7;i++){
    const xx=x+(i-3)*10*u,yy=y-(12+i%3*9)*u;
    this.star(xx,yy,(2+i%3)*u,'#ffe8a6');
   }
  }
 }
 kanjiProps(kind,glyph,x,y,u,p,t){
  const c=this.ctx;
  const center=this.w*.5,crest=Math.min(y-20*u,Math.max(24*u,y-(65+p*49)*u));
  const tone=kanjiColors[kind];
  c.save();
  c.globalAlpha=Math.min(1,p*4);
  if(kind==='water'){
   for(let i=0;i<4;i++){
    const yy=y+(i-1)*9*u;
    c.beginPath();c.moveTo(this.w*.12,yy);
    for(let j=1;j<=12;j++)c.lineTo(this.w*(.12+.76*j/12),yy+Math.sin(j*1.4+t*4+i)*4*u*p);
    c.strokeStyle=tone;c.lineWidth=2*u;c.stroke();
   }
  }else if(kind==='shield'){
   c.beginPath();c.ellipse(center,y-12*u,111*u*p,75*u*p,0,Math.PI,0);
   c.fillStyle='#8bd2b33d';c.fill();c.strokeStyle=tone;c.lineWidth=3*u;c.stroke();
  }else if(kind==='link'){
   for(let i=-4;i<=4;i++){
    const xx=center+i*20*u*p;
    this.round(xx-10*u,y-3*u-Math.cos(i*.37)*20*u,20*u,10*u,3*u,tone,ink,2*u);
   }
  }else if(kind==='spread'){
   this.round(center-84*u*p,y-31*u,168*u*p,32*u,5*u,tone,ink,3*u);
   this.line([[center,y-28*u],[center,y-3*u]],'#685d55',2*u);
  }else if(kind==='lift'){
   this.line([[x,crest],[x,y]],tone,3*u);
  }else if(kind==='dash'){
   for(let i=0;i<6;i++)this.line([[x-40*u,y-(8+i*8)*u],[x-68*u*p-42*u,y-(8+i*8)*u]],tone,2*u);
  }else{
   for(let i=0;i<7;i++){
    const angle=i*.9;
    this.star(x+Math.cos(angle)*47*u*p,crest+Math.sin(angle)*31*u*p,4*u,tone);
   }
  }
  this.round(x-18*u,crest-16*u,36*u,32*u,5*u,'#1d3443',tone,2*u);
  c.font=`700 ${18*u}px RpgDot, sans-serif`;
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=tone;c.fillText(glyph,x,crest+1*u);
  c.restore();
 }
 draw(time){
 if(!this.ctx||!this.w||!this.h)return;const c=this.ctx,w=this.w,h=this.h,u=Math.min(w/420,h/230,1.4),effect=this.effect;
 const p=this.phase==='resolve'?(this.reduced?1:smooth(this.progress)):this.phase==='result'?1:0;
 const t=this.reduced?0:time/1000,ground=h*.79;
 c.save();c.fillStyle='#15283e';c.fillRect(0,0,w,h);
 const bend=effect==='bend'?p:0;
 c.save();if(bend){c.translate(w*.5,h*.5);c.rotate(Math.sin(p*2.3)*.14*p);c.translate(-w*.5,-h*.5);}
 c.imageSmoothingEnabled=false;
 c.drawImage(this.background,0,0);
 let hx=w*.29,sx=w*.7,hy=ground,sy=ground,hs=u,ss=u,rot=0,mood='normal';const hero={};
 if(!p&&!this.reduced)ss*=1+Math.sin(t*2.7)*.025;
 if(effect==='run'&&p){hx-=p*w*.13;sx-=p*w*.15;hy-=Math.abs(Math.sin(p*35))*7*u;sy-=Math.abs(Math.sin(p*35+1))*8*u;hero.rotate=-.08*p;}
 if(effect==='throw'&&p){sx=mix(w*.7,w*.87,p);sy=ground-Math.sin(p*Math.PI*.6)*h*.6;ss=u*(1-p*.8);rot=p*12;}
 if(effect==='lower'&&p){ss=u*mix(1,.2,p);sy=ground;}
 if(effect==='burn'&&p)hero.burn=true;
 if(effect==='shine'&&p){hero.bald=true;c.save();c.translate(hx,hy-122*u);c.rotate(t*.15);for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillStyle='#f5da7622';c.beginPath();c.moveTo(0,0);c.lineTo(150*p,-16*p);c.lineTo(150*p,16*p);c.closePath();c.fill();}c.restore();}
 if(effect==='heart'&&p)mood='blush';
 if(effect==='spa'&&p)hero.light=true;
 if(effect==='armor'&&p)hero.light=true;
 if(effect==='break'&&p){hero.noSword=true;c.save();c.translate(hx+60*u+p*70*u,ground-50*u-Math.sin(p*Math.PI)*80*u);c.rotate(p*7);this.rect(-3*u,-45*u,7*u,50*u,'#d5ebe9');c.restore();}
 if(effect==='soft'&&p){ss=u*mix(1,.75,p);mood='soft';}
 if(effect==='beard'&&p)mood='wise';
 if(effect==='night'&&p)mood='sleep';
 if(effect==='concert'&&p){
  this.spotlight(sx,ground+5*u,76*u,p);
  sy-=Math.abs(Math.sin(p*18))*8*u*(1-p);
  hy-=Math.abs(Math.sin(p*14))*7*u*(1-p);
 }
 if(effect==='level-up'&&p){
  ss*=1+.26*p;
  sy-=Math.sin(Math.PI*p)*20*u;
 }
 if(this.kanjiEffect&&p){
  const [kind,glyph]=this.kanjiEffect;
  if(kind==='dash'){hx+=p*w*.09;hy-=Math.abs(Math.sin(p*18))*8*u*(1-p);sx+=w*.12*p;}
  if(kind==='water'){sx-=w*.13*p;rot=Math.sin(p*9)*.15;sy-=Math.sin(Math.PI*p)*9*u;}
  if(kind==='lift'){if(glyph==='担')hy-=45*u*p;else sy-=Math.sin(Math.PI*p)*12*u;}
  if(kind==='link'||kind==='shield'){hx+=w*.13*p;sx-=w*.13*p;}
  if(kind==='spread')rot=Math.sin(p*8)*.2;
 }
 if(effect==='peace'&&p)mood='soft';
 if(effect==='hammer'&&p){hero.noSword=true;sx=hx+63*u;sy=ground-110*u;ss=u*.5;rot=Math.sin(p*7)*.25;this.line([[hx+35*u,ground-35*u],[sx,sy+3*u]],'#b79667',10*u);}
 this.hero(hx,hy,hs,hero);
 if(effect==='armor'&&p){
  const vest=this.illustration('vest');
  if(vest){
   const height=70*u;
   const width=height*(vest.naturalWidth??vest.width)/(vest.naturalHeight??vest.height);
   const x=mix(hx,hx-54*u,p);
   const y=mix(hy-81*u,ground-height*.44,p)-Math.sin(Math.PI*p)*66*u;
   c.save();
   c.translate(x,y);
   c.rotate(-Math.PI*2*p-.26*p);
   c.imageSmoothingEnabled=true;
   c.drawImage(vest,-width/2,-height/2,width,height);
   c.restore();
  }
 }
 if(effect==='run'&&p){for(let i=0;i<5;i++)this.line([[hx+45*u+i*7*u,hy-20*u-i*10*u],[hx+65*u+i*7*u,hy-20*u-i*10*u]],'#e3d89988',2*u);}
 if(effect==='break'&&p){this.rect(hx+35*u,hy-48*u,7*u,18*u,'#bb9a5f');}
 if(effect==='lower'&&p){c.save();c.translate(sx,sy);c.scale(u*(1+p*.3),u*mix(1,.14,p));this.slime(0,0,1,'soft');c.restore();}
 else this.slime(sx,sy,ss,mood,rot);
 if(this.kanjiEffect&&p){
  const [kind,glyph]=this.kanjiEffect;
  const x=['link','shield','spread'].includes(kind)?w*.5:kind==='water'?sx:hx+27*u;
  this.kanjiProps(kind,glyph,x,ground,u,p,t);
 }
 if(effect==='concert'&&p)this.concertProps(sx,sy,u,p,t);
 if(effect==='tempura'&&p)this.fryingPan(w*.5,ground+19*u,u,p);
 if(effect==='level-up'&&p){
  const y=Math.max(12*u,sy-136*u);
  this.round(sx-28*u,y,56*u,23*u,4*u,'#203c3b','#f5d677',2*u);
  this.text(p>.65?'99':String(1+Math.floor(98*p/.65)),sx,y+11*u,18*u,'#ffe696');
  for(let i=0;i<5;i++)this.star(sx+(i-2)*25*u,Math.max(12*u,y+(i%2?34:-8)*u),4*u,'#f8d173');
 }
 if(effect==='gift'&&p){const x=w*.5,y=ground-12*u;this.round(x-24*u,y-26*u,48*u,26*u,5*u,'#f3daba',ink,3);this.round(x-12*u,y-44*u,25*u,26*u,9*u,'#fff1cc',ink,2);this.rect(x-3*u,y-30*u,9*u,12*u,'#33584c');}
 if(effect==='crown'&&p){c.save();c.translate(hx,hy-140*u);c.scale(u*p,u*p);c.fillStyle='#eed16e';c.beginPath();c.moveTo(-27,0);c.lineTo(-32,-26);c.lineTo(-12,-12);c.lineTo(0,-34);c.lineTo(12,-12);c.lineTo(32,-26);c.lineTo(27,0);c.closePath();c.fill();c.strokeStyle=ink;c.lineWidth=3;c.stroke();c.restore();}
 if(effect==='confused'&&p){this.text('？',hx,hy-172*u,30*u,'#f3da88');this.text('？',sx,sy-155*u,35*u,'#f3da88');}
 if(effect==='many'&&p){for(let i=0;i<Math.floor(p*24);i++){const xx=((i*173+57)%971)/971*w,yy=ground+((i*29)%101)/101*(h-ground-10);this.slime(xx,yy,u*.36,i%3?'normal':'soft',Math.sin(t+i)*.06);}}
 if(effect==='forest'&&p){for(let i=0;i<14;i++){const xx=i*w/13+Math.sin(i)*15;this.plant(xx,ground+25+(i%3)*15,u*p*(.7+i%2*.3),i%3===0);}}
 if(effect==='target'&&p){const x=w*.5,y=h*.25,size=36*u;c.strokeStyle='#f2c16d';c.lineWidth=3;c.strokeRect(x-size,y-size,size*2,size*2);this.line([[x-size-12,y],[x-size+8,y]],'#f2c16d');this.line([[x+size-8,y],[x+size+12,y]],'#f2c16d');this.text('そこは コマンドらん！',x,y+size+25,14,'#fff0ca');}
 if(effect==='spa'&&p){c.fillStyle='#8edfd26a';c.beginPath();c.ellipse(w*.5,ground+7*u,w*.38,24*u,0,0,Math.PI*2);c.fill();for(let i=0;i<5;i++){const x=w*(.2+i*.15),y=ground-25*u;c.strokeStyle='#e7f5dd99';c.lineWidth=4*u*p;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+20*u,y-30*u,x-20*u,y-45*u,x+Math.sin(t+i)*12*u,y-80*u);c.stroke();}}
 if(['heart','peace'].includes(effect)&&p){for(let i=0;i<7;i++){const x=w*(.17+i*.11),y=ground-135*u-((t*13+i*21)%65)*p;if(effect==='heart')this.heart(x,y,u*.8*p);else{this.star(x,y,7*u*p,i%2?'#e5a8ae':'#f4d48c');}}}
 if(['throw','crown','burn','shine','break','hammer'].includes(effect)&&p){for(let i=0;i<12;i++){const x=w*.5+Math.cos(i*2.4)*p*w*.36,y=ground-70*u+Math.sin(i*2.4)*p*h*.3;this.star(x,y,(3+i%3)*u*(1-p*.4),i%2?'#e9bc70':'#d1ebc0');}}
 c.restore();
 if(effect==='night'&&p){this.rect(0,0,w,h,`rgba(6,16,35,${p*.55})`);c.fillStyle='#efe6b6';c.beginPath();c.arc(w*.77,h*.18,20*u,0,Math.PI*2);c.fill();this.text('すや……',w*.65,ground-130*u,16,'#e7eadb');}
 // Small corner details belong to the landscape, without decorative English UI.
 this.rect(12,12,18,3,'#8ab39d');this.rect(12,12,3,18,'#8ab39d');this.rect(w-30,12,18,3,'#8ab39d');this.rect(w-15,12,3,18,'#8ab39d');
 c.restore();
 }
}
