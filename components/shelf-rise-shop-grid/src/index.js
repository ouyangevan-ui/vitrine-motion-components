// Shelf rise shop grid
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Shop the studio",
  "heading": "Made by hand, fired twice, ready for your table",
  "intro": "Small batches from our two-wheel studio. Every glaze runs a little differently, so no two pieces are quite the same.",
  "filterLabel": "Shop by",
  "allLabel": "All",
  "categories": [
    {
      "name": "Mugs & Cups"
    },
    {
      "name": "Bowls"
    },
    {
      "name": "Plates"
    },
    {
      "name": "Vases"
    },
    {
      "name": "Sets"
    },
    {
      "name": ""
    }
  ],
  "countNoun": "pieces",
  "countNounOne": "piece",
  "sortLabel": "Sort",
  "sorts": [
    {
      "label": "Featured"
    },
    {
      "label": "Price, low"
    },
    {
      "label": "Price, high"
    }
  ],
  "soldLabel": "Sold out",
  "products": [
    {
      "name": "Morning Mug",
      "cat": "1",
      "price": "$38",
      "note": "Cobalt · 12 oz",
      "tag": "New",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Short Tumbler",
      "cat": "1",
      "price": "$30",
      "note": "Celadon · 8 oz",
      "tag": "",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Latte Cup",
      "cat": "1",
      "price": "$34",
      "note": "Iron red · 10 oz",
      "tag": "Last few",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Ramen Bowl",
      "cat": "2",
      "price": "$56",
      "note": "Persimmon · 7 in",
      "tag": "",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Cereal Bowl",
      "cat": "2",
      "price": "$42",
      "note": "Oat speckle · 6 in",
      "tag": "",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Nesting Bowls, set of 3",
      "cat": "5",
      "price": "$118",
      "note": "Cobalt, oat & persimmon",
      "tag": "",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Dinner Plate",
      "cat": "3",
      "price": "$48",
      "note": "Oat speckle · 10.5 in",
      "tag": "",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Side Plate",
      "cat": "3",
      "price": "$36",
      "note": "Celadon · 8 in",
      "tag": "Sold out",
      "link": "#",
      "cta": {
        "text": "Notify me",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Serving Platter",
      "cat": "3",
      "price": "$95",
      "note": "Iron red · 14 in",
      "tag": "",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Bud Vase",
      "cat": "4",
      "price": "$44",
      "note": "Butter yellow · 5 in tall",
      "tag": "",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Bottle Vase",
      "cat": "4",
      "price": "$78",
      "note": "Cobalt drip · 11 in tall",
      "tag": "New",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Table for Two",
      "cat": "5",
      "price": "$210",
      "note": "2 plates, 2 bowls, 2 mugs",
      "tag": "",
      "link": "#",
      "cta": {
        "text": "Add",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "media2": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "emptyText": "Nothing on this shelf right now.",
  "emptyCta": {
    "text": "Ask about a custom piece",
    "link": "#"
  },
  "footnote": "Pieces ship in 3–5 days, wrapped in recycled paper. Free studio pickup on Saturdays.",
  "cta": {
    "text": "Visit the studio",
    "link": "#"
  },
  "a11y": {
    "sorted": "Sorted: {label}"
  },
  "style": {
    "paper": "#f5f0e8",
    "ink": "#221d18",
    "muted": "#6a6057",
    "tile": "#ebe3d6",
    "tileDim": "#e0dbd3",
    "tileShadow": "#d6ccbd",
    "shelf": "#9c6a43",
    "tint": "#e6dccb",
    "line": "#d8cdbd",
    "line2": "#a89c8c",
    "accent": "#b9472a",
    "onAccent": "#fbf7f1",
    "glaze1": "#2a48b0",
    "glaze2": "#e36a3c",
    "glaze3": "#93b39c",
    "glaze4": "#8e3b26",
    "glaze5": "#e9dfcd",
    "glaze6": "#e8c25a",
    "glazeDim": "#c9c2b8",
    "base": "#f7f5f0",
    "text": "#1d1b20",
    "subtle": "#5e5a63",
    "rule": "#ddd8cf",
    "highlight": "#b4532a",
    "surface": "#fffdf9"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 6,
    "rail": true,
    "sort": true,
    "counts": false,
    "columns": "auto"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "sampleNames": new Set(["morning mug","short tumbler","latte cup","ramen bowl","cereal bowl","nesting bowls, set of 3","dinner plate","side plate","serving platter","bud vase","bottle vase","table for two","espresso cup","pasta bowl","salad plate","ikebana dish","pour-over set","stacking mug","rice bowl","butter dish","pitcher vase","dipping bowls, set of 4","travel cup","large fruit bowl"]) };

export const { tagName, mount } = defineElement({
  tag: "vt-shelf-rise-shop-grid",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":180},{"path":"filterLabel","maxLength":20},{"path":"allLabel","maxLength":14},{"path":"categories.0.name","maxLength":20},{"path":"categories.1.name","maxLength":20},{"path":"categories.2.name","maxLength":20},{"path":"categories.3.name","maxLength":20},{"path":"categories.4.name","maxLength":20},{"path":"categories.5.name","maxLength":20},{"path":"countNoun","maxLength":16},{"path":"countNounOne","maxLength":16},{"path":"sortLabel","maxLength":12},{"path":"sorts.0.label","maxLength":16},{"path":"sorts.1.label","maxLength":16},{"path":"sorts.2.label","maxLength":16},{"path":"soldLabel","maxLength":16},{"path":"products.0.name","maxLength":48,"required":true},{"path":"products.0.cat","maxLength":20},{"path":"products.0.price","maxLength":16},{"path":"products.0.note","maxLength":48},{"path":"products.0.tag","maxLength":14},{"path":"products.0.cta.text","maxLength":14},{"path":"products.1.name","maxLength":48,"required":true},{"path":"products.1.cat","maxLength":20},{"path":"products.1.price","maxLength":16},{"path":"products.1.note","maxLength":48},{"path":"products.1.tag","maxLength":14},{"path":"products.1.cta.text","maxLength":14},{"path":"products.2.name","maxLength":48,"required":true},{"path":"products.2.cat","maxLength":20},{"path":"products.2.price","maxLength":16},{"path":"products.2.note","maxLength":48},{"path":"products.2.tag","maxLength":14},{"path":"products.2.cta.text","maxLength":14},{"path":"products.3.name","maxLength":48,"required":true},{"path":"products.3.cat","maxLength":20},{"path":"products.3.price","maxLength":16},{"path":"products.3.note","maxLength":48},{"path":"products.3.tag","maxLength":14},{"path":"products.3.cta.text","maxLength":14},{"path":"products.4.name","maxLength":48,"required":true},{"path":"products.4.cat","maxLength":20},{"path":"products.4.price","maxLength":16},{"path":"products.4.note","maxLength":48},{"path":"products.4.tag","maxLength":14},{"path":"products.4.cta.text","maxLength":14},{"path":"products.5.name","maxLength":48,"required":true},{"path":"products.5.cat","maxLength":20},{"path":"products.5.price","maxLength":16},{"path":"products.5.note","maxLength":48},{"path":"products.5.tag","maxLength":14},{"path":"products.5.cta.text","maxLength":14},{"path":"products.6.name","maxLength":48,"required":true},{"path":"products.6.cat","maxLength":20},{"path":"products.6.price","maxLength":16},{"path":"products.6.note","maxLength":48},{"path":"products.6.tag","maxLength":14},{"path":"products.6.cta.text","maxLength":14},{"path":"products.7.name","maxLength":48,"required":true},{"path":"products.7.cat","maxLength":20},{"path":"products.7.price","maxLength":16},{"path":"products.7.note","maxLength":48},{"path":"products.7.tag","maxLength":14},{"path":"products.7.cta.text","maxLength":14},{"path":"products.8.name","maxLength":48,"required":true},{"path":"products.8.cat","maxLength":20},{"path":"products.8.price","maxLength":16},{"path":"products.8.note","maxLength":48},{"path":"products.8.tag","maxLength":14},{"path":"products.8.cta.text","maxLength":14},{"path":"products.9.name","maxLength":48,"required":true},{"path":"products.9.cat","maxLength":20},{"path":"products.9.price","maxLength":16},{"path":"products.9.note","maxLength":48},{"path":"products.9.tag","maxLength":14},{"path":"products.9.cta.text","maxLength":14},{"path":"products.10.name","maxLength":48,"required":true},{"path":"products.10.cat","maxLength":20},{"path":"products.10.price","maxLength":16},{"path":"products.10.note","maxLength":48},{"path":"products.10.tag","maxLength":14},{"path":"products.10.cta.text","maxLength":14},{"path":"products.11.name","maxLength":48,"required":true},{"path":"products.11.cat","maxLength":20},{"path":"products.11.price","maxLength":16},{"path":"products.11.note","maxLength":48},{"path":"products.11.tag","maxLength":14},{"path":"products.11.cta.text","maxLength":14},{"path":"emptyText","maxLength":60},{"path":"emptyCta.text","maxLength":28},{"path":"footnote","maxLength":140},{"path":"cta.text","maxLength":26},{"path":"a11y.sorted","maxLength":40}],
  links: [{"path":"products.0.link","maxLength":300},{"path":"products.0.cta.link","maxLength":300},{"path":"products.1.link","maxLength":300},{"path":"products.1.cta.link","maxLength":300},{"path":"products.2.link","maxLength":300},{"path":"products.2.cta.link","maxLength":300},{"path":"products.3.link","maxLength":300},{"path":"products.3.cta.link","maxLength":300},{"path":"products.4.link","maxLength":300},{"path":"products.4.cta.link","maxLength":300},{"path":"products.5.link","maxLength":300},{"path":"products.5.cta.link","maxLength":300},{"path":"products.6.link","maxLength":300},{"path":"products.6.cta.link","maxLength":300},{"path":"products.7.link","maxLength":300},{"path":"products.7.cta.link","maxLength":300},{"path":"products.8.link","maxLength":300},{"path":"products.8.cta.link","maxLength":300},{"path":"products.9.link","maxLength":300},{"path":"products.9.cta.link","maxLength":300},{"path":"products.10.link","maxLength":300},{"path":"products.10.cta.link","maxLength":300},{"path":"products.11.link","maxLength":300},{"path":"products.11.cta.link","maxLength":300},{"path":"emptyCta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [{"path":"products.0.media","width":800,"height":920,"fit":"cover"},{"path":"products.0.media2","width":800,"height":920,"fit":"cover"},{"path":"products.1.media","width":800,"height":920,"fit":"cover"},{"path":"products.1.media2","width":800,"height":920,"fit":"cover"},{"path":"products.2.media","width":800,"height":920,"fit":"cover"},{"path":"products.2.media2","width":800,"height":920,"fit":"cover"},{"path":"products.3.media","width":800,"height":920,"fit":"cover"},{"path":"products.3.media2","width":800,"height":920,"fit":"cover"},{"path":"products.4.media","width":800,"height":920,"fit":"cover"},{"path":"products.4.media2","width":800,"height":920,"fit":"cover"},{"path":"products.5.media","width":800,"height":920,"fit":"cover"},{"path":"products.5.media2","width":800,"height":920,"fit":"cover"},{"path":"products.6.media","width":800,"height":920,"fit":"cover"},{"path":"products.6.media2","width":800,"height":920,"fit":"cover"},{"path":"products.7.media","width":800,"height":920,"fit":"cover"},{"path":"products.7.media2","width":800,"height":920,"fit":"cover"},{"path":"products.8.media","width":800,"height":920,"fit":"cover"},{"path":"products.8.media2","width":800,"height":920,"fit":"cover"},{"path":"products.9.media","width":800,"height":920,"fit":"cover"},{"path":"products.9.media2","width":800,"height":920,"fit":"cover"},{"path":"products.10.media","width":800,"height":920,"fit":"cover"},{"path":"products.10.media2","width":800,"height":920,"fit":"cover"},{"path":"products.11.media","width":800,"height":920,"fit":"cover"},{"path":"products.11.media2","width":800,"height":920,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
