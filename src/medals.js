const starShape='M32 5Q34 5 36 9L42 21L56 23Q64 24 58 31L48 41L50 54Q51 62 44 58L32 52L19 58Q12 62 14 53L16 41L5 30Q0 24 8 23L22 21L28 9Q30 5 32 5Z';
function meritStar(gold=true){
 return `<svg class="merit ${gold?'lit':'unlit'}" viewBox="0 0 64 66" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
 <path d="${starShape}" transform="translate(0 3)" fill="${gold?'#bf6117':'#ffeebe'}" stroke="${gold?'#77341a':'#ffeebe'}" stroke-width="4.4"/>
 <path d="${starShape}" fill="${gold?'#ffae18':'#e0b276'}" stroke="${gold?'#713119':'#b68055'}" stroke-width="4.2"/>
 ${gold?'<path fill="#ffdf30" d="M32 7Q33 7 34 9L41 23L56 25Q60 25 56 29L45 39L48 51L32 44L16 52L18 40L7 29Q4 25 9 25L23 23L30 9Q31 7 32 7Z"/><path fill="#fff696" d="M31 9L25 24L10 26L18 35L48 25L40 24L34 10Q32 5 31 9Z"/><path d="M24 24L20 25M28 18L31 12" stroke="#fffef6" stroke-width="4"/>':''}
 </svg>`;
}
function starRow(r,large=false){
 const label=r+' of 3 stars';
 return `<span class="${large?'prizes':'stars'}" role="img" aria-label="${label}" data-rating="${r}">${[0,1,2].map(k=>`<span class="slot" style="--place:${k}">${large||k>=r?meritStar(false):''}${k<r?meritStar():''}</span>`).join('')}</span>`
}
function goalsLine(n){
 return `<div class="goalsLine"><span>3 stars in <b>${goals[n]}</b> moves</span><i></i><span>2 stars in <b>${goals[n]+1}–${goals[n]+allowance}</b></span></div>`;
}
function awardChimes(r){
 if(!mixer||!save.fx||save.muted)return;
 for(let i=0;i<r;i++){
  const t=.19+.18*i;
  chime([76,79,84][i],t,.16);
  if(i===2)chime(91,t+.075,.065);
 }
}
function stageGuide(n){
 const best=save.best[n];
 return `<b>${levels[n][0]}</b>${best?' · Best '+best:''}${goalsLine(n)}`;
}
