'use strict';
const W=9,H=6,N=W*H,DX=[0,1,0,-1],DY=[-1,0,1,0];
const dirs=['up','right','down','left'];
function active(s){return s.turn?s.q:s.p}
function finished(l,s){return active(s)===l.goal&&s.ate===l.total}
