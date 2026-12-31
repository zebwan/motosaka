(function(){
var D=document,H=D.documentElement,$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
if(!window.gsap)return;
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
var Q=new URLSearchParams(location.search),calm=matchMedia('(prefers-reduced-motion:reduce)').matches||Q.has('calm'),hov=matchMedia('(hover:hover)').matches;
var clamp=function(a,b,v){return v<a?a:v>b?b:v},mix=function(a,b,t){return a+(b-a)*t},ss=function(a,b,v){v=clamp(0,1,(v-a)/(b-a));return v*v*(3-2*v)};
var BASE=window.BASE||'',W,HH,phone;function size(){W=H.clientWidth;HH=innerHeight;phone=W<768}size();
/* smooth scroll */
var lenis=null;if(!calm&&window.Lenis){lenis=new Lenis({lerp:.11,wheelMultiplier:1});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
var locks=0;function lock(on){locks=Math.max(0,locks+(on?1:-1));H.classList.toggle('locked',locks>0);if(lenis)locks?lenis.stop():lenis.start()}
function goTo(y,d){if(lenis)lenis.scrollTo(y,{duration:d||1.5,force:true,easing:function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}});else scrollTo(0,y)}
if('scrollRestoration' in history&&!location.hash)history.scrollRestoration='manual';

/* ---------- packages: vertical scroll moves the cards sideways ---------- */
var pk=$('#packages'),tr=$('#track'),prog=$('#prog'),pcs=tr?$$('.pc',tr):[],run=0;
function layTrack(){if(!pk)return;run=Math.max(0,tr.scrollWidth-W);pk.style.height=Math.round(run*(phone?1.15:1)+$('.pin').offsetHeight)+'px'}
function track(){if(!pk)return;var r=pk.getBoundingClientRect(),len=r.height-$('.pin').offsetHeight,p=clamp(0,1,-r.top/Math.max(1,len));tr.style.transform='translate3d('+(-p*run).toFixed(1)+'px,0,0)';prog.style.transform='scaleX('+p.toFixed(4)+')';
  if(!hov){var on=p>0&&p<1||Math.abs(r.top)<HH*.2;pcs.forEach(function(c){var b=c.getBoundingClientRect(),m=b.left+b.width/2;c.classList.toggle('on',on&&!c.classList.contains('cta')&&Math.abs(m-W/2)<b.width*.36)})}}

/* ---------- reviews: fly through the light rings ---------- */
var fly=$('.fly'),its=$$('.it').map(function(e){return{e:e,k:e.dataset.k,g:+e.dataset.g,s:+(e.dataset.s||0),n:e.dataset.n,l:''}}),keys=[],marks=[],total=0,tk=$$('#ticks b'),now=$('#now'),fh=$('.fh'),flyP=0;
if(fly)(function(){var u=0,pos=0,cam=-1100;keys.push([0,cam]);function to(c){pos+=Math.abs(c-cam)/44;cam=c;keys.push([pos,cam])}function stay(v,d){pos+=v;cam+=d;keys.push([pos,cam])}
  var i=0;while(i<its.length){its[i].z=its[i+1].z=u;to(-u-45);marks.push(pos+18);stay(38,90);u-=1500;its[i+2].z=u;to(-u-160);stay(11,160);u-=900;its[i+3].z=u;to(-u-160);stay(11,160);u-=1500;i+=4}
  total=pos})();
function layFly(){if(!fly)return;var S=phone?W*1.34:Math.min(W*.72,HH*1.02),pw=phone?Math.min(W*.78,HH*.42):Math.min(W*.3,HH*.5);
  its.forEach(function(o,i){if(o.k==='ring'){var r=o.e.firstChild;r.style.width=r.style.height=S+'px'}else if(o.k==='txt')o.e.firstChild.style.width=(phone?W*.84:S*.62)+'px';else{var p=o.e.firstChild;p.style.width=pw+'px';p.style.height=pw*1.25+'px';o.x=o.s*(phone?W*.05:Math.min(W*.2,W/2-pw/2-24));o.y=HH*(i%4===2?-.02:.03)}o.l=''});
  fly.style.height=Math.round(total+100)+'vh'}
function camAt(p){var s=p*total,i=0;while(i<keys.length-2&&keys[i+1][0]<=s)i++;var a=keys[i],b=keys[i+1];return mix(a[1],b[1],clamp(0,1,(s-a[0])/(b[0]-a[0]||1)))}
var lastG=-1;
function flight(force){if(!fly)return;var r=fly.getBoundingClientRect();if(!force&&(r.top>HH*1.2||r.bottom<-HH*.2))return;var p=clamp(0,1,-r.top/(r.height-HH));flyP+=(p-flyP)*(calm||force?1:.16);if(Math.abs(p-flyP)<1e-5)flyP=p;var c=camAt(flyP),g=0;
  its.forEach(function(o){var n=o.z+c,a;if(o.k==='txt'){n*=n<0?1.25:1.6;a=n>420?0:n>120?1-(n-120)/300:n<-1100?0:n<-420?(n+1100)/680:1}else if(o.k==='ring')a=n>720?0:n>360?1-(n-360)/360:n<-1700?0:n<-900?(n+1700)/800:1;else a=n>640?0:n>300?1-(n-300)/340:n<-1250?0:n<-800?(n+1250)/450:1;
    var t='';if(a>0){if(o.k==='photo'){var q=1+Math.max(0,n)/700;t='translate3d('+(o.x*q).toFixed(1)+'px,'+(o.y*q).toFixed(1)+'px,'+n.toFixed(1)+'px)'}else t='translate3d(0,0,'+n.toFixed(1)+'px)'}
    if(o.k==='ring'&&o.z+c>-1000)g=Math.max(g,o.g);var s=a.toFixed(3)+t;if(s!==o.l){o.l=s;o.e.style.opacity=a.toFixed(3);o.e.style.visibility=a>0?'visible':'hidden';if(t)o.e.style.transform=t}});
  if(g!==lastG){lastG=g;now.textContent='Review by '+its.filter(function(o){return o.k==='txt'})[g].n}
  var s=flyP*total;tk.forEach(function(b,i){var a=marks[i],z=i+1<marks.length?marks[i+1]:total;b.style.transform='scaleX('+clamp(0,1,(s-a+18)/(z-a)).toFixed(3)+')'});fh.style.opacity=(1-(phone?ss(.001,.012,flyP):ss(.015,.05,flyP))).toFixed(3)}
function flyTo(d){var r=fly.getBoundingClientRect(),top=r.top+scrollY,len=r.height-HH,s=clamp(0,1,-r.top/len)*total,t;if(d>0)t=marks.filter(function(m){return m>s+4})[0];else t=marks.filter(function(m){return m<s-4}).pop();if(t==null)t=d>0?total:0;goTo(top+t/total*len,1.6)}
if(fly)$('#fn').onclick=function(){flyTo(1)};if(fly)$('#fp').onclick=function(){flyTo(-1)};

/* ---------- the travelling motorcycle ---------- */
var N=52,rd=$('#rider'),rc=$('canvas',rd),rx=rc.getContext('2d'),pic=[],shown=-1,want=0,flip=0,rw=0,rh=0,loading=false;
function near(i){for(var d=0;d<N;d++){if(pic[i-d])return i-d;if(pic[i+d])return i+d}return-1}
function draw(force){var i=near(want);if(i<0)return;var k=i*2+flip;if(k===shown&&!force)return;shown=k;var b=pic[i];if(rc.width!==b.width){rc.width=b.width;rc.height=b.height}rx.setTransform(1,0,0,1,0,0);rx.clearRect(0,0,rc.width,rc.height);if(flip){rx.translate(rc.width,0);rx.scale(-1,1)}rx.drawImage(b,0,0)}
function loadBike(){if(loading)return;loading=true;var pre=W<768?'m':'d',o=[],st;for(st=16;st>=1;st/=2)for(var i=0;i<N;i+=st)if(o.indexOf(i)<0)o.push(i);o.push(N-1);var at=0;function next(){if(at>=o.length)return;var i=o[at++];if(pic[i])return next();fetch(BASE+'assets/bike/'+pre+(i<10?'0':'')+i+'.webp').then(function(r){return r.blob()}).then(function(b){return createImageBitmap(b)}).then(function(m){pic[i]=m;draw(true);next()}).catch(next)}for(var q=0;q<5;q++)next()}
/* phones: the bike and the service text hold still together and the services swap in place, so no text goes behind the bike */
var stk=false,sp=0,tlh=0;function laySv(){if(!sv)return;stk=phone&&!calm;sv.classList.toggle('stk',stk);if(stk)tlh=stage.offsetHeight+$('.tl').offsetHeight}
function svP(){var len=parseFloat(getComputedStyle(sv,'::after').height)||1,r=sv.getBoundingClientRect();return clamp(0,1,1-(r.bottom-parseFloat(getComputedStyle(sv).paddingBottom)-$('.top').offsetHeight-tlh)/len)}
var slot=$('#slot'),stage=$('#stage'),sv=$('.sv'),poster=$('#poster'),nx=$('.nxt'),B={x:0,y:0,a:-1,w:0,ph:'',vx:0};
function rider(dt){var ph='',x,y,a,w,r=slot&&slot.getBoundingClientRect(),q,p;
  if(slot&&r.top<HH*1.05&&r.bottom>-HH*.1){ph='m';p=clamp(0,1,(HH*1.02-r.top)/(HH*1.02+r.height));w=phone?W*1.5:Math.min(W*.62,r.height*1.5);y=r.top+r.height*.52;var c=W*(phone?.5:.5);x=p<.46?mix(W+w*.55,c,1-Math.pow(1-p/.46,2.2)):p<.6?c-(p-.46)*w*.12:mix(c-.0168*w,-w*.62,Math.pow((p-.6)/.4,1.7));a=p<.5?mix(-1,-.34,ss(.16,.5,p)):mix(-.34,-1,ss(.56,.86,p));if(calm){x=c;a=-.5}}
  else{r=sv&&sv.getBoundingClientRect();if(sv&&r.top<HH&&r.bottom>0){ph='s';q=stage.getBoundingClientRect();p=clamp(0,1,(HH*.22-r.top)/(r.height-HH*.78));
      if(phone){w=Math.min(W*mix(1.52,1.08,ss(.1,1,Math.abs(B.a))),q.height*1.6);x=W/2;y=q.top+q.height*.5}else{w=q.width*mix(1.34,1.06,ss(.1,1,Math.abs(B.a)));x=q.left+q.width*.5;var h=w*.614;y=clamp(r.top+h*.5+40,r.bottom-h*.5-60,HH*.52)}
      if(stk)p=sp;a=mix(-.98,.98,p);if(calm)a=-.5}
    else{r=poster&&poster.getBoundingClientRect();if(poster&&r.top<HH&&r.bottom>-HH*.3){ph='f';p=clamp(0,1,(HH*.9-r.top)/(HH*.9+r.height*.75));w=nx?(phone?W*.86:Math.min(W*.4,HH*.72)):phone?W*1.2:Math.min(W*.6,HH*1.05);x=mix(-w*.6,W+w*.6,p);y=r.top+r.height*(nx?.62:.52);a=1-.24*Math.sin(p*Math.PI);if(calm)ph=''}}}
  if(!ph){if(B.ph){rd.style.visibility='hidden';B.ph=''}return}
  if(!loading)loadBike();
  if(ph!==B.ph){B.x=x;B.a=a;B.ph=ph;rd.style.visibility='visible';H.classList.toggle('riderlight',ph==='f')}
  var k=calm?1:1-Math.exp(-dt*9),ox=B.x;B.x+=(x-B.x)*k;B.a+=(a-B.a)*k;B.vx=(B.x-ox)/Math.max(dt,.001);
  if(Math.abs(w-B.w)>.5){B.w=w;rd.style.width=w.toFixed(1)+'px'}rw=w;rh=w*.6143;
  want=Math.round((1-Math.abs(B.a))*(N-1));flip=B.a<0?1:0;draw();
  var rot=clamp(-2.2,2.2,B.vx/W*.9);rd.style.transform='translate3d('+(B.x-w/2).toFixed(1)+'px,'+(y-rh/2).toFixed(1)+'px,0) rotate('+(phone?0:rot).toFixed(2)+'deg)';B.y=y;
  if(ph!=='s'&&!calm)puff(dt)}
/* steam behind the wheels */
var sm=$('#smoke'),sx=sm.getContext('2d'),K=.4,ps=[],acc=0,puffs={};
function sprite(c){var s=D.createElement('canvas');s.width=s.height=128;var x=s.getContext('2d'),sd=7,rn=function(){return(sd=sd*16807%2147483647)/2147483647};for(var i=0;i<34;i++){var a=rn()*6.283,d=Math.pow(rn(),.7)*34,X=64+Math.cos(a)*d,Y=64+Math.sin(a)*d,R=12+rn()*20,g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'rgba('+c+',.17)');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(0,0,128,128)}return s}
puffs.m=sprite('236,238,242');puffs.f=sprite('150,153,160');puffs.w=sprite('176,186,198');
function laySmoke(){sm.width=Math.ceil(W*K);sm.height=Math.ceil(HH*K)}
function puff(dt){var v=Math.abs(B.vx);if(v<W*.05||pic.length<1)return;acc+=Math.min(46,v/W*70)*dt;var dir=B.a<0?1:-1;while(acc>1&&ps.length<(phone?46:80)){acc--;ps.push({x:B.x+dir*rw*(.26+Math.random()*.16),y:B.y+rh*(.36+Math.random()*.07),vx:dir*(20+Math.random()*50),vy:-(8+Math.random()*30),l:1,s:rw*(.07+Math.random()*.05),g:rw*(.24+Math.random()*.16),r:Math.random()*6.28,k:B.ph})}acc=Math.min(acc,3)}
var smOn=false,ly=scrollY;
function steam(dt){var dy=scrollY-ly;ly=scrollY;if(!ps.length){if(smOn){sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,sm.width,sm.height);smOn=false}return}smOn=true;sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,sm.width,sm.height);
  ps=ps.filter(function(p){p.l-=dt/2.1;p.x+=p.vx*dt;p.y+=p.vy*dt-dy;p.vx*=1-.7*dt;p.r+=dt*.25;if(p.l<=0||p.y<-300)return false;var t=1-p.l,s=mix(p.s,p.g,1-Math.pow(1-t,2.2));sx.globalAlpha=Math.min(1,t/.06)*Math.pow(p.l,1.4)*.8;sx.setTransform(K*Math.cos(p.r),K*Math.sin(p.r),-K*Math.sin(p.r),K*Math.cos(p.r),p.x*K,p.y*K);sx.drawImage(puffs[nx?'m':p.k]||puffs.m,-s,-s,s*2,s*2);return true});sx.globalAlpha=1}

