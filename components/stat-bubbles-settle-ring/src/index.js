// Stat bubbles settle ring
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "title": "Why people / come back",
  "sub": "Sample figures, swap in yours",
  "stats": [
    {
      "value": "12",
      "label": "physiotherapists (sample)"
    },
    {
      "value": "4",
      "label": "studios (sample)"
    },
    {
      "value": "9k",
      "label": "patients a year (sample)"
    },
    {
      "value": "96%",
      "label": "would recommend (sample)"
    },
    {
      "value": "18",
      "label": "years in practice (sample)"
    },
    {
      "value": "2 days",
      "label": "to a first visit (sample)"
    }
  ],
  "photo": {
    "media": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22800%22%20viewBox%3D%220%200%20800%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22560%22%20width%3D%22800%22%20height%3D%22240%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20272%20240%20L%20400%20240%20C%20416%20320%2C%20512%20368%2C%20496%20480%20C%20480%20560%2C%20416%20592%2C%20336%20592%20C%20256%20592%2C%20192%20560%2C%20176%20480%20C%20160%20368%2C%20256%20320%2C%20272%20240%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20480%20512%20L%20672%20512%20C%20664%20576%2C%20624%20600%2C%20576%20600%20C%20528%20600%2C%20488%20576%2C%20480%20512%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%228%22%2F%3E%3Ccircle%20cx%3D%22624%22%20cy%3D%22192%22%20r%3D%2280%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  },
  "style": {
    "ground": "#14171b",
    "line": "#e3ded5",
    "ball1": "#2b3038",
    "ball2": "#8a8e95",
    "ball3": "#f0ece5",
    "ball4": "#c7b597",
    "light": "#f6f3ee",
    "ink": "#16181c"
  },
  "motion": {
    "close": 1,
    "hold": 1.2,
    "gap": 0.16,
    "tilt": true
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-stat-bubbles-settle-ring",
  defaults,
  fields: [{"path":"title","maxLength":40},{"path":"sub","maxLength":60},{"path":"stats.0.value","maxLength":6},{"path":"stats.0.label","maxLength":32},{"path":"stats.1.value","maxLength":6},{"path":"stats.1.label","maxLength":32},{"path":"stats.2.value","maxLength":6},{"path":"stats.2.label","maxLength":32},{"path":"stats.3.value","maxLength":6},{"path":"stats.3.label","maxLength":32},{"path":"stats.4.value","maxLength":6},{"path":"stats.4.label","maxLength":32},{"path":"stats.5.value","maxLength":6},{"path":"stats.5.label","maxLength":32}],
  links: [],
  slots: [{"path":"photo.media","width":800,"height":800,"fit":"cover","resize":false}],
  motions: [{"path":"motion.close","type":"range","min":0.5,"max":2},{"path":"motion.hold","type":"range","min":0.6,"max":2.4},{"path":"motion.gap","type":"range","min":0.06,"max":0.4}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
