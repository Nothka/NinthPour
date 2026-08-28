/* Ninth Pour - faq.js
   One question open at a time. */

(function (NP) {
/* ---------- faq ---------- */
var reduce=NP.reduce;
document.documentElement.classList.add('faq-active');
function hideAfterClose(qa,ans){
  clearTimeout(ans._hideTimer);
  if(reduce.matches){ ans.hidden=true; return; }
  /* transitionend can be skipped when a second question is opened in the same
     frame, so this is also the accessibility-state fallback. */
  ans._hideTimer=setTimeout(function(){
    if(!qa.classList.contains('open')) ans.hidden=true;
  },600);
}
Array.prototype.forEach.call(document.querySelectorAll('.qa'),function(qa,i){
  var b=qa.querySelector('button'), ans=qa.querySelector('.ans');
  ans.id='faq-answer-'+(i+1);
  ans.hidden=true;
  b.setAttribute('aria-controls',ans.id);
  b.setAttribute('aria-expanded','false');
  b.addEventListener('click',function(){
    var open=qa.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');
    if(open){
      Array.prototype.forEach.call(document.querySelectorAll('.qa.open'),function(other){
        if(other===qa) return;
        other.classList.remove('open');
        other.querySelector('button').setAttribute('aria-expanded','false');
        var otherAns=other.querySelector('.ans');
        otherAns.style.maxHeight='0px';
        hideAfterClose(other,otherAns);
      });
      clearTimeout(ans._hideTimer);
      ans.hidden=false;
      ans.style.maxHeight=ans.scrollHeight+'px';
    } else {
      ans.style.maxHeight='0px';
      hideAfterClose(qa,ans);
    }
  });
  ans.addEventListener('transitionend',function(e){
    if(e.propertyName==='max-height'&&!qa.classList.contains('open')){
      clearTimeout(ans._hideTimer);
      ans.hidden=true;
    }
  });
});

/* An open answer can grow after rotation, text resizing or a late font swap. */
var resizeFrame=null;
window.addEventListener('resize',function(){
  if(resizeFrame!==null) cancelAnimationFrame(resizeFrame);
  resizeFrame=requestAnimationFrame(function(){
    resizeFrame=null;
    Array.prototype.forEach.call(document.querySelectorAll('.qa.open .ans'),function(ans){
      ans.style.maxHeight=ans.scrollHeight+'px';
    });
  });
},{passive:true});

})(window.NP);
