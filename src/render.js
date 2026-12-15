const sin=Math.sin,pi=Math.PI,cos=Math.cos;
let frameTime=0;
function scatter(i,kind){
 if(reduce.matches)return;
 const [x,y]=xy(i),count={win:54,swap:10,dust:4,snack:14,splash:14}[kind];
 for(let j=0;j<count;j++){
  let a=Math.random()*pi*2,r=Math.random();
  particles.push({born:time(),life:kind==='win'?1100+r*400:350+Math.random()*260,x:x+20,y:y+(kind==='dust'?33:21),vx:cos(a)*(kind==='win'?22:10)*(r+.6),vy:-(r+.1)*(kind==='win'?38:18),kind,shape:j%6,hue:choose(kind==='dust'?['#fffbdd','#ffdfaa']:kind==='splash'?['#edfff9','#72e7ed','#578bdb']:['#fff3ae','#ffd71e','#ff8c25','#ff8587','#ffef47','#fffceb'])})
 }
}
function effects(t){
 particles=particles.filter(a=>t<a.born+a.life);
 for(let a of particles){
  const f=(t-a.born)/a.life,g=f*a.life/260;
  let x=a.x+a.vx*g,y=a.y+a.vy*g+7*g*g;
  pen.globalAlpha=Math.min(1,(1-f)*3);
  if(a.kind==='win'&&a.shape===0)stamp(heart,x-5,y-5,10,9);
  else if(a.shape===2&&a.kind!=='dust')star(x,y,2,a.hue);
  else rect(x,y,2+(a.shape%2),2,a.hue);
 }
 pen.globalAlpha=1;
 barks=barks.filter(b=>t<b.born+b.duration);
 for(let j=0;j<barks.length;j++){
  let a=barks[j],f=(t-a.born)/a.duration,[x,y]=xy(a.i);
  if(f>.8&&j<barks.length-1)continue;
  pen.save();
  pen.font='10px Lilita';let w=ceil(pen.measureText(a.str).width)+14;
  x=Math.min(CW-w/2-3,Math.max(w/2+3,x+20));y=Math.max(11,y-10-5*f);
  pen.translate(x,y);pen.globalAlpha=Math.min(1,(1-f)*5);
  let z=reduce.matches?1:Math.min(1,f*10)+sin(f*7)*.07;pen.scale(z,z);
  box(-w/2,-10,w,18,6,'#5f3024');box(1-w/2,-9,w-2,15,5,'#fff8d7');
  poly('#5f3024',-5,7,5,7,-2,13);poly('#fff8d7',-4,5,4,5,-1,11);
  pen.textAlign='center';pen.textBaseline='middle';pen.fillStyle='#643623';pen.fillText(a.str,0,-1);pen.restore()
 }
}
function showRoute(t){
 if(!hintPath.length)return;
 const swap=hintPath[0]===4;
 let st=s,first=true;
 const markers=[];
 for(let d of hintPath){
  let next=transition(l,st,d);if(!next)break;
  let [x,y]=xy(active(st)),[u,v]=xy(d===4?active(next):l.step[active(st)][d]);
  if(!swap){
   for(let m=0;m<4;m++){
    let r=(m+t/560%1)/4,c=x+20+(u-x)*r,b=y+20+(v-y)*r;
    if(first&&r<.45)continue;
    oval(c-2,b-2,5,5,'#82512b');oval(c-1,b-1,3,3,'#fffbc8');
   }
  }
  markers.push([u+20,v+20,d]);first=false;st=next;
 }
 const [x,y,d]=markers[0];
 pen.save();pen.translate(x,y+(swap?-19:0));pen.scale(1+.06*sin(t/105),1+.06*sin(t/105));
 oval(-11,-11,22,22,'#552c27');oval(-10,-10,20,20,'#fff6b5');oval(-9,-9,18,18,'#ffc72b');
 pen.rotate(d*pi/2+(swap?pi:0));poly('#713421',0,-7,7,1,3,1,3,6,-3,6,-3,1,-7,1);
 pen.restore()
}
function drawPig(index,t,f){
 const a=motion&&motion.from.turn===index&&!motion.swap?motion:null;
 const id=index?s.q:s.p,who=s.turn===index;
 const [x,y]=xy(id);
 let xx=x,yy=y,sx=1,sy=1;
 let hop=a?sin(f*pi):0;
 const isWin=who&&winning&&t>=winning;
 const chewing=munch[index]>t,rest=t-lastStep;
 const happy=isWin||chewing;
 const pop=Math.max(0,(popcorn[index]-t)/700);
 let mood=(t+index*920)%3475<132?'blink':'open';
 if(a){
  if(a.warp){
   if(f<.5){
    const [u,v]=xy(active(a.from));xx=u+DX[a.d]*80*f;yy=v+DY[a.d]*80*f;
   }
   sx=sy=Math.max(.05,Math.abs(1-2*f)**.55)
  }else if(a.bump){
   xx+=DX[a.d]*hop*4;yy+=DY[a.d]*hop*4;
   if(DX[a.d]){sx-=hop*.16;sy+=hop*.09}else{sy-=hop*.15;sx+=hop*.09}
   mood='closed';
  }else{
   xx-=DX[a.d]*40*(1-f);yy-=DY[a.d]*40*(1-f);
   sx=1+(a.push?-.065:.028)*hop;sy=1+(a.push?.03:-.035)*hop;
  }
 }else if(!reduce.matches){
  sy+=.022*sin(t/340+index);
  if(!happy&&rest>13000&&(rest+index*3000)%18000>13000){mood='blink';sy-=.08;if(who)star(x+36,y+3,2)}
  if(who&&motion?.swap)hop=sin(pi*f)*2;
 }
 if(happy){
  mood=t%176<92?'closed':'chew';
  if(!reduce.matches){sy+=.047*sin(t*.035);sx-=.032*sin(t*.035);if(isWin)hop=4*Math.abs(sin((t-winning)*.012))}
 }
 if(pop>0&&!a&&!reduce.matches)hop=Math.max(hop,Math.abs(sin(pop*pi*2))*6*pop**.4);
 shadow(xx,yy,17);
 pen.save();pen.translate(xx+20,yy+36-(reduce.matches?0:hop*2.65));pen.scale(pose[index]*sx,sy);
 if(pop>0&&!a&&!reduce.matches)pen.rotate(.18*sin(pop*4*pi));
 stamp(pigs[index][mood][a&&!a.bump?1+(past.length%2):0],-22,-39);
 const bite=bites[index];
 if(chewing&&bite){
  let scale=1-float01((t-bite.start)/(bite.kind==='C'?1070:460));
  if(scale>.05){
   pen.save();pen.translate(8,-12+sin(t*.038));pen.scale(.46*scale**.55,.46*scale**.55);
   if(bite.kind==='C')stamp(carrot,-3,-34);
   else if(bite.kind==='o')stamp(ring,-14,-12);
   else{
    line(0,0,26,8,'#81451e',4);line(1,0,26,8,'#fbb936',3);
    line(1,0,21,16,'#b06a21',3);line(1,1,21,16,'#ffdb4a',2);
    for(let j=0;j<4;j++)oval(20+4*j,5+2*(j%2),8,5,j%2?'#d99322':'#ffda5a');
   }
   pen.restore()
  }
 }
 pen.restore();
 if(who&&!happy&&!barks.some(b=>b.i===id)&&!a?.warp){
  let u=xx+13,v=yy-16+(reduce.matches?0:sin(t*.0045)*1.6);
  stamp(heart,u,v);
 }
}
function frame(t){
 if(mode==='movie')runFilm(t);
 if(mode==='title'||mode==='movie'){
  requestAnimationFrame(frame);return;
 }
 if(mode!=='game'&&mode!=='win'&&!motion&&t-frameTime<85){
  requestAnimationFrame(frame);return
 }
 frameTime=t;now=t;stepGame(t);

 pen=ctx;pen.clearRect(0,0,CW,CH);
 const a=motion;
 let f=a?Math.max(0,Math.min(1,(t-a.start)/a.duration)):1;
 f=f*(.38+.62*f*(3-2*f));
 pen.save();
 if(!reduce.matches&&t-entered<255){const z=1-float01((t-entered)/255);pen.translate(0,5*z);pen.globalAlpha=1-z*.45}
 stamp(island,0,0);
 const mask=plates(l,s),ready=s.ate===l.total;
 for(let i=0;i<N;i++){
  let ch=l.raw[i],[x,y]=xy(i);
  if(l.gate[i])stamp(switches[l.gate[i]-1][mask&l.gate[i]?2:1],x,y-1);
  if(l.lake[i]){
   if(l.lake[i]&s.bridges&&!(a?.bridge&&!(l.lake[i]&a.from.bridges)))stamp(bridge,x,y);
   else{
    let wave=reduce.matches?1:sin(t/665+i*.83)*4;
    rect(x+8+wave,y+10,10,1,'#99ffec');rect(x+16+wave,y+9,4,1,'#cbfff4');rect(x+18-wave,y+29,11,1,'#a1f9e8')
   }
  }
  if((l.food[i]&&!(l.food[i]&(a?.from.ate??s.ate)))||(ch==='C'&&(!winning||t<winning))){
   const phase=t*.004+i*13;
   shadow(x,y,ch==='C'?13:12);
   if(ch==='C'&&ready){
    const grad=pen.createRadialGradient(x+20,y+16,2,x+20,y+16,28);grad.addColorStop(0,'#fffa8e');grad.addColorStop(.64,'#ffff97ac');grad.addColorStop(1,'#ffffaa00');rect(x-10,y-14,60,60,grad);
   }
   const lift=reduce.matches?0:sin(phase)*1.8;
   stamp(items[ch],x,y-4+lift);
   star(x+6,y+7,reduce.matches?2:round(2+sin(phase)*1.4));
   star(x+33,y+23,reduce.matches?2:round(2+cos(phase)));
   if(ch==='C'&&ready){star(x+28,y+3,3,'#ffffff');star(x+11,y+34,3,'#fffce5')}
  }
 }
 for(let b of (a?.push?a.from.boxes:s.boxes)){
  let [x,y]=xy(b),moving=a?.push&&a.via===b;
  if(moving){x+=DX[a.d]*40*f;y+=DY[a.d]*40*f}
  shadow(x,y,18);
  pen.save();pen.translate(x+20,y+36);if(moving&&a.bridge)pen.scale(1,1-f**3*.74);
  stamp(crate,-20,-38);pen.restore()
 }
 if(s.q>=0)drawPig(1-s.turn,t,f);
 drawPig(s.turn,t,f);
 showRoute(t);effects(t);pen.restore();
 requestAnimationFrame(frame);
}
function float01(n){return Math.min(1,Math.max(0,n))}
