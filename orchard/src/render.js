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
// A missed tap shows the possible first steps without choosing one.
function glintDirections(){
 if(reduce.matches)return;
 for(let d=0;d<4;d++){
  if(!transition(l,s,d))continue;
  const [x,y]=xy(l.step[active(s)][d]);
  for(const dx of [-6,0,6]){
   particles.push({born:time(),life:520,x:x+20+dx,y:y+24,vx:0,vy:dx?-11:-15,
    kind:'spark',shape:2,hue:dx?'#fffdea':'#ffac18'});
  }
 }
}
function sparkSpray(pos,pink){
 if(reduce.matches)return;
 const [x,y]=xy(pos),palette=pink?['#ff5592','#ffb2ec','#ffdd78','white']:['#fff594','#ffb540','white'];
 for(let i=0;i<14;i++){
  const a=2*pi*i/14;
  particles.push({born:time(),life:280+rand(210),x:x+20+8*cos(a),y:y+17+8*sin(a),
   vx:cos(a)*15,vy:sin(a)*13-12,kind:'spark',shape:i%2?2:1,hue:choose(palette)})
 }
}
// Follow the actual traversed squares. Round the last quarter tile on
// either side of a corner so the skater and the spray follow the same arc.
function pointOn(route,dist){
 const end=route.length-1,i=Math.min(end-1,floor(dist)),j=round(dist);
 const radius=.27;
 if(j>0&&j<end&&Math.abs(dist-j)<radius){
  const a=direction(route[j-1],route[j]),b=direction(route[j],route[j+1]);
  if(a!==b){
   const [x,y]=xy(route[j]),u=.5+(dist-j)/(radius*2);
   const back=tile*radius*(1-u)**2,ahead=tile*radius*u*u;
   return {x:x-DX[a]*back+DX[b]*ahead,y:y-DY[a]*back+DY[b]*ahead,d:u<.5?a:b};
  }
 }
 const [x,y]=xy(route[i]),d=direction(route[i],route[i+1]),f=(dist-i)*tile;
 return {x:x+DX[d]*f,y:y+DY[d]*f,d}
}
function drawBall(t){
 if(s.ball<0)return;
 const a=motion,[u,v]=xy(s.ball);
 let x=u,y=v,angle=0,k=1;
 if(a?.push){
  k=rollFraction(a,t);
  const pt=pointOn(a.route,k*a.roll);
  x=pt.x;y=pt.y;
  angle=(DX[a.d]||DY[a.d])*pi*2*ceil(a.roll/3)*k;
 }
 shadow(x,y,17);
 pen.save();pen.translate(x+20,y+20-2*sin(pi*k));pen.rotate(angle);
 stamp(snowball,-20,-20);pen.restore();
}
function skateTrail(t,a,f){
 const pos=a.trail.length*f*tile;
 if(pos<4)return;
 const len=Math.min(pos,63);
 for(let j=2;j<len;j+=2){
  const {x,y,d}=pointOn(a.route,(pos-j)/tile);
  pen.globalAlpha=(1-j/len)*.85;
  for(const k of [-1,1]){
   const w=k*5+sin((pos-j)/12)*1.5;
   rect(x+20-DY[d]*w,y+33+DX[d]*w,DX[d]?3:2,DY[d]?3:2,'#e8ffff')
  }
 }
 for(let j=0;j<6;j++){
  const p=(t/290+j/6)%1;
  if(pos<13+24*p)continue;
  const {x,y,d}=pointOn(a.route,(pos-12-24*p)/tile),w=(j%2?-1:1)*(5+7*p);
  pen.globalAlpha=(1-p)*.94;
  star(x+20-DY[d]*w,y+33+DX[d]*w,j%3?1:2,'white');
 }
 pen.globalAlpha=1;
}
function winterHints(t){
 if(!hintPath.length)return;
 const d=hintPath[0];
 if(d===4){showRoute(t);return}
 const path=[],roll=[];
 glide(l,s,d,path,roll);
 const route=[active(s),...path,...roll];
 if(!roll.length&&route.every((v,j)=>!j||direction(route[j-1],v)===d)){showRoute(t);return}
 const last=route.length-1;
 for(let j=2;j<last*4;j++){
  const pos=(j+(reduce.matches?0:t/560%1))/4,{x,y}=pointOn(route,pos);
  oval(x+17,y+17,6,6,'#713421');oval(x+18,y+18,4,4,roll.length?'#cffaff':'#ffea83');
 }
 // Show the input near the pig and the landing point after the bend.
 const [x,y]=xy(route[0]),[u,v]=xy(route[last]);
 oval(u+12,v+12,17,17,'#683526');oval(u+14,v+14,13,13,'#ffc925');star(u+20,v+20,4,'#fffbe8');
 pen.save();pen.translate(x+20+DX[d]*30,y+20+DY[d]*30);pen.rotate(d*pi/2);
 oval(-11,-11,22,22,'#552c27');oval(-9,-9,18,18,'#ffd33c');
 poly('#713421',0,-7,7,1,3,1,3,6,-3,6,-3,1,-7,1);
 pen.restore()
}
function starlight(t,a){
 const spent=a?.spent??s.spent;
 for(const i of l.stars)if(!(l.snow[i]&spent)){
  const [x,y]=xy(i);
  stamp(starSnow,x,y);
  if(!reduce.matches){
   const phase=t*.006+i*.6;
   star(x+14,y+13,round(2+1.6*sin(phase)),'white');
   star(x+30,y+8,round(1.4+cos(phase)),'#fffeec');
  }
 }
 if(reduce.matches)return;
 for(let i=0;i<N;i++)if(l.wind[i]>=0){
  const [x,y]=xy(i),d=l.wind[i],f=(t/1350+i*.651)%1;
  pen.save();pen.translate(x+20,y+20);pen.rotate(pi*d/2);
  pen.globalAlpha=sin(pi*f);
  for(const dx of [-11,10])rect(dx,7-f*19,2,4,'#fffcd6');
  pen.restore()
 }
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
 starlight(t,a);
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
 if(a?.slide){
  a.skating=pointOn(a.route,f*a.trail.length);
  if(!reduce.matches)skateTrail(t,a,f);
 }
 if(s.q>=0)drawPig(1-s.turn,t,f);
 drawPig(s.turn,t,f);
 if(!a)winterHints(t);
 effects(t);pen.restore()
}
