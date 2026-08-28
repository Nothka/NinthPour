/* Ninth Pour - reveal.js
   Sections fade in once, then stop paying attention. */

(function (NP) {
var reduce = NP.reduce;

/* ---------- section entrances ---------- */
if('IntersectionObserver' in window){
  document.documentElement.classList.add('reveal-active');
  var secIO=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        setTimeout(function(){e.target.classList.add('done');},1400);
        secIO.unobserve(e.target);
      }
    });
  /* A ratio threshold is measured against the whole section. On phones the
     shop is several viewports tall, so 16% of it can never be visible at once
     and every product remains at opacity: 0. Trigger as soon as the section
     enters the useful part of the viewport instead; this works independently
     of the section's height. */
  },{threshold:0, rootMargin:'0px 0px -12% 0px'});
  Array.prototype.forEach.call(document.querySelectorAll('.sec'),function(s){secIO.observe(s);});
} else {
  Array.prototype.forEach.call(document.querySelectorAll('.sec'),function(s){s.classList.add('in','done');});
}

})(window.NP);
