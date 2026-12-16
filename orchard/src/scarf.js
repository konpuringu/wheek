function scarf(pepper){
 const [line,low,main,bright]=pepper?['#19324d','#06738b','#19b6b7','#82f2dd']:['#602231','#b92143','#f14150','#ff8981'];
 return `<g stroke-linecap="round" stroke-linejoin="round">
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
