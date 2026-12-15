// Pouring strata share fill
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "kicker": "The honest cup",
  "heading": "Where your five-dollar flat white goes",
  "steps": [
    {
      "amount": "22%",
      "name": "Beans",
      "text": "Bought from two small farms we visit every spring, and roasted eight streets away on Tuesdays."
    },
    {
      "amount": "14%",
      "name": "Milk",
      "text": "From one family dairy up the valley, delivered in steel churns that go back empty."
    },
    {
      "amount": "34%",
      "name": "People",
      "text": "Three baristas on a proper wage, with paid breaks and a fair share of the tip jar."
    },
    {
      "amount": "18%",
      "name": "Rent and power",
      "text": "The lights, the lease and a twenty-year-old espresso machine that eats electricity."
    },
    {
      "amount": "12%",
      "name": "What is left",
      "text": "A new grinder next year, a wobbly table fixed, and a little put by for a slow January."
    }
  ],
  "outro": {
    "heading": "So thank you for every cup.",
    "text": "Small shops run on small margins. Yours keeps this one open."
  },
  "cta": {
    "label": "See the menu",
    "link": "#menu"
  },
  "style": {
    "paper": "#f7f0e1",
    "tone1": "#e4572e",
    "tone2": "#f2c14e",
    "tone3": "#17807e",
    "tone4": "#f39ab4",
    "tone5": "#2d4fd1",
    "tone6": "#7a4fd6",
    "base": "#f7f0e1",
    "ink": "#221a14",
    "accent": "#f2c14e"
  },
  "motion": {
    "pace": 0.8,
    "top": 0.8,
    "waves": 0.6,
    "proportional": true,
    "stream": true,
    "bubbles": true,
    "ice": true,
    "ticks": true,
    "mirror": false,
    "palette": "brand"
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-pouring-strata-share-fill",
  defaults,
  fields: [{"path":"kicker","maxLength":32},{"path":"heading","maxLength":60,"required":true},{"path":"steps.0.amount","maxLength":8},{"path":"steps.0.name","maxLength":28,"required":true},{"path":"steps.0.text","maxLength":110},{"path":"steps.1.amount","maxLength":8},{"path":"steps.1.name","maxLength":28,"required":true},{"path":"steps.1.text","maxLength":110},{"path":"steps.2.amount","maxLength":8},{"path":"steps.2.name","maxLength":28,"required":true},{"path":"steps.2.text","maxLength":110},{"path":"steps.3.amount","maxLength":8},{"path":"steps.3.name","maxLength":28,"required":true},{"path":"steps.3.text","maxLength":110},{"path":"steps.4.amount","maxLength":8},{"path":"steps.4.name","maxLength":28,"required":true},{"path":"steps.4.text","maxLength":110},{"path":"outro.heading","maxLength":48},{"path":"outro.text","maxLength":120},{"path":"cta.label","maxLength":24}],
  links: [{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.pace","type":"range","min":0.5,"max":1.4},{"path":"motion.top","type":"range","min":0.5,"max":1.4},{"path":"motion.waves","type":"range","min":0,"max":1}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
