// Rule lift fullwidth title page header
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
      "text": "Classes",
      "link": ""
    }
  ],
  "label": "Timetable & prices",
  "title": "Classes & prices",
  "lede": "Drop in, buy a pack of ten, or join monthly. Every class runs sixty minutes and mats are free.",
  "cta": {
    "text": "See this week",
    "link": "#"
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
    "paper": "#fbfaf7",
    "ink": "#121212",
    "muted": "#56534d",
    "accent": "#2747c9",
    "bar": "#121212",
    "base": "#fbfaf7"
  },
  "motion": {
    "palette": "brand",
    "speed": 1,
    "height": 0.5,
    "caps": true,
    "headingLevel": "h1"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  },
  "a11y": {
    "breadcrumb": "Breadcrumb"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-rule-lift-fullwidth-title-page-header",
  defaults,
  fields: [{"path":"crumbs.0.text","maxLength":24},{"path":"crumbs.1.text","maxLength":24},{"path":"label","maxLength":24},{"path":"title","maxLength":40,"required":true},{"path":"lede","maxLength":160},{"path":"cta.text","maxLength":22},{"path":"a11y.breadcrumb","maxLength":32}],
  links: [{"path":"crumbs.0.link","maxLength":600},{"path":"crumbs.1.link","maxLength":600},{"path":"cta.link","maxLength":600}],
  slots: [{"path":"image","width":880,"height":660,"fit":"cover","resize":true}],
  motions: [{"path":"motion.speed","type":"range","min":0.6,"max":1.6},{"path":"motion.height","type":"range","min":0.45,"max":0.6}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