/* ---------- light touches that follow the scroll ---------- */
var mts=$$('#mani,.lit').map(function(e){return{e:e,w:$$('.w',e)}}),frame=$('#frame'),fr=$('.fr'),ftt=$('#ftt'),nb=$$('#nums b'),counted=false,tis=$$('.ti'),top_=$('#top'),dash=$('#dash'),mbar=$('#mbar'),dl=$('#dl'),dn=$('#dn'),secs=$$('main>section'),lights=$$('.light'),foot=$('.foot'),hero=$('#hero'),snav=$('#snav'),name='';
function cnt(){nb.forEach(function(b){var o={v:0},to=+b.dataset.to,d=+b.dataset.dec;gsap.to(o,{v:to,duration:1.7,ease:'power3.out',onUpdate:function(){b.textContent=b.dataset.a+o.v.toFixed(d)+b.dataset.z}})})}
function light(){var r,p;mts.forEach(function(q){r=q.e.getBoundingClientRect();if(r.top>=HH*1.1||r.bottom<=-HH*.3)return;p=(HH*.82-r.top)/(HH*.42+r.height*.7);q.w.forEach(function(w,i){w.style.opacity=calm?1:mix(.16,1,ss(0,1,p*(q.w.length+3)-i)).toFixed(3)})});
  r=fr&&fr.getBoundingClientRect();if(fr&&r.top<HH*1.1&&r.bottom>-10){p=calm?1:ss(0,1,1-clamp(0,1,(r.top)/(HH*.85)));frame.style.clipPath=p>=1?'none':'inset('+(16*(1-p)).toFixed(2)+'% '+((phone?8:15)*(1-p)).toFixed(2)+'% round 6px)';ftt.style.transform='translateY('+mix(phone?-86:-50,phone?-94:-74,p).toFixed(1)+'%) scale('+mix(phone?1:1.12,phone?1:.86,p).toFixed(3)+')';if(!counted&&r.top<HH*.16){counted=true;if(!calm)cnt()}if(counted&&r.top>HH)counted=false}
  if(stk){r=sv.getBoundingClientRect();if(r.top<HH&&r.bottom>0){sp=svP();var cur=Math.min(tis.length-1,Math.floor(sp*tis.length));tis.forEach(function(t,i){t.classList.toggle('on',i===cur);t.classList.toggle('was',i<cur)});sv.style.setProperty('--p',sp.toFixed(4))}}
  else if(sv)tis.forEach(function(t){var b=t.getBoundingClientRect(),m=phone?HH*.74:HH*.56;t.classList.toggle('on',calm||(b.top<m&&b.bottom>(phone?HH*.5:HH*.3)))});
  var on=lights.some(function(s){var b=s.getBoundingClientRect();return b.top<44&&b.bottom>44});top_.classList.toggle('onl',on&&!phone&&!(snav&&W>=1000&&snav.getBoundingClientRect().top<HH*.05));
  var y=scrollY,max=H.scrollHeight-HH,fb=foot.getBoundingClientRect().top,show=y>HH*.7;dash.classList.toggle('off',!show||fb<HH*.35);mbar.classList.toggle('on',show&&fb>HH*.6&&!H.classList.contains('locked')&&!window.__wash);dl.style.transform='scaleX('+(y/Math.max(1,max)).toFixed(4)+')';
  var n='';secs.forEach(function(s){if(s.getBoundingClientRect().top<HH*.5)n=s.dataset.n||''});if(n!==name){name=n;gsap.killTweensOf(dn);gsap.to(dn,{opacity:0,y:-6,duration:.15,onComplete:function(){dn.textContent=n;gsap.fromTo(dn,{y:6},{opacity:1,y:0,duration:.35})}})}}
