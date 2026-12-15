// Spread letters wordmark opening
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "mark": "POGO",
  "label": "Pogo Coffee Roasters",
  "text": "Small-batch coffee roasted every Tuesday and delivered by Friday.",
  "media": [
    {
      "type": "image",
      "src": "media/pogo0.webp",
      "fitMode": "contain",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#f2f1ee",
    "text": "#141414",
    "accent": "#5a6b7d"
  },
  "motion": {
    "spread": 1.9,
    "origin": 0.5,
    "veil": 0.35
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-spread-letters-wordmark-opening",
  defaults,
  fields: [{"path":"mark","maxLength":16,"required":true},{"path":"label","maxLength":60},{"path":"text","maxLength":140}],
  links: [],
  slots: [{"path":"media.0","width":1800,"height":1100,"fit":"cover"}],
  motions: [{"path":"motion.spread","type":"range","min":0.8,"max":4},{"path":"motion.origin","type":"range","min":0,"max":1},{"path":"motion.veil","type":"range","min":0,"max":0.8}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
