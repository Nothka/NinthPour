/* Ninth Pour - nav.js
   The bar goes solid once you leave the top of the page. */

(function (NP) {
/* ---------- nav ---------- */
var nav=document.getElementById('nav');
var navLast=null;
function navUpdate(){
  var solid=window.scrollY>60;
  if(solid!==navLast){navLast=solid;nav.classList.toggle('solid',solid);}
}
window.addEventListener('scroll',navUpdate,{passive:true});
navUpdate();

})(window.NP);