gsap.to('#h1',{yPercent:-16,opacity:0,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'75% top',scrub:true}});
gsap.to('#media',{scale:1.09,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
if(hov&&!calm){var qx=gsap.quickTo('#media','x',{duration:1.2,ease:'power3'}),qy=gsap.quickTo('#media','y',{duration:1.2,ease:'power3'}),hx=gsap.quickTo('#h1','x',{duration:1.2,ease:'power3'});hero.addEventListener('mousemove',function(e){qx((e.clientX/W-.5)*-26);qy((e.clientY/HH-.5)*-16);hx((e.clientX/W-.5)*12)})}
if(!calm){$$('.ph h2,.sv h2,.hd h2,.foot h2,.go .gt,.ff h3,.fh h2,.bh h2,.kt h2,.vt h2,.fqg h2,.spt h2,.cta2 h2').forEach(function(t){gsap.from(t,{yPercent:38,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:t,start:'top 90%'}})});if($('#panels'))gsap.from('.pn',{yPercent:14,opacity:0,stagger:.1,duration:1,ease:'expo.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'#panels',start:'top 86%'}});gsap.from('.big',{yPercent:30,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.big',start:'top 98%'}})}
if($('#proc'))ScrollTrigger.create({trigger:'#proc',start:'top 82%',once:true,onEnter:function(){gsap.to('#proc .bar',{scaleX:1,scaleY:1,duration:calm?0:1.5,ease:'power2.inOut'});$$('#proc li').forEach(function(l,i){gsap.delayedCall(calm?0:.1+i*.42,function(){l.classList.add('on')})})}});
var route=$('.route'),nds=$$('.nd');gsap.to(route,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:foot,start:'top 75%',end:'bottom bottom',scrub:calm?true:.6,onUpdate:function(s){nds.forEach(function(n,i){n.classList.toggle('on',s.progress>i/nds.length*.96+.01)})}}});
/* review rows: two rows drift in opposite directions and follow the scroll; they stop under the pointer or a finger */
var rws=$$('.rw').map(function(e,i){var u=$('ul',e);if(!calm){[].slice.call(u.children).forEach(function(l){var c=l.cloneNode(true);c.setAttribute('aria-hidden','true');u.appendChild(c)})}var o={e:e,u:u,d:i?1:-1,x:0,h:1,v:1,held:false,drag:0};
  if(hov){e.addEventListener('mouseenter',function(){o.held=true});e.addEventListener('mouseleave',function(){o.held=false})}
  var px=null;e.addEventListener('pointerdown',function(v){px=v.clientX;o.held=true});addEventListener('pointermove',function(v){if(px===null)return;o.x+=v.clientX-px;px=v.clientX});['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(v){if(px===null)return;px=null;o.held=hov&&e.matches(':hover')})});return o});
function layRows(){rws.forEach(function(o){o.h=o.u.scrollWidth/2||1;if(o.d>0&&o.x===0)o.x=-o.h})}
function rowsRun(dt){if(calm||!rws.length)return;var r=rws[0].e.parentNode.getBoundingClientRect();if(r.top>HH||r.bottom<0)return;var v=lenis?Math.abs(lenis.velocity||0):0;rws.forEach(function(o){o.v+=((o.held?0:1)-o.v)*Math.min(1,dt*6);o.x+=o.d*(38+v*9)*o.v*dt;if(o.x<=-o.h)o.x+=o.h;if(o.x>0)o.x-=o.h;o.u.style.transform='translate3d('+o.x.toFixed(1)+'px,0,0)'})}
/* care kit: a little mist leaves the nozzle, and the bottle leans with the scroll */
var kt=$('.kit'),kc=kt&&$('canvas',kt),kx=kc&&kc.getContext('2d'),kb=kt&&$('.kp img',kt),mist=[],kacc=0;
function layKit(){if(!kt)return;kc.width=Math.ceil(kc.offsetWidth*.6);kc.height=Math.ceil(kc.offsetHeight*.6)}
function kitRun(dt){if(!kt||calm)return;var r=kt.getBoundingClientRect();if(r.top>HH||r.bottom<0){mist.length=0;return}var p=clamp(0,1,(HH-r.top)/(HH+r.height));kb.style.transform='translate3d(0,'+mix(40,-40,p).toFixed(1)+'px,0) rotate('+mix(-9,3,ss(0,1,p)).toFixed(2)+'deg)';
  var cr=kc.getBoundingClientRect(),b=kb.getBoundingClientRect(),X=(b.left-cr.left+b.width*.33)*.6,Y=(b.top-cr.top+b.height*.062)*.6;kacc+=dt;var beat=(performance.now()/1000)%2.6<.55;if(p>.2&&p<.85&&beat)while(kacc>.022){kacc-=.022;mist.push({x:X,y:Y,vx:-(190+Math.random()*150),vy:-30+Math.random()*52,l:1,r:Math.random()*6.3})}else kacc=0;
  kx.setTransform(1,0,0,1,0,0);kx.clearRect(0,0,kc.width,kc.height);mist=mist.filter(function(m){m.l-=dt/1.25;m.x+=m.vx*dt;m.y+=m.vy*dt;m.vx*=1-1.9*dt;m.vy+=9*dt;if(m.l<=0)return false;var S=5+(1-m.l)*62;kx.globalAlpha=Math.pow(m.l,1.5)*.6;kx.setTransform(Math.cos(m.r),Math.sin(m.r),-Math.sin(m.r),Math.cos(m.r),m.x,m.y);kx.drawImage(puffs.w,-S,-S,S*2,S*2);return true});kx.globalAlpha=1}
function fitPoster(){if(!poster||nx)return;$$('.pl span',poster).forEach(function(s){s.style.fontSize='100px';var w=s.getBoundingClientRect().width;s.style.fontSize=(100*poster.clientWidth/w*.992).toFixed(2)+'px'})}

/* ---------- films play only while on screen ---------- */
var hv=$('#hv'),save=navigator.connection&&navigator.connection.saveData;function play(v){var p=v.play();if(p&&p.catch)p.catch(function(){})}
function heroFilm(){if(calm||save)return;hv.src=phone?hv.dataset.m:hv.dataset.d;hv.addEventListener('playing',function(){hv.classList.add('on')},{once:true});play(hv);new IntersectionObserver(function(e){e[0].isIntersecting?play(hv):hv.pause()}).observe(hero)}
var reels=$$('.reel'),ri=0,rt=null;function reelStep(){var a=reels[ri];ri=(ri+1)%reels.length;reels.forEach(function(r){r.classList.remove('pv')});a.classList.remove('on');a.classList.add('pv');reels[ri].classList.add('on');play($('video',reels[ri]));setTimeout(function(){if(phone&&!a.classList.contains('on'))$('video',a).pause()},1200)}
if(fr)reels[0].classList.add('on');
if(fr)new IntersectionObserver(function(e){var on=e[0].isIntersecting;reels.forEach(function(r,i){var v=$('video',r);if(on&&!v.src&&!calm&&!save)v.src=v.dataset.src;if(on&&!calm&&!save&&(!phone||i===ri))play(v);else v.pause()});clearInterval(rt);if(on&&!calm&&!save)rt=setInterval(function(){if(phone)reelStep()},3800)},{rootMargin:'30% 0px'}).observe(fr);
[slot,sv,nx].forEach(function(t){if(t)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){loadBike();o.disconnect()}},{rootMargin:'90% 0px'}).observe(t)});
/* small films: the picture shows first, the film fades in over it while it is on screen */
if(!calm&&!save&&window.IntersectionObserver){var avo=new IntersectionObserver(function(l){l.forEach(function(e){var v=$('video',e.target);if(e.isIntersecting){if(!v.src){v.src=v.dataset.src;v.addEventListener('playing',function(){v.classList.add('on')},{once:true})}play(v)}else if(v.src)v.pause()})},{rootMargin:'8% 0px'});$$('.av').forEach(function(a){avo.observe(a)})}
if(rws.length)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){$$('.rw img').forEach(function(i){i.loading='eager'});o.disconnect()}},{rootMargin:'100% 0px'}).observe($('.rws'));
/* the map loads when it is close */
$$('iframe[data-src]').forEach(function(f){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){f.addEventListener('load',function(){f.classList.add('on')});f.src=f.dataset.src;o.disconnect()}},{rootMargin:'70% 0px'}).observe(f)});

