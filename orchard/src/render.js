// Add knitted collars to each original pose, including the sleepy ones.
// Each tail has three positions to match the paw frames.
function wrapUp(sprite,black,foot){
 const [ink,shade,yarn,light]=black?['#153047','#016573','#14bcad','#7df1cf']:['#6f2130','#b21538','#ee3644','#ff8180'];
 return paint(44,42,()=>{
  stamp(sprite,0,0);
  const y=[29,25,22][foot];
  line(12,25,3,y,ink,6);line(12,26,3,y+1,yarn,4);rect(5,y+1,2,4,'#fff5c1');
  line(3,y+1,1,y+1,shade);line(3,y+4,1,y+4,ink);
  poly(ink,12,16,16,16,17,23,19,28,25,32,30,32,29,36,22,35,16,32,13,29,11,22);
  poly(shade,13,17,15,17,17,27,20,31,27,33,24,35,18,32,14,28,12,22);
  line(13,17,14,24,yarn,2);line(14,24,18,30,yarn,2);line(18,30,24,33,yarn,2);
  rect(13,20,3,2,'#ffefa1');line(14,26,16,25,'#fff2bc',2);line(19,31,20,30,'#ffefb4',2);
  rect(13,17,1,3,light);rect(17,29,2,1,light);
 })
}
const winterPigs=pigs.map((set,i)=>Object.fromEntries(
 Object.entries(set).map(([mood,poses])=>[mood,poses.map((sprite,foot)=>wrapUp(sprite,i,foot))])
));

function snowPuff(pos){
 if(reduce.matches)return;
 const [x,y]=xy(pos);
 for(let j=0;j<11;j++){
  particles.push({born:time(),life:240+rand(170),x:x+9+rand(24),y:y+31,
   vx:rand(27)-13,vy:-7-rand(11),kind:'powder',shape:j%4,hue:choose(['white','#dcfbff','#95caef'])})
 }
}
function drawBall(t){
 if(s.ball<0)return;
 const a=motion,[u,v]=xy(s.ball);
 let x=u,y=v,angle=0,k=1;
 if(a?.push){
  const [a0,b0]=xy(a.from.ball);
  k=rollFraction(a,t);
  x=a0+(u-a0)*k;y=b0+(v-b0)*k;
  angle=(DX[a.d]||DY[a.d])*pi*2*ceil(a.roll/3)*k;
 }
 shadow(x,y,17);
 pen.save();pen.translate(x+20,y+20-2*sin(pi*k));pen.rotate(angle);
 stamp(snowball,-20,-20);pen.restore();
}
function skateTrail(t,a,f){
 const [x,y]=xy(active(a.from)),pos=a.trail.length*f*tile;
 if(pos<4)return;
 pen.save();
 pen.translate(x+20+pos*DX[a.d],y+33+pos*DY[a.d]);pen.rotate((a.d-1)*pi/2);
 const len=Math.min(pos,63);
 for(let j=0;j<len;j+=2){
  pen.globalAlpha=(1-j/len)*.82;
  for(let side of [-1,1])rect(-j,side*5+sin((pos-j)/12)*1.5,3,2,'#e8ffff');
 }
 for(let j=0;j<6;j++){
  const p=(t/290+j/6)%1;
  if(pos<13+24*p)continue;
  pen.globalAlpha=(1-p)*.94;
  star(-12-24*p,(j%2?-1:1)*(5+8*p),j%3?1:2,'white');
 }
 pen.restore();
}
function renderBoard(t){
 pen=ctx;pen.clearRect(0,0,CW,CH);pen.save();
 if(!reduce.matches&&t-entered<255){
  const z=1-float01((t-entered)/255);pen.translate(0,5*z);pen.globalAlpha=1-z*.45;
 }
 stamp(island,0,0);
 const a=motion,f=a?fraction(a,t):1,ate=a?.ate??s.ate;
 if(!reduce.matches)for(let i=0;i<N;i++){
  if(l.ice[i]){
   const k=(t/600+i*17.1)%13;
   if(k<1){const [x,y]=xy(i);star(x+8+(i%3)*9,y+10+floor(i/9)*3,round(3*sin(pi*k)),'#fff')}
  }
 }
 for(const i of [...l.snacks,l.goal]){
  if(l.food[i]&ate||i===l.goal&&winning&&t>=winning)continue;
  const [x,y]=xy(i),phase=t*.004+i*13,ready=i===l.goal&&ate===l.total;
  oval(x+6,y+29,28,7,'#3767a759');
  if(ready){
   const g=pen.createRadialGradient(x+20,y+16,2,x+20,y+16,32);
   g.addColorStop(0,'#ffde4a');g.addColorStop(.61,'#fff16bd6');g.addColorStop(1,'#ffeb7200');
   rect(x-12,y-16,64,64,g);
  }
  stamp(items[l.raw[i]],x,y-4+(reduce.matches?0:sin(phase)*1.8));
  const glint=ready?'#ff9f22':'#fff9d0';
  star(x+6,y+7,reduce.matches?2:round(2+sin(phase)*1.4),glint);
  star(x+33,y+23,reduce.matches?2:round(2+cos(phase)),glint);
 }
 drawBall(t);
 if(a?.slide&&!reduce.matches)skateTrail(t,a,f);
 if(s.q>=0)drawPig(1-s.turn,t,f);
 drawPig(s.turn,t,f);
 if(!a)showRoute(t);
 effects(t);pen.restore()
}
