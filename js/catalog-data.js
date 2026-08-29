/* Ninth Pour - catalog-data.js
   Canonical structured data for the full shelf, basket and product pages. */

window.NP = window.NP || {};
(function (NP) {
"use strict";

var products = [
  {
    id:"light", kind:"coffee", group:"regular", name:"Ninth Light", price:14, unit:"250g",
    image:"assets/bag-light.webp",
    alt:"A bone white Ninth Pour bag standing on an oak counter in window light",
    summary:"Red apple, brown sugar, a clean finish. The one to drink black.",
    meta:"250g · Filter roast", availability:"Always here", label:"Regular coffee",
    printClass:"print-light", bagName:"Light", bagOrigin:"Ethiopia · Guji",
    notes:["Red apple","Brown sugar","Clean finish"],
    detail:[
      "Ninth Light is the clear, easy end of the shelf: sweet enough to drink without thinking and bright enough not to disappear once it cools.",
      "We roast it gently for filter brewing, keeping the fruit intact and the finish tidy rather than pushing it towards smoke or bitterness."
    ],
    facts:[["Origin","Guji, Ethiopia"],["Process","Washed"],["Roast","Light · Filter"],["Best with","V60, AeroPress, batch brew"]]
  },
  {
    id:"dark", kind:"coffee", group:"regular", name:"Ninth Dark", price:14, unit:"250g",
    image:"assets/bag-dark.webp",
    alt:"A deep brown Ninth Pour bag standing on an oak counter in window light",
    summary:"Cocoa, toasted hazelnut, a heavy body. Made for milk and it holds up to it.",
    meta:"250g · Espresso roast", availability:"Always here", label:"Regular coffee",
    printClass:"print-dark", bagName:"Dark", bagOrigin:"Brazil · Cerrado",
    notes:["Cocoa","Toasted hazelnut","Heavy body"],
    detail:[
      "Ninth Dark is built for the cups that need some weight. It is round, chocolate-led and deliberately low on sharp acidity.",
      "It works as a straight espresso, but its real trick is staying recognisably coffee after milk, ice or a spoonful of sugar arrives."
    ],
    facts:[["Origin","Cerrado, Brazil"],["Process","Natural"],["Roast","Dark · Espresso"],["Best with","Espresso, moka pot, milk"]]
  },
  {
    id:"decaf", kind:"coffee", group:"regular", name:"Ninth Decaf", price:14, unit:"250g",
    image:"assets/bag-decaf.webp",
    alt:"A sage green Ninth Pour bag standing on an oak counter in window light",
    summary:"Cocoa and dried fig, without the part that keeps you up. Sugarcane process.",
    meta:"250g · Sugarcane decaf", availability:"Always here", label:"Regular coffee",
    printClass:"print-decaf", bagName:"Decaf", bagOrigin:"Colombia · Huila",
    notes:["Cocoa","Dried fig","Soft finish"],
    detail:[
      "Ninth Decaf is treated like a coffee, not an apology. It has the same price, the same Monday roast and the same full bag as everything else.",
      "The caffeine is removed with a sugarcane-derived process before roasting, leaving a soft cup with enough sweetness to stand on its own."
    ],
    facts:[["Origin","Huila, Colombia"],["Process","Sugarcane decaf"],["Roast","Medium"],["Best with","Filter, espresso, after dinner"]]
  },
  {
    id:"kenya", kind:"coffee", group:"seasonal", name:"Kenya, Nyeri", price:14, unit:"250g",
    image:"assets/bag-kenya.webp",
    alt:"A terracotta red Ninth Pour bag standing on an oak counter in window light",
    summary:"Blackcurrant, tomato leaf and an acidity that wakes you up properly.",
    meta:"250g · Washed · Filter roast", availability:"This month", label:"Seasonal coffee",
    printClass:"print-kenya", bagName:"Kenya", bagOrigin:"Nyeri · Washed",
    notes:["Blackcurrant","Tomato leaf","Bright acidity"],
    detail:[
      "This Nyeri lot is the loud one: dark fruit first, a green savoury edge behind it, then a clean and very bright finish.",
      "Brew it as a filter and let it cool for a few minutes. The cup opens as the temperature drops, which is where the blackcurrant becomes clearest."
    ],
    facts:[["Origin","Nyeri, Kenya"],["Process","Washed"],["Roast","Light · Filter"],["Best with","V60, Kalita, AeroPress"]]
  },
  {
    id:"sumatra", kind:"coffee", group:"seasonal", name:"Sumatra, Aceh", price:14, unit:"250g",
    image:"assets/bag-sumatra.webp",
    alt:"A slate blue Ninth Pour bag standing on an oak counter in window light",
    summary:"Cedar, dark chocolate and something faintly savoury. Not for everyone, loved by some.",
    meta:"250g · Wet hulled · Espresso roast", availability:"This month", label:"Seasonal coffee",
    printClass:"print-sumatra", bagName:"Sumatra", bagOrigin:"Aceh · Wet hulled",
    notes:["Cedar","Dark chocolate","Savoury finish"],
    detail:[
      "Sumatra, Aceh is the deepest coffee here. Wet hulling gives it the earthy, cedar-like character that makes the cup feel almost tactile.",
      "It is excellent through a moka pot or espresso machine and unusually good beside something sweet. It is not trying to please everybody."
    ],
    facts:[["Origin","Aceh, Sumatra"],["Process","Wet hulled"],["Roast","Medium-dark · Espresso"],["Best with","Espresso, moka pot, French press"]]
  },
  {
    id:"guatemala", kind:"coffee", group:"seasonal", name:"Guatemala, Huehuetenango", price:14, unit:"250g",
    image:"assets/bag-guatemala.webp",
    alt:"A golden ochre Ninth Pour bag standing on an oak counter in window light",
    summary:"Milk chocolate, orange peel and the easiest cup on this page.",
    meta:"250g · Washed · Filter roast", availability:"This month", label:"Seasonal coffee",
    printClass:"print-guate", bagName:"Guatemala", bagOrigin:"Huehuetenango",
    notes:["Milk chocolate","Orange peel","Round finish"],
    detail:[
      "Guatemala, Huehuetenango sits between Light and Dark: chocolate enough to feel familiar, with a small orange lift that keeps it awake.",
      "It is the forgiving bag on the shelf. Use a dripper, a cafetière or the coffee maker already on your counter and it will behave itself."
    ],
    facts:[["Origin","Huehuetenango, Guatemala"],["Process","Washed"],["Roast","Medium-light · Filter"],["Best with","Dripper, French press, batch brew"]]
  },
  {
    id:"dripper", kind:"kit", group:"kit", name:"The dripper", price:28, unit:"ceramic",
    image:"assets/kit-dripper.webp",
    alt:"A bone white ceramic pour over coffee dripper on an oak counter",
    summary:"A plain ceramic cone. No ridges to argue about, no plastic to stain.",
    meta:"Ceramic · One or two cups", availability:"Made to keep", label:"Brewing kit",
    stampClass:"stamp-dripper", notes:["Ceramic","One or two cups","Paper filter"],
    detail:[
      "The dripper is intentionally uncomplicated: one solid ceramic cone, a wide base and enough room for a one- or two-cup brew.",
      "Preheat it, add a paper filter and pour steadily. There is no proprietary technique hiding in the box and no app waiting afterwards."
    ],
    facts:[["Material","Glazed ceramic"],["Capacity","One or two cups"],["Filter","Standard cone paper"],["Care","Dishwasher safe"]]
  },
  {
    id:"grinder", kind:"kit", group:"kit", name:"The grinder", price:68, unit:"hand crank",
    image:"assets/kit-grinder.webp",
    alt:"A pale oak hand coffee grinder with a steel crank on an oak counter",
    summary:"Steel burrs in an oak body. Grinding it yourself is the one upgrade that always works.",
    meta:"Oak and steel · Hand crank", availability:"Made to keep", label:"Brewing kit",
    stampClass:"stamp-grinder", notes:["Steel burrs","Stepped adjustment","30g capacity"],
    detail:[
      "The grinder puts the useful part first: a stable pair of steel burrs and a clear stepped adjustment, housed in oak because it feels good in the hand.",
      "It holds enough for two generous cups and packs down without a cable, battery or glass chamber to worry about."
    ],
    facts:[["Body","Oak and stainless steel"],["Burrs","Conical steel"],["Capacity","30g coffee"],["Adjustment","Stepped · filter to espresso"]]
  },
  {
    id:"mug", kind:"kit", group:"kit", name:"The mug", price:16, unit:"300ml",
    image:"assets/kit-mug.webp",
    alt:"A sage green stoneware mug on an oak counter",
    summary:"Thick stoneware that holds the heat. Three hundred millilitres, which is a real cup.",
    meta:"Stoneware · 300ml", availability:"Made to keep", label:"Brewing kit",
    stampClass:"stamp-mug", notes:["Stoneware","300ml","Sage glaze"],
    detail:[
      "The mug is heavy enough to stay warm on a desk and broad enough at the rim that the coffee does not feel trapped inside it.",
      "The glaze varies a little from piece to piece. That is what fired stoneware does, and we would rather keep that than paint it uniform."
    ],
    facts:[["Material","Glazed stoneware"],["Capacity","300ml"],["Finish","Sage green"],["Care","Dishwasher safe"]]
  }
];

var byId=Object.create(null);
products.forEach(function(product){ byId[product.id]=product; });
NP.catalog=products;
NP.productById=byId;

})(window.NP);
