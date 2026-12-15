// Honey and star mechanisms. Each tile is painted once at native size.
const honeyPot=outlined(40,40,'#522336',()=>{
 oval(5,10,30,27,'#80303b');oval(5,9,30,25,'#ce4c2e');
 oval(6,9,27,22,'#fc8836');oval(7,11,23,18,'#ffc749');
 for(const y of [20,26]){
  rect(6,y,28,4,'#a13c29');rect(8,y,24,2,'#f26724');
 }
 oval(3,4,34,13,'#9c3825');oval(3,3,34,12,'#ffc44b');
 oval(6,5,28,8,'#93352b');oval(8,7,24,6,'#de5718');
 oval(10,9,20,4,'#ffbf0d');rect(13,9,7,1,'#fff576');
 for(const [x,h] of [[7,5],[11,10],[16,3],[26,5],[29,9]]){
  box(x,12,4,h,2,'#d85512');box(x,11,3,h,1,'#ffdf21');
 }
 line(8,12,13,13,'#fff992');rect(11,14,1,4,'#ffffaa');
 oval(12,18,16,15,'#542831');oval(13,18,14,13,'#fff2b5');
 poly('#bc5720',20,19,25,25,23,29,17,29,15,25);
 oval(17,23,6,5,'#ffac08');dot(18,24,'#fff973',2);
});
const plugged=outlined(40,40,'#793847',()=>{
 oval(3,11,34,22,'#b64d20');oval(3,9,34,21,'#ffac21');oval(5,10,30,17,'#fff385');
 oval(6,10,28,16,'#6c5675');oval(7,10,25,13,'#9287ab');
 line(12,16,18,21,'#124e41',4);line(18,21,26,12,'#124e41',4);
 line(12,15,18,20,'#b7ff88',3);line(18,20,26,11,'#b7ff88',3);
});
const beeGate=outlined(40,40,'#462139',()=>{
 box(2,2,36,36,4,'#562039');
 for(const x of [4,12,22,31]){
  rect(x,4,5,33,'#a54826');rect(x,5,3,31,'#fca224');rect(x,7,1,23,'#ffdd61');
 }
 for(let y of [2,29]){
  box(1,y,38,8,2,'#462139');rect(3,y+1,34,6,'#f89412');
  rect(3,y+1,34,2,'#ffe44d');
  for(let x=5;x<34;x+=10)poly('#622732',x,y+7,x+3,y+1,x+8,y+1,x+5,y+7);
  dot(2,y+2,'#ffed9a',2);
 }
 oval(8,8,24,23,'#602638');oval(10,9,20,20,'#ec6d18');oval(11,10,18,17,'#ffdb39');
 oval(12,10,14,14,'#ffed83');
 oval(16,12,8,8,'#6c3030');poly('#592239',19,15,21,15,24,24,16,24);
});
const starPad=outlined(40,40,'#40195d',()=>{
 oval(2,4,36,34,'#6b237d');oval(2,2,36,33,'#c236a0');
 oval(2,2,35,30,'#fa71bc');oval(4,3,32,27,'#ffc5ef');
 oval(5,5,30,25,'#8631a5');oval(7,7,26,22,'#af34c1');
 for(let j=0;j<3;j++)rect(11+j*8,33,3,2,'#ffafe8');
 for(const [ink,k,dy] of [['#813053',14,1],['#fb9013',12.5,1],['#ffe634',12,0]]){
  const pts=[];
  for(let j=0;j<10;j++){
   const r=k*(j%2?.52:1);
   pts.push(round(20+Math.sin(j*Math.PI/5)*r),round(17-Math.cos(j*Math.PI/5)*r)+dy);
  }
  poly(ink,...pts);
 }
 line(17,13,20,8,'#ffffdb',2);rect(12,14,6,2,'#fff9aa');
});
const gravitySign=outlined(23,27,'#371841',()=>{
 box(1,1,21,25,8,'#861c80');box(2,1,19,23,7,'#ff84dc');
 box(3,2,17,21,7,'#5a256f');
 poly('#ffb31f',8,5,15,5,15,13,19,13,12,21,4,13,8,13);
 poly('#ffed6c',9,5,14,5,14,12,18,12,12,18,5,12,9,12);
 rect(9,5,5,2,'#ffffee');
});
const honeyFlower=outlined(31,32,'#5f2430',()=>{
 for(let k=0;k<9;k++){
  const x=round(11+10*Math.cos(k*6.28/9)),y=round(11+10*Math.sin(k*6.28/9));
  oval(x,y,9,10,'#eb731d');oval(x,y,8,8,'#ffcb25');rect(x+2,y+1,3,2,'#fff995');
 }
 oval(7,7,17,17,'#80342b');oval(8,7,15,14,'#9d472c');oval(9,8,12,11,'#bd612b');
 for(const [x,y] of [[11,11],[16,10],[13,15],[18,14],[16,18]])dot(x,y,'#ffae42',2);
});
const borderBee=outlined(24,20,'#542237',()=>{
 oval(5,0,7,11,'#9fe4f5');oval(10,1,8,10,'#dbfbff');dot(12,2,'#fff',3);
 oval(2,7,20,12,'#602439');oval(3,7,18,10,'#ffb517');oval(4,7,15,7,'#ffec48');
 rect(7,7,3,10,'#743041');rect(13,7,3,10,'#743041');
 rect(18,10,2,3,'#301d36');rect(18,13,3,2,'#ff834a');
});
function mechanisms(t,f){
 const events=motion?.events||[],elapsed=motion?t-motion.start:0;
 const wave=reduce.matches?0:sin(t*.005);
 for(const i of l.pots){
  const [x,y]=xy(i);
  const e=events.find(e=>e.kind==='sink'&&e.from===i);
  const full=l.cup[i]&s.filled;
  if(full&&(!e||reduce.matches||elapsed>=e.start+e.length*.83))stamp(plugged,x,y);
  else{
   shadow(x,y,15);stamp(honeyPot,x,y);
   star(x+7,y+5,round(2+wave),'#fffdda');
  }
 }
 for(const i of l.gates){
  const [x,y]=xy(i);
  const e=events.find(e=>e.open);
  const open=closed(l,s,i)?0:e&&!reduce.matches?float01((elapsed-e.start-e.length*.44)/155):1;
  if(open<1)stamp(beeGate,x,y,40,round((1-open)*40));
  if(open>0)for(const j of [0,36]){
   rect(x+j,y+1,4,38,'#793a34');rect(x+j+1,y+2,2,35,'#efa626');
   for(let k=0;k<4;k++)rect(x+j,y+3+k*10,4,4,'#733135');
   dot(x+j,y+2,'#b6ff62',4);
  }
 }
 if(!l.stars.length)return;
 const up=motion&&f<.68?motion.from.up:s.up;
 for(const i of l.stars){
  const [x,y]=xy(i);
  glow(x+20,y+20,24+round(wave*3),'#f468ff');stamp(starPad,x,y);
  star(x+30,y+6,round(2+wave),'#ffffff');
 }
 for(const x of [margin-10,margin+bw+10]){
  pen.save();pen.translate(x,margin+bh/2+wave*2);
  if(up)pen.rotate(pi);
  stamp(gravitySign,-11,-13);pen.restore();
 }
}

