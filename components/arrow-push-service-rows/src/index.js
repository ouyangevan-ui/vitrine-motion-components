// Arrow push service rows
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Services",
  "heading": "What we do for small businesses",
  "intro": "Fixed monthly prices, one accountant who knows your file, and answers within a working day.",
  "items": [
    {
      "name": "Bookkeeping",
      "desc": "Your books kept tidy and reconciled, so a number is always one email away.",
      "price": "From $180",
      "time": "Monthly",
      "cta": {
        "text": "See details",
        "link": "#"
      }
    },
    {
      "name": "Payroll",
      "desc": "Pay runs, payslips and filings handled on schedule for teams of one to fifty.",
      "price": "From $60",
      "time": "Per month",
      "cta": {
        "text": "See details",
        "link": "#"
      }
    },
    {
      "name": "Tax returns",
      "desc": "Business and personal returns, prepared early and explained in plain words.",
      "price": "From $450",
      "time": "Yearly",
      "cta": {
        "text": "See details",
        "link": "#"
      }
    },
    {
      "name": "Year-end accounts",
      "desc": "Accounts filed on time, with a short call to walk you through what they mean.",
      "price": "From $900",
      "time": "Yearly",
      "cta": {
        "text": "See details",
        "link": "#"
      }
    },
    {
      "name": "Advisory sessions",
      "desc": "An hour to plan cash flow, pricing or a first hire, with notes sent after.",
      "price": "$150",
      "time": "60 min",
      "cta": {
        "text": "See details",
        "link": "#"
      }
    }
  ],
  "footnote": "Not sure which you need? The first call is free.",
  "cta": {
    "text": "Book a free call",
    "link": "#"
  },
  "style": {
    "paper": "#f3ede2",
    "ink": "#1e3a33",
    "muted": "#53645d",
    "line": "#d4ccbb",
    "line2": "#9aa49b",
    "accent": "#b4512b",
    "tint": "#ebe2d0",
    "glyphA": "#b4512b",
    "glyphB": "#e2a43a",
    "glyphC": "#6c9a82",
    "base": "#faf8f4",
    "text": "#1a1c21",
    "subtle": "#5d616b",
    "rule": "#dcd8d0",
    "highlight": "#2f6b5a",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 40,
    "icons": true,
    "numbers": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-arrow-push-service-rows",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":180},{"path":"items.0.name","maxLength":36,"required":true},{"path":"items.0.desc","maxLength":150},{"path":"items.0.price","maxLength":18},{"path":"items.0.time","maxLength":16},{"path":"items.0.cta.text","maxLength":20},{"path":"items.1.name","maxLength":36,"required":true},{"path":"items.1.desc","maxLength":150},{"path":"items.1.price","maxLength":18},{"path":"items.1.time","maxLength":16},{"path":"items.1.cta.text","maxLength":20},{"path":"items.2.name","maxLength":36,"required":true},{"path":"items.2.desc","maxLength":150},{"path":"items.2.price","maxLength":18},{"path":"items.2.time","maxLength":16},{"path":"items.2.cta.text","maxLength":20},{"path":"items.3.name","maxLength":36,"required":true},{"path":"items.3.desc","maxLength":150},{"path":"items.3.price","maxLength":18},{"path":"items.3.time","maxLength":16},{"path":"items.3.cta.text","maxLength":20},{"path":"items.4.name","maxLength":36,"required":true},{"path":"items.4.desc","maxLength":150},{"path":"items.4.price","maxLength":18},{"path":"items.4.time","maxLength":16},{"path":"items.4.cta.text","maxLength":20},{"path":"footnote","maxLength":110},{"path":"cta.text","maxLength":26}],
  links: [{"path":"items.0.cta.link","maxLength":300},{"path":"items.1.cta.link","maxLength":300},{"path":"items.2.cta.link","maxLength":300},{"path":"items.3.cta.link","maxLength":300},{"path":"items.4.cta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
