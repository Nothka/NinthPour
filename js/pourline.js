/* Ninth Pour - pourline.js
   The line that draws itself down the left of the page. */

(function (NP) {
var reduce = NP.reduce;

/* ---------- the pour line draws itself down the page ---------- */
(function(){
  var path=document.getElementById('pourpath');
  var mainEl=document.getElementById('main');
  if(!path||!mainEl||!path.getTotalLength) return;
  var len=path.getTotalLength();
  path.style.strokeDasharray=len;
  path.style.strokeDashoffset=len;
  var last=-1;
  function draw(){
    if(reduce.matches){ if(last!==0){last=0;path.style.strokeDashoffset=0;} return; }
    var r=mainEl.getBoundingClientRect();
    var span=Math.max(1, r.height*0.82);
    var p=Math.min(1,Math.max(0,(window.innerHeight*0.82 - r.top)/span));
    var v=Math.round(p*250)/250;
    if(v!==last){ last=v; path.style.strokeDashoffset=(len*(1-v)).toFixed(1); }
  }
  window.addEventListener('scroll',draw,{passive:true});
  window.addEventListener('resize',draw,{passive:true});
  if(reduce.addEventListener) reduce.addEventListener('change',draw);
  draw();
})();

})(window.NP);
