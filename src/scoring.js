function rating(n,steps=save.best[n]){
 return score(steps,goals[n]);
}
function totalStars(){return levels.reduce((sum,_,n)=>sum+rating(n),0)}
function allStars(){return levels.every((_,n)=>rating(n)===3)}
function stageScore(n){
 const r=rating(n);
 return (n+1)+' · '+levels[n][0]+(r?' · '+r+(r===1?' star':' stars')+' · Best '+save.best[n]:'')+' · 3 stars in '+goals[n]+' moves';
}
