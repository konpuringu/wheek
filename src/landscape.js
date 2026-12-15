// The meadow and the puzzle islands share a horizon. Lay it out in scene units,
// anchoring trees to the shores instead of stretching the picture on tall screens.
const skies=[
 {sky:'#75dafa',glow:'#edfff1',cloud:'#fffef3',far:'#92debf',hill:'#5bc3a0',shade:'#35a58c',grass:'#b7e967',
  bright:'#e2f998',base:'#7ed866',bush:'#55bc64',edge:'#369e6e',trunk:'#ad6c49',crown:'#80d859',light:'#b5ed65',lake:'#70dfda',deep:'#3bbed2',gleam:'#cbfff2',bud:'#ff9b84',petal:'#fffef1'},
 {sky:'#ffa279',glow:'#ffedaf',cloud:'#ffeeda',far:'#efbd81',hill:'#d28c77',shade:'#bc7061',grass:'#ffc953',
  bright:'#fff597',base:'#ec9c3d',bush:'#d87040',edge:'#a9473a',trunk:'#864830',crown:'#f27d35',light:'#ffae39',lake:'#94d8cb',deep:'#53adb5',gleam:'#ffefbf',bud:'#fa7367',petal:'#fffccb'},
 {sky:'#302960',glow:'#ab93e2',cloud:'#b8a9eb',far:'#7472b8',hill:'#51529a',shade:'#3d427c',grass:'#6bcab0',
  bright:'#aef0ce',base:'#469ba8',bush:'#4d6fa3',edge:'#344b85',trunk:'#383056',crown:'#826ac5',light:'#af95e7',lake:'#669ed7',deep:'#354b9f',gleam:'#b8f4ff',bud:'#ffa4cd',petal:'#d2f4ff'},
 {sky:'#603a91',glow:'#ffacb5',cloud:'#ffcfe8',far:'#b076ba',hill:'#8b64ae',shade:'#7354a2',grass:'#8fddae',
  bright:'#dfffb4',base:'#4eb0a3',bush:'#488fa3',edge:'#46649d',trunk:'#69395b',crown:'#de68a2',light:'#ff9fbd',lake:'#a795e2',deep:'#545ab2',gleam:'#ffe8fe',bud:'#ffb3b1',petal:'#fffbb6'}
];
const svgStar='M0 -16Q2 -2 12 0Q2 2 0 16Q-2 2 -12 0Q-2 -2 0 -16';
const landscape=$('scene');
let sceneryKey='';
function redrawScenery(){
 const m=+document.body.dataset.world||0,cinema=document.body.hasAttribute('data-story');
 const p=skies[m],night=m>=2,w=round(innerWidth*900/innerHeight),tall=w<820;
 const key=[m,cinema,w].join('/');
 if(sceneryKey===key)return;
 sceneryKey=key;
 const scale=Math.min(1,w/1120),left=cinema?0:-.05*w;
 const shift=(x,y,k=1,a=0)=>`translate(${x} ${y}) rotate(${a}) scale(${k})`;
 const use=(shape,x,y,k=1,a=0,fill='',attr='')=>`<use href="#${shape}" transform="${shift(x,y,k,a)}" fill="${fill||'inherit'}" ${attr}/>`;
 const cloud=(x,y,k)=>`<g class="cloud" opacity="${night?.19:.92}">${use('cloudbank',x*w,y,k*scale,0,p.cloud)}</g>`;
 const flowers=(x,y,k)=>`<g transform="${shift(x,y,k)}">
  ${use('sprout',-12,14,.53,0,p.bush)}
  ${use('daisy',-9,1,.85,-20,p.petal)}
  ${use('daisy',18,9,.62,25,p.bud)}
 </g>`;
 const gradients=(key,colors)=>`<linearGradient id="${key}" x2="0" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
 const shore=(right)=>`<g transform="translate(${right?w:0} 0) scale(${right?-scale:scale} ${scale}) translate(0 ${455/scale-455})">
  <ellipse cx="40" cy="463" rx="274" ry="15" fill="${p.shade}" opacity=".21"/>
  <path d="M-90 471V392Q110 372 283 449Q301 461 257 463Z" fill="${p.shade}"/>
  <path d="M-90 452V385Q100 365 271 444Q290 453 257 454Z" fill="${p.grass}"/>
  ${use('roundtree',right?88:48,410,right?.71:1)}
  ${use('roundtree',right?-18:153,405,right?.89:.51)}
  ${use('bushy',8,429,1.09,0,p.bush)}
  ${use('bushy',112,436,.71,0,p.base)}
  ${use('sprout',202,434,.42,7,p.bush)}
 </g>`;
 const borderHill=`<path d="M0 900V695Q${w*.12} 738 ${w*.235} 900ZM${w} 900V720Q${w*.85} 750 ${w*.76} 900Z" fill="url(#near)"/>`;
 const lawn=tall?481:560,curve=tall?434:450;
 const meadow=`<path d="M0 900V${lawn}Q${w*.5} ${curve} ${w} ${lawn}V900Z" fill="url(#near)"/>
  <path d="M0 ${lawn}Q${w*.5} ${curve} ${w} ${lawn}" fill="none" stroke="${p.bright}" stroke-width="5"/>
  ${use('sprout',.075*w,618,.8*scale,-12,p.bush)}
  ${use('sprout',.86*w,644,.67*scale,13,p.bush)}
  ${flowers(.18*w,675,.82*scale)}
  ${flowers(.85*w,581,.72*scale)}
  ${use('sprout',.25*w,790,.55*scale,14,p.bush)}
  ${use('sprout',.76*w,811,.65*scale,-10,p.bush)}`;
 const clouds=cloud(.075,151,.89)+cloud(.216,252,.48)+cloud(.896,206,1.21)+cloud(.706,116,.43);
 const stars=night?[[.04,183,1],[.19,223,.77],[.29,56,.55],[.4,211,1.2],[.8,65,.6],[.75,298,.6],[.956,248,1.14],[.894,114,.73],[.67,58,.48],[.132,305,.58]].map(([x,y,k])=>use('landStar',x*w,y,k*.67,0,'#fff9cf')).join(''):'';
 const moon=night?`<g transform="${shift(.127*w,175,.55+scale*.45)}">
   <circle r="84" fill="#ffe7ad" opacity=".08"/><circle r="65" fill="#fff1bc" opacity=".14"/>
   <path d="M17 -47A50 50 0 1 0 46 24A44 44 0 0 1 17 -47Z" fill="#fff5b7"/></g>`:'';
 const waterlines=[[.05,573,54],[.19,525,92],[.125,654,80],[.26,735,138],[.94,555,96],[.82,630,66],[.96,674,24],[.76,789,122],[.31,819,56],[.7,493,74]].map(([x,y,width])=>`<path d="M${x*w-width*scale*.5} ${y}h${width*scale}" />`).join('');
 landscape.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 900" preserveAspectRatio="none" width="100%" height="100%">
  <defs>
   ${gradients('sky',[p.sky,p.glow])}${gradients('waterpaint',[p.lake,p.deep])}${gradients('near',[p.grass,p.base])}
   <path id="landStar" d="${svgStar}"/>
   <path id="cloudbank" d="M-107 19C-150 17 -139 -13 -104 -11C-103 -37 -73 -51 -43 -37C-25 -104 67 -84 64 -24C94 -41 119 -24 117 -2C145 -6 154 18 120 19Z"/>
   <path id="bushy" d="M-122 0Q-129 -43 -86 -45Q-83 -83 -41 -80C-18 -127 53 -105 52 -61Q104 -70 102 -26Q130 -27 136 0Z"/>
   <path id="sprout" d="M0 0Q-62 -31 -49 -37Q-33 -44 -8 -16Q-12 -54 3 -52Q15 -51 8 -13Q36 -39 43 -29Q48 -19 0 0Z"/>
   <g id="daisy">${Array.from({length:5},(_,j)=>`<ellipse rx="10" ry="13" cy="-12" transform="rotate(${j*72})"/>`).join('')}<circle r="9.4" fill="#ffb226"/></g>
   <g id="roundtree">
    <path d="M-20 7Q-1 -48 -19 -166H14Q1 -48 22 7Z" fill="${p.trunk}"/>
    <path d="M0 -36L-58 -102M-4 -73L49 -137" fill="none" stroke="${p.trunk}" stroke-width="12" stroke-linecap="round"/>
    <path d="M-112 -152C-130 -196 -109 -238 -77 -245C-62 -327 57 -338 79 -245C125 -237 142 -182 118 -141C129 -76 61 -58 22 -79C-21 -57 -54 -70 -67 -84Q-134 -92 -112 -152Z" fill="${p.bush}"/>
    <path d="M-113 -147C-130 -195 -109 -238 -77 -245C-62 -327 57 -338 79 -245C125 -237 135 -189 119 -156Q105 -122 57 -129C42 -97 -10 -95 -29 -119Q-88 -98 -113 -147Z" fill="${p.crown}"/>
    <path d="M-111 -199Q-102 -240 -77 -245C-62 -327 57 -338 79 -245Q59 -203 17 -213Q-3 -185 -51 -198Q-92 -162 -111 -199Z" fill="${p.light}"/>
   </g>
  </defs>
  <path d="M0 0H${w}V460H0Z" fill="url(#sky)"/>
  ${moon}${clouds}${stars}
  <path d="M0 425V310Q${w*.13} 195 ${w*.34} 344Q${w*.48} 386 ${w*.64} 318T${w} 298V445Z" fill="${p.far}"/>
  <path d="M0 436V342C${w*.13} 297 ${w*.28} 442 ${w*.45} 372S${w*.8} 401 ${w} 327V446Z" fill="${p.hill}"/>
  <path d="M0 425Q${w*.15} 358 ${w*.4} 422Q${w*.66} 370 ${w} 402V468H0Z" fill="${p.shade}"/>
  <path d="M0 435H${w}V900H0Z" fill="url(#waterpaint)"/>
  <path d="M0 435H${w}" stroke="${p.gleam}" stroke-width="5"/>
  <g stroke="${p.gleam}" stroke-width="6" stroke-linecap="round" opacity=".57">${waterlines}</g>
  ${shore(false)}${shore(true)}
  ${cinema?meadow:borderHill}
  <g transform="translate(0 900) scale(${tall?.55:1})">${use('bushy',23,6,1.6,0,p.bush)}${use('bushy',-55,15,1.26,0,p.edge)}${use('sprout',122,-3,.8,0,p.edge)}${flowers(66,-96,1.22)}</g>
  <g transform="translate(${w} 900) scale(${tall?-.55:-1} ${tall?.55:1})">${use('bushy',43,17,1.33,0,p.bush)}${use('bushy',-23,16,1.25,0,p.edge)}${flowers(92,-61,1.04)}</g>
 </svg>`;
}
window.addEventListener('resize',redrawScenery);
