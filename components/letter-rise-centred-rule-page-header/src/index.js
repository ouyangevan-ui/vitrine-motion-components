// Letter rise centred rule page header
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "crumbs": [
    {
      "text": "Home",
      "link": "/"
    },
    {
      "text": "About",
      "link": ""
    }
  ],
  "label": "Our story",
  "title": "About",
  "lede": "A small bakery on Wren Street, baking in short batches since 2014 and selling out most days by two.",
  "cta": {
    "text": "",
    "link": ""
  },
  "a11y": {
    "breadcrumb": "Breadcrumb"
  },
  "image": {
    "type": "image",
    "src": "",
    "alt": "",
    "fitMode": "source",
    "focalX": 50,
    "focalY": 50
  },
  "style": {
    "paper": "#f5f0e6",
    "ink": "#23262f",
    "muted": "#5c5a55",
    "accent": "#95532e",
    "rule": "#cbbfa9",
    "base": "#fbfaf7",
    "highlight": "#2e5e7e"
  },
  "motion": {
    "palette": "brand",
    "speed": 1,
    "height": 0.52,
    "mark": true,
    "headingLevel": "h1"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-letter-rise-centred-rule-page-header",
  defaults,
  fields: [{"path":"crumbs.0.text","maxLength":24},{"path":"crumbs.1.text","maxLength":24},{"path":"label","maxLength":24},{"path":"title","maxLength":48,"required":true},{"path":"lede","maxLength":160},{"path":"cta.text","maxLength":22},{"path":"a11y.breadcrumb","maxLength":32}],
  links: [{"path":"crumbs.0.link","maxLength":600},{"path":"crumbs.1.link","maxLength":600},{"path":"cta.link","maxLength":600}],
  slots: [{"path":"image","width":400,"height":400,"fit":"cover","resize":false}],
  motions: [{"path":"motion.speed","type":"range","min":0.6,"max":1.6},{"path":"motion.height","type":"range","min":0.45,"max":0.6}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
