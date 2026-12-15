'use strict';
// Deliver each key pair in one turn. A busy CI browser can otherwise treat
// a delayed keyup as a held arrow, adding moves to an optimal route.
async function follow(page,route){
 await page.evaluate(async moves=>{
  const keys=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','Space'];
  for(const d of moves){
   while(motion||queue.length)await new Promise(requestAnimationFrame);
   if(mode!=='game')throw Error('Unexpected screen before move: '+mode);
   const code=keys[d];
   for(const type of ['keydown','keyup'])window.dispatchEvent(new KeyboardEvent(type,{code,cancelable:true}));
  }
 },route);
}
module.exports={follow};
