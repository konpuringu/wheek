// All scenery on the rink is painted at the same 40 px scale as the pigs.
const blueInk='#30456a',barkInk='#502b36';
function apple(x,y,k=1){
 const colors=['#7f1f35','#ce263f','#ff5351','#ffa577'];
 const left=x-4*k;
 oval(left,y-3*k,8*k,8*k,colors[0]);oval(x-3*k,y-3*k,6*k,7*k,colors[1]);
 oval(x-3*k,y-3*k,6*k,5*k,colors[2]);rect(x-2*k,y-2*k,2*k,k,'#ffdb9d');
 line(x,y-3*k,x+k,y-6*k,barkInk,k);
 rect(x-3*k,y-5*k,3*k,2*k,'#266144');rect(x-3*k,y-5*k,2*k,k,'#9ad646');
}
function snowCap(x,y,w,h){
 oval(x,y,w,h,'#739fc9');oval(x,y-1,w,h-1,'#abddf3');
 oval(x+1,y-2,w-2,h-2,'#ecfaff');oval(x+3,y-2,Math.max(2,w-7),ceil(h*.48),'#fffef8')
}
function branch(x,y,side){
 line(x,y,x+side*8,y-5,'#713c36',3);
 line(x,y,x+side*8,y-5,'#ffb175');
}
function winterTree(k){
 return outlined(42,45,'#38304b',()=>{
  box(14,25,14,16,4,'#623038');rect(16,30,10,9,'#a4553c');
  rect(18,34,3,5,'#e48b4d');rect(24,33,1,5,'#743647');
  branch(20,33,-1);branch(21,32,1);
  if(k===2){
   for(const [x,y,w] of [[2,33,38],[5,23,32],[10,13,22]]){
    poly('#194d5e',x,y,21,y-13,x+w,y,x+w-5,y+2,21,y+5,x+5,y+2);
    poly('#14877b',x+2,y-1,21,y-13,x+w-2,y-1,x+w-7,y+1,21,y+3,x+6,y);
    poly('#5ac496',x+2,y-2,21,y-13,x+w-4,y-2,24,y+1,21,y-2,x+9,y);
    poly('#a7d4ec',x+3,y-3,21,y-12,x+w-3,y-3,24,y,21,y-3,x+10,y-2);
    poly('#fffdf3',x+5,y-5,21,y-13,x+w-5,y-5,24,y-2,21,y-5,x+10,y-4);
   }
   dot(14,24,'#f24b3d',3);dot(15,24,'#ffe486');dot(26,30,'#ffac3a',3);
  }else{
   const b=k?['#1c4856','#1b6d70','#309783','#82c786']:['#24415a','#116371','#1c8978','#69be7c'];
   for(const [x,y,w,h] of [[8,6,25,28],[2,12,19,20],[22,11,18,21],[10,13,24,21]]){
    oval(x,y,w,h,b[0]);oval(x,y-1,w,h-2,b[1]);oval(x+1,y-1,w-3,h-5,b[2]);
   }
   for(let i=0;i<46;i++){
    const x=4+rand(32),y=16+rand(12);
    line(x,y,x+1,y-1,choose(b.slice(1)),2);
   }
   for(const a of [[2,12,17,10],[22,10,18,12],[11,11,21,14],[8,5,25,12],[13,3,14,9]])snowCap(...a);
   line(6,29,9,30,b[2]);line(25,31,27,30,b[2],2);
   apple(10,k?25:22);apple(28,k?21:24);
   if(k)apple(19,28);else{dot(17,26,'#b8e886',2);dot(20,25,'#d7ec7e')}
  }
  snowCap(10,39,10,5);snowCap(23,39,10,5)
 })
}
const trees=[0,1,2].map(winterTree);
const snowball=outlined(40,40,blueInk,()=>{
 oval(3,4,34,34,'#527cbd');oval(3,3,34,33,'#86b8ec');
 oval(4,3,32,30,'#b3ddff');oval(5,3,29,26,'#ecfbff');oval(7,4,23,20,'#fffefa');
 for(let i=0;i<18;i++){
  const x=8+rand(23),y=9+rand(19);
  if((x-20)**2+(y-19)**2<146)dot(x,y,choose(['#c0ddff','#d1f5ff','#e6edf9']),rand(2)+1)
 }
 line(9,18,12,12,'#fff',2);dot(27,25,'#7bb1e5',2);rect(16,29,4,2,'#83bbec');dot(24,29,'#fff');
 oval(10,10,5,4,'#afd9f0');oval(10,9,5,4,'#e6f5ff');dot(28,13,'#d2effa',3)
},2);
const powder=paint(40,40,()=>{
 box(0,2,40,38,7,'#6595c4');box(0,1,40,37,7,'#acd0ef');
 box(0,0,40,36,6,'#f4fcff');box(2,1,36,28,6,'#fffef5');
 for(const [x,y] of [[2,25],[4,32],[6,2],[34,2],[33,30],[29,32]])rect(x,y,3,2,'#cce9f8');
 const c='#add9f0';
 line(20,8,20,28,c,2);line(11,13,29,23,c,2);line(11,23,29,13,c,2);
 for(const s of [1,-1]){
  line(17,18+s*8,20,18+s*5,c,2);line(20,18+s*5,23,18+s*8,c,2);
  for(const k of [1,-1]){
   rect(20+k*6,18+4*s-(s>0?4:0),2,5,c);rect(20+k*6-(k>0?4:0),18+4*s,5,2,c)
  }
 }
});
const iceColors=[
 ['#489ecd','#b2f5fa','#61c2e4','#90ecfa','#a0edf8','#75d8ed','#79ddf2','#76daef','#80def0'],
 ['#397fac','#c9ffff','#53b7ca','#91ebe6','#bbf6e8','#79d9d7','#7bded8','#75d5d6','#80dddb'],
 ['#3f589d','#a2c3ff','#6384d3','#8fbcff','#a5d2ff','#729feb','#739ee7','#7aa7ec','#74a3eb']
];
function ice(x,y,i,area=0){
 const palette=iceColors[area],[edge,bright,shade,rim,gleam]=palette;
 rect(x,y,40,40,edge);rect(x+1,y,39,39,bright);rect(x+1,y+2,38,36,palette[5+i%4]);
 rect(x+1,y+36,38,3,shade);rect(x+1,y+2,2,36,rim);
 const u=x+4+rand(6),v=y+21+rand(10);
 line(u,v,u+14,v-14,gleam,4);line(u+6,v+1,u+20,v-13,gleam,2);
 line(x+6,y+8,x+10,y+4,gleam,2);
 for(let j=0;j<4;j++)dot(x+4+rand(32),y+5+rand(30),choose([bright,shade]),1+rand(2));
 if(!rand(3))line(x+28,y+29,x+33,y+24,bright,2);
}
const iceTile=paint(40,40,()=>ice(0,0,0));
function holly(x,y){
 for(const side of [1,-1]){
  poly('#245258',x,y,x+side*6,y-7,x+side*13,y-5,x+side*18,y-8,x+side*16,y+1,x+side*9,y+5);
  poly('#238366',x,y,x+side*7,y-6,x+side*13,y-4,x+side*16,y-5,x+side*9,y+3);
  line(x,y,x+side*11,y-3,'#88ca6e',2);
 }
 for(const [u,v] of [[-4,-2],[3,-3],[0,3]]){
  oval(x+u-4,y+v-4,8,8,'#81273d');oval(x+u-3,y+v-3,6,5,'#f63843');dot(x+u-2,y+v-2,'#ffcb83',2);
 }
}
function makeIsland(l,theme,level){
 seed=844+level*43;
 return paint(CW,CH,()=>{
  const m=margin,X=m+bw,Y=m+bh;
  // Fir boards, a double snow lip, and droplets freezing under the sill.
  box(14,19,396,280,19,'#32478444');box(15,18,394,278,18,barkInk);
  box(17,16,390,277,17,'#783741');box(18,15,388,275,16,'#bc674a');
  for(let x=28;x<X+8;x+=8){
   rect(x,Y+12,rand(5)+4,5,choose(['#a84938','#8d4240','#f79452']));
   if(!rand(3))rect(x,Y+15,5,1,'#ffa767')
  }
  box(14,14,396,272,17,'#413049');box(16,16,392,268,16,'#75addb');
  box(17,15,390,266,15,'#cef2ff');box(19,15,386,262,14,'#fffff3');
  box(m-4,m-5,bw+8,bh+10,6,'#508abc');box(m-3,m-2,bw+6,bh+5,5,blueInk);
  for(let i=0;i<N;i++){
   const [x,y]=xy(i);ice(x,y,i+floor(i/W),theme);
   if(l.wind[i]>=0)stamp(gusts[l.wind[i]],x,y);
   if(!l.ice[i]&&l.raw[i]!=='#')stamp(powder,x,y);
  }
  for(let i=0;i<N;i++)if(l.raw[i]==='#'){
   const [x,y]=xy(i);
   oval(x,y+20,40,19,'#3d7fb69c');snowCap(x+2,y+25,36,14);
   const k=(i*7+floor(i/W)+level)%5;
   const sprite=theme===2?(k<2?spires:winterFir):theme===1&&k<2?cottage:trees[k<2?2:i%2];
   stamp(sprite,x-1,y-5);
   if(theme===1&&k>=2){
    for(let u=0;u<3;u++)star(x+9+10*u,y+11+4*(u%2),1,'#fffd91')
   }
  }
  for(let x=25;x<X+12;x+=6+rand(6)){
   if(!rand(2))snowCap(x-5,m-16+rand(5),9+rand(9),7);
   if(!rand(2)){
    const h=5+rand(12);
    poly('#538abc',x-1,Y+9,x+9,Y+9,x+4,Y+12+h);
    poly('#9deafb',x,Y+10,x+7,Y+10,x+4,Y+10+h);
    line(x+2,Y+10,x+3,Y+8+h,'#f4ffff');
   }
   snowCap(x-7,Y+4+rand(3),10+rand(9),7);
  }
  for(let y=m+4;y<Y-4;y+=9){
   for(const x of [m-14,X+7])snowCap(x-2+rand(3),y,9+rand(5),10+rand(6));
  }
  if(theme){
   for(const x of [m-10,X+9])for(const y of [m-9,Y+8])lamp(x,y,theme===2);
   for(let j=0;j<18;j++){
    const x=m+9+j*20,y=Y+12+round(2*sin(j*1.5));
    const colors=theme===1?['#ff8a5e','#ffda3d','#64dfbb']:['#67f0ff','#f092ff','#fdf39f'];
    oval(x-3,y-3,7,8,theme===1?'#ac4a46':'#6155a3');
    oval(x-2,y-2,5,6,colors[j%3]);dot(x-1,y-1,'#fffaee',2)
   }
  }else{
   for(const x of [m-9,X+9])for(const y of [m-10,Y+8])holly(x,y);
   for(const x of [97,326])holly(x,Y+9);
  }
 });
}
