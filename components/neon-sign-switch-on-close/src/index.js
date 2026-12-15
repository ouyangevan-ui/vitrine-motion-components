// Neon sign switch on close
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "tag": "Open late",
  "heading": "Come on in.",
  "subline": "Hand-pulled noodles, cold beer and a long counter that stays lit until the last bowl. Walk-ins are always welcome.",
  "cta": {
    "label": "Book a table",
    "link": "#book"
  },
  "alt": {
    "label": "or call 555 0142",
    "link": "tel:5550142"
  },
  "info": [
    {
      "title": "Hours",
      "text": "Tue – Sun · 5 pm to 1 am",
      "link": ""
    },
    {
      "title": "Find us",
      "text": "27 Lampwick Lane, Old Quarter",
      "link": "#map"
    },
    {
      "title": "Say hello",
      "text": "hello@lampwick.example",
      "link": "mailto:hello@lampwick.example"
    }
  ],
  "style": {
    "wall": "#150a26",
    "neon1": "#ff3f95",
    "neon2": "#2fe6ff",
    "neon3": "#ffd84a",
    "base": "#150a26",
    "ink": "#f7f1ff",
    "accent": "#ff3f95"
  },
  "motion": {
    "switchMs": 1800,
    "flicker": 0.6,
    "chase": true,
    "buzz": true,
    "sway": true,
    "replay": false,
    "radius": 26,
    "palette": "brand"
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-neon-sign-switch-on-close",
  defaults,
  fields: [{"path":"tag","maxLength":16},{"path":"heading","maxLength":40,"required":true},{"path":"subline","maxLength":160},{"path":"cta.label","maxLength":24},{"path":"alt.label","maxLength":36},{"path":"info.0.title","maxLength":18},{"path":"info.0.text","maxLength":64},{"path":"info.1.title","maxLength":18},{"path":"info.1.text","maxLength":64},{"path":"info.2.title","maxLength":18},{"path":"info.2.text","maxLength":64}],
  links: [{"path":"cta.link","maxLength":300},{"path":"alt.link","maxLength":300},{"path":"info.0.link","maxLength":300},{"path":"info.1.link","maxLength":300},{"path":"info.2.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.switchMs","type":"range","min":600,"max":4000},{"path":"motion.flicker","type":"range","min":0,"max":1},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
