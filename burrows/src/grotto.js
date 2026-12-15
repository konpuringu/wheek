// Glowcap Grotto • 40 px tiles. Warm soil, cool round boulders and a
// continuous dark stone seam keep the three kinds of terrain distinct.
const moss=['#173641','#15494d','#136257','#188366','#29a56a','#65d05d','#aae85c','#edff91'];
const stone=outlined(40,40,'#372338',()=>{
 oval(2,2,36,36,'#4a405f');
 oval(2,2,35,33,'#736887');oval(3,2,33,30,'#9c9eb9');
 oval(5,2,28,26,'#c9d3df');
 poly('#767696',5,26,11,24,21,27,27,24,35,18,34,27,29,32,16,34,9,31);
 poly('#a6b2cb',6,24,6,15,14,11,21,13,23,18,30,18,26,24,15,28);
 poly('#e3eeec',5,19,5,12,10,7,17,3,24,4,29,7,22,10,20,14,12,15);
 poly('#b7bed6',22,11,30,8,34,15,31,18,24,15);
 poly('#554b71',13,32,24,32,31,28,36,21,34,29,27,35,18,36);
 line(6,16,9,10,'#fff7dc',2);line(10,9,16,5,'#fffff1',2);
 rect(16,5,5,2,'#ffffee');dot(9,16,'#fcfbff',2);
 line(4,21,5,24,'#fbebc2');line(33,10,35,14,'#f5e4cd');
 line(26,34,29,32,'#afa4b9');dot(12,30,'#babed1');
},1);
// Only the mineral markings turn with the stone. Light always falls
// from above, and the new orientation is recoverable from the column.
const flecks=paint(40,40,()=>{
 poly('#706783',19,26,23,21,19,21,28,14,24,19,27,19);
 line(21,26,26,21,'#ced3e1');rect(26,19,3,1,'#dae3e8');
 rect(10,21,4,2,'#9298b2');dot(8,23,'#80869f');rect(10,23,3,1,'#ccd1dd');
 rect(27,10,3,2,'#e5eff5');dot(17,30,'#aeb3d0',2);
});
const boulder=paint(40,40,()=>{stamp(stone,0,0);stamp(flecks,0,0)});
function clod(x,y,w,h,light){
 oval(x,y+2,w,h,'#873d28');oval(x,y,w,h,light?'#c56431':'#ae512d');
 oval(x+1,y,w-2,h-2,light?'#e3833c':'#cb6a32');
 rect(x+2,y,Math.max(1,w-5),1,light?'#ffbb5e':'#f19648');
}
function soilTile(v){
 return outlined(40,40,'#733726',()=>{
  box(1,3,38,36,6,'#994227');box(1,2,38,34,5,'#b2572b');
  box(2,2,36,28,5,'#d97435');box(3,1,32,12,5,'#f19844');
  for(let y=30;y>=4;y-=9)for(let x=3;x<=29;x+=10){
   const w=Math.min(8+rand(7),37-x);
   clod(x,y+rand(3)-2,w,6+rand(3),y<10||rand(3)===1);
  }
  for(let i=0;i<36;i++){
   let x=3+rand(33),y=4+rand(30);
   rect(x,y,rand(3)+1,1,choose(['#ffd277','#ae4d26','#ed8f40','#d57233']));
  }
  for(let j=0;j<3;j++){
   let x=6+j*10+rand(5),y=7+rand(23);
   oval(x,y,5,4,'#823923');rect(x+1,y,3,2,'#ffa557');dot(x+1,y,'#ffcf7f');
  }
  // A few pale, forked roots coming from the lip.
  const a=7+v*6;
  line(a,2,a+3,7,'#9f452a',2);line(a+3,7,a,11,'#9f452a',2);
  line(a,1,a+3,6,'#ffe092',2);line(a+3,7,a,11,'#febe6a');line(a+3,6,a+7,8,'#ffda92');
  rect(a+5,15,3,2,'#a44a27');dot(a+4,17,'#fcb962');
 });
}
const soilTiles=Array.from({length:4},(_,i)=>soilTile(i));
function crystal(x,y,h,lean=0,violet=false){
 const w=Math.max(2,round(h*.23));
 const [e,a,b,c,d]=violet?['#482b60','#9853c4','#d781ee','#ffbef6','#fff9fc']:
  ['#222b51','#217dad','#25c3cb','#86ffeb','#e7fff5'];
 const tip=x+lean,top=y-h;
 poly(e,x-w-1,y,x-w-1+lean,top+w,tip,top-2,tip+w+1,top+w,x+w+1,y+1);
 poly(b,x-w,y,tip-w,top+w,tip,top,tip+w,top+w,x+w,y);
 poly(c,x-w,y,tip-w,top+w,tip,top,tip+1,top+w,x,y-1);
 poly(a,tip+1,top+w,tip+w,top+w,x+w,y,x+1,y);
 line(tip-w+1,top+w,tip,top+1,d);line(tip-w+1,top+w,tip+1,top+w+1,d);
 dot(tip+1,top+3,d);
}
function cluster(x,y,k=1,v=false){
 crystal(x-4*k,y-1,round(11*k),round(-5*k),v);
 crystal(x+3*k,y,round(18*k),round(2*k),v);
 crystal(x+8*k,y+1,round(9*k),round(5*k),v);
}
function bedrock(l,i,x,y,world){
 const left=i%W===0||!l.walls[i-1],right=i%W===W-1||!l.walls[i+1];
 const top=!l.walls[i-W],bottom=!l.walls[i+W];
 pen.save();pen.translate(x,y);
 const v=rand(5);
 rect(0,0,40,40,'#352439');
 box(left?1:0,top?1:0,40-left-right,39-top-bottom,4,'#533752');
 box(1,1,38,33,5,'#755271');
 box(2,1,35,26,4,'#896782');
 poly('#694767',2,31,3,19,10,16,17,21,26,20,37,12,38,31,33,34,9,34);
 poly('#543951',5,28,15,26,22,30,32,25,37,19,38,32,34,35,13,35);
 poly('#a37c90',2,13,4,5,11,1,29,1,36,7,24,9,19,15,10,12);
 line(5,6,10,2,'#c5adb1',2);rect(11,2,12,2,'#bc95a5');rect(26,3,4,2,'#dec0ac');
 rect(2,11,1,8,'#ac8b9a');rect(14,15,6,2,'#936c88');
 const notch=7+rand(18);
 poly('#462f4e',notch,36,notch+6,25,notch+3,24,notch+12,15,notch+8,23,notch+11,24,notch+5,35);
 line(notch+7,24,notch+10,19,'#977188');
 if(!bottom){rect(5,36,30,4,'#50334f');rect(4,38,18,2,'#654160')}
 if(!right){rect(36,4,4,28,'#543751');rect(37,6,3,12,'#775272')}
 for(let j=0;j<10;j++){
  const u=3+rand(32),z=8+rand(22);
  rect(u,z,1+rand(3),1,choose(['#8f6a88','#5b405b','#99728a']));
 }
 if(v!==1&&top){
  for(let u=1;u<36;u+=6)cap(u,rand(2),moss,3+rand(2),7+rand(2));
  for(let j=0;j<3;j++)tuft(5+rand(29),6+rand(3),moss,3+rand(2));
  if(v===2)bloom(11,6,2,0);
 }
 if(v===1||v===4&&!top){
  if(world===1)stamp(honeyFlower,8+rand(8),10,19,20);
  else cluster(13+rand(10),29,world===2?1:.83,v===4);
  for(let j=0;j<5;j++)cap(5+j*5,27+rand(4),moss,2+rand(2),7);
 }else if(v===3||v===0){
  for(let j=0;j<3;j++)cap(4+j*5,28+rand(4),moss,2+rand(2),7);
  tuft(10,33,moss,4);
  if(v===0)bloom(12,29,0,0);
 }
 pen.restore();
}
const passage=outlined(40,40,'#3c263b',()=>{
 box(2,3,36,35,14,'#83402a');oval(2,1,36,34,'#ce6c33');
 oval(3,1,34,32,'#ffb854');oval(5,3,30,28,'#b34626');
 oval(6,4,28,26,'#51e6cf');oval(7,5,26,24,'#146378');
 oval(8,6,24,22,'#221936');oval(10,12,20,16,'#40234f');
 for(let x of [12,20,28]){
  line(x-4,32,x-3,36,'#f9ac55');line(x,32,x,36,'#512532',2);
 }
 for(let y of [10,16]){
  line(13,y,19,y+4,'#137490',3);line(19,y+4,25,y,'#137490',3);
  line(13,y,19,y+4,'#91ffeb',2);line(19,y+4,25,y,'#91ffeb',2);
 }
 tuft(5,34,moss,4);tuft(34,34,moss,4);bloom(31,30,2,0);
});
const lamp=outlined(23,30,'#492438',()=>{
 box(6,1,11,12,5,'#ac6432');box(8,3,7,8,3,'#53334b');
 box(3,9,17,17,6,'#ba5630');box(4,10,15,14,4,'#fca321');
 box(5,11,13,10,5,'#fff66d');oval(8,12,6,9,'#fffed9');
 for(let x of [3,17]){rect(x,10,2,14,'#863d2d');rect(x,10,1,11,'#ffc363')}
 for(let y of [7,23]){
  box(2,y,19,5,2,'#944426');rect(3,y,17,3,'#f19127');rect(5,y,11,1,'#ffe581');
  dot(6,y+1,'#fff99f');dot(17,y+2,'#bf5b25');
 }
 box(5,5,13,3,1,'#b85527');rect(8,5,5,2,'#ffb445');
});
function glow(x,y,r,color){
 const g=pen.createRadialGradient(x,y,1,x,y,r);
 g.addColorStop(0,color+'aa');g.addColorStop(.45,color+'44');g.addColorStop(1,color+'00');
 rect(x-r,y-r,2*r,2*r,g);
}
function makeIsland(l,theme,level){
 seed=804+level*37;
 const m=margin,X=m+bw,Y=m+bh;
 return paint(CW,CH,()=>{
  // A thick cross section of earth edged in moss and crystal outcrops.
  box(m-18,m-14,bw+36,bh+42,19,'#150d2b70');
  box(m-17,m-16,bw+34,bh+40,18,'#361e30');
  box(m-15,m-13,bw+30,bh+34,16,'#713646');
  for(let x=m-7;x<X+4;x+=6){
   clod(x,Y+11+rand(3),7+rand(4),5,rand(5)===0);
   if(rand(2))rect(x,Y+18,2,2,'#ec8e48');
  }
  box(m-17,m-17,bw+34,bh+34,16,moss[0]);
  box(m-16,m-16,bw+32,bh+30,16,moss[2]);
  box(m-14,m-14,bw+28,bh+23,14,moss[4]);
  for(let x=m-10;x<X+5;x+=6){
   cap(x,Y+5+rand(4),moss,1,10);cap(x,Y+rand(5),moss,3+rand(2),9);
   cap(x,m-16+rand(3),moss,3+rand(3),10);cap(x+2,m-10+rand(4),moss,3+rand(2),9);
  }
  for(let y=m-9;y<Y+3;y+=6)for(const x of [m-16,X+3]){
   cap(x+rand(4),y,moss,2+rand(2),10);cap(x+rand(5),y-4,moss,3+rand(3),8);
  }
  for(let j=0;j<460;j++){
   let x=rand(bw)+m,y=rand(2)?m-4-rand(8):Y+6+rand(6);
   if(j%3===0){x=rand(2)?m-11:X+6;y=m+rand(bh)}
   if(j%7)line(x,y,x+2,y-2,moss[2+rand(5)],1+rand(2));else tuft(x,y+3,moss,3+rand(3));
  }
  box(m-3,m-3,bw+6,bh+6,5,'#4b2a36');
  for(let i=0;i<N;i++){
   const [x,y]=xy(i);
   rect(x,y,40,40,theme===2?(i%2?'#c0cce9':'#e2e2f5'):theme===1?(i%2?'#ffcd80':'#ffe5a5'):(i%2?'#f3c48b':'#ffdfaa'));
   rect(x,y,40,1,'#fff5bb80');rect(x,y,1,40,'#fff9d340');
   rect(x,y+39,40,1,'#ae633830');rect(x+39,y,1,40,'#ab553424');
   for(let j=0;j<15;j++)rect(x+rand(38),y+rand(40),1+rand(3),1,choose(['#e99d543c','#fffae277','#b772442d']));
   let u=x+6+rand(21),v=y+9+rand(22);
   for(let j=0;j<3;j++){
    const a=u+rand(9),b=v+rand(6),w=2+rand(3);
    rect(a,b,w,2,'#cd77383d');rect(a,b,w-1,1,'#fff4c288');
   }
   if(i<W||l.walls[i-W])for(let j=0;j<5;j++)rect(x,y+j,40,1,'#73343b'+['41','29','20','14','09'][j]);
   if(l.walls[i])bedrock(l,i,x,y,theme);
   if(l.raw[i]==='T'){shadow(x,y);stamp(passage,x,y-1)}
  }
  for(let x=m-5;x<X;x+=9){
   tuft(x,m-1+rand(2),moss,3+rand(3));tuft(x,Y+4+rand(5),moss,3+rand(3));
   if(rand(4)===0)bloom(x,Y+6,choose([0,1,2]),rand(2));
   if(rand(6)===0)bloom(x,m-8,choose([0,2,3]),rand(2));
  }
  for(let x of [m-10,X+9])for(let j=0;j<6;j++){
   let y=m+16+j*37+rand(16);
   tuft(x,y+5,moss,4);bloom(x,y,choose([0,2,3,1]));bloom(x+4,y+5,0,0);
  }
  for(const x of [m+20,X-22]){
   cluster(x+20*(x<X-22?1:-1),m-7,.95,true);
   stamp(lamp,x-11,m-31);glow(x,m-16,24,'#ffd137');
   tuft(x-4,m-2,moss,4);tuft(x+6,m-3,moss,4);
  }
  if(theme){
   tintIsland(theme);
   if(theme===1){
    for(const [x,y,k] of [[m-26,Y-16,28],[m-5,Y,18],[X-3,m-25,25],[X-18,m-24,15],[m-18,m-14,16],[X-3,Y-11,21]]){
     stamp(honeyFlower,x,y,k,k);
    }
    stamp(borderBee,m+36,m-31);stamp(borderBee,X-73,Y+1);
   }else{
    for(const [x,y,k] of [[m-9,m+3,1.54],[X+8,Y+7,1.63],[m-11,Y+9,1.32],[X+7,m+4,1.5],[m+112,Y+14,.9],[X-82,m-7,1.08]]){
     cluster(x,y,k,true);cluster(x+7,y+2,k*.73);
     glow(x,y-10,14,'#85faff');star(x-4,y-16,2,'#ffe9a5');
    }
   }
   return;
  }
  cluster(m-6,m+1,1.16);cluster(X+4,Y+7,1.18);cluster(m+52,Y+11,.88,true);
  stamp(shroom,m-23,Y-17);stamp(shroom,m-6,Y-5,13,14);
  stamp(shroom,X-2,m-22);stamp(shroom,X-11,m-10,13,14);
  for(const x of [m-10,X+4]){tuft(x,Y+9,moss,4);bloom(x-3,Y+6,0);bloom(x+5,Y+8,2,0)}
 });
}
