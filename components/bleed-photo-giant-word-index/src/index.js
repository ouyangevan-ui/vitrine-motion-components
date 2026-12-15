// Bleed photo giant word index
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './style.js';
import { setup } from './effect.js';

export const defaults = {
  "title": "Stillness",
  "kicker": "Quiet rooms for open offices",
  "indexLabel": "In this chapter",
  "index": [
    {
      "label": "Booths",
      "href": ""
    },
    {
      "label": "Felt",
      "href": ""
    },
    {
      "label": "Light",
      "href": ""
    },
    {
      "label": "Delivery",
      "href": ""
    }
  ],
  "lede": "A booth by the window, a felt lining and a door that closes softly. Room for one call, or two people and a laptop.",
  "link": {
    "label": "See the booths",
    "href": "#"
  },
  "a11y": {
    "current": "current",
    "indexName": "Contents"
  },
  "photo": {
    "type": "image",
    "src": "media/space3.webp",
    "alt": "",
    "fitMode": "cover",
    "focus": {
      "x": 0.5,
      "y": 0.5
    },
    "focusNarrow": null
  },
  "style": {
    "light": "#f4ede1",
    "shade": "#15120e",
    "accent": "#e7c38b",
    "paper": "#f4ede1",
    "ink": "#15120e"
  },
  "motion": {
    "headingLevel": "h1",
    "wordSize": "huge",
    "parallax": 40,
    "litFollow": true,
    "litIndex": 1,
    "imageShade": 85,
    "glideMs": 90,
    "palette": "brand"
  },
  "font": {
    "serif": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-bleed-photo-giant-word-index",
  defaults,
  fields: [{"path":"title","required":true,"maxLength":16},{"path":"kicker","maxLength":40},{"path":"indexLabel","maxLength":24},{"path":"lede","maxLength":220},{"path":"link.label","maxLength":28},{"path":"a11y.current","maxLength":20},{"path":"a11y.indexName","maxLength":32},{"path":"index.0.label","maxLength":42},{"path":"index.1.label","maxLength":42},{"path":"index.2.label","maxLength":42},{"path":"index.3.label","maxLength":42}],
  links: [{"path":"link.href"},{"path":"index.0.href"},{"path":"index.1.href"},{"path":"index.2.href"},{"path":"index.3.href"}],
  slots: [{"path":"photo","width":2400,"height":1500,"fit":"cover","resize":false}],
  motions: [{"path":"motion.parallax","type":"range","min":0,"max":60},{"path":"motion.litIndex","type":"range","min":1,"max":6},{"path":"motion.imageShade","type":"range","min":0,"max":100},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
