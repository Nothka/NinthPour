/* Ninth Pour - hero.js
   The film: loading it, driving it from scroll, and the five gates that decide
   whether it runs at all. These three used to be separate blocks but they share
   a dozen pieces of live state, so they stay one component rather than becoming
   three files with a dozen public variables between them. */

(function (NP) {
var reduce = NP.reduce, rng = NP.rng, splitText = NP.splitText, clamp = NP.clamp, smoothstep = NP.smoothstep;

/* ---------- the caption bands, cut into words and characters ----------
   Runs first: everything below reads the pieces this makes. */
Array.prototype.forEach.call(document.querySelectorAll('[data-split]'), function(el){
  var em = el.dataset.em!==undefined ? parseInt(el.dataset.em,10) : null;
  splitText(el, el.dataset.split, em);
});
/* character-level drift on band one reads best as whole-word motion */
Array.prototype.forEach.call(document.querySelectorAll('.e-drift .c'), function(c){
  c.style.removeProperty('--jx'); c.style.removeProperty('--jy'); c.style.removeProperty('--jr');
});

/* ---------- hero image wiring (single source of truth) ---------- */
var HERO = 'assets/hero.webp';      /* frame one: the poster under the film */
var HERO_END = 'assets/hero-end.webp';  /* the arrival: what phones and reduced motion get */
var HAS_FILM = true;                /* the film ships */
var VIDEO_URL = 'assets/hero-scrub.mp4';
var VIDEO_BYTES = 1518722;          /* real byte size, the fallback when Content-Length is missing */
var stage = document.getElementById('stage');
var statichero = document.getElementById('statichero');
var cta = document.querySelector('.cta');
var video = document.getElementById('herovid');
var ring = document.getElementById('ring');
var posterDone = false, blobStarted = false, videoReady = false;

/* --heroimg and --heroend are read back inside css/hero.css and css/cta.css, and a
   relative url() inside a custom property is resolved against the stylesheet that
   uses it, not the document. Once the CSS moved into css/ that turned into
   css/assets/hero.webp and 404'd. Absolute, and it cannot happen again. */
function assetURL(p){ return "url('" + new URL(p, document.baseURI).href + "')"; }

/* the arrival frame: the phone hero and the closing band. Always needed, so always loaded. */
(function loadEnding(){
  var e = new Image();
  e.onload = function(){
    document.documentElement.style.setProperty('--heroend', assetURL(HERO_END));
    if(statichero) statichero.classList.add('has-img');
    if(cta) cta.classList.add('has-img');
  };
  e.onerror = function(){};                   /* page stays complete on its designed gradient */
  e.src = HERO_END;
})();

/* frame one, only on screens that run the film. The poster wins the bandwidth
   race by design: paint it, then fetch the film behind it. */
var posterStarted = false;
function loadPoster(){
  if(posterStarted) return; posterStarted = true;
  var img = new Image();
  function done(ok){
    if(ok){
      document.documentElement.style.setProperty('--heroimg', assetURL(HERO));
      if(stage) stage.classList.add('has-img');
    }
    posterDone = true;
    maybeStartBlob();
  }
  img.onload = function(){ done(true); };
  img.onerror = function(){ done(false); };
  img.src = HERO;
  setTimeout(function(){ if(!posterDone){ posterDone = true; maybeStartBlob(); } }, 4000);
}

var directTried = false;
function failVideo(){
  blobStarted = true;
  if(ring) ring.classList.remove('on');
  /* Blob fetch is the reliable path on the web, but it cannot run from a file:// page,
     which is exactly what happens when someone double-clicks index.html. Try the plain
     src once before giving up: nothing is lost, and the film plays locally. */
  if(!directTried && video && !videoReady){
    directTried = true;
    video.preload = 'auto';
    video.src = VIDEO_URL;
    video.load();
    video.addEventListener('canplay', function(){
      videoReady = true;
      requestSeek(heroProgress() * video.duration);
      if(stage){ stage.classList.remove('video-failed'); stage.classList.add('video-ready'); }
      if(ring) ring.classList.remove('on');
    }, { once:true });
    setTimeout(function(){ if(!videoReady && stage) stage.classList.add('video-failed'); }, 6000);
    return;
  }
  if(stage) stage.classList.add('video-failed');   /* the still carries the section on its own */
}

function maybeStartBlob(){
  if(!HAS_FILM || blobStarted || !posterDone || !scrubOn || !video) return;
  blobStarted = true;
  loadHeroBlob().catch(failVideo);
}

async function loadHeroBlob(){
  var ctrl = new AbortController();
  var watchdog = setTimeout(function(){ ctrl.abort(); }, 20000);
  var res;
  try {
    res = await fetch(VIDEO_URL, { signal: ctrl.signal });
  } catch(e){ clearTimeout(watchdog); throw e; }
  if(!res.ok || !res.body){ clearTimeout(watchdog); throw new Error('no film'); }
  var total = Number(res.headers.get('Content-Length')) || VIDEO_BYTES;
  if(ring && total > 900000) ring.classList.add('on');
  var reader = res.body.getReader();
  var chunks = [], got = 0, lastRing = 0;
  for(;;){
    var r = await reader.read();
    if(r.done) break;
    clearTimeout(watchdog);
    watchdog = setTimeout(function(){ ctrl.abort(); }, 20000);
    chunks.push(r.value);
    got += r.value.length;
    var frac = Math.min(1, got/total);
    var now = performance.now();
    if(ring && (now - lastRing > 100 || frac === 1)){
      lastRing = now;
      ring.style.setProperty('--ld', Math.round(126*(1-frac)));
    }
  }
  clearTimeout(watchdog);
  if(ring) ring.style.setProperty('--ld', 0);
  video.src = URL.createObjectURL(new Blob(chunks, {type:'video/mp4'}));
  video.load();
  video.addEventListener('canplay', function(){
    videoReady = true;
    requestSeek(heroProgress() * video.duration);
    if(stage) stage.classList.add('video-ready');
    if(ring) ring.classList.remove('on');
  }, { once:true });
}

/* seek gating: never write currentTime while a seek is in flight */
var seekBusy = false, pendingTime = null;
function requestSeek(t){
  if(!video || !video.duration) return;
  if(seekBusy){ pendingTime = t; return; }
  seekBusy = true;
  video.currentTime = t;
}
if(video){
  video.addEventListener('seeked', function(){
    seekBusy = false;
    if(pendingTime !== null){ var t = pendingTime; pendingTime = null; requestSeek(t); }
  });
  video.addEventListener('error', function(){    /* the deadlock escape */
    seekBusy = false; pendingTime = null; failVideo();
  });
}

/* ---------- hero drive ---------- */
var hero = document.getElementById('hero');   /* the tall pinned section, not the video */
var still = document.getElementById('still');
var cue = document.getElementById('cue');
var bandEls = Array.prototype.slice.call(document.querySelectorAll('.band'));
var bands = bandEls.map(function(el){
  return {el:el, a:parseFloat(el.dataset.a), b:parseFloat(el.dataset.b),
          ramp: el.dataset.ramp?parseFloat(el.dataset.ramp):null, op:-1, k:-1};
});
function heroProgress(){
  if(!hero) return 0;
  var total = hero.offsetHeight - window.innerHeight;
  if(total<=0) return 0;
  return clamp(-hero.getBoundingClientRect().top/total,0,1);
}
var loadK = 0, loadStart = 0, loadRaf = null;
function loadRamp(now){
  if(!loadStart) loadStart = now;
  loadK = clamp((now-loadStart)/900,0,1);
  render(shown);
  if(loadK<1) loadRaf = requestAnimationFrame(loadRamp); else loadRaf=null;
}
var lastStill=-1;
function render(p){
  if(videoReady && video.duration){
    requestSeek(p * video.duration);            /* the film IS the camera move */
  } else {
    var s = Math.round(p*400)/400;              /* no film: the still pushes in instead */
    if(s!==lastStill && still){
      lastStill=s;
      still.style.transform='scale('+(1+0.115*s).toFixed(4)+') translate3d(0,'+(-2.6*s).toFixed(2)+'%,0)';
    }
  }
  for(var i=0;i<bands.length;i++){
    var bd=bands[i], first=(i===0), last=(i===bands.length-1);
    var f=Math.min(0.024,(bd.b-bd.a)/3);
    var op=(first?1:smoothstep(p,bd.a,bd.a+f))*(last?1:(1-smoothstep(p,bd.b-f,bd.b)));
    op=Math.round(op*100)/100;
    if(op!==bd.op){bd.op=op;bd.el.style.opacity=op;}
    var ramp=bd.ramp||Math.min(0.025,(bd.b-bd.a)*0.35);
    var k=clamp((p-bd.a)/ramp,0,1);
    if(first) k=Math.max(k,loadK);
    k=Math.round(k*125)/125;
    if(k!==bd.k){bd.k=k;bd.el.style.setProperty('--k',k);}
  }
  if(cue){
    var co=(p>0.05)?0:1;
    if(co!==cue._o){cue._o=co;cue.style.opacity=co;}
  }
}
var target=0, shown=0, rafId=null, lastTick=0, onScreen=true;
function tick(now){
  var dt=Math.min(100, now-(lastTick||now)); lastTick=now;
  var k=0.16;
  shown += (target-shown)*(1-Math.pow(1-k, dt/16.667));
  if(Math.abs(target-shown)<0.0005){shown=target;rafId=null;lastTick=0;}
  else rafId=requestAnimationFrame(tick);
  render(shown);
}
function onScroll(){
  target=heroProgress();
  if(rafId===null && onScreen) rafId=requestAnimationFrame(tick);
}

/* ---------- the five gates, live in both directions ---------- */
var GATES=[
  '(max-width: 720px)',
  '(orientation: portrait) and (max-width: 1024px)',
  '(orientation: portrait) and (pointer: coarse)',
  '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
  '(prefers-reduced-motion: reduce)'
];
var MQLS=GATES.map(function(q){return matchMedia(q);});
var scrubOn=false, io=null;
function enableScrub(){
  if(scrubOn||!hero) return; scrubOn=true;
  window.addEventListener('scroll', onScroll, {passive:true});
  bands.forEach(function(b){b.op=-1;b.k=-1;});
  lastStill=-1;
  if(!io && 'IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){
      onScreen=es[0].isIntersecting;
      if(onScreen && rafId===null) rafId=requestAnimationFrame(tick);
    },{rootMargin:'80px'});
    io.observe(hero);
  }
  loadStart=0; loadK=0;
  if(loadRaf===null) loadRaf=requestAnimationFrame(loadRamp);
  shown=target=heroProgress();
  render(shown);
  onScroll();
  loadPoster();              /* poster and film only download on screens that show them */
}
function disableScrub(){
  if(!scrubOn) return; scrubOn=false;
  window.removeEventListener('scroll', onScroll);
  if(rafId!==null){cancelAnimationFrame(rafId);rafId=null;}
  if(loadRaf!==null){cancelAnimationFrame(loadRaf);loadRaf=null;}
  bands.forEach(function(b){b.el.style.opacity=1;b.el.style.setProperty('--k',1);b.op=1;b.k=1;});
}
function applyHeroMode(){
  var gated=MQLS.some(function(m){return m.matches;});
  if(gated) disableScrub(); else enableScrub();
}
MQLS.forEach(function(m){
  if(m.addEventListener) m.addEventListener('change', applyHeroMode);
  else if(m.addListener) m.addListener(applyHeroMode);
});
applyHeroMode();

})(window.NP);
