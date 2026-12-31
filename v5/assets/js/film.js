/* Washing film on the homepage: the page scrolls through one long film of a bike being washed, and stops at each service. */
(function(){
var M=window.MS;if(!M||M.calm)return;var $=M.$,$$=M.$$,clamp=function(v){return M.clamp(0,1,v)},H=document.documentElement;
var sec=$('#services'),box=$('.film',sec),cv=$('#vc'),sf=$('.sf',sec),stops=$$('.stop',sec),tabs=$$('.sl button',sec),pins=$$('.spot',sec),J=JSON.parse($('#rl').textContent),sum=0,road=J.road.map(function(r){var o={a:sum,w:r[0],f:r[1],t:r[2],k:r[3]};sum+=r[0];return o});
var small=matchMedia('(max-width:999px)'),V=(document.querySelector('script[src*="film-reader.js"]').src.match(/\?v=\d+/)||[''])[0],cur=-2,pinAt=-2,mid=[],top=0,span=1;
sec.classList.add('run');
var reel=Reel(cv,'assets/film/',V,{upright:function(){return small.matches},onready:function(){box.classList.add('ready')}});
road.forEach(function(o){if(o.k>=0)mid[o.k]=o.k===0?0:o.k===stops.length-1?o.a+o.w*.6:o.a+o.w*.5});
function size(){var h=0;stops.forEach(function(s){h=Math.max(h,s.offsetHeight)});sec.style.setProperty('--th',h+'px');span=Math.max(1,sec.offsetHeight-sf.offsetHeight);reel.size();place()}
/* the labels sit on points of the picture, so they move with it when it is cropped */
function place(){var w=box.clientWidth,h=box.clientHeight,m=small.matches,Wd=m?900:1600,k=Math.max(w/Wd,h/900),ox=(w-Wd*k)*(m?.5:.2),oy=(h-900*k)*.5;
  pins.forEach(function(p){var i=+p.dataset.i,x=+p.dataset.x;if(m)x=(x-J.cx[i])*1920/1080+.5;p.style.left=(ox+x*Wd*k).toFixed(1)+'px';p.style.top=(oy+p.dataset.y*900*k).toFixed(1)+'px';
    var X=ox+x*Wd*k,b=$('b',p),bw=b.offsetWidth+44,side=p.dataset.s||(p.dataset.s=p.classList.contains('pl')?'l':'r'),R=X+bw-(w-10),L=bw-X+10;if(side==='r'?R>0&&L<R:L>0&&R<L)side=side==='r'?'l':'r';
    p.classList.toggle('pl',side==='l');p.classList.toggle('pr',side==='r');b.style.marginLeft=b.style.marginRight='';if(side==='r'&&R>0)b.style.marginLeft=-R+'px';if(side==='l'&&L>0)b.style.marginRight=-L+'px'})}
if(window.ResizeObserver)new ResizeObserver(place).observe(box);
function show(i){if(i===cur)return;var old=stops[cur],now=stops[i],d=i>cur?1:-1;cur=i;
  stops.forEach(function(s,j){s.inert=j!==i});if(i>=0)tabs.forEach(function(t,j){t.parentNode.classList.toggle('on',j===i);j===i?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current')});
  stops.forEach(function(s){if(s!==now&&s.style.visibility!=='hidden')gsap.to(s.querySelectorAll('h3,p,.sb'),{autoAlpha:0,y:-14*d,duration:.28,stagger:.02,ease:'power2.in',overwrite:true,onComplete:function(){if(stops[cur]!==s)s.style.visibility='hidden'}})});
  if(now){now.style.visibility='visible';gsap.fromTo(now.querySelectorAll('h3,p,.sb'),{autoAlpha:0,y:26*d},{autoAlpha:1,y:0,duration:.8,stagger:.06,delay:old?.2:0,ease:'expo.out',overwrite:true})}}
function pin(i){if(i===pinAt)return;pinAt=i;var n=0;pins.forEach(function(p){var on=+p.dataset.i===i;p.style.setProperty('--d',on?(.12*n++)+'s':'0s');p.classList.toggle('on',on)})}
function at(d){var i=0;while(i<road.length-1&&d>=road[i].a+road[i].w)i++;var o=road[i],q=clamp((d-o.a)/o.w),s=o.k;
  if(o.k===-1)s=0;if(o.k===-2){var p=Math.max(0,road[i-1].k);s=small.matches?(q<.5?p:p+1):q<.16?p:q>.76?p+1:-1}
  show(s);pin(o.k>=0?o.k:-1);cv.style.transform=o.k>0&&o.k<stops.length-1?'scale('+(1+.022*Math.sin(Math.PI*q)).toFixed(4)+')':'';
  tabs.forEach(function(t,j){var a=j?mid[j-1]:0,b=mid[j]||1;t.style.setProperty('--q',j===0?1:clamp((d-a)/(b-a)).toFixed(3))});return o.f+(o.t-o.f)*q}
stops.forEach(function(s){s.inert=true;s.style.visibility='hidden'});size();M.later();ScrollTrigger.addEventListener('refresh',size);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);small.addEventListener('change',function(){cur=-2;stops.forEach(function(s){gsap.set(s.querySelectorAll('h3,p,.sb'),{clearProps:'all'});s.style.visibility='hidden'});size()});
new IntersectionObserver(function(e){reel.near(e[0].isIntersecting);if(e[0].isIntersecting)size()},{rootMargin:'160% 0px'}).observe(sec);
gsap.ticker.add(function(){var y=-sec.getBoundingClientRect().top,d=y/span*sum;window.__wash=d>-6&&d<sum+4;if(d<-sum*.25||d>sum*1.25)return;reel.to(at(M.clamp(0,sum-.001,d)),performance.now())});
tabs.forEach(function(b,i){b.addEventListener('click',function(){top=sec.getBoundingClientRect().top+scrollY;var y=top+mid[i]/sum*span;M.goTo(y,Math.min(3.2,1.3+Math.abs(y-scrollY)/innerHeight*.28))})});
window.__reel={get info(){return reel.info},get stop(){return cur},mid:mid,get sum(){return sum},get span(){return span}};
})();
