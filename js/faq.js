/* Ninth Pour - faq.js
   One question open at a time. */

(function (NP) {
/* ---------- faq ---------- */
Array.prototype.forEach.call(document.querySelectorAll('.qa'),function(qa){
  var b=qa.querySelector('button'), ans=qa.querySelector('.ans');
  b.addEventListener('click',function(){
    var open=qa.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');
    ans.style.maxHeight = open ? (ans.scrollHeight+'px') : '0px';
  });
});

})(window.NP);
