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
function addDetailLinks(prod,id,name){
  if(prod.hasAttribute('data-no-detail-link')) return;
  var href='shop.html#product/'+encodeURIComponent(id);
  var shot=prod.querySelector('.shot');
  if(shot&&shot.parentNode!==prod) shot=null;
  if(shot){
    var visual=document.createElement('a');
    visual.className='product-visual-link';
    visual.href=href;
    visual.setAttribute('aria-label','View ' + name + ' details');
    visual.setAttribute('data-product-route',id);
    visual.setAttribute('data-transition','');
    visual.tabIndex=-1;
    prod.insertBefore(visual,shot);
    visual.appendChild(shot);
  }
  var info=prod.querySelector('.pinfo'), buy=prod.querySelector('.buy');
  if(info&&buy&&!info.querySelector('.pdetail')){
    var detail=document.createElement('a');
    detail.className='pdetail';
    detail.href=href;
    detail.textContent='View full details';
    detail.setAttribute('aria-label','View '+name+' details');
    detail.setAttribute('data-product-route',id);
    detail.setAttribute('data-transition','');
    info.insertBefore(detail,buy);
  }
}

function bindProduct(prod){
  if(prod.getAttribute('data-shop-bound')==='true') return;
  var id    = prod.getAttribute('data-id');
  var canonical = NP.productById&&NP.productById[id];
  /* The home shelf remains readable without JS, so it repeats a few fields in
     markup. Commerce always trusts the canonical catalog record when one exists. */
  var name  = canonical?canonical.name:prod.getAttribute('data-name');
  var price = canonical?canonical.price:parseFloat(prod.getAttribute('data-price'));
  var kind  = canonical?canonical.kind:prod.getAttribute('data-kind');
  var unit  = canonical?canonical.unit:prod.getAttribute('data-unit');
  var val   = prod.querySelector('.qval');
  var add   = prod.querySelector('.add');
  addDetailLinks(prod,id,name);
  if(!val||!add) return;
  prod.setAttribute('data-shop-bound','true');
  var q = Math.min(12,Math.max(1,parseInt(val.textContent,10)||1));
  var addedTimer = null, showingAdded = false;
  var steps=prod.querySelectorAll('.qstep');
  var qty=prod.querySelector('.qty');
  if(qty){ qty.setAttribute('role','group'); qty.setAttribute('aria-label','Quantity for '+name); }
  val.setAttribute('aria-live','polite');

  function updateAdd(){
    var total = EUR(price * q);
    add.setAttribute('aria-label','Add ' + q + ' × ' + name + ' to basket, ' + total);
    if(!showingAdded) add.textContent = 'Add · ' + total;
    Array.prototype.forEach.call(steps,function(step){
      var d=parseInt(step.getAttribute('data-d'),10);
      step.disabled=(d<0&&q<=1)||(d>0&&q>=12);
    });
  }
  updateAdd();

  Array.prototype.forEach.call(steps, function(b){
    b.addEventListener('click', function(){
      q = Math.min(12, Math.max(1, q + parseInt(b.getAttribute('data-d'), 10)));
      val.textContent = q;
      updateAdd();
    });
  });

  add.addEventListener('click', function(){
    if(!cart[id]) cart[id] = { name:name, price:price, qty:0, kind:kind, unit:unit };
    var before = cart[id].qty;
    cart[id].qty = Math.min(24, cart[id].qty + q);
    var addedQty = cart[id].qty - before;
    render();
    bumpBadge();
    live.textContent = (addedQty ? 'Added ' + addedQty + ' × ' + name : name + ' is already at the limit') + '. Basket: '
      + phrase(bags()) + ', ' + EUR(money()) + '.';
    /* say so on the button too, so the eye does not have to travel to the nav
       to learn that the click landed. One restarted timer avoids a rapid second
       tap capturing "Added" as the label to restore. */
    showingAdded = true;
    clearTimeout(addedTimer);
    prod.classList.add('added');
    add.textContent = addedQty ? 'Added' : 'Limit reached';
    add.setAttribute('aria-label', addedQty ? addedQty + ' × ' + name + ' added to basket' : name + ' is already at the basket limit');
    addedTimer = setTimeout(function(){
      showingAdded = false;
      prod.classList.remove('added');
      updateAdd();
    }, 1100);
  });
}

function bindProducts(root){
  Array.prototype.forEach.call((root||document).querySelectorAll('.prod'),bindProduct);
}
S.bindProducts=bindProducts;
bindProducts(document);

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