/* the package photos wait off to the side, so fetch them before the section arrives */
if(pk)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){$$('#track img').forEach(function(i){i.loading='eager'});o.disconnect()}},{rootMargin:'250% 0px'}).observe(pk);

/* ---------- FAQ panels ---------- */
var pw=$('#panels'),pns=$$('.pn'),wideP=function(){return W>=1000};
function qw(){if(!pw)return;pw.style.setProperty('--qw',Math.floor((pw.clientWidth-36)*3.4/6.4-48)+'px')}
function panel(i,keep){pns.forEach(function(p,j){var on=j===i&&(wideP()||keep||!p.classList.contains('on'));p.classList.toggle('on',on);$('.pb',p).setAttribute('aria-expanded',on);$('.qa',p).inert=!on})}
var ht;pns.forEach(function(p,i){$('.pb',p).addEventListener('click',function(){panel(i)});if(hov){p.addEventListener('mouseenter',function(){clearTimeout(ht);if(wideP())ht=setTimeout(function(){panel(i,true)},140)});p.addEventListener('mouseleave',function(){clearTimeout(ht)})}
  qa(p)});
function qa(p){$$('.q',p).forEach(function(q){$('button',q).addEventListener('click',function(){var open=!q.classList.contains('on');$$('.q',p).forEach(function(z){var o=z===q&&open;z.classList.toggle('on',o);$('button',z).setAttribute('aria-expanded',o);$('.a',z).inert=!o})})})}
$$('.ql').forEach(function(l){qa(l);l.addEventListener('transitionend',function(e){if(/grid/.test(e.propertyName))later()})});
if(pw)pw.addEventListener('transitionend',function(e){if(/grid|flex/.test(e.propertyName))later()});

