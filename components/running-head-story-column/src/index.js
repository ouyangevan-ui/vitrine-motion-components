// Running head story column
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Our story",
  "heading": "Bread, slowly, on Linden Row",
  "lede": "Second Rise began as one oven in a rented garage and a list of neighbours who wanted a better loaf. Ten years on, we still bake everything here, every morning, by hand.",
  "byline": "Ada & Tomas Reyes, founders · Since 2014",
  "tocLabel": "In this story",
  "sections": [
    {
      "title": "How it started",
      "body": "In the spring of 2014 we were two cooks with day jobs and a sourdough starter we had kept alive for six years. We baked forty loaves on Saturday mornings and sold them from a folding table at the end of the driveway. By June the line reached the corner.\n\nWe took the lease on Linden Row that autumn. The building had been a print shop, and the old floor still carries a faint map of where the presses stood.",
      "quote": "",
      "quoteBy": ""
    },
    {
      "title": "What we bake",
      "body": "Our menu is short on purpose. Every bread starts the afternoon before, and every pastry is laminated with butter from a dairy two hours east.\n\n- Country loaves, rye and a seeded spelt, every day\n- Morning buns, croissants and one seasonal tart\n- A three-course supper, Thursday to Saturday",
      "quote": "If a loaf isn't good enough to eat plain, it doesn't leave the kitchen.",
      "quoteBy": "Tomas, head baker"
    },
    {
      "title": "The people",
      "body": "Eleven of us work here now. Most started behind the counter and learned the ovens on the early shift. We close on Mondays so everyone has the same day off, and we pay for the classes our bakers want to take.",
      "quote": "",
      "quoteBy": ""
    },
    {
      "title": "Where we're going",
      "body": "We are not opening a second bakery. Instead we are teaching: a small weekend class for home bakers, and a weekly delivery of every unsold loaf to the food pantry on Fourth Street.",
      "quote": "",
      "quoteBy": ""
    }
  ],
  "image": {
    "type": "image",
    "src": "",
    "alt": "",
    "fitMode": "source",
    "focalX": 50,
    "focalY": 50
  },
  "caption": "The front room on Linden Row, an hour before opening.",
  "signoff": "— Ada & Tomas",
  "cta": {
    "text": "Visit the bakery",
    "link": "#"
  },
  "style": {
    "paper": "#15212b",
    "ink": "#ece8de",
    "muted": "#a7afb5",
    "line": "#2d3c48",
    "line2": "#475764",
    "accent": "#cfe35a",
    "surface": "#1c2b37",
    "base": "#faf8f4",
    "text": "#1a1c21",
    "subtle": "#5d616b",
    "rule": "#dcd8d0",
    "highlight": "#2c6e8a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 4,
    "toc": "runninghead",
    "dropCap": true,
    "imageAt": 1,
    "imageWidth": "wide",
    "imageRatio": "3:2"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-running-head-story-column",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":80,"required":true},{"path":"lede","maxLength":280},{"path":"byline","maxLength":60},{"path":"tocLabel","maxLength":24},{"path":"sections.0.title","maxLength":60},{"path":"sections.0.body","maxLength":2400,"required":true},{"path":"sections.0.quote","maxLength":220},{"path":"sections.0.quoteBy","maxLength":48},{"path":"sections.1.title","maxLength":60},{"path":"sections.1.body","maxLength":2400,"required":true},{"path":"sections.1.quote","maxLength":220},{"path":"sections.1.quoteBy","maxLength":48},{"path":"sections.2.title","maxLength":60},{"path":"sections.2.body","maxLength":2400,"required":true},{"path":"sections.2.quote","maxLength":220},{"path":"sections.2.quoteBy","maxLength":48},{"path":"sections.3.title","maxLength":60},{"path":"sections.3.body","maxLength":2400,"required":true},{"path":"sections.3.quote","maxLength":220},{"path":"sections.3.quoteBy","maxLength":48},{"path":"caption","maxLength":160},{"path":"signoff","maxLength":60},{"path":"cta.text","maxLength":26}],
  links: [{"path":"cta.link","maxLength":600}],
  slots: [{"path":"image","width":1800,"height":1200,"fit":"cover","resize":true}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24},{"path":"motion.imageAt","type":"range","min":1,"max":8}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
