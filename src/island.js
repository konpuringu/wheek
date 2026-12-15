function makeIsland(l,theme,level){
 seed=180+level*37;
 const p=palettes[theme],m=margin,X=m+bw,Y=m+bh;
 const island=paint(CW,CH,()=>{
  box(m-17,m-11,bw+34,bh+40,24,'#0b596655');
  box(m-15,m-11,bw+30,bh+38,21,'#084e63aa');
  box(m-16,m-14,bw+32,bh+38,20,'#3e3034');
  box(m-15,m-14,bw+30,bh+36,19,'#743c2e');
  for(let i=0;i<bw+14;i+=3){
   let x=m-7+i,y=Y+11+rand(7);
   rect(x,y,3+rand(4),3+rand(2),choose(['#b6592f','#9e4627','#91422d','#532f32']));
   if(rand(2))dot(x,y+1,'#e0803d',2);
  }
  box(m-17,m-16,bw+34,bh+34,17,p[0]);
  box(m-16,m-15,bw+32,bh+30,16,p[2]);
  box(m-16,m-15,bw+32,bh+27,16,p[4]);
  box(m-15,m-14,bw+30,bh+21,15,p[5]);
  // irregular lobes on the living edge
  for(let x=m-6;x<X+4;x+=6){
   cap(x,Y+4+rand(5),p,1,9);cap(x,Y+rand(6),p,3,8+rand(4));
   cap(x,m-16+rand(3),p,4,9);
  }
  for(let y=m-7;y<Y+1;y+=6){
   for(let x of [m-17,X+6]){cap(x+rand(3),y,p,2,10);cap(x+rand(4),y-2,p,4,8)}
  }
  for(let k=0;k<1350;k++){
   let x=m-12+rand(bw+24),y=m-12+rand(bh+24);
   if(k<650)x=choose([m-13+rand(12),X+rand(12)]);
   else y=choose([m-12+rand(11),Y+rand(11)]);
   let shade=rand(4)+3;
   line(x,y,x+rand(3),y-rand(2),p[shade],rand(2)+1);
   if(!rand(3))dot(x+2,y-2,p[shade+1]);
  }
  for(let i=0;i<4;i++){
   let x=i%2?X:m,y=i<2?m:Y;
   for(let j=0;j<10;j++)cap(x+rand(17)-13,y+rand(15)-12,p,2+rand(3),11);
  }
  // sun-warmed checkerboard
  box(m-2,m-2,bw+4,bh+5,6,p[2]);box(m-1,m-1,bw+2,bh+3,5,'#ac753a');
  box(m,m,bw,bh,4,'#f6cb84');
  pen.save();pen.beginPath();pen.roundRect(m,m,bw,bh,4);pen.clip();
  for(let i=0;i<N;i++){
   let [x,y]=xy(i),light=(i%2)===0;
   let c=theme===2?light?'#f7d7af':'#ecc6a2':theme===1?light?'#ffe4ac':'#f5ce8f':light?'#ffe5ab':'#f9d38e';
   rect(x,y,40,40,c);
   rect(x+1,y,38,1,'#fff6c73d');rect(x,y+1,1,38,'#fff5c02c');
   rect(x+1,y+39,38,1,'#e2914a2c');rect(x+39,y+1,1,38,'#e68a3523');
   for(let j=0;j<11;j++){
    let dx=rand(38),dy=rand(39);
    rect(x+dx,y+dy,1+rand(2),1,choose(['#ce834122','#fff9d745','#e8aa522d']));
   }
   if(rand(3)){
    let a=x+rand(26)+5,b=y+rand(27)+5;
    for(let j=0;j<3;j++){
     let dx=rand(7),dy=rand(6),w=1+rand(3);
     rect(a+dx,b+dy,w,2,'#dc914734');rect(a+dx,b+dy,w,1,'#fffacc99')
    }
   }
  }
  for(let i=0;i<4;i++){
   let c=['#9d541f49','#a1522226','#ad6a2818','#ac6e2612'][i];
   rect(m+i,m+i,bw-2*i,1,c);rect(m+i,m+i,1,bh-2*i,c);rect(X-i-1,m+i,1,bh-2*i,c)
  }
  pen.restore();
  for(let i=0;i<95;i++){
   const x=m+rand(bw-4),y=m+rand(bh-4);
   if(i%2===0)tuft(x,Y+3+rand(4),p,4);
   if(i%3===0)tuft(choose([m-4,X+1]),y,p,3);
   if(i%4===0)tuft(x,m+1,p,4);
  }
  for(let x of [m+12,X-72])stamp(fence(2),x,m-29);
  for(let x of [m+11,m+34,m+59,X-72,X-50,X-25]){tuft(x+4,m-4,p,3);tuft(x+8,m-3,p,4)}
  for(let [x,y] of [[m-14,m-9],[X-4,Y-7],[m-4,Y-5],[X-11,m-8]]){
   for(let i=0;i<3;i++)cap(x+rand(8),y+rand(5),p,3+rand(2),9)
  }
  for(let i=0;i<16;i++){
   let x=m+rand(bw-5),y=i%2?Y+8:m-6;
   if(i%2===0)x=m+80+rand(bw-160);
   bloom(x,y,choose([0,0,1,2]),rand(2));
  }
  for(let x of [m-9,X+9])for(let i=0;i<6;i++){
   let y=m+12+i*39+rand(14);
   bloom(x-3,y,choose([0,0,2,1]));bloom(x+2,y+7,choose([0,1,2]),0);
  }
  stamp(shroom,m-20,Y-17);stamp(shroom,m-6,Y-6,13,14);stamp(shroom,X-1,m-20,18,20);
  for(let [x,y] of [[m-14,Y+4],[m-3,m-5],[X-3,Y+3],[X-7,m+2]]){tuft(x,y,p,3);bloom(x,y-3,0);bloom(x+6,y,1,0)}
  for(let i=0;i<N;i++){
   const [x,y]=xy(i),ch=l.raw[i];
   if(!l.lake[i])continue;
   rect(x,y,40,40,'#186e92');rect(x+1,y,38,40,'#249db2');
   if(!l.lake[i-W]){rect(x+1,y,38,4,'#874324');rect(x+1,y+4,38,3,'#185274')}
   rect(x+3,y+(l.lake[i-W]?0:7),34,l.lake[i-W]?40:33,'#41caca');
   if(!l.lake[i+W])rect(x+2,y+38,36,2,'#8ef2dc');
   for(let j=0;j<9;j++){
    const a=x+rand(31)+2,b=y+8+rand(29);rect(a,b,3+rand(5),1,choose(['#80e4d9','#1faabf','#40b8c7']));
   }
   for(let j=0;j<40;j+=3){for(let a of [x,x+37])rect(a+rand(2),y+j,rand(3),3,'#126787')}
  }
  for(let i=0;i<N;i++){
   const [x,y]=xy(i),ch=l.raw[i];
   if(l.walls[i]){shadow(x,y,19);stamp(ch==='#'?hedges[theme][rand(8)]:rocks[theme][rand(2)],x-(ch==='#'?2:1),y-(ch==='#'?5:4))}
   if(ch==='T'){shadow(x,y);stamp(tunnel,x,y-2)}
   if(l.switches[i])stamp(switches[l.switches[i]-1][0],x,y);
  }
 });
 return island;
}
