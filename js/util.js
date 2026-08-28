/* Ninth Pour - util.js
   The five things more than one component needs. Everything else keeps itself
   to itself: each file below is its own closure and talks to the others only
   through NP. Classic scripts, not modules, so the page still opens by
   double-clicking index.html - file:// blocks module imports. */

window.NP = window.NP || {};
(function (NP) {

/* one query object, so every component sees the same live match */
NP.reduce = matchMedia('(prefers-reduced-motion: reduce)');

/* deterministic noise, so the motes and the caption jitter land the same
   way on every load instead of shimmering differently each refresh */
NP.rng = function (seed) { var s = seed >>> 0;
  return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
};

NP.clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };
NP.smoothstep = function (p, e0, e1) { var t = Math.min(1, Math.max(0, (p - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };

/* splits a line into words and characters so the hero can animate them */
NP.splitText = function (el, mode, emIndex) {
  var text = el.textContent.trim();
  var r = NP.rng(text.length * 7919 + 13);
  var hidden = document.createElement('span');
  hidden.className='vh'; hidden.textContent=text;
  var vis = document.createElement('span');
  vis.setAttribute('aria-hidden','true');
  var words = text.split(' ');
  var totalChars = text.replace(/ /g,'').length, ci=0;
  words.forEach(function(word,wi){
    var w=document.createElement('span'); w.className='w';
    if(emIndex!==null && wi===emIndex) w.className+=' em';
    if(mode==='word'){
      w.style.setProperty('--th', (wi/Math.max(1,words.length))*0.5 + r()*0.05);
      w.textContent = word;
    } else {
      for(var i=0;i<word.length;i++){
        var c=document.createElement('span'); c.className='c';
        c.textContent=word[i];
        c.style.setProperty('--th', (ci/Math.max(1,totalChars))*0.42 + r()*0.10);
        c.style.setProperty('--jx', ((r()*2-1)*30).toFixed(1)+'px');
        c.style.setProperty('--jy', ((r()*2-1)*26).toFixed(1)+'px');
        c.style.setProperty('--jr', ((r()*2-1)*16).toFixed(1)+'deg');
        w.appendChild(c); ci++;
      }
    }
    vis.appendChild(w);
    if(wi<words.length-1) vis.appendChild(document.createTextNode(' '));
  });
  el.textContent='';
  el.appendChild(hidden); el.appendChild(vis);
};

})(window.NP);
