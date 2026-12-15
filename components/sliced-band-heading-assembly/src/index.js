// Sliced band heading assembly
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "About the studio",
  "text": "We are a team of six in a converted print works, making brands and websites for independent shops, makers and small hotels.",
  "lines": [
    "Made by",
    "a small team,",
    "on purpose",
    ""
  ],
  "media": [
    {
      "type": "image",
      "src": "media/desk.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#efece6",
    "ink": "#151515",
    "accent": "#b5452f"
  },
  "motion": {
    "bands": 3,
    "spread": 0.7,
    "piece": 0.5,
    "stagger": 0.16,
    "from": "below",
    "align": "end"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-sliced-band-heading-assembly",
  defaults,
  fields: [{"path":"label","maxLength":40},{"path":"text","maxLength":200},{"path":"lines.0","maxLength":40,"required":true},{"path":"lines.1","maxLength":40},{"path":"lines.2","maxLength":40},{"path":"lines.3","maxLength":40}],
  links: [],
  slots: [{"path":"media.0","width":800,"height":1000,"fit":"cover","resize":true}],
  motions: [{"path":"motion.bands","type":"range","min":2,"max":4},{"path":"motion.spread","type":"range","min":0.2,"max":1.5},{"path":"motion.piece","type":"range","min":0.25,"max":1.2},{"path":"motion.stagger","type":"range","min":0,"max":0.5}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
