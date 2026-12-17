function scarfColors(pepper){
 return pepper?['#19324d','#06738b','#19b6b7','#82f2dd']:['#602231','#b92143','#f14150','#ff8981'];
}
function scarf(pepper){
 const [line,low,main,bright]=scarfColors(pepper);
 return `<g class="scarf" stroke-linecap="round" stroke-linejoin="round">
  <g class="tassel">
   <path d="M109 144Q76 161 36 133L23 161Q58 193 118 171Z" fill="${low}" stroke="${line}" stroke-width="7"/>
   <path d="M108 152Q65 164 37 138L29 154Q61 179 112 164" fill="${main}"/>
   <path d="M51 151L43 169M66 156L60 175" stroke="#fff0b9" stroke-width="7"/>
   <path d="M32 137L23 132M26 148L16 144M22 158L11 153" stroke="${line}" stroke-width="8"/>
   <path d="M32 137L23 132M26 148L16 144M22 158L11 153" stroke="${main}" stroke-width="4"/>
  </g>
  <path d="M89 99Q114 108 119 90C108 137 141 177 214 172Q243 173 267 165Q279 190 231 199C147 214 71 177 89 99Z" fill="${low}" stroke="${line}" stroke-width="7"/>
  <path d="M93 103Q101 108 114 100C110 150 156 187 222 176L266 169Q272 179 233 185Q146 204 108 152Q92 132 93 103" fill="${main}"/>
  <path d="M97 114L111 111M101 131L114 126M142 166L133 181M159 175L154 191M219 177L220 196M237 175L240 192" stroke="#fff2be" stroke-width="8" stroke-linecap="butt"/>
  <path d="M101 143Q116 131 130 148Q140 161 121 177Q101 181 95 158Q91 150 101 143" fill="${main}" stroke="${line}" stroke-width="6"/>
  <path d="M101 151Q104 144 114 145M174 182L190 183" fill="none" stroke="${bright}" stroke-width="5"/>
 </g>`;
}

// The scarf knot is the centre of the prize ribbon. Only the ring is edible.
function pinMedal(id,i){
 const [line,low,main,bright]=scarfColors(i);
 const cloth=$(id).querySelector('.scarf');
 cloth.insertAdjacentHTML('beforeend',`<g id="prize${i}" transform="scale(0)">
  <path d="M-13 -4Q-16 21 -27 44L-15 40L-6 49L0 19L10 49L19 39L31 42Q19 18 12 -4Z" fill="${low}" stroke="${line}" stroke-width="5"/>
  <path d="M-14 14L-21 37L-13 34L-8 40L-3 18M3 17L11 40L17 34L24 36L15 13" fill="${main}"/>
  <path d="M-19 28L-6 32M9 31L21 25" stroke="#fff2be" stroke-linecap="butt" stroke-width="4"/>
  <circle r="21" fill="${main}" stroke="${line}" stroke-width="5"/>
  <path d="M-12 -6Q-5 -12 3 -10" fill="none" stroke="${bright}" stroke-width="4"/>
  <g id="medal${i}" fill="none">
   <g transform="scale(${i?-1:1} 1)">
    <circle r="22" stroke="#72361c" stroke-width="20"/>
    <circle r="22" stroke="#eb8215" stroke-width="12"/>
    <circle cy="-2" r="22" stroke="#ffc421" stroke-width="10"/>
    <path d="M-20 -10Q-15 -24 0 -24" stroke="#fff8a6" stroke-width="5"/>
    <path d="M15 13L18 9" stroke="#ffdf63" stroke-width="4"/>
    <path id="shine${i}" d="${svgStar}" fill="#fffdec" stroke="#ffda55" stroke-width="2"/>
   </g>
  </g>
 </g>`);
 return cloth.lastElementChild;
}
function poseMedal(i,p,hop){
 // Both scarves have the same local knot and mouth positions, even when mirrored.
 const at=1830+200*i,pop=ease(p(at,360))+.1*hop(at+210,350);
 poseProp('prize'+i,116,161,pop,-9*hop(at,340)+4*hop(at+340,280));
 poseProp('shine'+i,20,-17,hop(at+620,510));
 const lift=ease(p(6130,480)),bite=ease(p(6410,300));
 poseProp('medal'+i,90*lift,5*hop(6130,480)-9*lift,.92*(1-.48*lift*lift)*(1-bite));
}
