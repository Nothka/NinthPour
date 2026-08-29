/* Ninth Pour - page-transitions.js
   A dependable fade between HTML files. Catalog/detail routes use the native
   View Transitions API separately when it is available. */

(function (NP) {
"use strict";
var reduce=NP.reduce;

document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  var a=e.target.closest&&e.target.closest('a[data-transition]');
  if(!a||a.target||a.hasAttribute('download')||reduce.matches) return;
  var next=new URL(a.href,location.href);
  if(next.protocol!==location.protocol||next.host!==location.host) return;
  if(next.pathname===location.pathname&&next.search===location.search) return;
  e.preventDefault();
  document.body.classList.add('page-leaving');
  setTimeout(function(){ location.href=next.href; },180);
});

addEventListener('pageshow',function(){ document.body.classList.remove('page-leaving'); });

})(window.NP);
