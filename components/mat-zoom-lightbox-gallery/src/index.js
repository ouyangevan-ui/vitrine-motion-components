// Mat zoom lightbox gallery
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Gallery",
  "heading": "A look around the inn",
  "intro": "Twelve rooms, one dining room and a walled garden that runs down to the marsh. Tap any photo to see it larger.",
  "filterLabel": "Filter",
  "filterAll": "All",
  "items": [
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "Room 4, with the morning light",
      "tag": "Rooms",
      "link": {
        "text": "See the rooms",
        "link": "#"
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "Crab on toast, the lunch favourite",
      "tag": "Food",
      "link": {
        "text": "View the menu",
        "link": "#"
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "The walled garden in June",
      "tag": "Garden",
      "link": {
        "text": "",
        "link": ""
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "Window seat in the attic suite",
      "tag": "Rooms",
      "link": {
        "text": "",
        "link": ""
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "Breakfast is served until eleven",
      "tag": "Food",
      "link": {
        "text": "",
        "link": ""
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "The path down to the marsh",
      "tag": "Garden",
      "link": {
        "text": "",
        "link": ""
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "Linen, oak and a very deep bath",
      "tag": "Rooms",
      "link": {
        "text": "",
        "link": ""
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "The bar after dark",
      "tag": "Food",
      "link": {
        "text": "",
        "link": ""
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "Fig tree by the kitchen door",
      "tag": "Garden",
      "link": {
        "text": "",
        "link": ""
      }
    }
  ],
  "footnote": "More photos on our Instagram.",
  "cta": {
    "text": "Book a stay",
    "link": "#"
  },
  "style": {
    "paper": "#f4ecdf",
    "ink": "#1f2b57",
    "muted": "#4b5373",
    "line": "#d6cab4",
    "accent": "#d3492f",
    "accentInk": "#b23a22",
    "mat": "#e6d9c2",
    "matHover": "#dacfbc",
    "veil": "#f4ecdf",
    "ph0": "#c9d6ee",
    "ph1": "#f0c3ad",
    "ph2": "#c7d4bf",
    "ph3": "#f1dc9f",
    "phA": "#2a3a78",
    "phB": "#d3492f",
    "base": "#f7f4ee",
    "text": "#1a1c21",
    "subtle": "#5d616b",
    "rule": "#dcd8d0",
    "highlight": "#b4532a",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 4,
    "cell": "square",
    "fit": "mat",
    "filter": true,
    "captions": true,
    "showCounts": true
  },
  "counts": {
    "other": "{n} photos",
    "one": "{n} photo"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  },
  "a11y": {
    "open": "Open photo {n} of {total}",
    "photo": "Photo {n} of {total}",
    "prev": "Previous photo",
    "next": "Next photo",
    "close": "Close"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-mat-zoom-lightbox-gallery",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":180},{"path":"filterLabel","maxLength":16},{"path":"filterAll","maxLength":16,"required":true},{"path":"items.0.caption","maxLength":80},{"path":"items.0.tag","maxLength":20},{"path":"items.0.link.text","maxLength":24},{"path":"items.1.caption","maxLength":80},{"path":"items.1.tag","maxLength":20},{"path":"items.1.link.text","maxLength":24},{"path":"items.2.caption","maxLength":80},{"path":"items.2.tag","maxLength":20},{"path":"items.2.link.text","maxLength":24},{"path":"items.3.caption","maxLength":80},{"path":"items.3.tag","maxLength":20},{"path":"items.3.link.text","maxLength":24},{"path":"items.4.caption","maxLength":80},{"path":"items.4.tag","maxLength":20},{"path":"items.4.link.text","maxLength":24},{"path":"items.5.caption","maxLength":80},{"path":"items.5.tag","maxLength":20},{"path":"items.5.link.text","maxLength":24},{"path":"items.6.caption","maxLength":80},{"path":"items.6.tag","maxLength":20},{"path":"items.6.link.text","maxLength":24},{"path":"items.7.caption","maxLength":80},{"path":"items.7.tag","maxLength":20},{"path":"items.7.link.text","maxLength":24},{"path":"items.8.caption","maxLength":80},{"path":"items.8.tag","maxLength":20},{"path":"items.8.link.text","maxLength":24},{"path":"counts.other","maxLength":24},{"path":"counts.one","maxLength":24},{"path":"footnote","maxLength":110},{"path":"cta.text","maxLength":26},{"path":"a11y.open","maxLength":48},{"path":"a11y.photo","maxLength":48},{"path":"a11y.prev","maxLength":32},{"path":"a11y.next","maxLength":32},{"path":"a11y.close","maxLength":24}],
  links: [{"path":"items.0.link.link","maxLength":600},{"path":"items.1.link.link","maxLength":600},{"path":"items.2.link.link","maxLength":600},{"path":"items.3.link.link","maxLength":600},{"path":"items.4.link.link","maxLength":600},{"path":"items.5.link.link","maxLength":600},{"path":"items.6.link.link","maxLength":600},{"path":"items.7.link.link","maxLength":600},{"path":"items.8.link.link","maxLength":600},{"path":"cta.link","maxLength":600}],
  slots: [{"path":"items.0.image","width":1600,"height":1200,"fit":"cover","resize":true},{"path":"items.1.image","width":1600,"height":1200,"fit":"cover","resize":true},{"path":"items.2.image","width":1600,"height":1200,"fit":"cover","resize":true},{"path":"items.3.image","width":1600,"height":1200,"fit":"cover","resize":true},{"path":"items.4.image","width":1600,"height":1200,"fit":"cover","resize":true},{"path":"items.5.image","width":1600,"height":1200,"fit":"cover","resize":true}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
