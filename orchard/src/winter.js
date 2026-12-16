// The symbol, silhouette and colour all distinguish a gust from star snow.
const gusts=DX.map((_,d)=>paint(40,40,()=>{
 pen.translate(20,20);pen.rotate(d*pi/2);
 const diamond=(y,r,c)=>poly(c,0,y-r,r,y,0,y+r,-r,y);
 diamond(1,20,'#73402e');diamond(0,19,'#ffac34');diamond(-1,18,'#fff6a2');
 diamond(-1,16,'#ffce43');diamond(0,14,'#ffd964');
 poly('#922d37',-11,-1,0,-12,11,-1,9,2,4,2,4,9,-4,9,-4,2,-9,2);
 poly('#e34136',-8,-1,0,-10,8,-1,2,-1,2,7,-2,7,-2,-1);
 line(-5,-4,-1,-8,'#ff9380',2);
 line(-12,-6,-6,-12,'#ffffea',2);line(8,10,12,6,'#ef891d',2);
}));
const starSnow=paint(40,40,()=>{
 for(const [y,r,c] of [[2,19,'#653773'],[1,18,'#c95398'],[-1,18,'#ff8db4'],[-3,17,'#fff4fd'],[-2,16,'#ffc1da']]){
  box(20-r,19-r+y,r*2,r*2,10,c);
 }
 const shape=(r,c,dy=0)=>{
  const pts=[];
  for(let j=0;j<10;j++){
   const a=j*pi/5,k=r*(j%2?.57:1);
   pts.push(round(20+k*sin(a)),round(18+dy-k*cos(a)));
  }
  poly(c,...pts)
 };
 shape(15,'#c0467c',1);shape(14,'#aa366e');shape(12,'#fff8c0');shape(10,'#ffca47');
 poly('#fff4a5',20,9,20,18,12,16,17,15);
 star(7,7,2,'white');star(32,27,2,'#fffdea');dot(8,25,'#fff',2);
});
const cottage=outlined(42,45,'#432439',()=>{
 box(6,17,31,25,3,'#8e3e48');rect(8,19,27,19,'#db7351');
 for(let y=23;y<39;y+=4)rect(8,y,26,1,'#c15746');
 rect(28,4,7,10,'#7a3546');rect(29,4,4,10,'#ce6150');
 box(27,3,9,3,1,'#fff5ed');
 poly('#652f42',1,20,19,4,23,4,41,20,41,25,21,11,1,25);
 poly('#e84644',1,19,21,2,41,19,41,22,21,8,1,22);
 poly('#ffc06f',7,20,21,9,35,20);
 poly('#fffcec',1,17,18,2,24,2,41,17,41,20,21,6,1,20);
 for(let k=0;k<5;k++)snowCap(2+8*k,18-6*(2-Math.abs(2-k)),7,4);
 dot(20,14,'#a24940',3);dot(21,14,'#ffed9c',2);
 box(16,23,10,17,3,'#712e42');box(18,25,6,13,2,'#91494d');dot(22,31,'#ffe683',2);
 for(const x of [8,27]){
  box(x,24,7,10,1,'#713146');rect(x+1,25,5,7,'#ffbb38');rect(x+1,25,4,6,'#fff58b');
  rect(x+3,25,1,8,'#ed8425');rect(x,28,6,1,'#ed8425');snowCap(x-1,34,9,4);
 }
 snowCap(4,39,11,5);snowCap(17,41,13,4);snowCap(30,38,10,6);
});
const winterFir=outlined(42,45,'#372749',()=>{
 rect(17,30,9,10,'#724775');
 for(let k=0;k<3;k++){
  const m=k*4+2,y=33-k*10;
  poly('#2d336d',m,y,21,y-18,42-m,y,38-m,y+4,21,y+2,4+m,y+4);
  poly('#454b98',m,y-2,21,y-19,42-m,y-2,34-m,y+1,21,y-2,9+m,y+2);
  poly('#736ab7',m+2,y-3,21,y-17,36-m,y-4,21,y-6,14+m,y);
  poly('#a9c5ff',m+1,y-4,21,y-11-(2-k)*3,41-m,y-4,34-m,y-1,21,y-4,m+7,y-1);
  poly('#ecf5ff',m+2,y-5,21,y-12-(2-k)*3,40-m,y-5,33-m,y-3,21,y-6,m+9,y-3);
 }
 star(12,23,2,'#6effda');star(27,34,2,'#ffda80');dot(23,14,'#ffddb2',2);
 snowCap(9,39,13,5);snowCap(22,40,11,5)
});
const spires=outlined(42,45,'#343679',()=>{
 oval(3,26,36,15,'#54428c');
 for(const [x,y,r,h,a,c] of [[13,33,9,29,-.26,'#75c0ff'],[25,32,9,32,.12,'#8f9fff'],[12,38,7,20,-.41,'#9f97ff'],[26,39,7,24,.42,'#5cd8f9']]){
  pen.save();pen.translate(x,y);pen.rotate(a);
  poly('#3a559c',-r,-h+9,0,-h,r,-h+8,r-1,0,0,3,-r+1,0);
  poly(c,-r+1,-h+9,0,-h+1,r-1,-h+9,r-2,-2,0,2,-r+2,0);
  poly('#e0faff',0,-h+1,r-1,-h+9,0,-h+12,-r+1,-h+9);
  poly('#85fff1',-r+2,-h+9,0,-h+12,-1,-3,-r+2,-1);
  poly('#5664c3',1,-h+12,r-1,-h+8,r-3,-4,1,1);
  line(-r+2,-h+9,-r+2,-6,'#eeffff',2);
  pen.restore()
 }
 star(24,9,3,'white');star(11,29,2,'white');
 snowCap(2,36,17,7);snowCap(13,39,18,6);snowCap(27,37,13,6)
});
function lamp(x,y,night){
 const rim=night?'#513665':'#66263c',cap=night?'#8362d7':'#d5423c';
 box(x-6,y-12,12,4,2,rim);box(x-9,y-9,18,18,5,rim);
 box(x-7,y-8,14,15,4,'#ff893f');box(x-5,y-6,10,11,3,'#ffdc54');
 star(x,y,3,'#fffde1');rect(x-3,y+8,6,2,cap);rect(x-1,y+10,2,4,'#ffc347');
 box(x-10,y-10,20,5,2,rim);box(x-8,y-9,16,3,1,cap);snowCap(x-8,y-12,16,5)
}