/* ---------- menu ---------- */
var menu=$('#menu'),bg=$('.burger'),mOpen=false,mtl;
function setMenu(o){if(o===mOpen)return;mOpen=o;H.classList.toggle('mo',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close the menu':'Open the menu');menu.inert=!o;menu.setAttribute('aria-hidden',!o);lock(o);mtl&&mtl.kill();mtl=gsap.timeline();var q=calm?0:1;
  if(o)mtl.set(menu,{visibility:'visible'}).fromTo(menu,{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0%)',duration:.8*q,ease:'expo.inOut'}).fromTo('.menu nav span',{yPercent:110},{yPercent:0,duration:.8*q,stagger:.05*q,ease:'expo.out',clearProps:'transform'},'-=.3').fromTo('.menu aside',{opacity:0,y:16},{opacity:1,y:0,duration:.5*q},'<.2');
  else mtl.to(menu,{clipPath:'inset(0 0 0 100%)',duration:.6*q,ease:'expo.inOut'}).set(menu,{visibility:'hidden'})}
bg.addEventListener('click',function(){setMenu(!mOpen)});
D.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1),t=D.getElementById(id);if(!t)return;e.preventDefault();var was=mOpen;setMenu(false);setTimeout(function(){var y=id==='hero'?0:t.getBoundingClientRect().top+scrollY-(id==='book-steps'?120:0);if(id==='work')y+=HH*.02;goTo(y,1.7)},was?260:0)});

