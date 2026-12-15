function float01(n){return Math.min(1,Math.max(0,n))}
function crumbs(i,d){
 if(reduce.matches)return;
 const [x,y]=xy(i);
 for(let j=0;j<16;j++){
  const r=Math.random(),side=(Math.random()-.5)*32;
  particles.push({born:time(),life:290+210*r,x:x+20-DX[d]*9,y:y+25-DY[d]*8,
   vx:side*.82-DX[d]*7,vy:-8-r*14,kind:'dust',shape:j%2,
   hue:choose(['#73362b','#a74d2e','#d16a31','#e99646','#ffe897'])});
 }
}
function drawStones(t){
 const events=motion?.events||[],elapsed=t-motion?.start;
 for(const [which,i] of s.rocks.entries()){
  let [x,y]=xy(i),lean=0,lift=0,scale=1,visible=i>=0;
  if(!reduce.matches)for(const [n,e] of events.entries()){
   if(e.which!==which)continue;
   const k=float01((elapsed-e.start)/e.length);
   const [u,v]=xy(e.from),[a,b]=xy(e.to);
   if(k<1){
    visible=true;
    if(e.kind==='sink'){
     x=u;y=v+6*k;scale=1-k*k;lean=k*.8;break;
    }
    // A rolling stone moves out of the column before dropping into the
    // diagonal cell. Vertical speed builds as it leaves its support.
    const f=e.kind==='roll'?1-(1-k)**2:k*k*(3-2*k);
    x=u+(a-u)*f;y=v+(b-v)*k*k;
    lean=.09*e.roll*sin(pi*f);
    break;
   }
   if(events[n+1]?.which!==which&&e.kind!=='push'){
    lift=(s.up?-3.1:3.1)*sin(pi*float01((elapsed-e.start-e.length)/92));
   }
  }
  if(!visible)continue;
  shadow(x,y,18*scale);
  pen.save();pen.translate(x+20,y+19-lift);pen.rotate(lean);pen.scale(scale,scale);
  stamp(stone,-20,-20);
  pen.rotate((x-xy(l.start.rocks[which])[0])/18);
  stamp(flecks,-20,-20);pen.restore();
 }
}
function drawFloor(t,f){
 const a=motion,ready=s.ate===l.total;
 stamp(island,0,0);mechanisms(t,f);
 for(let i=0;i<N;i++){
  const ch=l.raw[i],[x,y]=xy(i);
  if(l.dirt[i]&~s.dug)stamp(soilTiles[i%4],x,y);
  else if(a?.dig&&i===a.via&&f<.85&&!reduce.matches){
   const z=1-float01((f-.19)/.66);
   pen.save();pen.translate(x+20+DX[a.d]*5*f,y+20+DY[a.d]*5*f);
   pen.scale(z,z);pen.rotate(.23*sin(f*12));stamp(soilTiles[i%4],-20,-20);pen.restore();
  }
  if(ch==='T')glow(x+19,y+14,reduce.matches?16:16+round(2*sin(t*.004)),'#58ffea');
  const waiting=a&&f<.75?a.from.ate:s.ate;
  if((l.food[i]&~waiting)||(ch==='C'&&(!winning||t<winning))){
   const phase=t*.004+i*13;
   shadow(x,y,ch==='C'?13:12);
   if(ch==='C'&&ready)glow(x+20,y+16,30,'#ffff7c');
   const lift=reduce.matches?0:sin(phase)*1.8;
   stamp(items[ch],x,y-4+lift);
   star(x+6,y+7,reduce.matches?2:round(2+sin(phase)*1.4));
   star(x+33,y+23,reduce.matches?2:round(2+cos(phase)));
   if(ch==='C'&&ready){star(x+28,y+3,3,'#ffffff');star(x+11,y+34,3,'#fffce5')}
  }
 }
 if(!reduce.matches)for(const x of [margin+20,margin+bw-22])glow(x,margin-16,17+round(sin(t*.006+x)*3),'#ffeb64');
}
function burrowPig(index,t,f){
 const a=motion;
 if(reduce.matches||!a||a.from.turn!==index||a.swap){drawPig(index,t,f);return}
 // Plant the feet as the nose goes into the soil. Give a small duck
 // when a descending stone comes to rest on a pig's head.
 const [x,y]=xy(active(s)),hop=sin(f*pi);
 const reach=a.dig?hop:a.push?hop*.52:0;
 let duck=0;
 for(const e of a.events){
  if(e.to>=0&&e.to===active(s)-W)duck=sin(pi*float01((t-a.start-e.start-e.length+22)/110));
 }
 const u=x+20-DX[a.d]*40*(1-f),v=y+35-DY[a.d]*40*(1-f);
 pen.save();pen.translate(u,v);
 pen.rotate(pose[index]*reach*.11);
 pen.scale(1+.065*reach+.05*duck,1-.12*reach-.11*duck);
 pen.translate(-u,-v);drawPig(index,t,f);pen.restore();
}
function frame(t){
 requestAnimationFrame(frame);
 if(mode==='movie')runFilm(t);
 if(mode==='title'||mode==='movie')return;
 if(mode!=='game'&&mode!=='win'&&!motion&&t-frameTime<85)return;
 frameTime=t;stepGame(t);
 pen=ctx;pen.clearRect(0,0,CW,CH);
 const a=motion;
 let f=a?float01((t-a.start)/a.travel):1;
 f=f*(.38+.62*f*(3-2*f));
 pen.save();
 if(!reduce.matches&&t-entered<255){
  const z=1-float01((t-entered)/255);pen.translate(0,5*z);pen.globalAlpha=1-z*.45;
 }
 drawFloor(t,f);drawStones(t);
 if(s.q>=0)burrowPig(1-s.turn,t,f);
 burrowPig(s.turn,t,f);
 showRoute(t);effects(t);pen.restore();
}
