// Divider tab category cards
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Browse the shop",
  "heading": "Start with a shelf",
  "intro": "Four rooms' worth of useful things, sorted the way the shop is laid out. Pick a shelf and have a look round.",
  "cta": {
    "text": "See everything",
    "link": "#"
  },
  "categories": [
    {
      "name": "Kitchen & Table",
      "count": "",
      "blurb": "Bowls, boards and spoons we use at home, plus the good dish soap.",
      "link": "#",
      "linkText": "Browse",
      "art": "bowls",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Garden",
      "count": "",
      "blurb": "Pots, seeds, twine and a trowel that will outlast you.",
      "link": "#",
      "linkText": "Browse",
      "art": "plant",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Bath & Laundry",
      "count": "",
      "blurb": "Linen towels, wooden pegs and soap cut from the block.",
      "link": "#",
      "linkText": "Browse",
      "art": "towel",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Paper & Post",
      "count": "",
      "blurb": "Notebooks, envelopes, stamps and the pencils from the counter.",
      "link": "#",
      "linkText": "Browse",
      "art": "paper",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "style": {
    "paper": "#f5efe3",
    "ink": "#221f1b",
    "muted": "#5e574c",
    "line": "#d8cdb9",
    "card1": "#e9b54d",
    "card2": "#9dbfa4",
    "card3": "#e49a7c",
    "card4": "#a9bcdd",
    "stage": "#fbf7ee",
    "accent": "#b0402b",
    "draw1": "#c4623b",
    "draw2": "#3e5a47",
    "draw3": "#ecc76c",
    "draw4": "#7a5939",
    "draw5": "#f6efe1",
    "base": "#f7f4ee",
    "text": "#1f2024",
    "subtle": "#5d5b60",
    "rule": "#dcd7cd",
    "highlight": "#c0612e",
    "surface": "#fffdf8"
  },
  "motion": {
    "palette": "brand",
    "layout": "even",
    "density": 1,
    "radius": 10,
    "fan": true,
    "stagger": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-divider-tab-category-cards",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":56,"required":true},{"path":"intro","maxLength":160},{"path":"cta.text","maxLength":24},{"path":"categories.0.name","maxLength":24,"required":true},{"path":"categories.0.count","maxLength":18},{"path":"categories.0.blurb","maxLength":90},{"path":"categories.0.linkText","maxLength":16},{"path":"categories.0.art","maxLength":8},{"path":"categories.1.name","maxLength":24,"required":true},{"path":"categories.1.count","maxLength":18},{"path":"categories.1.blurb","maxLength":90},{"path":"categories.1.linkText","maxLength":16},{"path":"categories.1.art","maxLength":8},{"path":"categories.2.name","maxLength":24,"required":true},{"path":"categories.2.count","maxLength":18},{"path":"categories.2.blurb","maxLength":90},{"path":"categories.2.linkText","maxLength":16},{"path":"categories.2.art","maxLength":8},{"path":"categories.3.name","maxLength":24,"required":true},{"path":"categories.3.count","maxLength":18},{"path":"categories.3.blurb","maxLength":90},{"path":"categories.3.linkText","maxLength":16},{"path":"categories.3.art","maxLength":8}],
  links: [{"path":"cta.link","maxLength":300},{"path":"categories.0.link","maxLength":300},{"path":"categories.1.link","maxLength":300},{"path":"categories.2.link","maxLength":300},{"path":"categories.3.link","maxLength":300}],
  slots: [{"path":"categories.0.media","width":800,"height":1000,"fit":"cover"},{"path":"categories.1.media","width":800,"height":1000,"fit":"cover"},{"path":"categories.2.media","width":800,"height":1000,"fit":"cover"},{"path":"categories.3.media","width":800,"height":1000,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":20}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
