/* Ninth Pour - products.js
   The add-to-basket buttons on the shelf cards, and Empty basket. */

(function (NP) {
"use strict";
var S = NP.shop; if (!S) return;
var cart = S.cart, EUR = S.EUR, bags = S.bags, money = S.money, phrase = S.phrase;
var E = S.el;
var
    panel = E.panel, closeBtn = E.closeBtn, checkout = E.checkout, clearBtn = E.clearBtn,
    demo = E.demo, demoText = E.demoText, live = E.live;
var basket = S.basket, render = S.render, bumpBadge = S.bumpBadge;

/* ---------- the product cards ---------- */
Array.prototype.forEach.call(document.querySelectorAll('.prod'), function(prod){
  var id    = prod.getAttribute('data-id');
  var name  = prod.getAttribute('data-name');
  var price = parseFloat(prod.getAttribute('data-price'));
  var kind  = prod.getAttribute('data-kind');
  var unit  = prod.getAttribute('data-unit');
  var val   = prod.querySelector('.qval');
  var add   = prod.querySelector('.add');
  var q = 1;

  Array.prototype.forEach.call(prod.querySelectorAll('.qstep'), function(b){
    b.addEventListener('click', function(){
      q = Math.min(12, Math.max(1, q + parseInt(b.getAttribute('data-d'), 10)));
      val.textContent = q;
    });
  });

  add.addEventListener('click', function(){
    if(!cart[id]) cart[id] = { name:name, price:price, qty:0, kind:kind, unit:unit };
    cart[id].qty = Math.min(24, cart[id].qty + q);
    render();
    bumpBadge();
    live.textContent = 'Added ' + q + ' × ' + name + '. Basket: '
      + phrase(bags()) + ', ' + EUR(money()) + '.';
    /* say so on the button too, so the eye does not have to travel to the nav
       to learn that the click landed */
    var was = add.textContent;
    prod.classList.add('added');
    add.textContent = 'Added';
    setTimeout(function(){ add.textContent = was; prod.classList.remove('added'); }, 1100);
  });
});

clearBtn.addEventListener('click', function(){
  for(var ck in cart) delete cart[ck];  /* same object, emptied: the other files hold a reference to it */
  render();
  live.textContent = 'Basket emptied.';
  closeBtn.focus();
});

checkout.addEventListener('click', function(){
  var parts = Object.keys(cart).map(function(id){ return cart[id].qty + ' × ' + cart[id].name; });
  demoText.textContent = 'Your basket is ' + parts.join(', ') + ', which comes to '
    + EUR(money()) + ' with postage included.';
  demo.classList.add('show');
  panel.scrollTop = panel.scrollHeight;
});


})(window.NP);
