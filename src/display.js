const $=s=>document.getElementById(s),board=$('board');
const icons={
 map:'<g fill="currentColor" stroke="none">'+[0,1,2,3].map(j=>'<rect width="8.8" height="8.8" rx="2.4" x="'+(2+j%2*11.2)+'" y="'+(2+floor(j/2)*11.2)+'"/>').join('')+'</g>',
 sound:'<path fill="currentColor" d="M2 9H6L11 4V20L6 15H2Z"/><path d="M15 8Q19 12 15 16M18.5 4Q26 12 18.5 20"/>',
 mute:'<path fill="currentColor" d="M2 9H6L11 4V20L6 15H2Z"/><path d="M16 9l6 6m0-6-6 6"/>',
 pause:'<path d="M7.5 5v14M16.5 5v14" stroke-width="5.6" stroke-linecap="round"/>',
 undo:'<path stroke-width="3.2" d="M8.5 5L2.5 10.5 8.5 16M3 10.5h11a7 7 0 0 1 7 7v1"/>',
 restart:'<path stroke-width="2.9" d="M4.5 5V11H10M5 10a8 8 0 1 1 1.3 8"/>',
 hint:'<g stroke-width="1.8"><path d="M9 17Q9 16 7 13A6.5 6.5 0 1 1 17 13Q15 16 15 17Z" fill="#fff69b"/><path d="M9.5 19h5M11 21.4h2M12 0v1M2 8H1M23 8H22M4 2l1 1m15-1-1 1"/><path stroke="#e79920" stroke-width="1.5" d="M10 9l2 2 2-2m-2 2v4"/></g>',
 paw:'<g fill="currentColor" stroke="none"><path d="M5 19c-1-4 4-9 7-9s8 5 7 9-5 2-7 2-6 2-7-2"/><ellipse cx="8.4" cy="5.5" rx="2.7" ry="3.7"/><ellipse cx="15.6" cy="5.5" rx="2.7" ry="3.7"/><ellipse cx="3.3" cy="11.1" rx="2.5" ry="3.3" transform="rotate(-20 3 11)"/><ellipse cx="20.7" cy="11" rx="2.5" ry="3.3" transform="rotate(20 21 11)"/></g>',
 swap:'<path stroke-width="2.8" d="M3 8h17l-5-5m6 13H4l5 5"/>',
 close:'<path stroke-width="3.4" d="M5 5l14 14M19 5L5 19"/>',
 next:'<path stroke-width="3" d="M4 12h16m-6-6 6 6-6 6"/>',
 back:'<path stroke-width="3" d="M14 5l-7 7 7 7"/>',
 check:'<path stroke-width="3.8" d="M3 13l6 6L21 5"/>',
 lock:'<rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor" stroke="none"/><path d="M7 11V8a5 5 0 0 1 10 0v3" stroke-width="3"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'}
function put(c,src){
 c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);
}
for(let k of ['map','sound','pause','undo','restart','hint','paw','swap'])$(k).innerHTML=icon(k)+(k==='hint'?'Hint':'');
put($('hay'),hay);put($('ring'),ring);
const leaves=outlined(32,28,'#4d3023',()=>{
 poly('#427b25',20,24,9,23,3,16,1,10,10,11,15,15,13,7,15,2,23,9,23,17,29,16,26,22);
 poly('#8aca34',18,20,6,17,2,11,10,12,16,17,14,9,15,3,22,10,21,18);
 line(5,12,12,15,'#def04f',2);line(16,6,18,13,'#c8f948',2);
 bloom(21,20,0);bloom(27,14,2,0)
});
for(let c of document.querySelectorAll('#stage canvas'))put(c,leaves);
put(document.querySelector('#logo canvas'),outlined(23,19,'#4d251c',()=>{
 poly('#448c2b',3,18,2,8,6,3,10,2,11,8,16,5,21,5,20,10,15,15,6,17);
 poly('#90cd21',4,15,3,9,5,4,10,3,8,11,15,6,20,6,14,13,6,14);
 line(5,7,7,4,'#d8fa39',2);line(11,10,16,7,'#e4ff65',2)
}));
let level=0,l=parseLevel(levels[level]),s=l.start,theme=0,island=makeIsland(l,theme,level);
let ctx=board.getContext('2d');
function resize(){
 const width=board.getBoundingClientRect().width;
 let k=Math.min(5,Math.max(2,ceil(width*devicePixelRatio/CW)));
 board.width=CW*k;board.height=CH*k;
 ctx.imageSmoothingEnabled=false;ctx.setTransform(k,0,0,k,0,0);
}
resize();window.addEventListener('resize',resize);
function star(x,y,size=3,c='#fffde0'){
 rect(x-size,y,size*2+1,1,c);rect(x,y-size,1,2*size+1,c);
 if(size>=3)rect(x-1,y-1,3,3,c)
}
