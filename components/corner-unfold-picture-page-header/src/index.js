// Corner unfold picture page header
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
      "text": "Treatments",
      "link": ""
    }
  ],
  "label": "Facials, brows and nails",
  "title": "Treatments",
  "lede": "Unhurried appointments in a quiet room above the florist on Bell Street. Every visit starts with ten minutes of talking.",
  "cta": {
    "text": "Book a visit",
    "link": "#"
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
    "base": "#f4e4d8",
    "swatch": "#f0b9a4",
    "card": "#fffcf8",
    "ink": "#1d191c",
    "muted": "#5a5055",
    "accent": "#c94a31",
    "swatch2": "#c9c3ef",
    "ground": "#f6f1ec"
  },
  "motion": {
    "palette": "brand",
    "speed": 1,
    "height": 0.56,
    "caps": true,
    "corner": "top-right",
    "mirror": false,
    "radius": 2,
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
  tag: "vt-corner-unfold-picture-page-header",
  defaults,
  fields: [{"path":"crumbs.0.text","maxLength":24},{"path":"crumbs.1.text","maxLength":24},{"path":"label","maxLength":32},{"path":"title","maxLength":48,"required":true},{"path":"lede","maxLength":170},{"path":"cta.text","maxLength":22},{"path":"a11y.breadcrumb","maxLength":32}],
  links: [{"path":"crumbs.0.link","maxLength":600},{"path":"crumbs.1.link","maxLength":600},{"path":"cta.link","maxLength":600}],
  slots: [{"path":"image","width":1200,"height":860,"fit":"cover","resize":true}],
  motions: [{"path":"motion.speed","type":"range","min":0.6,"max":1.6},{"path":"motion.height","type":"range","min":0.45,"max":0.6},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
