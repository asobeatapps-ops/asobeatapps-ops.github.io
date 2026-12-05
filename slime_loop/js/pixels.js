// Hand-painted original pixel sprites. Integer cells and limited palettes, no image filters.
function inside(x,y,points){let yes=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;}
export function makeSlime(surface,mood='normal'){
 const canvas=surface(64,56),c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
 const points=[[3,38],[5,32],[7,30],[8,24],[12,22],[14,16],[17,15],[19,11],[24,11],[24,9],[31,9],[31,11],[34,11],[34,8],[41,8],[41,10],[45,10],[45,13],[49,13],[49,17],[53,17],[53,23],[56,23],[56,28],[59,28],[59,34],[61,34],[61,40],[58,40],[58,43],[50,43],[50,44],[33,44],[33,43],[21,43],[21,44],[10,44],[10,42],[5,42],[5,40],[3,40]];
 const mask=(x,y)=>inside(x+.5,y+.5,points);
 const colors=mood==='blush'?['#ffc8c2','#f6a3a5','#dc778e','#b24f70','#7f3556']:['#c0f6b9','#8ae9a6','#4fc692','#2c9b7e','#21686c'];
 for(let y=7;y<46;y++)for(let x=2;x<63;x++)if(mask(x,y)){
  const border=!mask(x-1,y)||!mask(x+1,y)||!mask(x,y-1)||!mask(x,y+1);
  const rim=!mask(x-2,y)||!mask(x+2,y)||!mask(x,y-2)||!mask(x,y+2);
  let color=colors[Math.min(4,Math.floor((y-9)/9)+(x>48?1:0))];
  if(y<20&&x<28&&x>17)color=colors[0];
  if(y>32&&((x+y)%7===0))color=colors[Math.min(4,Math.floor((y-9)/9)+1)];
  if(rim&&x>36)color=colors[4];if(border)color='#102536';c.fillStyle=color;c.fillRect(x,y,1,1);
 }
 const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 r(18,16,7,2,'#e5ffd0');r(16,18,5,3,'#caffc6');r(14,22,3,2,'#b8f4bb');r(12,26,2,2,'#b0edac');
 if(['sleep','soft'].includes(mood)){
  for(const x of [21,43]){r(x,28,7,2,'#123d49');r(x+1,27,5,1,'#123d49');}
 }else{
  for(const x of [21,43]){r(x,23,7,11,'#123143');r(x-1,25,9,7,'#123143');r(x+1,24,5,8,'#f7ffe2');r(x+3,27,3,6,'#153b46');r(x+3,26,2,2,'#fffde2');}
 }
 r(31,35,2,2,'#163d42');r(33,37,4,1,'#163d42');r(37,35,2,2,'#163d42');r(15,34,4,2,'#f5ba9b');r(51,33,4,2,'#f5ba9b');
 if(mood==='wise'){for(let y=35;y<54;y++){const half=Math.max(1,Math.round((54-y)*.65));r(34-half,y,half*2,1,y%3===0?'#b4c9bb':'#f0edcc');}r(25,35,8,2,'#fff3d1');r(37,35,8,2,'#fff3d1');}
 return canvas;
}
export function makeHero(surface,opts={}){
 const canvas=surface(48,68),c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
 const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const ink='#111d32',dark='#344763',shade=opts.burn?'#795347':'#607d99',steel=opts.burn?'#b48755':'#b6d1d6',light=opts.burn?'#d5ab6c':'#f0eee0',skin=opts.burn?'#c5905d':'#f1c393';
 // Cape, shoes and legs sit behind the segmented armor.
 r(10,25,27,31,ink);r(9,30,5,26,'#7f354c');r(12,28,5,28,'#ba5960');r(33,28,6,29,'#73354c');r(35,37,5,15,'#a54a57');
 r(14,48,9,15,ink);r(27,48,9,15,ink);r(15,50,6,10,dark);r(28,50,6,10,dark);r(13,60,11,5,ink);r(27,60,12,5,ink);r(13,60,8,2,shade);r(28,60,8,2,shade);
 r(12,28,25,22,ink);r(14,30,21,19,opts.light?'#497a95':shade);r(14,30,14,4,opts.light?'#79abc1':steel);r(14,34,3,10,opts.light?'#6095ad':light);r(18,34,13,10,opts.light?'#497a95':steel);r(21,35,4,7,opts.light?'#80b0bb':light);r(31,33,4,13,shade);
 r(12,47,25,5,ink);r(14,47,21,3,'#6c4c43');r(23,46,6,5,'#e6bd68');r(25,47,2,2,'#fff0a0');
 r(7,30,7,17,ink);r(8,31,5,6,opts.light?'#759bab':steel);r(9,37,4,8,skin);r(8,44,6,4,skin);r(8,44,1,3,'#c59573');
 r(36,30,7,17,ink);r(37,31,5,6,opts.light?'#759bab':steel);r(38,37,4,8,skin);r(38,43,5,5,skin);
 // Face, hair and helmet are separate layers, supporting bald / light-armor endings.
 r(15,12,19,18,ink);r(17,14,15,14,skin);r(16,17,17,9,skin);r(17,25,4,3,'#d89d78');r(21,28,9,3,skin);r(30,18,5,5,skin);
 if(opts.bald){r(18,8,13,3,skin);r(16,11,17,7,skin);r(20,8,7,1,'#ffdbad');}
 else if(opts.light){r(16,10,17,8,'#705342');r(17,10,13,3,'#c49551');r(16,15,4,8,'#6a4d39');r(21,13,6,3,'#b58948');}
 else{
  r(14,7,20,13,ink);r(16,5,16,3,ink);r(16,7,16,11,shade);r(17,6,12,3,steel);r(17,9,4,8,light);r(21,9,9,8,steel);r(24,8,3,10,light);r(13,17,23,4,ink);r(14,17,21,2,steel);r(32,14,3,5,dark);
  r(23,0,3,7,'#ae4b5a');r(26,0,8,3,'#e29578');r(26,3,4,2,'#c56d68');
 }
 r(20,21,2,3,ink);r(29,20,2,3,ink);r(25,26,4,1,'#865e52');
 if(!opts.noSword){r(43,18,3,28,ink);r(43,17,2,1,ink);r(43,20,1,23,'#eef6dd');r(44,20,1,23,'#94bbca');r(40,44,8,3,'#d4a85c');r(43,47,3,8,'#815843');r(43,54,3,2,'#ddb862');}
 return canvas;
}
export function paintLandscape(c,w,h){
 c.imageSmoothingEnabled=false;const r=(x,y,ww,hh,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(ww),Math.round(hh))};
 const sky=['#101e38','#152a46','#1c3b53','#295366'];for(let i=0;i<4;i++)r(0,i*h*.2,w,h*.22,sky[i]);
 for(let i=0;i<32;i++){const x=(i*79+17)%w,y=(i*29+9)%Math.max(12,Math.round(h*.43));r(x,y,1,1,i%3?'#7eaba8':'#e0dca9');}
 // Stepped moon and small cloud banks.
 r(w*.16,h*.16,11,13,'#d4d9aa');r(w*.16-2,h*.16+3,15,7,'#d4d9aa');r(w*.16+6,h*.16,7,9,'#1a334b');
 for(let i=0;i<4;i++){const x=w*(.12+i*.24),y=h*(.26+(i%2)*.08);r(x,y,38,3,'#36596a');r(x+8,y-3,22,3,'#36596a');r(x+13,y-5,11,2,'#36596a');}
 // Mountain contours are stepped columns with a separate snow cap palette.
 for(let layer=0;layer<2;layer++)for(let x=0;x<w;x+=3){const top=Math.round((h*(.46+layer*.12)+Math.sin(x*.025+layer)*h*.09+Math.cos(x*.051+layer)*h*.035)/3)*3;r(x,top,3,h-top,layer?'#2a5859':'#284958');if(!layer&&Math.cos(x*.051)>.8)r(x,top,3,3,'#698285');}
 // Distant citadel: block masonry and lit windows, drawn without borrowed RPG assets.
 const cx=Math.round(w*.77),cy=Math.round(h*.46);r(cx-17,cy+2,35,28,'#526e76');r(cx-21,cy-8,10,37,'#607d83');r(cx+12,cy-12,10,41,'#607d83');r(cx-23,cy-10,14,4,'#718e8b');r(cx+10,cy-14,14,4,'#718e8b');
 for(let i=0;i<3;i++){r(cx-23+i*5,cy-13,3,4,'#718e8b');r(cx+10+i*5,cy-17,3,4,'#718e8b');}r(cx-5,cy+16,10,13,'#243f50');r(cx-3,cy+14,6,2,'#243f50');r(cx-18,cy+2,3,5,'#e6c87b');r(cx+16,cy-2,3,5,'#e6c87b');
 const ground=Math.round(h*.66);r(0,ground,w,h-ground,'#376f53');r(0,ground, w,3,'#58855d');
 for(let i=0;i<Math.round(w/16);i++){const x=i*17+3,y=ground-3-(i%4)*3;r(x,y,3,8,'#254d47');r(x-4,y-5,11,6,'#255b4e');r(x-2,y-9,7,5,'#326a53');r(x,y-12,3,4,'#407b5b');}
 for(let y=ground+3;y<h;y+=3){const center=w*.48+Math.sin(y*.03)*w*.04,half=5+(y-ground)*.31;r(center-half,y,half*2,3,'#9d9561');r(center-half,y,3,3,'#b7aa74');if(y%9===0)r(center+half-7,y,6,2,'#7f8051');}
 for(let i=0;i<110;i++){const x=(i*59+13)%w,y=ground+((i*31+7)%Math.max(1,h-ground));if(Math.abs(x-(w*.48+Math.sin(y*.03)*w*.04))<7+(y-ground)*.31)continue;r(x,y,1,2,'#203e3e');r(x+1,y-1,1,2,i%2?'#60915c':'#82a86b');if(i%13===0){r(x,y-3,2,2,'#d8ba83');r(x+1,y-2,1,1,'#fff0b5');}if(i%17===0)r(x,y-3,2,2,'#af9aca');}
 // Small stones and a foreground fern give depth to the arena.
 for(const [x,y] of [[w*.08,h*.9],[w*.9,h*.94],[w*.84,h*.75]]){r(x,y,9,3,'#39525b');r(x+2,y-2,5,2,'#6f8a7d');r(x+1,y+2,8,1,'#25473f');}
}
