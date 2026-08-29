/* Ninth Pour - basket.js
   Drawing the basket, and the checkout, which stops at a notice
   rather than a card form. See the note inside. */

(function (NP) {
"use strict";
var S = NP.shop; if (!S) return;
var cart = S.cart, EUR = S.EUR, bags = S.bags, money = S.money, phrase = S.phrase;
var saveCart = S.saveCart;
var reduce = NP.reduce;
var E = S.el;
var
    openBtn = E.openBtn, closeBtn = E.closeBtn, badge = E.badge, lines = E.lines,
    empty = E.empty, totals = E.totals, countEl = E.countEl, subEl = E.subEl,
    grandEl = E.grandEl, checkout = E.checkout, clearBtn = E.clearBtn, demo = E.demo,
    live = E.live;
var basket = S.basket;

/* ---------- drawing the basket ---------- */
function keepFocus(id, role){
  var li = lines.querySelector('li[data-id="' + id + '"]');
  var b  = li && li.querySelector('button[data-role="' + role + '"]');
  if(b&&b.disabled) b=li.querySelector('button[data-role="minus"]');
  (b || closeBtn).focus();
}

function render(){
  saveCart();
  var n = bags(), t = money();
  lines.textContent = '';
  Object.keys(cart).forEach(function(id){
    var it = cart[id];
    var li = document.createElement('li');
    li.className = 'bline';
    li.setAttribute('data-id', id);

    var name = document.createElement('a');
    name.className = 'bn';
    name.href = 'shop.html#product/' + encodeURIComponent(id);
    name.setAttribute('data-product-route',id);
    name.setAttribute('data-transition','');
    name.appendChild(document.createTextNode(it.name));
    var sm = document.createElement('small');
    sm.appendChild(document.createTextNode(EUR(it.price) + ' each · ' + it.unit));
    name.appendChild(sm);

    var price = document.createElement('span');
    price.className = 'bp';
    price.appendChild(document.createTextNode(EUR(it.qty * it.price)));

    var q = document.createElement('div');
    q.className = 'qty bqty';
    q.setAttribute('role','group');
    q.setAttribute('aria-label','Quantity for ' + it.name);
    var minus = document.createElement('button');
    minus.type = 'button';
    minus.setAttribute('data-role','minus');
    minus.setAttribute('aria-label','One fewer ' + it.name);
    minus.appendChild(document.createTextNode('−'));
    var val = document.createElement('output');
    val.className = 'qval';
    val.setAttribute('aria-label', it.name + ', quantity');
    val.setAttribute('aria-live','polite');
    val.appendChild(document.createTextNode(it.qty));
    var plus = document.createElement('button');
    plus.type = 'button';
    plus.setAttribute('data-role','plus');
    plus.setAttribute('aria-label','One more ' + it.name);
    plus.disabled = it.qty >= 24;
    plus.appendChild(document.createTextNode('+'));
    minus.addEventListener('click', function(){
      it.qty -= 1;
      if(it.qty < 1) delete cart[id];
      var remaining=it.qty;
      render(); keepFocus(id,'minus');
      live.textContent=remaining>0
        ?it.name+' quantity '+remaining+'. Basket: '+phrase(bags())+', '+EUR(money())+'.'
        :it.name+' taken out. Basket: '+phrase(bags())+'.';
    });
    plus.addEventListener('click', function(){
      it.qty = Math.min(24, it.qty + 1);
      var updated=it.qty;
      render(); keepFocus(id,'plus');
      live.textContent=it.name+' quantity '+updated+'. Basket: '+phrase(bags())+', '+EUR(money())+'.';
    });
    q.appendChild(minus); q.appendChild(val); q.appendChild(plus);

    var rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'brm';
    rm.setAttribute('aria-label','Take ' + it.name + ' out of the basket');
    rm.appendChild(document.createTextNode('×'));
    rm.addEventListener('click', function(){
      delete cart[id];
      render();
      live.textContent = it.name + ' taken out. Basket: ' + phrase(bags()) + '.';
      closeBtn.focus();
    });

    li.appendChild(name); li.appendChild(price); li.appendChild(q); li.appendChild(rm);
    lines.appendChild(li);
  });

  empty.hidden      = n > 0;
  totals.hidden     = n === 0;
  checkout.disabled = n === 0;
  clearBtn.disabled = n === 0;
  countEl.textContent = phrase(n);
  subEl.textContent   = EUR(t);
  var sublabel = document.getElementById('bsublabel');
  if(sublabel) sublabel.textContent = phrase(n) === 'empty' ? 'Bags'
      : (phrase(n).indexOf('bag') > -1 ? 'Bags' : 'Items');
  grandEl.textContent = EUR(t);
  badge.hidden        = n === 0;
  badge.textContent   = n > 99 ? '99+' : String(n);
  openBtn.setAttribute('aria-label',
    n === 0 ? 'Basket, empty' : 'Basket, ' + phrase(n) + ', ' + EUR(t));
  if(n === 0) demo.classList.remove('show');
}

function bumpBadge(){
  if(reduce.matches) return;
  badge.classList.remove('bump');
  void badge.offsetWidth;              /* restart the animation */
  badge.classList.add('bump');
}

/* handed to the files after this one */
S.render = render;
S.bumpBadge = bumpBadge;
render();

})(window.NP);
