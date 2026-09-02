/* Ninth Pour - catalog-page.js
   The full shelf, and its deep-linkable product detail dialog. The grid stays
   mounted at all times; a product route opens a modal on top of it instead of
   replacing the page, so the shelf underneath keeps its scroll position. */

(function (NP) {
"use strict";
var root=document.getElementById('catalogview');
var products=NP.catalog||[], byId=NP.productById||{}, reduce=NP.reduce;
if(!root) return;

var productPanel=document.getElementById('productpanel');
var productBody=document.getElementById('productbody');
var productClose=document.getElementById('pmclose');

var originalDescription=(document.querySelector('meta[name="description"]')||{}).content||'';
var lastCatalogScroll=0;
var lastCatalogFocus=null;
var activeFilter='all';
var renderedRoute='';
var mark='<svg class="pmark" viewBox="0 0 40 48" fill="none" aria-hidden="true"><circle cx="20" cy="15.5" r="9.2" stroke="currentColor" stroke-width="2.8"/><path d="M28.9 19.2C28.2 31 24.4 37.6 17.4 43.6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>';
var kitMark='<svg viewBox="0 0 40 48" fill="none" aria-hidden="true"><circle cx="20" cy="15.5" r="9.2" stroke="currentColor" stroke-width="3.1"/><path d="M28.9 19.2C28.2 31 24.4 37.6 17.4 43.6" stroke="currentColor" stroke-width="3.1" stroke-linecap="round"/></svg>';

function EUR(n){ return '€'+n; }
function routeHref(id){ return 'shop.html#product/'+encodeURIComponent(id); }
function attrs(p,extra){
  return 'data-id="'+p.id+'" data-kind="'+p.kind+'" data-unit="'+p.unit+'" data-name="'+p.name+'" data-price="'+p.price+'"'+(extra||'');
}
function visual(p,eager){
  var overlay=p.kind==='coffee'
    ? '<div class="print '+p.printClass+'" aria-hidden="true">'+mark+'<span class="pbrand">Ninth Pour</span><span class="prule"></span><span class="pname">'+p.bagName+'</span><span class="porigin">'+p.bagOrigin+'</span></div>'
    : '<span class="stamp '+p.stampClass+'" aria-hidden="true">'+kitMark+'</span>';
  return '<div class="shot"><img src="'+p.image+'" width="560" height="585" '+(eager?'fetchpriority="high"':'loading="lazy"')+' decoding="async" alt="'+p.alt+'">'+overlay+'</div>';
}
function buy(p){
  return '<div class="buy"><div class="qty"><button type="button" class="qstep" data-d="-1" aria-label="One fewer '+p.name+'">&minus;</button><output class="qval" aria-label="'+p.name+', quantity">1</output><button type="button" class="qstep" data-d="1" aria-label="One more '+p.name+'">+</button></div><button type="button" class="btn add">Add · '+EUR(p.price)+'</button></div>';
}
function routeLink(p,className,text){
  var visual=className==='product-visual-link';
  var label=(visual||className==='pdetail')?' aria-label="View '+p.name+' details"':'';
  return '<a class="'+className+'" href="'+routeHref(p.id)+'" data-product-route="'+p.id+'"'
    +(visual?' tabindex="-1"':'')+label+'>'+text+'</a>';
}
function card(p){
  return '<article class="prod catalog-card" '+attrs(p)+' data-group="'+p.group+'">'
    +routeLink(p,'product-visual-link',visual(p,false))
    +'<div class="pinfo"><span class="availability">'+p.availability+'</span><h3>'+p.name+'</h3><p>'+p.summary+'</p><span class="pmeta">'+p.meta+'</span>'
    +routeLink(p,'pdetail','View full details')+buy(p)+'</div></article>';
}
function catalogMarkup(){
  return '<header class="catalog-hero"><div class="catalog-shell">'
    +'<a class="catalog-home" href="index.html" data-transition>← Back home</a>'
    +'<span class="eyebrow" style="margin-top:24px">The full shelf</span>'
    +'<h1 tabindex="-1">Nine useful things. Six of them coffee.</h1>'
    +'<p class="lede">Three coffees stay, three follow the harvest, and three pieces of kit make all of them easier to brew. Every card opens into the full story.</p>'
    +'<div class="catalog-counts"><span>6 coffees</span><span>3 pieces of kit</span><span>Free EU postage</span></div>'
    +'</div></header><section class="catalog-section" aria-labelledby="all-products"><div class="wrap">'
    +'<div class="catalog-tools"><h2 id="all-products">All products</h2><div class="filters" role="group" aria-label="Filter products">'
    +'<button class="filter" type="button" data-filter="all" aria-pressed="true">All nine</button>'
    +'<button class="filter" type="button" data-filter="coffee" aria-pressed="false">Coffee</button>'
    +'<button class="filter" type="button" data-filter="kit" aria-pressed="false">Kit</button></div></div>'
    +'<p class="vh" id="catalog-results" role="status" aria-live="polite"></p>'
    +'<div class="shop catalog-grid">'+products.map(card).join('')+'</div>'
    +'</div></section>';
}
function facts(p){
  return '<dl class="product-facts">'+p.facts.map(function(f){ return '<div><dt>'+f[0]+'</dt><dd>'+f[1]+'</dd></div>'; }).join('')+'</dl>';
}
function modalMarkup(p){
  return '<div class="detail-grid"><div class="detail-media">'+visual(p,true)+'</div>'
    +'<article class="prod detail-product" '+attrs(p,' data-no-detail-link')+'><span class="availability">'+p.label+' · '+p.availability+'</span>'
    +'<h1 tabindex="-1">'+p.name+'</h1><p class="detail-price">'+EUR(p.price)+' · '+p.unit+'</p>'
    +'<p class="detail-lede">'+p.summary+'</p><ul class="taste-list">'+p.notes.map(function(note){ return '<li>'+note+'</li>'; }).join('')+'</ul>'
    +'<div class="detail-copy">'+p.detail.map(function(paragraph){ return '<p>'+paragraph+'</p>'; }).join('')+'</div>'+facts(p)+buy(p)
    +'<p class="detail-note">'+(p.kind==='coffee'?'Roasted Monday and posted the same afternoon. ':'Packed and posted with the next roast. ')+'Postage is free anywhere in the EU.</p></article></div>';
}
function notFoundModalMarkup(){
  return '<div class="pm-empty"><span class="eyebrow">Not on this shelf</span><h1 tabindex="-1">We could not find that product.</h1>'
    +'<p>The link may be old, but the full shelf is still here.</p>'
    +'<button type="button" class="btn" data-catalog-route>See all nine products</button></div>';
}
function updateMeta(p,invalid){
  var meta=document.querySelector('meta[name="description"]');
  if(p){
    document.title=p.name+' · Ninth Pour';
    if(meta) meta.content=p.summary+' '+EUR(p.price)+'.';
  } else if(invalid){
    document.title='Product not found · Ninth Pour';
    if(meta) meta.content='Browse all nine Ninth Pour products.';
  } else {
    document.title='Shop all coffee and kit · Ninth Pour';
    if(meta) meta.content=originalDescription;
  }
}
function filterValue(value){ return value==='coffee'||value==='kit'?value:'all'; }
function applyFilter(value,announce){
  activeFilter=filterValue(value);
  var shown=0;
  Array.prototype.forEach.call(root.querySelectorAll('.filter'),function(button){
    button.setAttribute('aria-pressed',String(button.getAttribute('data-filter')===activeFilter));
  });
  Array.prototype.forEach.call(root.querySelectorAll('.catalog-card'),function(item){
    var visible=activeFilter==='all'||item.getAttribute('data-kind')===activeFilter;
    item.hidden=!visible;
    if(visible) shown++;
  });
  var status=document.getElementById('catalog-results');
  if(status) status.textContent=announce?'Showing '+shown+' '+(shown===1?'product':'products')+'.':'';
}
function routeId(){
  var match=location.hash.match(/^#product\/([^/?#]+)$/);
  if(!match) return null;
  try { return decodeURIComponent(match[1]); } catch(e){ return ''; }
}
function routeKey(){ return location.pathname+location.search+location.hash; }
function setScroll(y){
  var html=document.documentElement, previous=html.style.scrollBehavior;
  html.style.scrollBehavior='auto';
  scrollTo(0,y);
  html.style.scrollBehavior=previous;
}

/* ---------- the product dialog ----------
   Shares the basket/account drawer's disclosure behaviour (panels.js), so it
   closes on Escape, on an outside click, and whichever of the three opens
   closes the others. Its own close (any path) pushes the hash back to the
   bare catalog route so the address bar and the dialog never disagree. */
function leaveProductRoute(){
  if(!routeId()) return;
  var next=location.pathname+location.search;
  try { history.pushState({view:'catalog',scroll:lastCatalogScroll,focusId:lastCatalogFocus,filter:activeFilter},'',next); }
  catch(e){ location.hash=''; }
  renderedRoute=routeKey();
  updateMeta(null,false);
}
var productModal=null;
if(productPanel&&productBody&&NP.shop&&NP.shop.disclosure){
  productModal=NP.shop.disclosure(null,productPanel,null,{alwaysScrim:true,onClose:leaveProductRoute});
  if(productClose) productClose.addEventListener('click',function(){ productModal.close(); });
}

function render(focusHeading,restoreScroll,focusProduct){
  var id=routeId(), p=id&&byId[id], invalid=id!==null&&!p;
  renderedRoute=routeKey();
  if(!root.querySelector('.catalog-section')){
    root.innerHTML=catalogMarkup();
    if(NP.shop&&NP.shop.bindProducts) NP.shop.bindProducts(root);
  }
  applyFilter(activeFilter,false);
  updateMeta(p,invalid);
  if(p||invalid){
    if(productBody){
      productBody.innerHTML=p?modalMarkup(p):notFoundModalMarkup();
      if(NP.shop&&NP.shop.bindProducts) NP.shop.bindProducts(productBody);
    }
    if(productModal) productModal.open();
  } else if(productModal){
    productModal.close(false);
  }
  if(!p&&!invalid) setScroll(typeof restoreScroll==='number'?restoreScroll:0);
  if(focusHeading){
    var target;
    if(p||invalid){
      target=productBody&&productBody.querySelector('h1');
    } else {
      target=focusProduct&&byId[focusProduct]
        ?root.querySelector('.catalog-card[data-id="'+focusProduct+'"] .pdetail')
        :root.querySelector('h1');
      if(target&&target.closest('[hidden]')) target=root.querySelector('h1');
    }
    if(target) requestAnimationFrame(function(){ target.focus({preventScroll:true}); });
  }
}
function goProduct(id,rememberFocus){
  var p=byId[id]; if(!p) return;
  if(rememberFocus) lastCatalogFocus=id;
  if(!routeId()){
    lastCatalogScroll=scrollY;
    try { history.replaceState({view:'catalog',scroll:lastCatalogScroll,focusId:lastCatalogFocus,filter:activeFilter},''); } catch(e){}
  }
  var next=location.pathname+location.search+'#product/'+encodeURIComponent(id);
  try { history.pushState({view:'product',id:id,catalogScroll:lastCatalogScroll,catalogFocus:lastCatalogFocus,filter:activeFilter},'',next); }
  catch(e){ location.hash='#product/'+encodeURIComponent(id); }
  render(true);
}
function goCatalog(){
  var next=location.pathname+location.search;
  try { history.pushState({view:'catalog',scroll:lastCatalogScroll,focusId:lastCatalogFocus,filter:activeFilter},'',next); }
  catch(e){ location.hash=''; }
  render(true,lastCatalogScroll,lastCatalogFocus);
}

document.addEventListener('click',function(e){
  var productLink=e.target.closest&&e.target.closest('[data-product-route]');
  if(productLink&&byId[productLink.getAttribute('data-product-route')]){
    if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    e.preventDefault();
    goProduct(productLink.getAttribute('data-product-route'),!!productLink.closest('.catalog-card'));
    return;
  }
  var catalogLink=e.target.closest&&e.target.closest('[data-catalog-route]');
  if(catalogLink){
    if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    e.preventDefault();
    if(!location.hash){
      if(NP.shop&&NP.shop.basket) NP.shop.basket.close(false);
      return;
    }
    goCatalog();
  }
});
root.addEventListener('click',function(e){
  var filter=e.target.closest&&e.target.closest('[data-filter]');
  if(!filter) return;
  applyFilter(filter.getAttribute('data-filter'),true);
  var state=history.state||{};
  state.filter=activeFilter;
  try { history.replaceState(state,''); } catch(err){}
});
function handleHistory(state){
  if(routeKey()===renderedRoute) return;
  state=state||{};
  var restore=routeId()?undefined:(typeof state.scroll==='number'?state.scroll:0);
  if(typeof state.catalogScroll==='number') lastCatalogScroll=state.catalogScroll;
  if(typeof state.catalogFocus==='string') lastCatalogFocus=state.catalogFocus;
  if(typeof state.focusId==='string') lastCatalogFocus=state.focusId;
  activeFilter=filterValue(state.filter||activeFilter);
  renderedRoute=routeKey();
  render(true,restore,routeId()?null:lastCatalogFocus);
}
addEventListener('popstate',function(e){ handleHistory(e.state); });
addEventListener('hashchange',function(){ handleHistory(history.state); });

var initial=routeId();
if(initial) lastCatalogFocus=initial;
try { history.replaceState(initial?{view:'product',id:initial,catalogScroll:0,catalogFocus:initial,filter:'all'}:{view:'catalog',scroll:0,filter:'all'},''); } catch(e){}
render(false);

})(window.NP);
