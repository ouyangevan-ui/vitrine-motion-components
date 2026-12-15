// Capsule columns figure report
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "By the numbers",
  "heading": "The year, in a few numbers",
  "act1": {
    "title": "Bookings moved online",
    "text": "Two sample figures side by side. Swap in your own before you publish."
  },
  "compare": "6× the pace",
  "act2": {
    "title": "Who comes along",
    "text": "Share of sample guests, by who they came with."
  },
  "act3": {
    "title": "Most come back",
    "text": "One square for every hundredth guest in the sample."
  },
  "dots": {
    "value": "6 in 10",
    "note": "Six in ten sample guests book again within a year."
  },
  "source": "Sample figures for layout. Replace them with your own.",
  "cta": {
    "text": "Read the full story",
    "link": "#"
  },
  "a11y": {
    "rowLine": "{label}: {value}",
    "dotsLine": "{value}: {note}"
  },
  "figures": [
    {
      "value": "+25%",
      "label": "Repeat visits (sample)"
    },
    {
      "value": "+150%",
      "label": "Online bookings (sample)"
    }
  ],
  "shares": [
    {
      "label": "With a partner (sample)",
      "value": "50%"
    },
    {
      "label": "With family (sample)",
      "value": "40%"
    },
    {
      "label": "With friends (sample)",
      "value": "30%"
    },
    {
      "label": "On their own (sample)",
      "value": "20%"
    }
  ],
  "style": {
    "paper": "#fbf5ea",
    "ink": "#1e2a30",
    "muted": "#59636a",
    "line": "#d9cdb9",
    "track": "#efe4d1",
    "card": "#ffffff",
    "tint": "#f2d9b8",
    "accent": "#e9a21e",
    "onAccent": "#1e2a30",
    "accent2": "#2d6a5c",
    "base": "#f7f4ee",
    "text": "#1c1f24",
    "subtle": "#5a5f68",
    "rule": "#dcd7cd",
    "highlight": "#c0532b",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "highlight": "largest",
    "mirror": false,
    "density": 1,
    "radius": 18,
    "backdropFigure": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-capsule-columns-figure-report",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":64,"required":true},{"path":"act1.title","maxLength":40},{"path":"act1.text","maxLength":150},{"path":"compare","maxLength":24},{"path":"act2.title","maxLength":40},{"path":"act2.text","maxLength":150},{"path":"act3.title","maxLength":40},{"path":"act3.text","maxLength":150},{"path":"dots.value","maxLength":16},{"path":"dots.note","maxLength":120},{"path":"source","maxLength":120},{"path":"cta.text","maxLength":26},{"path":"a11y.rowLine","maxLength":40},{"path":"a11y.dotsLine","maxLength":40},{"path":"figures.0.value","maxLength":10},{"path":"figures.0.label","maxLength":48},{"path":"figures.1.value","maxLength":10},{"path":"figures.1.label","maxLength":48},{"path":"shares.0.label","maxLength":40},{"path":"shares.0.value","maxLength":8},{"path":"shares.1.label","maxLength":40},{"path":"shares.1.value","maxLength":8},{"path":"shares.2.label","maxLength":40},{"path":"shares.2.value","maxLength":8},{"path":"shares.3.label","maxLength":40},{"path":"shares.3.value","maxLength":8}],
  links: [{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
