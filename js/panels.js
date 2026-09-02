/* Ninth Pour - panels.js
   One disclosure behaviour, shared by the basket drawer, the account drawer,
   and (from catalog-page.js) the product detail dialog. Whichever opens
   closes the others. */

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
function disclosure(btn, panel, onOpen, opts){
  opts = opts || {};
  var d = { btn:btn, panel:panel, isOpen:false, alwaysScrim:!!opts.alwaysScrim };
  d.open = function(){
    if(d.isOpen) return;
    panels.forEach(function(p){ if(p !== d) p.close(false); });
    d.isOpen = true;
    panel.hidden = false;
    if(narrow.matches || d.alwaysScrim){
      scrim.hidden = false;
      document.body.classList.add('panel-open');
      panel.setAttribute('aria-modal','true');
    } else {
      panel.removeAttribute('aria-modal');
    }
    /* one frame laid out but not yet .open, so the transition has somewhere to run from */
    requestAnimationFrame(function(){ panel.classList.add('open'); scrim.classList.add('open'); });
    if(btn) btn.setAttribute('aria-expanded','true');
    if(onOpen) onOpen();
  };
  d.close = function(returnFocus){
    if(!d.isOpen) return;
    if(opts.onClose) opts.onClose();
    d.isOpen = false;
    panel.classList.remove('open');
    panel.removeAttribute('aria-modal');
    if(btn) btn.setAttribute('aria-expanded','false');
    if(!panels.some(function(p){ return p.isOpen; })){
      scrim.classList.remove('open');
      document.body.classList.remove('panel-open');
    }
    var settle = function(){
      if(!d.isOpen){ panel.hidden = true; }
      if(!panels.some(function(p){ return p.isOpen; })) scrim.hidden = true;
    };
    if(reduce.matches) settle(); else setTimeout(settle, 320);
    if(returnFocus !== false && btn) btn.focus();
  };
  if(btn) btn.addEventListener('click', function(){ d.isOpen ? d.close() : d.open(); });
  panels.push(d);
  return d;
}

var basket  = disclosure(openBtn, panel, function(){ closeBtn.focus(); });
var account = disclosure(accBtn, accPanel, function(){ accClose.focus(); });

/* Keep the same open drawer usable if a phone rotates or a window crosses the
   bottom-sheet breakpoint while it is open. */
function syncPanelMode(){
  var current=panels.filter(function(p){ return p.isOpen; })[0];
  var modal=!!current&&(narrow.matches||current.alwaysScrim);
  document.body.classList.toggle('panel-open',modal);
  panels.forEach(function(p){
    if(modal&&p===current) p.panel.setAttribute('aria-modal','true');
    else p.panel.removeAttribute('aria-modal');
  });
  if(modal){
    scrim.hidden=false;
    requestAnimationFrame(function(){ if(current.isOpen) scrim.classList.add('open'); });
  } else {
    scrim.classList.remove('open');
    scrim.hidden=true;
  }
}
if(narrow.addEventListener) narrow.addEventListener('change',syncPanelMode);
else narrow.addListener(syncPanelMode);

closeBtn.addEventListener('click', function(){ basket.close(); });
accClose.addEventListener('click', function(){ account.close(); });
scrim.addEventListener('click', function(){ panels.forEach(function(p){ p.close(); }); });
goShop.addEventListener('click', function(){ basket.close(false); });
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape' || e.key === 'Esc'){
    panels.forEach(function(p){ if(p.isOpen) p.close(); });
    return;
  }
  if(e.key !== 'Tab') return;
  var current = panels.filter(function(p){ return p.isOpen; })[0];
  if(!current || !(narrow.matches || current.alwaysScrim)) return;
  var focusable = Array.prototype.filter.call(
    current.panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])'),
    function(el){ return el.offsetWidth > 0 || el.offsetHeight > 0; }
  );
  if(!focusable.length){ e.preventDefault(); current.panel.focus(); return; }
  var first = focusable[0], last = focusable[focusable.length - 1];
  if(!current.panel.contains(document.activeElement)){
    e.preventDefault(); (e.shiftKey ? last : first).focus();
  } else if(e.shiftKey && document.activeElement === first){
    e.preventDefault(); last.focus();
  } else if(!e.shiftKey && document.activeElement === last){
    e.preventDefault(); first.focus();
  }
});
/* a click anywhere else puts them away, but never on their own buttons, or they
   would close on mousedown and reopen on click */
document.addEventListener('mousedown', function(e){
  panels.forEach(function(p){
    if(p.isOpen && !p.panel.contains(e.target) && !(p.btn && p.btn.contains(e.target))) p.close(false);
  });
});

/* handed to the files after this one */
S.basket = basket;
S.account = account;
S.disclosure = disclosure;

})(window.NP);