/* ---------- booking ---------- */
var bk=$('#bk'),form=$('form',bk),page=$('#write form'),bOpen=false,last,bt;
function pick(f,k){if(k&&PK[k])f.querySelector('[value="'+k+'"]').checked=true}
function book(k){if(bOpen)return;if(page){setMenu(false);pick(page,k);var w=$('#write .wg').getBoundingClientRect().top+scrollY-(phone?90:130);return goTo(w,1.4)}last=D.activeElement;setMenu(false);bOpen=true;pick(form,k);clearTimeout(bt);bk.style.visibility='visible';bk.inert=false;bk.setAttribute('aria-hidden','false');$('.bs').scrollTop=0;lock(true);void bk.offsetWidth;bk.classList.add('on');history.pushState({book:1},'');setTimeout(function(){$('.bx').focus({preventScroll:true})},60)}
function shut(pop){if(!bOpen)return;bOpen=false;if(!pop&&history.state&&history.state.book)history.back();bk.classList.remove('on');bk.inert=true;bk.setAttribute('aria-hidden','true');lock(false);bt=setTimeout(function(){bk.style.visibility='hidden'},calm?0:760);last&&last.focus&&last.focus({preventScroll:true})}
$$('[data-book]').forEach(function(b){b.addEventListener('click',function(){book(b.dataset.book)})});$('.bx').onclick=$('.bkc').onclick=function(){shut()};addEventListener('popstate',function(){shut(true)});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(bOpen)shut();else setMenu(false)}if(e.key==='Tab'&&bOpen){var f=$$('button,input,a',$('.bs')).filter(function(x){return x.offsetParent}),a=f[0],z=f[f.length-1];if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}});
var td=new Date(),iso=td.getFullYear()+'-'+('0'+(td.getMonth()+1)).slice(-2)+'-'+('0'+td.getDate()).slice(-2),DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function sayDate(v){if(!v)return'Please suggest a date';var a=v.split('-'),d=new Date(+a[0],a[1]-1,+a[2]);return DAY[d.getDay()]+', '+d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()}
function sayTime(v){if(!v)return'Any time';var a=v.split(':'),h=+a[0];return(h%12||12)+':'+a[1]+(h<12?' am':' pm')}
/* the message follows the studio's own order: date, time, name, service, motorcycle */
$$('.bkf').forEach(function(form){var v=form.elements,err=$('.err',form);v.date.min=iso;form.addEventListener('submit',function(e){e.preventDefault();var n=v.name.value.trim(),b=v.bike.value.trim();if(!n||!b){err.textContent=NEED;(n?v.bike:v.name).focus();if(!calm)gsap.fromTo(err,{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.4)'});return}err.textContent='';var p=PK[v.package.value];
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(['Hi Motosaka, I would like to book a detailing appointment.','','Date: '+sayDate(v.date.value),'Time: '+sayTime(v.time.value),'Name: '+n,'Service: '+(p?p.n+' ('+p.p+')':'Not sure yet, please advise'),'Motorcycle: '+b].join('\n')),'_blank','noopener')})});

/* pointer */
if(hov&&!calm){var cu=$('#cur'),cx=0,cy=0,tx=-50,ty=-50;addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;cu.classList.toggle('h',!!e.target.closest('a,button,label'))},{passive:true});gsap.ticker.add(function(){cx+=(tx-cx)*.3;cy+=(ty-cy)*.3;cu.style.transform='translate3d('+(cx+14)+'px,'+(cy+14)+'px,0)'})}

