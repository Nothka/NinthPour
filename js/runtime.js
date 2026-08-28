/* Ninth Pour - runtime.js
   Page-wide behaviour: pause off-tab, and follow reduced motion
   live in both directions. */

(function (NP) {
var reduce = NP.reduce;

/* ---------- pause everything off-tab ---------- */
document.addEventListener('visibilitychange',function(){
  document.body.classList.toggle('paused',document.hidden);
});

/* ---------- reduced motion, live, both directions ---------- */
reduce.addEventListener && reduce.addEventListener('change',function(e){
  if(e.matches){
    disableScrub();
    Array.prototype.forEach.call(document.querySelectorAll('.sec'),function(s){s.classList.add('in','done');});
  } else {
    applyHeroMode();
  }
});

})(window.NP);
