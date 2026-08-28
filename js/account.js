/* Ninth Pour - account.js
   Sign in and sign up. There is no password field anywhere on this
   page and the note inside says why. */

(function (NP) {
"use strict";
var S = NP.shop; if (!S) return;
var E = S.el;
var
    panel = E.panel, demo = E.demo, live = E.live, accPanel = E.accPanel,
    accForm = E.accForm, accName = E.accName, accEmail = E.accEmail,
    nameField = E.nameField, accErr = E.accErr, accSubmit = E.accSubmit,
    accDemo = E.accDemo, accDemoT = E.accDemoT, tabIn = E.tabIn, tabUp = E.tabUp;
var account = S.account, render = S.render;

/* ---------- the account panel ----------
   Passwordless on purpose. There is no password field anywhere on this page:
   a real-looking one on a deployed demo works exactly like a real one for
   whoever lands on it, and people reuse passwords. An emailed link is what a
   shop this size would actually do, so nothing is being faked to avoid it. */
var mode = 'in';                       /* 'in' = sign in, 'up' = create account */
function setMode(m){
  mode = m;
  var up = (m === 'up');
  tabIn.classList.toggle('on', !up);
  tabUp.classList.toggle('on',  up);
  tabIn.setAttribute('aria-pressed', String(!up));
  tabUp.setAttribute('aria-pressed', String(up));
  nameField.hidden = !up;
  accSubmit.textContent = up ? 'Create my account' : 'Send me a link';
  accErr.hidden = true;
  accDemo.classList.remove('show');
}
tabIn.addEventListener('click', function(){ setMode('in'); accEmail.focus(); });
tabUp.addEventListener('click', function(){ setMode('up'); accName.focus(); });

accForm.addEventListener('submit', function(e){
  e.preventDefault();
  var email = (accEmail.value || '').trim();
  /* deliberately loose: something, an @, something, a dot, something */
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){
    accErr.hidden = false;
    accEmail.focus();
    return;
  }
  accErr.hidden = true;
  var who = (accName.value || '').trim();
  accDemoT.textContent = mode === 'up'
    ? 'A real shop would have made an account for ' + email
      + (who ? ' in the name of ' + who : '') + ' and emailed a link to finish it.'
    : 'A real shop would have emailed a sign in link to ' + email + ' by now.';
  accDemo.classList.add('show');
  if(document.activeElement && accPanel.contains(document.activeElement)) document.activeElement.blur();
  accPanel.scrollTop = accPanel.scrollHeight;
  accDemo.focus({preventScroll:true});
  live.textContent = 'This is a demo. Nothing was sent.';
});

render();


})(window.NP);
