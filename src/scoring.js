// Use the same shortest paths for the starting hints and the three-star goals.
// The four direction controls count as moves. Passing the turn does not.
const goals=routes.map(path=>path.replace(/4/g,'').length);
const allowance=4,starMax=levels.length*3;
function rating(n,steps=save.best[n]){
 if(!Number.isInteger(steps)||steps<1)return 0;
 return steps<=goals[n]?3:steps<=goals[n]+allowance?2:1;
}
function totalStars(){return levels.reduce((sum,_,n)=>sum+rating(n),0)}
function allStars(){return levels.every((_,n)=>rating(n)===3)}
function stageScore(n){
 const r=rating(n);
 return (n+1)+' · '+levels[n][0]+(r?' · '+r+(r===1?' star':' stars')+' · Best '+save.best[n]:'')+' · 3 stars in '+goals[n]+' moves';
}
