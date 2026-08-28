/* Ninth Pour - atmosphere.js
   The motes, and the two things that stop the fixed layers costing
   frames: they hold still while you scroll, and they switch off past the hero. */

(function (NP) {
var reduce = NP.reduce, rng = NP.rng;

/* ---------- motes (whisper level) ---------- */
(function(){
  var host=document.getElementById('motes');
  if(!host||reduce.matches) return;
  var r=rng(4242);
  for(var i=0;i<14;i++){
    var m=document.createElement('span');
    m.className='mote';
    m.style.left=(r()*100).toFixed(1)+'%';
    m.style.animationDuration=(26+r()*30).toFixed(1)+'s';
    m.style.animationDelay=(-r()*40).toFixed(1)+'s';
    m.style.opacity=(0.16+r()*0.3).toFixed(2);
    host.appendChild(m);
  }
})();

/* ---------- hold the drift still while scrolling ----------
   A composited layer that is animating cannot be reused between frames. Nobody
   can see a 78 second drift during a flick, so it pauses while the page moves. */
(function(){
  var t=0;
  addEventListener('scroll', function(){
    if(!t) document.body.classList.add('scrolling');
    clearTimeout(t);
    t=setTimeout(function(){ t=0; document.body.classList.remove('scrolling'); }, 180);
  }, { passive:true });
})();

/* ---------- atmosphere culling ----------
   The environment wash, the grain and the motes are three fixed full-viewport
   layers. Past the hero they sit behind main, which is opaque, so nobody can
   see them, and the compositor was still blending all three on every frame of
   a page that is now very long. They come back the moment the hero does. */
(function(){
  var heroes=[document.getElementById('hero'),document.getElementById('statichero')].filter(Boolean);
  if(!heroes.length || !('IntersectionObserver' in window)) return;
  var visible=[];
  function apply(){ document.body.classList.toggle('noatmos', visible.length===0); }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      var i=visible.indexOf(e.target);
      if(e.isIntersecting){ if(i<0) visible.push(e.target); }
      else if(i>-1){ visible.splice(i,1); }
    });
    apply();
  }, { rootMargin:'300px 0px' });
  heroes.forEach(function(h){ io.observe(h); });
})();

})(window.NP);
