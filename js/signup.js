/* Ninth Pour - signup.js
   The newsletter band. Nothing is sent anywhere. */

(function (NP) {
/* ---------- form ---------- */
(function(){
  var form=document.getElementById('signup');
  var thanks=document.getElementById('thanks');
  var note=document.getElementById('formnote');
  var email=document.getElementById('email');
  var error=document.getElementById('signuperr');
  if(!form) return;
  email.addEventListener('input',function(){
    email.setAttribute('aria-invalid','false');
    error.hidden=true;
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var value=(email.value||'').trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)){
      email.setAttribute('aria-invalid','true');
      error.hidden=false;
      email.focus();
      return;
    }
    email.setAttribute('aria-invalid','false');
    error.hidden=true;
    form.classList.add('hide');
    if(note) note.style.display='none';
    thanks.hidden=false;
    requestAnimationFrame(function(){ thanks.classList.add('show'); thanks.focus(); });
  });
})();

})(window.NP);
