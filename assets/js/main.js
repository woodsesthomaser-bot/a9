(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function pad(n){return ('0'+n).slice(-2);}
var last='';function tick(){var d=new Date(),h=d.getHours(),m=d.getMinutes(),s=d.getSeconds(),ms=d.getMilliseconds();var sa=s<58?(s+ms/1000)*(360/58):0;
 var hh=$('tb-hh'),mm=$('tb-mm'),ss=$('tb-ss');if(hh){hh.setAttribute('transform','rotate('+((h%12)*30+m/2)+' 150 150)');mm.setAttribute('transform','rotate('+(m*6)+' 150 150)');ss.setAttribute('transform','rotate('+sa+' 150 150)');}
 var t=pad(h)+':'+pad(m);if(t!==last&&$('tb-now')){var is=$('tb-now').querySelectorAll('i');t.split('').forEach(function(c,i){if(is[i]&&is[i].textContent!==c){is[i].classList.remove('fl');void is[i].offsetWidth;is[i].classList.add('fl');is[i].textContent=c;}});last=t;}}
tick();setInterval(tick,100);
var T=1;var SPEC=[[-0.5,0.5,'Quartz watches usually stay within about half a second a day.'],[-10,15,'Typical automatic movements run within about minus 10 to plus 15 seconds a day.'],[-15,20,'Hand wound movements typically run within about minus 15 to plus 20 seconds a day.'],[-4,6,'Chronometer grade movements are held to about minus 4 to plus 6 seconds a day.']];
function arc(a,b){function p(v){var an=Math.PI*(1-(Math.max(-30,Math.min(30,v))+30)/60);return [150+120*Math.cos(an),160-120*Math.sin(an)];}var s=p(a),e=p(b);return 'M'+s[0].toFixed(1)+' '+s[1].toFixed(1)+'A120 120 0 0 1 '+e[0].toFixed(1)+' '+e[1].toFixed(1);}
function ac(){var d=+$('ac-d').value,s=+$('ac-s').value;$('ac-dv').textContent=d;$('ac-sv').textContent=(s>0?'+':s<0?'−':'')+Math.abs(s);var r=s/d,sp=SPEC[T],ok=r>=sp[0]&&r<=sp[1];$('ac-r').textContent=(r>0?'+':r<0?'−':'')+Math.abs(r).toFixed(1)+' s/day';
 $('ac-n').style.transform='rotate('+(Math.max(-30,Math.min(30,r))*3)+'deg)';$('ac-ok').setAttribute('d',arc(sp[0],sp[1]));$('ac-x').textContent=ok?'Within the typical range for this movement.':(r>sp[1]?'Running faster than typical. Check for magnetism or ask a watchmaker to regulate it.':'Running slower than typical. Check the power reserve or ask a watchmaker to regulate it.');
 $('ac-l').innerHTML=[['Per week',(r*7>0?'+':'')+(r*7).toFixed(0)+' s'],['Per month',(r*30>0?'+':'')+(r*30/60).toFixed(1)+' min'],['Typical range',sp[0]+' to +'+sp[1]+' s/day'],['Tip',T===0?'Check the battery if it starts losing time':'Try resting it crown up overnight to adjust the rate']].map(function(x){return '<li><span>'+x[0]+'</span><b>'+x[1]+'</b></li>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('ac-d')){$('ac-d').addEventListener('input',ac);$('ac-s').addEventListener('input',ac);grp('ac-t',function(v){T=+v;},ac);ac();}
function jr(){var v=($('jr-t').value||'09:40').split(':'),dep=(+v[0])*60+(+v[1]),h=+$('jr-h').value,m=+$('jr-m').value,z=+$('jr-z').value*15;$('jr-hv').textContent=h;$('jr-mv').textContent=m;$('jr-zv').textContent=(z<0?'−':'+')+Math.floor(Math.abs(z)/60)+':'+pad(Math.abs(z)%60);
 var arr=dep+h*60+m+z,day=Math.floor(arr/1440),a=((arr%1440)+1440)%1440;$('jr-d').textContent=pad(Math.floor(dep/60))+':'+pad(dep%60);$('jr-a').textContent=pad(Math.floor(a/60))+':'+pad(a%60);
 $('jr-n').textContent=day===0?'Same day arrival':day===1?'Arrives the next day (+1)':day>1?'Arrives '+day+' days later (+'+day+')':'Arrives the previous day ('+day+')';
 var home=(dep+h*60+m)%1440;$('jr-l').innerHTML=[['Journey time',h+' h '+m+' min'],['Clock change',(z<0?'−':'+')+Math.floor(Math.abs(z)/60)+' h '+pad(Math.abs(z)%60)+' min'],['Time at home on arrival',pad(Math.floor(home/60))+':'+pad(home%60)],['Tip',Math.abs(z)>=300?'Set your watch to destination time as you depart to adjust sooner':'A small change, easy to adjust to']].map(function(x){return '<li><span>'+x[0]+'</span><b>'+x[1]+'</b></li>';}).join('');}
if($('jr-t')){['jr-t','jr-h','jr-m','jr-z'].forEach(function(i){$(i).addEventListener('input',jr);$(i).addEventListener('change',jr);});jr();}
var rb=$('tb-ring');if(rb)rb.addEventListener('click',function(){var bs=[].slice.call(document.querySelectorAll('#tb-chime i'));var A;try{A=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}[3,1,2,0].forEach(function(b,i){setTimeout(function(){bs[b].classList.remove('ring');void bs[b].offsetWidth;bs[b].classList.add('ring');if(A){var o=A.createOscillator(),g=A.createGain();o.frequency.value=[330,392,440,523][b];o.connect(g);g.connect(A.destination);g.gain.setValueAtTime(.2,A.currentTime);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+1.4);o.start();o.stop(A.currentTime+1.5);}},i*600);});});
})();
