// Catch the AI: plays once when the card is in view, and again on the button.
(function(){
var cat=document.getElementById('cat');if(!cat)return;
var tick=cat.querySelector('.runner'),card=cat.querySelector('.cat-c'),wr=cat.querySelector('.wr'),rt=cat.querySelector('.rt'),badge=document.getElementById('badge'),again=document.getElementById('again'),run=0;
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!tick.animate){again.hidden=true;return}
[].forEach.call(cat.querySelectorAll('.ty'),function(e){var t=e.textContent;e.textContent='';t.split('').forEach(function(c){var i=document.createElement('i');i.textContent=c;e.appendChild(i)})});
var chars=[].slice.call(cat.querySelectorAll('.ty i'));
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function box(e){var a=e.getBoundingClientRect(),b=cat.getBoundingClientRect();return {l:a.left-b.left,t:a.top-b.top,r:a.right-b.left,b:a.bottom-b.top,w:a.width,h:a.height}}
function home(){var w=tick.clientWidth,h=w*130/120,b=badge.getBoundingClientRect();if(b.width){var q=box(badge);return {x:q.l+q.w/2-w/2,y:q.t+q.h/2-h*.5,badge:true}}var c=box(card);return {x:c.r-w-14,y:c.t-h*.865,badge:false}}
function at(p,extra){return 'translate('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px) '+(extra||'')}
function move(a,b,ms,up,extra){var frames=[],n=12;for(var i=0;i<=n;i++){var k=i/n;frames.push({transform:at({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k-up*4*k*(1-k)},i>0&&i<n?extra:'')})}return tick.animate(frames,{duration:ms,easing:up?'cubic-bezier(.4,.1,.6,.95)':'linear',fill:'forwards'}).finished.catch(function(){})}
async function play(){
 var me=++run,dead=function(){return me!==run};
 cat.className='cat play pre';chars.forEach(function(c){c.classList.remove('v')});tick.getAnimations().forEach(function(a){a.cancel()});tick.style.opacity=0;tick.classList.remove('dash','draw');badge.classList.remove('out');
 void cat.offsetWidth;cat.classList.remove('pre');await wait(450);if(dead())return;
 for(var i=0;i<chars.length;i++){chars[i].classList.add('v');await wait(i<chars.length-3?30:95);if(dead())return}
 await wait(380);if(dead())return;
 var w=tick.clientWidth,h=w*130/120,H=home(),n=box(wr),g=box(rt),y=n.b-h*.9,A={x:n.r-w*.02,y:y},Z={x:g.r-w*.02,y:y};
 tick.style.opacity=1;if(H.badge)badge.classList.add('out');
 await move(H,A,620,H.badge?46:24,'rotate(-14deg)');if(dead())return;
 await wait(130);tick.classList.add('draw');cat.classList.add('s-x');await wait(470);if(dead())return;
 tick.classList.remove('draw');await wait(120);tick.classList.add('dash');cat.classList.add('s-w');
 await move(A,Z,560,0);tick.classList.remove('dash');await wait(120);if(dead())return;
 await move(Z,Z,360,h*.42);cat.classList.add('s-ok');card.animate([{translate:'0 0'},{translate:'0 5px'},{translate:'0 -2px'},{translate:'0 0'}],{duration:240});await wait(480);if(dead())return;
 H=home();await move(Z,H,600,H.badge?60:34,'rotate(12deg)');if(dead())return;
 if(H.badge){tick.style.opacity=0;badge.classList.remove('out')}
}
again.addEventListener('click',play);
addEventListener('resize',function(){if(!run)return;run++;tick.getAnimations().forEach(function(a){a.cancel()});tick.style.opacity=0;badge.classList.remove('out');cat.className='cat';chars.forEach(function(c){c.classList.add('v')});var H=home();if(!H.badge){tick.style.transform=at(H);tick.style.opacity=1}else tick.style.transform=''});
cat.classList.add('play','pre');
var seen=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){seen.disconnect();setTimeout(play,900)}},{threshold:.5});seen.observe(cat);
})();
