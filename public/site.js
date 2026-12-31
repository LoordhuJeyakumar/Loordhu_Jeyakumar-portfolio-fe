// Drawings (.cast) and the phone menu. A drawing plays while its .on class is set.
(function(){
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,casts=[].slice.call(document.querySelectorAll('.cast:not(.runner)')),timers=new Map(),seen=new Set();
function on(c){clearTimeout(timers.get(c));if(c.classList.contains('on'))return;if(c.classList.contains('clap'))c.classList.toggle('no',c.dataset.next==='no'),c.dataset.next=c.dataset.next==='no'?'ok':'no';c.classList.add('on')}
function off(c){if(!still)c.classList.remove('on')}
function once(c,ms){on(c);timers.set(c,setTimeout(function(){off(c)},ms||2800))}
function replay(c){off(c);void c.getBoundingClientRect();once(c)}
if(still){casts.forEach(function(c){if(!c.classList.contains('big-t'))on(c)})}
else{
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)seen.add(e.target);else seen.delete(e.target)})});
 var touch=matchMedia('(hover:none)').matches,first=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){first.unobserve(e.target);setTimeout(function(){once(e.target)},350)}})},{threshold:.9,rootMargin:'0px 0px -12% 0px'});
 casts.forEach(function(c){
  var host=c.closest('.row,.years>div,.sv,.printer,.badge,.try,.cs-top')||c;io.observe(c);if(touch)first.observe(c);
  host.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')on(c)});
  host.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')off(c)});
  host.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible'))on(c)});
  host.addEventListener('focusout',function(){off(c)});
  c.addEventListener('click',function(){replay(c)});
 });
 var ev=null;
 addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;if(!ev)requestAnimationFrame(look);ev=e},{passive:true});
 function look(){var x=ev.clientX,y=ev.clientY;ev=null;seen.forEach(function(c){var r=c.getBoundingClientRect(),dx=x-r.left-r.width/2,dy=y-r.top-r.height*.45,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/120)*3;c.style.setProperty('--lx',(dx/d*k).toFixed(2)+'px');c.style.setProperty('--ly',(dy/d*k).toFixed(2)+'px')})}
 var lines=document.getElementById('lines'),puller=document.querySelector('.puller');
 if(lines&&puller)new MutationObserver(function(){once(puller,1300)}).observe(lines,{childList:true});
 var go=document.getElementById('go'),glass=document.querySelector('.lookt');
 if(go&&glass&&!lines)go.addEventListener('click',function(){replay(glass)});
}
// the phone browser's own bar takes the page colour, day and night
var tc=document.querySelector('meta[name=theme-color]'),root=document.documentElement;
function bar(){tc.content=getComputedStyle(root).getPropertyValue('--paper').trim()}
if(tc){bar();new MutationObserver(bar).observe(root,{attributes:true,attributeFilter:['data-night']})}
// a project with no page of its own: a click on its row opens its proof
[].forEach.call(document.querySelectorAll('#work .row'),function(r){
 var c=r.querySelector('.claim');if(!c||r.querySelector('a.main'))return;r.classList.add('opens');
 r.addEventListener('click',function(e){if(!e.target.closest(matchMedia('(hover:none)').matches?'a,button,.cast':'a,button'))c.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}))});
});
var m=document.querySelector('.mn');
if(m){
 m.addEventListener('click',function(e){if(e.target.closest('a'))m.open=false});
 document.addEventListener('click',function(e){if(m.open&&!m.contains(e.target))m.open=false});
 addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus()}});
}
})();
