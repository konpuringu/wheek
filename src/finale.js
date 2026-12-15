// Props for the picnic and the victory parade share the character viewBox.
// The back layer sits behind the pigs, the near layer moves with their paws.
const gingham=`<defs>
 <pattern id="cloth" patternUnits="userSpaceOnUse" width="60" height="33" patternTransform="skewX(-9)">
  <rect width="60" height="33" fill="#ffefce"/>
  <path fill="#ff6775" d="M0 0H30V33H0Z" opacity=".56"/>
  <path fill="#ed425a" d="M0 0H60V16.5H0Z" opacity=".51"/>
 </pattern>
</defs>
<g stroke-linejoin="round">
 <path d="M74 206H806L872 353H8Z" fill="#562c54" opacity=".2"/>
 <path d="M74 203H806L867 339H13Z" stroke="#803046" stroke-width="8" fill="url(#cloth)"/>
 <path d="M74 208L20 333H859L805 208" stroke="#fff8d7" stroke-width="3.6" fill="none" stroke-dasharray="14 8"/>
 ${Array.from({length:34},(_,i)=>`<path d="M${30+i*25} 343l${(i-17)*.24} 8" stroke="${i%2?'#ff9d93':'#ffebca'}" stroke-width="6" stroke-linecap="round"/>`).join('')}
</g>`;
const hamper=`<g transform="translate(440 271) scale(.88)" stroke="#693021" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
 <ellipse cy="44" rx="104" ry="10" opacity=".25" fill="#632046" stroke="none"/>
 <path d="M-57 -20C-59 -137 59 -137 57 -20" fill="none" stroke-width="18"/>
 <path d="M-57 -20C-59 -137 59 -137 57 -20" fill="none" stroke="#f0ad54" stroke-width="8"/>
 <path d="M-88 -29H88L75 30Q72 43 58 43H-57Q-73 43 -76 28Z" fill="#e59342"/>
 <path d="M-77 7H77M-67 28H64M-59 -17L-52 37M-24 -17L-21 37M21 -17L19 37M55 -17L50 37" stroke="#b35729" stroke-width="6"/>
 <path d="M-72 -1L-65 -1M-65 19H-60M-45 19H-31M-45 -1H-32M-10 18H8M29 19H40M29 -1H40M61 19H66M64 -1H71" stroke="#ffd577" stroke-width="7"/>
 <rect x="-97" y="-43" width="194" height="26" rx="11" fill="#f3af4a"/>
 <path stroke="#ffe59b" stroke-width="6" d="M-82 -34H-50M-40 -34H-31M36 -34H78"/>
 <path d="M-36 -42L-9 -56L38 -40L4 -4Q-1 2 -8 -5Z" fill="#f36c61"/>
 <path d="M-16 -39L-1 -24L14 -38" stroke="#fff3d2" fill="none" stroke-width="6"/>
</g>`;
const banquet=`<g id="toastSpark">
 <path d="M-7 -23L-17 -52M11 -26L26 -48M-30 -7L-52 -20" stroke="#fff8da" stroke-width="9" stroke-linecap="round"/>
 <use href="#glint" transform="scale(1.36)"/>
</g>
<g id="affection">
 <use href="#palHeart" transform="translate(-67 28) rotate(-17) scale(.52)"/>
 <use href="#palHeart" transform="scale(1.18)"/>
 <use href="#palHeart" transform="translate(67 28) rotate(17) scale(.52)"/>
 <ellipse cx="-19" cy="-14" rx="9" ry="5" transform="rotate(-38 -19 -14)" fill="#ffd5bc"/>
</g>
<use id="leftSnack" href="#palCarrot"/><use id="rightSnack" href="#palCarrot"/>`;
const regalia=`<defs>
 <linearGradient id="brass"><stop stop-color="#e67622"/><stop offset=".28" stop-color="#ffdb32"/><stop offset=".44" stop-color="#fff395"/><stop offset=".63" stop-color="#ffdf35"/><stop offset="1" stop-color="#f18c21"/></linearGradient>
 <g id="littleCrown" stroke="#662f24" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M-50 -1L-62 -63L-26 -39L0 -80L25 -39L61 -63L50 -1Q0 -13 -50 -1" fill="url(#brass)"/>
  <path d="M-52 -7Q0 -17 52 -7L51 7Q0 -2 -51 7Z" fill="#ffbf23"/>
  <circle cx="-62" cy="-63" r="9" fill="#ffef89"/><circle cy="-80" r="10" fill="#ffef89"/><circle cx="61" cy="-63" r="9" fill="#ffef89"/>
  <path d="M0 -54L14 -35L0 -18L-14 -35Z" fill="#ff5b56" stroke-width="4"/>
  <path d="M-5 -35L-1 -41" stroke="#ffcfab" stroke-width="4"/>
  <path d="M-42 -28L-40 -21M42 -28L40 -21" stroke="#fffbd1" stroke-width="7"/>
 </g>
</defs>
<g id="goldCup" stroke="#6a3020" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round">
 <ellipse cy="6" rx="86" ry="13" fill="#412b4a" stroke="none" opacity=".22"/>
 <path d="M-49 -116C-111 -148 -92 -64 -37 -62M49 -116C111 -148 92 -64 37 -62" stroke-width="21" fill="none"/>
 <path d="M-49 -116C-111 -148 -92 -64 -37 -62M49 -116C111 -148 92 -64 37 -62" stroke-width="9" stroke="#ffdb34" fill="none"/>
 <path d="M-15 -52Q-10 -30 -35 -28L-43 -14H43L35 -28Q10 -30 15 -52Z" fill="url(#brass)"/>
 <path d="M-56 -127C-56 -67 -36 -49 0 -49C40 -49 56 -72 56 -127Z" fill="url(#brass)"/>
 <path d="M-47 -82Q0 -49 47 -82Q36 -53 0 -53Q-34 -53 -47 -82" fill="#e67c20" stroke="none"/>
 <rect x="-62" y="-140" width="124" height="19" rx="9" fill="url(#brass)"/>
 <path d="M-49 -132H-26M-41 -106L-39 -92" stroke="#ffffd9"/>
 <path d="${starShape}" transform="translate(-38 -129) scale(1.19)" fill="#fff697" stroke-width="4"/>
 <path d="M-56 1L-52 -17Q-50 -23 -41 -23H41Q50 -23 52 -17L56 1Z" fill="#913f33"/>
 <rect x="-22" y="-17" width="44" height="14" rx="3" stroke="none" fill="#ffce59"/>
 <use href="#glint" transform="translate(48 -126) scale(1.3)"/><use href="#glint" transform="translate(-63 -70) scale(.77)"/>
</g>
<use id="leftCrown" href="#littleCrown"/><use id="rightCrown" href="#littleCrown"/>`;
const festive=['#fff28c','#ff7169','#75f4da','#ffb72d','#fffaf2'];
function confetti(count){
 return Array.from({length:count},(_,i)=>`<g id="bit${i}">${i%7===1?'<use href="#glint"/>':`<rect width="11" height="21" rx="3" fill="${festive[i%5]}"/>`}</g>`).join('');
}
function stageFinale(which){
 const picnic=which===3;
 $('theater').dataset.ending=which;
 $('story').dataset.finale=which;
 $('endCard').innerHTML=picnic?
  '<div class="salute">The End</div><div class="signoff">…until breakfast!</div>':
  '<div class="salute">'+meritStar()+'54 / 54'+meritStar()+'</div><div class="signoff">Every puzzle perfected!</div>';
 $('farProps').innerHTML=picnic?gingham:confetti(54);
 $('nearProps').innerHTML=picnic?hamper+banquet:regalia;
 if(!picnic)film.bits=Array.from({length:54},(_,j)=>$('bit'+j));
}
function appearAt(t,start,len,still){
 const p=still?+(t>=start):float01((t-start)/len);
 return p===0?0:1+2.6*(p-1)**3+1.6*(p-1)**2;
}
function setPiece(id,x,y,k,angle=0){
 const el=$(id);
 el.style.visibility=k<=0?'hidden':'visible';
 if(k>0)place(el,x,y,k,angle);
}
function lastCarrot(t,still){
 const toast=still?+(t>7420&&t<8120):hopAt(t-7200,900);
 const chomp=still?+(t>8350):float01((t-7960)/880);
 const chew=still?0:sin(t/49)*hopAt(t-8140,900);
 const leftHop=still?0:hopAt(t-3130,510)+hopAt(t-9000,540);
 const rightHop=still?0:hopAt(t-630,510)+hopAt(t-9280,540);
 for(let i=0;i<2;i++){
  const side=i?1:-1,k=appearAt(t,i?740:3270,520,still);
  const x=440+side*(52-16*toast+91*chomp);
  const y=181-77*toast-13*chomp+chew*6+(k>0?18*(1-k):0);
  setPiece(i?'rightSnack':'leftSnack',x,y,1.28*k*(1-chomp),side*(-23+5*toast+101*chomp));
 }
 setPiece('toastSpark',440,37,still?+(t>=7540&&t<=8100):hopAt(t-7500,414));
 const heart=appearAt(t,8940,570,still);
 setPiece('affection',443,3+(1-heart)*63+(still?0:sin(t/354)*5),heart);
 place($('biscuit'),-4*leftHop,-leftHop*34-13*toast+chew*6);
 place($('pepper'),-3*rightHop,-rightHop*34-13*toast+chew*6);
 $('endCard').hidden=t<8950;
}
function jubilee(t,still){
 const party=t>=7230;
 const reveal=appearAt(t,0,635,still);
 const jump=(offset)=>still?0:hopAt(t-offset,430);
 const a=jump(630)+jump(1540)+.47*jump(4470)+jump(7260)+jump(8140)+jump(9090);
 const b=jump(1070)+jump(2750)+jump(3200)+jump(7670)+jump(8530)+jump(9090);
 const lean=still?0:hopAt(t-5310,825);
 const high=still?0:hopAt(t-7250,630);
 place($('biscuit'),0,-a*46);
 place($('pepper'),lean*15,-b*49);
 setPiece('leftCrown',272,63-a*54,appearAt(t,1000,355,still),-10-a*6);
 setPiece('rightCrown',605-lean*15,76-b*57,appearAt(t,1450,355,still)*.92,10+b*6+lean*12);
 setPiece('goldCup',440,290-high*34,.97*reveal,high*6);
 for(let i=0;i<film.bits.length;i++){
  const el=film.bits[i],cycle=2970+(i%8)*160;
  const part=still?((i*37)%97)/97:((t+(i*971)%4000)%cycle)/cycle;
  const x=440+((i*137+34)%1100)-550+(still?0:Math.sin(i+part*7)*39);
  el.style.visibility=(party||i<13)&&!(t>3550&&t<7230)?'visible':'hidden';
  place(el,x,-350+part*611,.65+(i%4)*.126,i*56+part*443)
 }
 $('endCard').hidden=t<9040;
}

