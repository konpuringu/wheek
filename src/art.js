// A tiny integer-coordinate sprite workshop. All game art is drawn at native pixel resolution.
const tile=40, margin=32,bw=W*tile,bh=H*tile,CW=bw+2*margin,CH=bh+2*margin;
let pen;
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function paint(w,h,fn){
 let c=canvas(w,h),prev=pen;pen=c.getContext('2d');pen.imageSmoothingEnabled=false;fn();pen=prev;return c;
}
let seed=431;
function rand(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(n*seed/4294967296)}
function choose(a){return a[rand(a.length)]}
const floor=Math.floor, round=Math.round,ceil=Math.ceil;
function rect(x,y,w,h,c){pen.fillStyle=c;pen.fillRect(round(x),round(y),round(w),round(h))}
function dot(x,y,c,n=1){rect(x,y,n,n,c)}
function line(x,y,u,v,c,n=1){
 let d=Math.max(Math.abs(u-x),Math.abs(v-y),1);
 for(let i=0;i<=d;i++)dot(x+(u-x)*i/d,y+(v-y)*i/d,c,n)
}
function oval(x,y,w,h,c){
 for(let j=0;j<h;j++){
  let a=round(w*(1-Math.sqrt(Math.max(0,1-((2*j+1)/h-1)**2)))/2);
  rect(x+a,y+j,w-2*a,1,c);
 }
}
function box(x,y,w,h,r,c){
 if(!r){rect(x,y,w,h,c);return}
 rect(x,y+r,w,h-2*r,c);
 for(let j=0;j<r;j++){
  let dx=round(r-Math.sqrt(r*r-(r-j-.5)**2));
  rect(x+dx,y+j,w-2*dx,1,c);rect(x+dx,y+h-1-j,w-2*dx,1,c);
 }
}
function poly(c,...pts){
 let ys=pts.filter((_,i)=>i%2),m=Math.max(...ys);
 for(let j=Math.min(...ys);j<m;j++){
  let xs=[];
  for(let i=0;i<pts.length;i+=2){
   let u=(i+2)%pts.length,a=pts[i+1],b=pts[u+1];
   if((j>=a)!=(j>=b))xs.push(round(pts[i]+(j+.5-a)*(pts[u]-pts[i])/(b-a)));
  }
  xs.sort((a,b)=>a-b);
  for(let i=0;i<xs.length;i+=2)rect(xs[i],j,xs[i+1]-xs[i],1,c)
 }
}
function stamp(sprite,x,y,w=sprite.width,h=sprite.height){pen.drawImage(sprite,round(x),round(y),w,h)}
function border(c,ink,n=1){
 return paint(c.width,c.height,()=>{
  for(let x=-n;x<=n;x++)for(let y=-n;y<=n;y++)if(x*x+y*y<=n*n+.1)stamp(c,x,y);
  pen.globalCompositeOperation='source-in';rect(0,0,c.width,c.height,ink);pen.globalCompositeOperation='source-over';stamp(c,0,0);
 });
}
function outlined(w,h,ink,fn,n=1){return border(paint(w,h,fn),ink,n)}
const dark='#47232b';
function pig(black,mood='open',foot=0){
 const [edge,low,base,mid,lit,shine]=black?['#1d1526','#282132','#363040','#4b4353','#615a6c','#868096']:['#482028','#84322b','#b84f29','#e87d35','#ffa44c','#ffd783'];
 const white='#fff9e3',cream='#ffdfb8',tan='#e69e7e',pink='#ff9295',swatch=black?'#ddd7ec':cream;
 return outlined(44,42,edge,()=>{
  // little dancing feet
  for(let i=0;i<2;i++){
   let x=(i?27:9)+(foot===0?0:(i?-1:1)*(foot===1?2:-2)),y=34-(i===foot-1?2:0);
   box(x-1,y-2,9,7,3,edge);box(x,y,7,4,2,'#d97473');rect(x+2,y,4,3,'#ffa299');dot(x+5,y+2,'#ffe0c0');
  }
  oval(30,6,9,10,edge);oval(31,7,7,8,base);oval(32,8,5,6,'#ff9993');
  // rounded rump and head
  oval(2,9,32,27,edge);oval(11,5,28,29,edge);oval(14,13,28,23,edge);box(6,15,32,22,10,edge);
  oval(3,10,32,25,low);oval(12,6,26,28,base);oval(14,13,27,22,low);box(7,15,31,21,10,low);
  oval(4,10,30,23,base);oval(4,11,21,17,mid);oval(6,11,16,11,lit);rect(7,18,4,3,lit);rect(7,21,2,2,lit);
  if(!black){
   poly(cream,12,11,18,10,19,31,19,34,12,34,13,30,11,29,12,24,10,24,12,18);
   poly(white,12,11,17,10,15,19,15,25,12,28,11,24,10,24,11,18);
  }
  oval(13,6,25,27,mid);oval(15,7,21,15,lit);
  oval(12,15,29,19,base);oval(13,13,27,19,mid);
  rect(22,7,9,1,shine);rect(23,8,3,1,shine);dot(20,8,shine);
  if(!black){
   poly(cream,28,6,31,7,32,11,31,13,32,17,31,21,35,25,25,25,28,19,28,15,27,13,28,9);
   poly(white,28,6,30,7,31,11,30,15,31,18,30,23,27,23,29,18,28,14,27,13);
  }
  oval(19,24,21,11,black?'#a58286':tan);
  oval(21,22,18,12,swatch);oval(24,20,12,11,white);
  oval(20,24,10,7,white);oval(30,23,9,8,white);
  rect(25,31,9,1,white);
  // ear flops
  oval(11,6,11,11,edge);oval(12,7,9,9,base);oval(12,7,8,8,lit);
  oval(13,9,7,6,low);oval(13,10,6,5,'#ff9c91');rect(14,11,4,2,'#f37676');
  rect(18,13,2,2,mid);dot(12,9,shine);
  for(let i=0;i<2;i++){
   const x=i?35:19,y=17;
   if(mood==='closed'||mood==='chew'){
    line(x,y+3,x+2,y+1,'#321829',2);line(x+2,y+1,x+4,y+3,'#321829',2);
   } else if(mood==='blink')rect(x,y+3,5,2,'#361822');
   else{
    box(x-1,y,6,7,2,edge);box(x,y,5,6,2,'#201625');rect(x+1,y+5,3,1,'#754043');
    dot(x,y+1,'white',2);dot(x+3,y+4,'#fff7cd');
   }
   oval(i?37:16,y+7,i?4:6,3,'#f57879');line(i?38:17,24,i?39:19,24,'#ffad94');
  }
  if(mood==='chew'){oval(28,26,6,5,dark);rect(30,29,3,2,pink)}
  else {rect(28,26,2,1,edge);rect(31,26,2,1,edge);dot(27,25,edge);dot(33,25,edge)}
  dot(30,25,edge);rect(29,24,3,1,edge);rect(28,22,5,2,'#9a444d');rect(29,22,3,2,'#ff8e86');dot(29,22,'#ffcdc2');
  if(mood==='closed'){rect(29,27,3,2,white);dot(30,28,tan)}
 });
}
const carrot=outlined(40,40,'#6d2c21',()=>{
 const leaf='#2b792d',lt='#b2ec40';
 poly(leaf,21,18,22,12,19,9,20,5,23,4,26,6,27,11,29,5,34,2,37,4,36,8,32,12,37,11,39,13,38,16,31,19,27,17,24,21);
 poly('#69be23',23,16,21,6,24,6,26,11,25,15,28,14,30,6,35,4,35,7,29,13,36,12,37,14,31,17,26,16);
 line(22,6,24,10,lt);line(29,10,33,5,lt,2);line(32,13,35,13,lt);
 poly('#c2391c',3,34,6,25,10,17,15,12,21,11,27,15,29,20,27,25,18,31,7,37,3,37);
 poly('#f5651c',4,35,8,23,15,13,21,12,26,16,27,21,24,25,16,31,6,36);
 poly('#ff9222',5,33,9,23,15,13,20,12,23,15,21,21,13,29);
 line(12,20,17,14,'#ffdf77',2);rect(17,13,4,2,'#ffec8c');line(8,27,10,23,'#ffc454');dot(7,30,'#ffe47b');
 line(10,21,14,24,'#de4a17',2);line(18,28,16,26,'#bb361d',2);line(22,21,27,24,'#c13c20',2);line(17,16,20,19,'#ffb739',2);
});
const ring=outlined(40,40,'#78322a',()=>{
 oval(6,8,28,26,'#bf531d');oval(6,7,28,24,'#ef8625');oval(7,7,26,22,'#ffb224');oval(8,8,24,19,'#ffda47');
 oval(13,13,14,13,'#ed8614');oval(14,14,12,12,'#a34226');oval(15,16,10,10,'#ffbf29');
 pen.globalCompositeOperation='destination-out';oval(15,17,10,9,'#000');pen.globalCompositeOperation='source-over';
 rect(10,12,3,3,'#fff6a8');rect(13,10,4,2,'#ffffd6');rect(17,9,6,2,'#fff6a8');
 rect(9,15,2,4,'#fff9bd');rect(28,15,3,3,'#fff47b');rect(24,24,3,2,'#fff9a7');
 dot(20,28,'#fff89f',2);dot(8,23,'#e76b23',2);rect(13,28,4,2,'#ffbd2b');rect(23,11,2,2,'#ffb12e');
});
const hay=outlined(40,40,'#744021',()=>{
 poly('#a45922',4,11,16,8,29,10,36,16,34,29,23,33,5,31,3,23);
 poly('#dd8a24',4,12,17,9,28,10,35,15,33,29,24,32,5,30);
 poly('#ffcf3f',4,12,16,8,30,10,35,16,23,19,5,17);
 poly('#ffed83',5,12,18,9,27,11,11,15,4,15);
 poly('#f6aa28',5,16,22,18,23,31,5,29);
 for(let i=0;i<62;i++){
  const x=4+rand(28),y=10+rand(18);
  if(y<15)line(x,y,x+4,y+1,choose(['#fff8ad','#ffd83a','#efab27']));
  else if(x<22)line(x,y,x+4,y+1,choose(['#fed349','#df801b','#fff2a0']));
  else if(x>24)line(x,y,x+3,y-1,choose(['#ffca3d','#ba681a']));
 }
 line(4,18,10,19,'#ffe75a',2);line(24,20,35,16,'#ffe263');
 line(12,15,22,9,'#974322',4);line(12,15,13,28,'#9c3221',4);
 line(13,15,23,9,'#fe8861',3);line(13,15,14,29,'#df4828',3);rect(13,16,3,3,'#f9763d');
 rect(14,20,1,9,'#ff8963');line(4,25,8,24,'#ffee63');line(2,28,8,27,'#ffd440');line(28,12,34,10,'#ffdb5d');
});
const crate=outlined(40,40,'#623022',()=>{
 box(2,2,36,36,3,'#884325');box(3,2,34,32,2,'#e79038');
 rect(4,3,32,5,'#faaa42');rect(5,2,30,2,'#ffe281');rect(3,5,2,4,'#ffca5d');
 rect(5,6,30,1,'#cb6729');rect(4,8,32,27,'#74371f');
 for(let i=0;i<4;i++){let x=6+7*i;rect(x,10,6,22,'#b75923');rect(x,12,6,17,'#cd6b2b');rect(x+1,13,2,14,'#ed8931');rect(x+3,14+rand(7),1,4,'#a84e29')}
 for(let i=0;i<2;i++){
  let x=3+i*29;rect(x,10,5,24,'#81361f');rect(x,11,4,21,'#f89c3b');rect(x,12,1,20,'#ffd765');
 }
 for(let n=0;n<2;n++){
  let x=n?30:7,u=n?7:30;
  line(x,12,u,30,'#803823',5);line(x,11,u,29,'#e8812d',4);line(x,11,u,29,'#ffb344',3);line(x,10,u,28,'#ffd672',2);
 }
 for(let y of [8,30]){
  rect(3,y,34,6,'#8a401f');rect(3,y,34,5,'#ed8f33');rect(3,y,34,2,'#ffbd53');rect(4,y,32,1,'#ffe490');
  for(let x of [5,33]){dot(x,y+2,'#8a4029',2);dot(x,y+2,'#613329')}
 }
 rect(4,36,32,1,'#a75528');
});
const palettes=[
 ['#174541','#116145','#1b8241','#43a539','#77c83b','#a4db42','#d8ed5b','#f6fb96'],
 ['#603039','#903331','#b8472b','#d55a25','#f48523','#ffaa2d','#ffd255','#fff5a4'],
 ['#242c59','#223866','#1e5375','#148791','#1eac9f','#4bcbb3','#8ae0b5','#bbf4c4']
];
function bloom(x,y,k=0,r=1){
 let [base,lit,center]=[['#ffbc60','#fffde2','#ff9d16'],['#ed5585','#ffa6b8','#fff585'],['#f38919','#fff25c','#ff8122'],['#a778df','#f8c5ff','#ffcc4d']][k];
 if(!r){rect(x-1,y,4,2,base);rect(x,y-1,2,4,lit);rect(x-1,y,4,1,lit);dot(x,y,center);return}
 oval(x-3,y,7,5,'#2f682d77');rect(x-3,y-1,7,4,base);rect(x-1,y-3,3,8,base);
 rect(x-1,y-3,3,7,lit);rect(x-3,y-1,7,3,lit);
 rect(x-1,y,3,2,center);rect(x-1,y-1,3,2,'#ffd333');dot(x-1,y-1,'#fff798');
}
function tuft(x,y,pal,k=3,s=1){
 for(let i=-1;i<=1;i++){
  let j=rand(3),h=(3+rand(3))*s;
  line(x,y,x+i*(2+j)*s,y-h,pal[k],2*s);
  line(x,y-s,x+i*(2+j)*s,y-h,pal[k+1],s);
  dot(x+i*(2+j)*s,y-h,pal[k+2],s);
 }
}
function cap(x,y,p,k,sz){
 const w=sz,h=round(sz*.86);
 oval(x,y+1,w,h,p[Math.max(k-2,0)]);
 oval(x,y,w,h-1,p[k]);oval(x+1,y,w-2,ceil(h*.62),p[k+1]);
 rect(x+2,y+1,ceil(w*.36),2,p[k+2]);rect(x+1,y+3,2,1,p[k+2]);
 if(sz>8){rect(x+5,y+4,3,2,p[k]);rect(x+4,y+5,2,2,p[k+1])}
}
function makeHedge(p,v){
 return outlined(44,44,p[0],()=>{
  box(3,7,38,35,9,p[1]);box(2,4,40,33,9,p[2]);box(4,2,36,28,9,p[4]);
  for(let j=0;j<5;j++)for(let i=0;i<5;i++){
   const layer=[1,2,3,4,5][j],x=3+i*7+rand(3)-1,y=31-j*7+rand(3)-1;
   cap(x,y,p,i===4?Math.max(1,layer-1):layer,9+rand(3));
  }
  for(let i=0;i<24;i++){
   const x=5+rand(32),y=5+rand(27),k=5-floor((y-4)/7);
   line(x-1,y,x+1,y+2,p[k+1],2);line(x+2,y+1,x+4,y-1,p[k],2);dot(x+4,y-1,p[k+2]);
  }
  for(let i=0;i<2;i++)tuft(10+i*20+rand(4),36,p,2);
  if(v%4===0||v%4===2){let k=v===0?1:0;bloom(12+rand(3),14,k);bloom(21,18+rand(5),k,0);bloom(27,10,2,0)}
  else if(v%4===1){bloom(27,17,1,0);bloom(20,12,1,0);bloom(13,23,1,0)}
 });
}
function makeRock(p,v){
 return outlined(42,42,'#373243',()=>{
  poly('#4d485e',2,33,3,21,10,10,18,7,29,8,38,17,40,32,35,37,24,40,9,38);
  poly('#797587',3,30,4,21,11,11,20,8,29,9,37,17,36,28,30,34,12,35);
  poly('#ada8a0',4,26,6,19,12,11,22,8,29,10,33,15,24,24,19,29,7,30);
  poly('#d6d2be',7,18,14,10,24,8,30,12,28,17,18,21,10,20,6,24);
  line(8,17,14,11,'#fff3cf',2);line(14,11,23,9,'#fff3cf',2);line(6,23,7,19,'#efe5ca');
  poly('#625e73',21,34,27,25,25,25,32,17,30,24,33,23,28,32);
  rect(12,24,3,2,'#ddd4be');rect(9,26,2,1,'#c5bbaf');
  for(let i=0;i<5;i++)cap(7+i*5,6+rand(3),p,3+rand(2),8);
  cap(24,11,p,3,9);cap(15,10,p,4,8);tuft(21,8,p,4);
  tuft(5,37,p,3);tuft(35,35,p,2);
  if(v%2)bloom(20,7,2);
 });
}
function fence(n){
 return outlined(n*24+12,26,'#713327',()=>{
  for(let y of [6,15]){
   box(1,y,n*24+10,5,1,'#9c4a26');rect(2,y+1,n*24+8,3,'#e59040');rect(3,y,n*24+6,1,'#ffcf76');
   for(let x=4;x<n*24;x+=8)rect(x,y+2,3+rand(5),1,'#cb6f2e')
  }
  for(let i=0;i<=n;i++){
   let x=2+24*i;
   box(x,2,8,22,2,'#773820');box(x+1,2,6,21,1,'#ce7030');
   rect(x+1,2,4,20,'#faad50');rect(x+1,4,1,18,'#ffce73');
   box(x-1,2,10,5,2,'#8e4428');box(x,1,8,4,2,'#ffdb8c');
   rect(x+2,2,5,2,'#fbb45b');dot(x+3,10,'#99502b',2);dot(x+3,10,'#6c4029');
   rect(x+4,14,1,6,'#db7d33')
  }
 });
}
const shroom=outlined(20,22,'#66302b',()=>{
 oval(6,10,9,10,'#e38c5c');rect(7,12,6,6,'#ffdf9a');rect(8,14,3,4,'#fff4cd');
 box(1,3,18,11,6,'#a82934');oval(2,1,16,11,'#f34932');oval(4,1,11,6,'#ff782e');
 oval(4,4,4,5,'#fffaca');oval(10,2,4,3,'#fffde9');oval(12,8,5,3,'#ffe6bd');rect(2,10,3,2,'#fff1ce')
});
const bridge=outlined(40,40,'#683a2c',()=>{
 rect(3,2,34,37,'#673725');
 for(let i=0;i<4;i++){
  let y=2+9*i;
  box(2,y,36,8,2,'#b45926');rect(3,y+1,34,5,'#f3a04a');rect(4,y,31,2,'#ffc968');
  rect(10+rand(12),y+3,9,1,'#d9843a');for(let x of [5,32])dot(x,y+2,'#93451e',2)
 }
});
const tunnel=outlined(40,40,'#562c27',()=>{
 oval(2,9,36,30,'#743527');box(3,8,34,28,12,'#b05c2a');
 for(let x of [5,11,24,29,35]){let d=x>20?1:-1;line(x,21,x+d,33,'#72322a',2);line(x-1,21,x-1+d,31,'#e5843e',1)}
 oval(2,2,36,29,'#9d4f2a');oval(2,1,36,28,'#ffda73');oval(4,3,32,24,'#d78e38');oval(6,4,29,22,'#ffc359');
 oval(7,6,26,19,'#994b2b');oval(8,7,24,17,'#55263c');oval(9,10,22,14,'#311d2b');
 line(15,14,20,18,'#ffdb8c',2);line(20,18,25,14,'#ffdb8c',2);
 tuft(6,32,palettes[0],3);tuft(33,8,palettes[0],4)
});
const plateColors=[['#603166','#9f469e','#f274c4','#ffc1ed'],['#173c71','#3155af','#4ca7fd','#98f7fc']];
function emblem(x,y,k){
 const p=plateColors[k];
 if(k===0){
  for(let [dx,dy] of [[0,-5],[-5,-1],[5,-1],[-3,4],[3,4]])oval(x+dx-3,y+dy-3,7,7,p[0]);
  for(let [dx,dy] of [[0,-5],[-5,-1],[5,-1],[-3,4],[3,4]])oval(x+dx-2,y+dy-2,5,5,'#fff1f3');
  oval(x-3,y-3,7,7,p[0]);oval(x-2,y-2,5,5,'#ffd234')
 }else{
  poly(p[0],x-8,y,x,y-10,x+9,y,x,y+10);poly('#e3ffff',x-6,y,x,y-7,x+7,y,x,y+7);poly(p[1],x-3,y,x,y-4,x+4,y,x,y+4);
 }
}
function switchArt(k,gate,open){
 let p=plateColors[k];return outlined(40,40,p[0],()=>{
  if(!gate){
   oval(2,8,36,30,p[0]);oval(2,6,36,30,p[2]);oval(3,5,34,29,p[3]);oval(5,7,30,26,p[1]);oval(6,9,28,23,p[2]);emblem(20,20,k)
  }else{
   rect(2,27,36,6,p[1]);rect(3,28,34,2,p[3]);
   for(let x of [3,16,29]){
    let y=open?28:5;
    box(x,y,8,35-y,2,p[0]);box(x+1,y,6,33-y,2,p[2]);rect(x+2,y,2,33-y,p[3]);
    if(!open){poly(p[1],x-1,8,x+4,2,x+9,8);dot(x+3,5,p[3],2)}
   }
   if(!open){rect(2,12,36,7,p[0]);rect(2,12,36,5,p[1]);rect(2,12,36,2,p[3]);oval(9,5,22,23,p[0]);oval(10,6,20,20,p[2]);emblem(20,16,k)}
  }
 });
}
const heart=outlined(15,14,'#8f2734',()=>{
 poly('#ed3544',1,4,4,1,7,3,8,3,11,1,14,4,14,7,8,13,7,13,1,7);rect(2,3,4,5,'#ff6260');rect(9,3,4,5,'#ff5a55');dot(3,3,'#fff4c7',2);
});
const pigs=[false,true].map(b=>Object.fromEntries(['open','blink','closed','chew'].map(m=>[m,[0,1,2].map(f=>pig(b,m,f))])));
const hedges=palettes.map(p=>Array.from({length:8},(_,i)=>makeHedge(p,i)));
const rocks=palettes.map(p=>[makeRock(p,0),makeRock(p,1)]);
const switches=plateColors.map((p,k)=>[switchArt(k,false,false),switchArt(k,true,false),switchArt(k,true,true)]);
const items={h:hay,o:ring,C:carrot,T:tunnel};
function xy(i){return [i%W*tile+margin,floor(i/W)*tile+margin]}
function shadow(x,y,size=14){
 oval(x+20-size,y+31-size*.2,size*2,ceil(size*.55),'#9b4e2655');
 oval(x+22-size,y+33-size*.2,size*2-4,ceil(size*.35),'#964c2038');
}
