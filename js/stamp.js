/* Ninth Pour - stamp.js
   Press and hold the stamp; the date soaks into the bag. */

(function (NP) {
var reduce = NP.reduce, clamp = NP.clamp;

/* ---------- the stamp: press and hold ---------- */
(function(){
  var btn=document.getElementById('stampbtn');
  var wrap=document.getElementById('bagwrap');
  var hint=document.getElementById('stamphint');
  if(!btn||!wrap) return;

  var d=new Date();
  var pad=function(n){return (n<10?'0':'')+n;};
  var months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('stampdate').textContent=pad(d.getDate())+'.'+pad(d.getMonth()+1);
  document.getElementById('bagdatetext').textContent=pad(d.getDate())+' '+months[d.getMonth()]+' '+d.getFullYear();

  var hp=0, holding=false, raf=null, last=0, landed=false;
  var facts=document.getElementById('facts');
  function lightFacts(){ if(facts) facts.parentNode.classList.add('lit'); }
  function land(){
    if(landed) return; landed=true; hp=1;
    btn.style.setProperty('--hp',1);
    btn.classList.add('landed');
    wrap.classList.add('stamped');
    lightFacts();
    btn.setAttribute('aria-disabled','true');
    /* the label waits for the ink, so it does not announce a date nobody can read yet */
    var say=function(){ hint.textContent='Stamped. That date goes on your bag.'; };
    if(reduce.matches) say(); else setTimeout(say,900);
    /* the stamp lifts away and leaves the date behind, which is the whole point */
    var lift=function(){
      btn.classList.remove('landed');
      btn.classList.add('lifted');
      if(document.activeElement===btn) hint.focus({preventScroll:true});
      btn.setAttribute('tabindex','-1');
      btn.setAttribute('aria-hidden','true');
    };
    if(reduce.matches) lift(); else setTimeout(lift,560);
  }
  function loop(now){
    var dt=Math.min(64, now-(last||now)); last=now;
    hp += (holding? dt/1150 : -dt/620);
    hp=clamp(hp,0,1);
    btn.style.setProperty('--hp',hp.toFixed(3));
    if(hp>=1){ raf=null; last=0; land(); return; }
    if(hp<=0 && !holding){ raf=null; last=0; return; }
    raf=requestAnimationFrame(loop);
  }
  function start(e){
    if(landed) return;
    if(e && e.type==='keydown'){
      if(e.key!==' '&&e.key!=='Enter') return;
      if(e.repeat) return;
      e.preventDefault();
    }
    holding=true;
    if(raf===null) raf=requestAnimationFrame(loop);
  }
  function stop(e){
    if(e && e.type==='keyup' && e.key!==' ' && e.key!=='Enter') return;
    holding=false;
    if(raf===null && hp>0) raf=requestAnimationFrame(loop);
  }
  btn.addEventListener('pointerdown',start);
  window.addEventListener('pointerup',stop);
  window.addEventListener('pointercancel',stop);
  btn.addEventListener('keydown',start);
  btn.addEventListener('keyup',stop);
  btn.addEventListener('click',function(e){e.preventDefault();});

  function pinStamp(){ if(reduce.matches) land(); }
  pinStamp();
  if(reduce.addEventListener) reduce.addEventListener('change',pinStamp);

  /* nobody should have to press a button to be allowed to read a paragraph */
  if('IntersectionObserver' in window){
    var timer=null;
    var seen=new IntersectionObserver(function(es){
      if(es[0].isIntersecting){
        if(timer===null) timer=setTimeout(lightFacts,6500);
      } else if(timer!==null){ clearTimeout(timer); timer=null; }
    },{threshold:0.35});
    seen.observe(document.getElementById('date'));
  } else { lightFacts(); }
})();

})(window.NP);
