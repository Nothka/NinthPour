/* Ninth Pour - signup.js
   The newsletter band. Nothing is sent anywhere. */

(function (NP) {
/* ---------- form ---------- */
(function(){
  var form=document.getElementById('signup');
  var thanks=document.getElementById('thanks');
  var note=document.getElementById('formnote');
  if(!form) return;
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var email=document.getElementById('email');
    if(!email.value || email.value.indexOf('@')<1){
      email.focus();
      email.style.borderColor='#C77B5A';
      return;
    }
    form.classList.add('hide');
    if(note) note.style.display='none';
    thanks.classList.add('show');
    thanks.focus && thanks.focus();
  });
})();

})(window.NP);
