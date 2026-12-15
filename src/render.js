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
