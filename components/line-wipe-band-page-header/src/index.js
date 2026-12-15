// Line wipe band page header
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
      "text": "Services",
      "link": ""
    }
  ],
  "title": "Services and fees",
  "lede": "Bookkeeping, payroll and year-end accounts for firms with fewer than fifty people, priced before we start.",
  "cta": {
    "text": "Book a first call",
    "link": "#"
  },
  "label": "What we do",
  "meta": "Fixed fees, reviewed every April",
  "image": {
    "type": "image",
    "src": "",
    "alt": "",
    "fitMode": "source",
    "focalX": 50,
    "focalY": 50
  },
  "style": {
    "band": "#252a28",
    "ink": "#f1eee7",
    "muted": "#b3b7b0",
    "accent": "#e2ab4f",
    "line2": "#59605b",
    "base": "#1e2220",
    "highlight": "#d9a24c"
  },
  "motion": {
    "palette": "brand",
    "speed": 1,
    "height": 0.56,
    "square": true,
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
  tag: "vt-line-wipe-band-page-header",
  defaults,
  fields: [{"path":"crumbs.0.text","maxLength":24},{"path":"crumbs.1.text","maxLength":24},{"path":"title","maxLength":56,"required":true},{"path":"lede","maxLength":180},{"path":"cta.text","maxLength":22},{"path":"label","maxLength":24},{"path":"meta","maxLength":40},{"path":"a11y.breadcrumb","maxLength":32}],
  links: [{"path":"crumbs.0.link","maxLength":600},{"path":"crumbs.1.link","maxLength":600},{"path":"cta.link","maxLength":600}],
  slots: [{"path":"image","width":1200,"height":900,"fit":"cover","resize":true}],
  motions: [{"path":"motion.speed","type":"range","min":0.6,"max":1.6},{"path":"motion.height","type":"range","min":0.45,"max":0.6}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