/* ---------- run ---------- */
var lt;function later(){clearTimeout(lt);lt=setTimeout(function(){ScrollTrigger.refresh()},180)}
function layout(){size();laySv();layTrack();layFly();laySmoke();fitPoster();qw();layRows();layKit();flight(true);ScrollTrigger.refresh()}
var ow=W,oh=HH;addEventListener('resize',function(){var w=H.clientWidth;if(w===ow&&Math.abs(innerHeight-oh)<130){HH=innerHeight;return}ow=w;oh=innerHeight;clearTimeout(lt);lt=setTimeout(layout,160)});
var pt=performance.now();gsap.ticker.add(function(){var t=performance.now(),dt=Math.min(.05,(t-pt)/1000);pt=t;track();flight();light();rider(dt);steam(dt);rowsRun(dt);kitRun(dt)});
layout();(D.fonts?D.fonts.ready:Promise.resolve()).then(layout);addEventListener('load',layout);

heroFilm();
if(location.hash&&D.getElementById(location.hash.slice(1)))addEventListener('load',function(){setTimeout(function(){scrollTo(0,D.getElementById(location.hash.slice(1)).getBoundingClientRect().top+scrollY)},120)});
window.__done=1;window.MS={$:$,$$:$$,calm:calm,hov:hov,clamp:clamp,mix:mix,ss:ss,goTo:goTo,lock:lock,later:later,get lenis(){return lenis},get phone(){return phone},play:play,save:save};
window.__v5={book:book,shut:shut,setMenu:setMenu,B:B,panel:panel,pic:pic,flyTo:flyTo};
})();
