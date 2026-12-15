// Typed lines tall photo pan
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "title": "Every room keeps a slower clock — we photograph what it remembers.",
  "caption": "Photography studio, Porto",
  "hero": {
    "media": {
      "type": "image",
      "src": "media/space1.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50,
      "alt": "Image"
    }
  },
  "tall": {
    "media": {
      "type": "image",
      "src": "media/tall.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50,
      "alt": "Image"
    }
  },
  "lines": [
    "Most days move at one steady tempo.",
    "Then a single moment slips out of step.",
    "We are there to hold it still for you."
  ],
  "style": {
    "ground": "#0f0f0e",
    "ink": "#f1f0ec",
    "veil": "#000000"
  },
  "motion": {
    "type": 2.6,
    "erase": 1.2,
    "veil": 0.3,
    "mono": true,
    "caret": true,
    "glideMs": 80,
    "headingLevel": "h1"
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-typed-lines-tall-photo-pan",
  defaults,
  fields: [{"path":"title","maxLength":90},{"path":"caption","maxLength":40},{"path":"lines.0","maxLength":70},{"path":"lines.1","maxLength":70},{"path":"lines.2","maxLength":70}],
  links: [],
  slots: [{"path":"hero.media","width":1920,"height":1080,"fit":"cover","resize":false},{"path":"tall.media","width":1200,"height":1800,"fit":"cover","resize":false}],
  motions: [{"path":"motion.type","type":"range","min":1.6,"max":4},{"path":"motion.erase","type":"range","min":0,"max":2},{"path":"motion.veil","type":"range","min":0,"max":0.6},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
