(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var b=$('.burger'),n=$('nav');
  if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
  $$('.has-sub').forEach(function(li){var bt=$('.caret',li);bt.addEventListener('click',function(e){e.stopPropagation();var o=li.classList.toggle('open');bt.setAttribute('aria-expanded',o)});
    li.addEventListener('keydown',function(e){if(e.key==='Escape'){li.classList.remove('open');bt.setAttribute('aria-expanded','false');bt.focus()}})});
  document.addEventListener('click',function(){$$('.has-sub.open').forEach(function(l){l.classList.remove('open')})});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $$('.rv').forEach(function(el){io.observe(el)});
  // gentle parallax on desk items
  var px=$$('[data-speed]');
  if(px.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!document.documentElement.classList.contains('calm')){
    var t=false,go=function(){t=false;px.forEach(function(el){var y=scrollY*parseFloat(el.dataset.speed);el.style.translate='0 '+y.toFixed(1)+'px'})};
    addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(go)}},{passive:true});
  }
  function esc(t){var d=document.createElement('div');d.textContent=t==null?'':t;return d.innerHTML}
  var box=$('#news');
  if(box&&window.NEWS){
    var lim=parseInt(box.dataset.limit||'99',10),items=window.NEWS.slice(0,lim);
    box.innerHTML=items.length?items.map(function(p,i){
      var href=p.slug&&p.body?'post.html?p='+encodeURIComponent(p.slug):(p.link||''),ext=!(p.slug&&p.body)&&p.link;
      var open=href?'<a class="clip rv" href="'+href+'"'+(ext?' target="_blank" rel="noopener"':'')+' style="--d:'+(i*.08)+'s">':'<div class="clip rv" style="--d:'+(i*.08)+'s">';
      return open+'<div class="d">'+esc(p.date)+'</div><div><h3>'+esc(p.title)+'</h3><p>'+esc(p.text)+'</p></div><div class="ar">'+(href?'→':'')+'</div>'+(href?'</a>':'</div>');
    }).join(''):'<div class="empty"><h3>News is on its way</h3></div>';
    $$('.rv',box).forEach(function(el){io.observe(el)});
  }
  // single news post page
  var post=$('#post');
  if(post&&window.NEWS){
    var slug=new URLSearchParams(location.search).get('p'),p=window.NEWS.filter(function(x){return x.slug===slug})[0];
    if(!p){post.innerHTML='<h1>We couldn\'t find that story.</h1>'}
    else{
      document.title=p.title+" | Heel & Toe Children's Charity";
      post.innerHTML='<div class="d">'+esc(p.date)+'</div><h1>'+esc(p.title)+'</h1>';
      var pb=$('#postbody'),h='';
      if(p.image)h+='<img src="'+esc(p.image)+'" alt="">';
      (p.body||[]).forEach(function(t){h+='<p>'+esc(t)+'</p>'});
      if(p.link)h+='<p style="margin-top:30px"><a class="btn" href="'+esc(p.link)+'" target="_blank" rel="noopener">'+esc(p.linkText||'Read more')+'</a></p>';
      pb.innerHTML=h;
    }
  }
  // appeal progress bar (edit data/appeal.js). Add ?demo to the address to preview it.
  var mt=$('#meter');
  if(mt&&window.APPEAL){
    var A=window.APPEAL,raised=A.raised,demo=/[?&]demo/.test(location.search);
    if(demo&&!raised)raised=Math.round(A.target*.4);
    if(raised>0){
      mt.hidden=false;
      var pct=Math.min(100,raised/A.target*100);
      $('#mtext').textContent='£'+raised.toLocaleString('en-GB')+' raised of £'+A.target.toLocaleString('en-GB');
      var go=function(){$('#fill').style.width=Math.max(pct,4)+'%'};
      if(document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches)go();
      else new IntersectionObserver(function(es,o){if(es[0].isIntersecting){go();o.disconnect()}},{threshold:.4}).observe(mt);
    }
  }
  // pause motion button
  var cb=$('.calm-btn'),root=document.documentElement;
  if(cb){
    var sync=function(){var on=root.classList.contains('calm');cb.setAttribute('aria-pressed',on);cb.setAttribute('aria-label',on?'Play animations':'Pause animations')};
    sync();
    cb.addEventListener('click',function(){var on=root.classList.toggle('calm');try{localStorage.setItem('calm',on?'1':'0')}catch(e){}sync();$$('.steps .s').forEach(function(w){w.classList.add('go')})});
  }
})();

