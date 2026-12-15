// Stacking step cards
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "How it works",
  "heading": "Four steps, no surprises",
  "steps": [
    {
      "title": "Listen",
      "text": "A first call to understand what you sell, who buys it and what has to be true when we're done."
    },
    {
      "title": "Sketch",
      "text": "Rough directions on paper and in the browser, so you can react to something real early."
    },
    {
      "title": "Build",
      "text": "We make the chosen direction properly: copy, pictures, motion and the small details."
    },
    {
      "title": "Launch",
      "text": "We ship it, check it on real phones and stay around for the first few weeks."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "media/space1.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/lampC.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/watchB.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/bag1.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#111317",
    "text": "#f5f4f0",
    "accent": "#f2b84b",
    "ink": "#14161a",
    "paper": "#ece9e1",
    "slate": "#2a2e36",
    "tint": "#c5d3cc"
  },
  "motion": {
    "gap": 0.2,
    "shrink": 0.04,
    "dim": 0.28,
    "offset": 20
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-stacking-step-cards",
  defaults,
  fields: [{"path":"label","maxLength":60},{"path":"heading","maxLength":48},{"path":"steps.0.title","maxLength":28},{"path":"steps.0.text","maxLength":240},{"path":"steps.1.title","maxLength":28},{"path":"steps.1.text","maxLength":240},{"path":"steps.2.title","maxLength":28},{"path":"steps.2.text","maxLength":240},{"path":"steps.3.title","maxLength":28},{"path":"steps.3.text","maxLength":240}],
  links: [],
  slots: [{"path":"media.0","width":1200,"height":1000,"fit":"cover"},{"path":"media.1","width":1200,"height":1000,"fit":"cover"},{"path":"media.2","width":1200,"height":1000,"fit":"cover"},{"path":"media.3","width":1200,"height":1000,"fit":"cover"}],
  motions: [{"path":"motion.gap","type":"range","min":0,"max":0.6},{"path":"motion.shrink","type":"range","min":0,"max":0.1},{"path":"motion.dim","type":"range","min":0,"max":0.6},{"path":"motion.offset","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
