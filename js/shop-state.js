/* Ninth Pour - shop-state.js
   The basket and the elements that go with it. The commerce components loaded
   after this share the state here through NP.shop. If the markup is missing,
   NP.shop is never set and they all quietly do nothing. */

window.NP = window.NP || {};
(function (NP) {
"use strict";

/* ---------- the shop ----------
   One basket, reachable from the nav at any scroll position. The checkout
   deliberately stops at a notice instead of a card form, because this is a
   portfolio piece and a page that asked for card details would behave exactly
   like a real one whichever way it was labelled. */

var panel    = document.getElementById('basketpanel');
var openBtn  = document.getElementById('basketbtn');
var closeBtn = document.getElementById('bpclose');
var scrim    = document.getElementById('bscrim');
var badge    = document.getElementById('bbadge');
var lines    = document.getElementById('blines');
var empty    = document.getElementById('bempty');
var totals   = document.getElementById('btotals');
var countEl  = document.getElementById('bcount');
var subEl    = document.getElementById('bsub');
var grandEl  = document.getElementById('bgrand');
var checkout = document.getElementById('bcheckout');
var clearBtn = document.getElementById('bclear');
var demo     = document.getElementById('bdemo');
var demoText = document.getElementById('bdemotext');
var live     = document.getElementById('blive');
var goShop   = document.getElementById('bgoshop');
var accBtn   = document.getElementById('accountbtn');
var accPanel = document.getElementById('accountpanel');
var accClose = document.getElementById('apclose');
var accForm  = document.getElementById('accountform');
var accName  = document.getElementById('acname');
var accEmail = document.getElementById('acemail');
var nameField= document.getElementById('namefield');
var accErr   = document.getElementById('acerr');
var accSubmit= document.getElementById('acsubmit');
var accDemo  = document.getElementById('ademo');
var accDemoT = document.getElementById('ademotext');
var tabIn    = document.getElementById('tab-in');
var tabUp    = document.getElementById('tab-up');
if (!panel || !lines || !accPanel) return;

var cart = Object.create(null);          /* id -> {name, price, qty, kind, unit} */
var STORAGE_KEY = 'ninth-pour-cart-v1';

/* Only IDs and quantities are persisted. Names and prices always come back
   from the catalog, so stale or edited storage cannot change the shelf. */
function hydrateCart(){
  try {
    var saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
    var items=saved&&saved.version===1&&saved.items;
    var catalog=NP.productById||{};
    if(!items||typeof items!=='object') return;
    Object.keys(items).forEach(function(id){
      var p=catalog[id], raw=parseInt(items[id],10);
      if(!p||!isFinite(raw)||raw<1) return;
      var qty=Math.min(24,raw);
      cart[id]={name:p.name,price:p.price,qty:qty,kind:p.kind,unit:p.unit};
    });
  } catch(e){}                    /* private/file storage may be unavailable */
}
function saveCart(){
  try {
    var items={};
    Object.keys(cart).forEach(function(id){ items[id]=cart[id].qty; });
    localStorage.setItem(STORAGE_KEY,JSON.stringify({version:1,items:items}));
  } catch(e){}                    /* the in-memory basket still works */
}
hydrateCart();

var EUR = function(n){ return '€' + (Math.round(n*100)/100).toFixed(2).replace(/\.00$/,''); };
function bags(){ var n=0; for(var k in cart) n+=cart[k].qty; return n; }
function money(){ var t=0; for(var k in cart) t+=cart[k].qty*cart[k].price; return t; }
/* a grinder is not a bag, so the word follows what is actually in there */
function phrase(n){
  if(n === 0) return 'empty';
  var allCoffee = true;
  for(var k in cart){ if(cart[k].kind !== 'coffee') allCoffee = false; }
  var noun = allCoffee ? 'bag' : 'item';
  return n === 1 ? '1 ' + noun : n + ' ' + noun + 's';
}

NP.shop = {
  cart: cart, EUR: EUR, bags: bags, money: money, phrase: phrase, saveCart: saveCart,
  narrow: matchMedia('(max-width:520px)'),
  el: {
    panel: panel, openBtn: openBtn, closeBtn: closeBtn, scrim: scrim, badge: badge, lines: lines, empty: empty, totals: totals, countEl: countEl, subEl: subEl, grandEl: grandEl, checkout: checkout, clearBtn: clearBtn, demo: demo, demoText: demoText, live: live, goShop: goShop, accBtn: accBtn, accPanel: accPanel, accClose: accClose, accForm: accForm, accName: accName, accEmail: accEmail, nameField: nameField, accErr: accErr, accSubmit: accSubmit, accDemo: accDemo, accDemoT: accDemoT, tabIn: tabIn, tabUp: tabUp
  }
};

})(window.NP);