/* hero: footprints walk in and stamp each word of "Heel. Toe. Heel. Toe." into place */
(function(){
  var words=[].slice.call(document.querySelectorAll('.steps .s'));
  if(!words.length)return;
  var show=function(){words.forEach(function(w){w.classList.add('go')})};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||scrollY>150||document.documentElement.classList.contains('calm')){show();return}
  var layer=document.createElement('div');
  layer.setAttribute('aria-hidden','true');
  layer.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden;mix-blend-mode:multiply';
  document.body.appendChild(layer);
  var side=0;
  function print(x,y,rot,color,mirror){
    var f=document.createElement('i');
    f.style.cssText='position:absolute;left:'+(x-17)+'px;top:'+(y-32)+'px;width:34px;height:64px;background:'+color+';-webkit-mask:url(assets/foot.svg) center/contain no-repeat;mask:url(assets/foot.svg) center/contain no-repeat;transform:rotate('+rot+'deg) scaleX('+(mirror?-1:1)+')';
    layer.appendChild(f);
    var a=f.animate([{opacity:0,scale:'1.6'},{opacity:.55,scale:'1',offset:.12},{opacity:.55,offset:.7},{opacity:0}],{duration:3200,easing:'ease-out'});
    a.onfinish=function(){f.remove()};
  }
  function color(w){return getComputedStyle(w).color}
  // each word gets its own pair of feet, alternating in from the left and right edges
  function walk(w,fromRight,wait){
    var r=w.getBoundingClientRect(),vw=innerWidth,y0=r.top+r.height*.55,col=color(w);
    var tx=fromRight?r.right+44:r.left-36,sx=fromRight?vw+60:-60,dir=fromRight?-1:1;
    var SP=Math.max(70,Math.min(118,vw/13)),total=Math.abs(tx-sx),n=Math.max(2,Math.round(total/SP)),i=0,side=fromRight?1:0;
    setTimeout(function step(){
      i++;
      var t=i/n,x=sx+(tx-sx)*t,y=y0+Math.sin(t*Math.PI*2)*16,
          ang=dir>0?0:Math.PI,nx=0,ny=1,off=side?14:-14;
      print(x,y+off*ny,ang*180/Math.PI+90,col,side);side^=1;
      if(i<n){setTimeout(step,105)}else{setTimeout(function(){w.classList.add('go')},120)}
    },wait);
  }
  words.forEach(function(w,k){walk(w,k%2===1,700+k*950)});
  // safety: never leave words hidden
  setTimeout(show,9000);
})();

/* home page slides */
(function(){
  var car=document.getElementById('carousel'),S=window.SLIDES;
  if(!car||!S||!S.length)return;
  var stage=document.getElementById('slstage'),cap=document.getElementById('slcap'),dots=document.getElementById('sldots'),root=document.documentElement;
  function esc(t){var d=document.createElement('div');d.textContent=t==null?'':t;return d.innerHTML}
  stage.innerHTML=S.map(function(x,i){
    var st='<a class="sticker" href="'+esc(x.link)+'"'+(x.external?' target="_blank" rel="noopener"':'')+(i?' tabindex="-1"':'')+'>'+(x.title?'<b>'+esc(x.title)+'</b><em>'+esc(x.text)+'</em>':'<i>'+esc(x.caption)+'</i>')+'<span class="lab">'+esc(x.label)+' \u2192</span></a>';
    if(x.type==='card')return '<div class="sl card '+esc(x.colour||'red')+(i?'':' on')+'"'+(i?' aria-hidden="true"':'')+'><span class="fp f1"></span><span class="fp f2"></span><span class="fp f3"></span>'+st+'</div>';
    return '<div class="sl'+(x.title?' has-title':'')+(i?'':' on')+'"'+(i?' aria-hidden="true"':'')+'><img src="'+esc(x.image)+'" alt="'+esc(x.alt||'')+'" style="object-position:'+esc(x.pos||'50% 50%')+'"'+(i?' loading="lazy"':'')+'>'+st+'</div>';
  }).join('');
  dots.innerHTML=S.map(function(x,i){return '<button type="button" aria-label="Show slide '+(i+1)+' of '+S.length+'"'+(i?'':' aria-current="true"')+'></button>'}).join('');
  var sl=[].slice.call(stage.querySelectorAll('.sl')),bt=[].slice.call(dots.children),cur=0,timer=null,hold=false;
  function show(n){
    cur=(n+S.length)%S.length;
    sl.forEach(function(e,i){var on=i===cur;e.classList.toggle('on',on);[].slice.call(e.querySelectorAll('a')).forEach(function(a){a.tabIndex=on?0:-1});on?e.removeAttribute('aria-hidden'):e.setAttribute('aria-hidden','true')});
    bt.forEach(function(b,i){i===cur?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});
    cap.textContent=S[cur].caption||'';car.classList.toggle('ontitle',!!S[cur].title);
  }
  function calm(){return root.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches}
  function tick(){if(!hold&&!calm()&&!document.hidden)show(cur+1)}
  timer=setInterval(tick,6000);
  bt.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});
  car.addEventListener('mouseenter',function(){hold=true});car.addEventListener('mouseleave',function(){hold=false});
  car.addEventListener('focusin',function(){hold=true});car.addEventListener('focusout',function(){hold=false});
})();
(function(){var h=document.querySelector('header');if(!h)return;function s(){document.documentElement.style.setProperty('--hh',h.offsetHeight+'px')}s();addEventListener('resize',s);addEventListener('load',s)})();

(function(){if(!document.getElementById('carousel'))return;document.documentElement.classList.add('overhero');})();

/* Visit counter (Abacus, no cookies). One count per visit, on the live site only.
   Open any page with ?me on the end to stop your own device being counted. */
(function () {
  if (location.hostname !== 'stevenmalcolm-ux.github.io') return;
  try {
    if (/[?&]me\b/.test(location.search)) localStorage.setItem('ht-nocount', '1');
    if (localStorage.getItem('ht-nocount') || sessionStorage.getItem('ht-counted')) return;
    sessionStorage.setItem('ht-counted', '1');
  } catch (e) {}
  var day = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
  var base = 'https://abacus.jasoncameron.dev/hit/stevenmalcolm-heeltoe/';
  ['total', 'day-' + day].forEach(function (key) {
    fetch(base + key).catch(function () {});
  });
})();