// Remap the hand-drawn strata once when the board is built. Snacks, soil,
// boulders and pigs retain the same colours in every cave.
function tintIsland(world){
 const earth=['352439','533752','755271','896782','694767','543951','a37c90','c5adb1','bc95a5','dec0ac','ac8b9a','936c88','462f4e','977188','50334f','654160','543751','775272','8f6a88','5b405b','99728a'];
 const honey=['401a34','532236','804040','a45543','73323c','632935','d37c4c','ffd989','ffbc5e','ffeca0','efa656','c37649','582431','bd7543','622737','774030','623324','935034','b56332','642735','ce8443'];
 const blue=['211c4d','392e76','544e9c','726ac1','453986','393178','9897da','bbe0ff','a4a6ef','ddfaff','8e99ed','8388dc','2b215f','847acc','2c2368','514591','342871','514995','7874bd','383273','8a88d0'];
 const fringe=world===1?['45243a','773634','bf542c','e77924','f9a61e','fdd139','ffe666','fffeb6']:
  ['211942','2e2561','41479e','2d6cbd','259fda','5addf2','9cfff8','eefeff'];
 const code=s=>parseInt(s.replace('#',''),16);
 const table=new Map([...earth,...moss].map((c,i)=>[code(c),code([...(world===1?honey:blue),...fringe][i])]));
 const pixels=pen.getImageData(0,0,CW,CH),a=pixels.data;
 for(let i=0;i<a.length;i+=4){
  const value=table.get((a[i]<<16)+(a[i+1]<<8)+a[i+2]);
  if(value!==undefined){a[i]=value>>16;a[i+1]=value>>8&255;a[i+2]=value&255}
 }
 pen.putImageData(pixels,0,0);
}
