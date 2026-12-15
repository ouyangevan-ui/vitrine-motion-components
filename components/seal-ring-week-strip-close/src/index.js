// Seal ring week strip close
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "seal": {
    "text": "C"
  },
  "eyebrow": "Dinner, Wednesday to Sunday",
  "heading": "Welcome to Corvane",
  "address": "214 Larkspur Lane\nHalden Falls, VT 05861",
  "mapText": "Get directions ↗",
  "mapLink": "#",
  "days": {
    "mon": {
      "name": "Mon",
      "hours": "closed"
    },
    "tue": {
      "name": "Tue",
      "hours": "closed"
    },
    "wed": {
      "name": "Wed",
      "hours": "18:00-23:00"
    },
    "thu": {
      "name": "Thu",
      "hours": "18:00-23:00"
    },
    "fri": {
      "name": "Fri",
      "hours": "17:30-23:30"
    },
    "sat": {
      "name": "Sat",
      "hours": "17:30-23:30"
    },
    "sun": {
      "name": "Sun",
      "hours": "12:00-15:00"
    }
  },
  "closedText": "Closed",
  "hoursNote": "The kitchen takes last orders at 9:30 pm. Tables are held for 15 minutes.",
  "cta": {
    "text": "Reserve a table",
    "link": "#"
  },
  "phoneLabel": "or call",
  "phone": "(802) 555-0193",
  "phoneLink": "tel:+18025550193",
  "a11y": {
    "call": "Call {phone}"
  },
  "footer": {
    "wordmark": "Corvane",
    "copyright": "© 2026 Corvane Dining Room",
    "address": "214 Larkspur Lane, Halden Falls"
  },
  "email": "table@corvane.example",
  "emailLink": "mailto:table@corvane.example",
  "legal": [
    {
      "text": "Imprint",
      "link": "#"
    },
    {
      "text": "Privacy",
      "link": "#"
    }
  ],
  "style": {
    "ground": "#191c23",
    "panel": "#222833",
    "line": "#39414f",
    "line2": "#56607a",
    "text": "#e8e2d4",
    "textStrong": "#f6f1e6",
    "muted": "#a6a293",
    "accent": "#caa66b",
    "button": "#3a4a3f",
    "buttonText": "#ecd8b0",
    "glow": "#6d4a78",
    "base": "#191c23",
    "surface": "#222833",
    "highlight": "#caa66b"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 2,
    "frame": true,
    "glow": true,
    "clock": "12h",
    "weekStart": "mon"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-seal-ring-week-strip-close",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":48,"required":true},{"path":"seal.text","maxLength":2},{"path":"address","maxLength":120},{"path":"mapText","maxLength":28},{"path":"days.mon.name","maxLength":12},{"path":"days.mon.hours","maxLength":40},{"path":"days.tue.name","maxLength":12},{"path":"days.tue.hours","maxLength":40},{"path":"days.wed.name","maxLength":12},{"path":"days.wed.hours","maxLength":40},{"path":"days.thu.name","maxLength":12},{"path":"days.thu.hours","maxLength":40},{"path":"days.fri.name","maxLength":12},{"path":"days.fri.hours","maxLength":40},{"path":"days.sat.name","maxLength":12},{"path":"days.sat.hours","maxLength":40},{"path":"days.sun.name","maxLength":12},{"path":"days.sun.hours","maxLength":40},{"path":"closedText","maxLength":16},{"path":"hoursNote","maxLength":120},{"path":"cta.text","maxLength":28},{"path":"phoneLabel","maxLength":16},{"path":"phone","maxLength":28},{"path":"a11y.call","maxLength":40},{"path":"footer.wordmark","maxLength":24},{"path":"footer.copyright","maxLength":60},{"path":"email","maxLength":48},{"path":"footer.address","maxLength":120},{"path":"legal.0.text","maxLength":24},{"path":"legal.1.text","maxLength":24}],
  links: [{"path":"mapLink","maxLength":300},{"path":"cta.link","maxLength":300},{"path":"phoneLink","maxLength":300},{"path":"emailLink","maxLength":300},{"path":"legal.0.link","maxLength":300},{"path":"legal.1.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.7,"max":1.3},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
