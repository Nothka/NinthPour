/* Ninth Pour - panels.js
   One disclosure behaviour, opened twice: the basket drawer and the
   account drawer. Whichever opens closes the other. */

(function (NP) {
"use strict";
var S = NP.shop; if (!S) return;
var narrow = S.narrow;
var reduce = NP.reduce;
var E = S.el;
var
    panel = E.panel, openBtn = E.openBtn, closeBtn = E.closeBtn, scrim = E.scrim,
    goShop = E.goShop, accBtn = E.accBtn, accPanel = E.accPanel, accClose = E.accClose;

/* ---------- panels ----------
   Two disclosures in the nav that must never be open at once, so they share one
   implementation rather than two that drift apart. */
var panels = [];
function disclosure(btn, panel, onOpen){
  var d = { btn:btn, panel:panel, isOpen:false };
  d.open = function(){
    if(d.isOpen) return;
    panels.forEach(function(p){ if(p !== d) p.close(false); });
    d.isOpen = true;
    panel.hidden = false;
    if(narrow.matches) scrim.hidden = false;
    /* one frame laid out but not yet .open, so the transition has somewhere to run from */
    requestAnimationFrame(function(){ panel.classList.add('open'); scrim.classList.add('open'); });
    btn.setAttribute('aria-expanded','true');
    if(onOpen) onOpen();
  };
  d.close = function(returnFocus){
    if(!d.isOpen) return;
    d.isOpen = false;
    panel.classList.remove('open');
    btn.setAttribute('aria-expanded','false');
    if(!panels.some(function(p){ return p.isOpen; })) scrim.classList.remove('open');
    var settle = function(){
      if(!d.isOpen){ panel.hidden = true; }
      if(!panels.some(function(p){ return p.isOpen; })) scrim.hidden = true;
    };
    if(reduce.matches) settle(); else setTimeout(settle, 320);
    if(returnFocus !== false) btn.focus();
  };
  btn.addEventListener('click', function(){ d.isOpen ? d.close() : d.open(); });
  panels.push(d);
  return d;
}

var basket  = disclosure(openBtn, panel, function(){ closeBtn.focus(); });
var account = disclosure(accBtn, accPanel, function(){ accClose.focus(); });

closeBtn.addEventListener('click', function(){ basket.close(); });
accClose.addEventListener('click', function(){ account.close(); });
scrim.addEventListener('click', function(){ panels.forEach(function(p){ p.close(false); }); });
goShop.addEventListener('click', function(){ basket.close(false); });
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape' || e.key === 'Esc') panels.forEach(function(p){ if(p.isOpen) p.close(); });
});
/* a click anywhere else puts them away, but never on their own buttons, or they
   would close on mousedown and reopen on click */
document.addEventListener('mousedown', function(e){
  panels.forEach(function(p){
    if(p.isOpen && !p.panel.contains(e.target) && !p.btn.contains(e.target)) p.close(false);
  });
});

/* handed to the files after this one */
S.basket = basket;
S.account = account;

})(window.NP);
