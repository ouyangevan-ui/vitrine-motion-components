// Sleeve pull product detail
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Mugs & cups",
  "name": "The Everyday Mug",
  "price": "$38",
  "priceNote": "Free shipping over $100",
  "blurb": "Our most-used shape: straight-sided, a little waisted, with a handle that fits three fingers. Thrown one at a time, so the drips are never quite the same twice.",
  "gallery": [
    {
      "caption": "Moss glaze",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "caption": "Oat glaze",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "caption": "Ink glaze",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "caption": "Set of four, mixed",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "optionLabel": "Glaze",
  "options": [
    {
      "name": "Moss",
      "price": "",
      "note": "In stock, ships in 2 days",
      "pic": "1"
    },
    {
      "name": "Oat",
      "price": "",
      "note": "In stock, ships in 2 days",
      "pic": "2"
    },
    {
      "name": "Ink",
      "price": "",
      "note": "Made to order, ships in 3 weeks",
      "pic": "3"
    },
    {
      "name": "Mixed set of 4",
      "price": "$140",
      "note": "One of each glaze, plus a surprise",
      "pic": "4"
    }
  ],
  "cta": {
    "text": "Buy from our shop",
    "link": "#"
  },
  "cta2": {
    "text": "Ask us a question",
    "link": "#"
  },
  "quote": "I drink everything out of this now. It's the right weight in the hand.",
  "quoteBy": "Priya, Leeds",
  "madeNote": "Thrown, trimmed and glazed by hand in our studio. Each one is a little different.",
  "details": [
    {
      "title": "How it's made",
      "body": "Each mug is thrown on the wheel from a stoneware clay dug forty miles from the studio, trimmed by hand the next day and fired twice. Small drips and specks in the glaze are part of it, not faults."
    },
    {
      "title": "Size",
      "body": "Holds 12 oz (350 ml). About 3.5 in tall and 3.25 in across the rim. Weighs around 380 g."
    },
    {
      "title": "Shipping & returns",
      "body": "Packed in a recycled box with paper padding. Free shipping over $100. Unused pieces can come back within 30 days, and if anything arrives broken, send us a photo and we'll replace it."
    },
    {
      "title": "Care",
      "body": "Dishwasher and microwave safe. Avoid sudden jumps in temperature, like going straight from the freezer into a hot oven."
    }
  ],
  "a11y": {
    "thumbs": "Product images",
    "thumb": "Image {n} of {total}"
  },
  "style": {
    "paper": "#f6f1e9",
    "ink": "#26211d",
    "muted": "#61584f",
    "line": "#e1d6c7",
    "line2": "#c2b29e",
    "stage": "#eadfd0",
    "sheet": "#fffcf6",
    "sleeve": "#c98f5c",
    "chip": "#efe6d8",
    "chipOn": "#fdf8ef",
    "clip": "#b8902c",
    "card": "#eee4d4",
    "accent": "#8a2f44",
    "onAccent": "#fff6ee",
    "draw1": "#6d7b48",
    "draw2": "#e6d8bd",
    "draw3": "#2e4868",
    "draw4": "#b86b46",
    "draw5": "#4a2f22",
    "draw6": "#f5ecdc",
    "base": "#f7f4ee",
    "text": "#1f2024",
    "subtle": "#5d5b60",
    "rule": "#dcd7cd",
    "highlight": "#8a2f44",
    "surface": "#fffdf8"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 6,
    "ratio": "square",
    "border": true,
    "details": true,
    "single": true,
    "mirror": false
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-sleeve-pull-product-detail",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"name","maxLength":60,"required":true},{"path":"price","maxLength":16},{"path":"priceNote","maxLength":48},{"path":"blurb","maxLength":240},{"path":"gallery.0.caption","maxLength":40},{"path":"gallery.1.caption","maxLength":40},{"path":"gallery.2.caption","maxLength":40},{"path":"gallery.3.caption","maxLength":40},{"path":"optionLabel","maxLength":20},{"path":"options.0.name","maxLength":20,"required":true},{"path":"options.0.price","maxLength":16},{"path":"options.0.note","maxLength":60},{"path":"options.0.pic","maxLength":1},{"path":"options.1.name","maxLength":20,"required":true},{"path":"options.1.price","maxLength":16},{"path":"options.1.note","maxLength":60},{"path":"options.1.pic","maxLength":1},{"path":"options.2.name","maxLength":20,"required":true},{"path":"options.2.price","maxLength":16},{"path":"options.2.note","maxLength":60},{"path":"options.2.pic","maxLength":1},{"path":"options.3.name","maxLength":20,"required":true},{"path":"options.3.price","maxLength":16},{"path":"options.3.note","maxLength":60},{"path":"options.3.pic","maxLength":1},{"path":"cta.text","maxLength":28},{"path":"cta2.text","maxLength":32},{"path":"quote","maxLength":160},{"path":"quoteBy","maxLength":32},{"path":"madeNote","maxLength":120},{"path":"details.0.title","maxLength":40,"required":true},{"path":"details.0.body","maxLength":600,"required":true},{"path":"details.1.title","maxLength":40,"required":true},{"path":"details.1.body","maxLength":600,"required":true},{"path":"details.2.title","maxLength":40,"required":true},{"path":"details.2.body","maxLength":600,"required":true},{"path":"details.3.title","maxLength":40,"required":true},{"path":"details.3.body","maxLength":600,"required":true},{"path":"a11y.thumbs","maxLength":32},{"path":"a11y.thumb","maxLength":40}],
  links: [{"path":"cta.link","maxLength":300},{"path":"cta2.link","maxLength":300}],
  slots: [{"path":"gallery.0.media","width":1000,"height":1000,"fit":"cover"},{"path":"gallery.1.media","width":1000,"height":1000,"fit":"cover"},{"path":"gallery.2.media","width":1000,"height":1000,"fit":"cover"},{"path":"gallery.3.media","width":1000,"height":1000,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":20}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
