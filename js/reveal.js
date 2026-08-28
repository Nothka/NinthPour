/* Ninth Pour - reveal.js
   Sections fade in once, then stop paying attention. */

(function (NP) {
var reduce = NP.reduce;

/* ---------- section entrances ---------- */
if('IntersectionObserver' in window){
  var secIO=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        setTimeout(function(){e.target.classList.add('done');},1400);
        secIO.unobserve(e.target);
      }
    });
  },{threshold:0.16, rootMargin:'0px 0px -8% 0px'});
  Array.prototype.forEach.call(document.querySelectorAll('.sec'),function(s){secIO.observe(s);});
} else {
  Array.prototype.forEach.call(document.querySelectorAll('.sec'),function(s){s.classList.add('in','done');});
}

})(window.NP);
