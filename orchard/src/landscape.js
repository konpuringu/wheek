// Scale the horizon independently of the two nearby apple trees on a phone.
function redrawScenery(){
 const w=Math.max(1,round(landscape.clientWidth*900/Math.max(1,landscape.clientHeight))),scene=document.body.dataset.story||'rink';
 const area=scene==='title'?0:(film?.story.area??theme);
 const key=scene+'/'+w+'/'+area;
 if(sceneryKey===key)return;
 sceneryKey=key;
 const tall=w<810,title=scene==='title',movie=scene==='movie';
 const s=Math.min(1,w/1110),ground=title?(tall?470:551):movie?562:710;
 const use=(name,x,y,k=1,flip=false)=>`<use href="#${name}" transform="translate(${x} ${y}) scale(${flip?-k:k} ${k})"/>`;
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const horizon=repeat(ceil(w/51)+2,i=>use('fir',i*51-10,391+(i*43)%45,.42+(i*7%11)/21));
 const row=repeat(ceil(w/86)+2,i=>use('fir',i*86-7,462+round(24*sin(i*.78)),.61+(i*11%15)/24));
 const fence=(x,y,k,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-k:k} ${k}) rotate(-7)">
   <path d="M-40 -23H410M-40 -57H410" stroke="#b6654b" stroke-width="16"/>
   <path d="M-40 -63H410" stroke="#f6fcff" stroke-width="10"/>
   ${repeat(5,i=>`<g transform="translate(${i*99} 0)">
    <rect x="-10" y="-80" width="21" height="83" rx="4" fill="#a75542"/>
    <rect x="-10" y="-80" width="14" height="83" rx="5" fill="#d98354"/>
    <path d="M-14 -75Q-18 -93 0 -91Q16 -91 14 -76Q9 -69 1 -74Q-5 -63 -14 -75" fill="white"/>
    <circle cy="-54" r="3" fill="#9b4e3c"/><circle cy="-23" r="3" fill="#9b4e3c"/>
   </g>`)}
  </g>`;
 const fruit=repeat(7,i=>{
  const [x,y,k]=[[-106,-171,.91],[-40,-128,1],[66,-144,1.07],[112,-196,.8],[3,-201,.78],[-80,-244,.88],[49,-264,.82]][i];
  return use('pippin',x,y,k);
 });
 const near=title||movie?Math.min(1.14,w/1340):Math.min(1,w/1020);
 const foot=ground+(title?23:movie?15:-52);
 const flurry=repeat(Math.min(95,ceil(w/15)),i=>{
  const x=(i*173.21+32)%w,y=(i*211.33)%900,r=1.9+(i%7)*.47;
  return `<circle cx="${x}" cy="${y}" r="${r}" class="flake" style="animation-delay:-${i*2.75}s;animation-duration:${7+i%7}s" opacity="${.49+.08*(i%5)}"/>`;
 });
 landscape.innerHTML=`<svg viewBox="0 0 ${w} 900" height="100%" width="100%" preserveAspectRatio="xMidYMid slice">
 <defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#5dc8f5"/><stop offset=".64" stop-color="#c9edff"/><stop offset="1" stop-color="#fff1d7"/></linearGradient>
  <linearGradient id="iceglow" x2="0" y2="1"><stop stop-color="#e7faff"/><stop offset="1" stop-color="#8dc3ec"/></linearGradient>
  <linearGradient id="snowfield" x2="0" y2="1"><stop stop-color="#fffcf3"/><stop offset="1" stop-color="#b3dcfc"/></linearGradient>
  <g id="cloudPuff" fill="#fffef8">
   <path d="M-118 3Q-145 -24 -92 -24C-89 -56 -53 -61 -33 -49C-2 -118 86 -78 79 -22Q118 -24 114 2Z"/>
  </g>
  <g id="fir">
   <rect x="-7" y="-83" width="14" height="86" rx="6" fill="#7d5360"/>
   ${repeat(3,i=>`<g transform="translate(0 ${-i*51-28}) scale(${1-i*.158})">
    <path d="M-58 0Q-28 -34 -6 -95Q0 -112 6 -95Q31 -35 58 0Q66 17 32 9Q23 21 0 13Q-20 23 -35 10Q-63 15 -58 0" fill="#167282"/>
    <path d="M-53 -3Q-17 -64 0 -101L53 -4Q26 11 -1 -2Q-33 12 -53 -3" fill="#209698"/>
    <path d="M-49 -20Q-13 -79 -7 -97Q0 -115 8 -96Q18 -63 50 -20Q62 -2 24 -13Q13 2 -6 -11Q-27 1 -33 -13Q-60 -5 -49 -20" fill="#c3e6ff"/>
    <path d="M-46 -26Q-16 -73 -7 -99Q0 -117 8 -97Q19 -64 49 -25Q51 -14 24 -22Q14 -6 -5 -21Q-21 -8 -28 -21Q-53 -11 -46 -26" fill="#fffefa"/>
   </g>`)}
  </g>
  <g id="pippin">
   <path d="M-1 -7Q-3 -26 11 -27" stroke="#643646" fill="none" stroke-width="6" stroke-linecap="round"/>
   <path d="M-1 -14Q-25 -9 -27 -31Q-5 -35 -1 -14" fill="#83bd45"/>
   <path d="M0 -11C25 -25 30 11 9 25Q2 28 -1 24Q-11 30 -20 12Q-31 -20 0 -11" fill="#cb2940"/>
   <path d="M0 -11C21 -23 25 8 6 18Q-10 21 -19 8Q-27 -18 0 -11" fill="#ff5351"/>
   <ellipse cx="-10" cy="-2" rx="4.6" ry="6" fill="#ffd9a2" transform="rotate(21)"/>
  </g>
  <g id="pippinTree">
   <ellipse rx="115" ry="16" cy="3" fill="#5a93ce" opacity=".3"/>
   <path d="M-31 3Q-13 -35 -21 -135H18Q11 -50 32 4Z" fill="#89504a"/>
   <path d="M-26 1Q-13 -41 -16 -131L2 -141Q9 -29 -4 1Z" fill="#b96549"/>
   <path d="M-2 -53L-76 -128M4 -69L77 -146" stroke="#905148" stroke-width="17" fill="none"/>
   <path d="M-98 -113C-164 -105 -179 -207 -127 -239Q-133 -308 -63 -310C-24 -374 79 -332 94 -289C168 -278 163 -201 148 -190C177 -122 95 -85 70 -101C24 -52 -53 -66 -98 -113" fill="#17687a"/>
   <path d="M-119 -126Q-176 -166 -127 -232L97 -273Q174 -239 140 -182Q150 -120 65 -125Q43 -90 -19 -112Q-74 -87 -119 -126" fill="#279587"/>
   <path d="M-131 -176Q-183 -217 -131 -246Q-135 -309 -64 -311C-20 -372 74 -339 96 -291C157 -289 180 -222 125 -209Q75 -172 36 -199Q-4 -150 -61 -179Q-109 -153 -131 -176" fill="#7bc8dc"/>
   <path d="M-129 -187Q-184 -231 -133 -251Q-133 -317 -65 -318C-20 -379 76 -345 95 -299C156 -299 180 -233 127 -220Q84 -187 34 -211Q-7 -166 -62 -191Q-110 -171 -129 -187" fill="#d7ecff"/>
   <path d="M-126 -217Q-168 -234 -132 -257Q-128 -321 -62 -321C-10 -381 71 -345 96 -303Q141 -303 155 -263Q121 -228 66 -248Q31 -200 -24 -227Q-82 -193 -126 -217" fill="#fffdf6"/>
   ${fruit}
   <path d="M-61 2Q-57 -17 -29 -12Q-15 -26 9 -14Q32 -13 35 2" fill="#e6f8ff"/>
  </g>
  <g id="ciderHut">
   <rect x="-83" y="-105" width="166" height="107" rx="5" fill="#cf7060"/>
   <rect x="33" y="-177" width="28" height="83" rx="6" fill="#98414c"/>
   <path d="M-92 -91L0 -173L93 -92Z" fill="#fead67"/>
   <path d="M-108 -92L0 -181L108 -92" stroke="#a23749" stroke-width="29" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
   <path d="M-112 -107L0 -195L112 -107M32 -180H64" stroke="#fff" stroke-width="24" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
   <rect x="-22" y="-77" width="44" height="77" rx="13" fill="#804754"/>
   <circle cx="11" cy="-35" r="4" fill="#ffcf75"/>
   <circle cy="-121" r="17" fill="#ffe89c" stroke="#ab544b" stroke-width="7"/>
   ${[-55,55].map(x=>`<g transform="translate(${x} -52)"><rect x="-17" y="-22" width="34" height="43" rx="4" fill="#ffeb9d" stroke="#96454e" stroke-width="6"/><path d="M0 -23V21M-17 0H17" stroke="#ca6746" stroke-width="4"/><path d="M-22 20H22" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>`).join('')}
  </g>
  <g id="hollyBush">
    <path d="M-34 10L-37 -110Q9 -171 62 -108Q139 -127 139 -64Q202 -44 172 11" fill="#166281"/>
    <path d="M-39 -58Q-22 -183 59 -114Q134 -143 143 -64Q204 -58 177 -8Q139 -33 127 -8Q88 -29 57 -13Q41 -57 -39 -58" fill="#239a91"/>
    <path d="M-44 -87Q-31 -183 60 -122Q122 -149 145 -81Q137 -60 98 -78Q69 -53 24 -77Q-10 -66 -44 -87" fill="#fcffff"/>
    ${use('pippin',63,-40,.86)}${use('pippin',105,-25,.68)}
  </g>
 </defs>
 ${area?panorama(area,w,tall,movie,near,ground,use,repeat):`<rect width="100%" height="540" fill="url(#sky)"/>
 <circle cx="${w*.78}" cy="175" r="${65*s}" fill="#fff6ce" opacity=".6"/>
 <circle cx="${w*.78}" cy="175" r="${53*s}" fill="#fffbe1"/>
 <g class="cloud">${use('cloudPuff',w*.1,158,1.15*s)}${use('cloudPuff',w*.28,223,.6*s)}${use('cloudPuff',w*.89,211,.96*s)}</g>
 ${repeat(5,i=>`<g transform="translate(${(i-.09)*w*.27} ${368+sin(i*5)*34}) scale(${.65+s*.45})">
  <path d="M-240 70L-27 -137Q0 -160 27 -137L235 70Z" fill="#90b9eb"/>
  <path d="M-240 71L-12 -145Q18 -166 17 -114L6 -72L52 69" fill="#bbd9f7"/>
  <path d="M-91 -74L-25 -139Q0 -163 25 -139L81 -82L39 -89L23 -68L-9 -95L-50 -62L-47 -87Z" fill="#fffdf6"/>
 </g>`)}
 <g opacity=".36">${horizon}</g>
 <path d="M0 356Q${w*.4} 308 ${w*.6} 391T${w} 314V504H0" fill="#f1f9ff"/>
 <g opacity=".82">${row}</g>
 <path d="M0 401Q${w*.3} 498 ${w*.7} 398T${w} 402V900H0" fill="url(#iceglow)"/>
 ${use('ciderHut',w*(tall?.14:.2),416,.82*s)}
 <path d="M0 ${foot-25}Q${w*.34} ${foot+56} ${w*.68} ${foot-7}T${w} ${foot-20}V900H0" fill="#b5dcfb"/>
 ${fence(-5,foot,near,false)}${fence(w+5,foot,near,true)}
 <path d="M0 ${ground}Q${w*.5} ${ground-108} ${w} ${ground-12}V900H0Z" fill="url(#snowfield)"/>
 ${use('pippinTree',w*.049,foot+36,near)}${use('pippinTree',w*.951,foot+15,near*1.09,true)}
 ${use('hollyBush',0,904,tall?.52:1.18)}${use('hollyBush',w,906,tall?.6:1.35,true)}
 `}
 <g fill="white">${flurry}</g>
 </svg>`;
}
