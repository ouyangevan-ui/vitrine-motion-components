// Count up stat cards
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "Impact",
  "heading": "What the last five years added up to",
  "items": [
    {
      "prefix": "",
      "value": "120",
      "suffix": "M+",
      "title": "Meals served",
      "text": "From the community kitchen, mostly on weeknights."
    },
    {
      "prefix": "",
      "value": "1,450",
      "suffix": "+",
      "title": "Volunteers",
      "text": "People who gave at least one evening a month."
    },
    {
      "prefix": "$",
      "value": "38",
      "suffix": "M",
      "title": "Raised",
      "text": "From neighbours, local shops and two small grants."
    },
    {
      "prefix": "",
      "value": "4.9",
      "suffix": "/5",
      "title": "Average rating",
      "text": "From guests who filled in the feedback card."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Cpath%20d%3D%22M%20240%20500%20L%20960%20500%20Q%20936%20800%20600%20800%20Q%20264%20800%20240%20500%20Z%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Cellipse%20cx%3D%22600%22%20cy%3D%22500%22%20rx%3D%22360%22%20ry%3D%2260%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Ccircle%20cx%3D%22504%22%20cy%3D%22490%22%20r%3D%2220%22%20fill%3D%22%23fff8ee%22%20%2F%3E%3Ccircle%20cx%3D%22672%22%20cy%3D%22510%22%20r%3D%2225%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Cpath%20d%3D%22M%20550%20400%20q%2030%20-50%200%20-100%20q%20-30%20-50%200%20-100%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2212%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M%20600%20400%20q%2030%20-50%200%20-100%20q%20-30%20-50%200%20-100%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2212%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M%20650%20400%20q%2030%20-50%200%20-100%20q%20-30%20-50%200%20-100%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2212%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cellipse%20cx%3D%22984%22%20cy%3D%22820%22%20rx%3D%22120%22%20ry%3D%2260%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#f6f4f0",
    "card": "#ffffff",
    "ink": "#17171a",
    "muted": "#6b6b70",
    "line": "#e4e1db",
    "veil": "#fbe3d1"
  },
  "motion": {
    "count": 4,
    "feature": 4,
    "duration": 1.6,
    "from": 0,
    "stagger": 0.12,
    "veil": 0.6
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-count-up-stat-cards",
  defaults,
  fields: [{"path":"label","maxLength":40},{"path":"heading","maxLength":80},{"path":"items.0.prefix","maxLength":4},{"path":"items.0.value","maxLength":12},{"path":"items.0.suffix","maxLength":6},{"path":"items.0.title","maxLength":40},{"path":"items.0.text","maxLength":120},{"path":"items.1.prefix","maxLength":4},{"path":"items.1.value","maxLength":12},{"path":"items.1.suffix","maxLength":6},{"path":"items.1.title","maxLength":40},{"path":"items.1.text","maxLength":120},{"path":"items.2.prefix","maxLength":4},{"path":"items.2.value","maxLength":12},{"path":"items.2.suffix","maxLength":6},{"path":"items.2.title","maxLength":40},{"path":"items.2.text","maxLength":120},{"path":"items.3.prefix","maxLength":4},{"path":"items.3.value","maxLength":12},{"path":"items.3.suffix","maxLength":6},{"path":"items.3.title","maxLength":40},{"path":"items.3.text","maxLength":120}],
  links: [],
  slots: [{"path":"media.0","width":1200,"height":1000,"fit":"cover"}],
  motions: [{"path":"motion.count","type":"range","min":1,"max":4},{"path":"motion.feature","type":"range","min":1,"max":4},{"path":"motion.duration","type":"range","min":0.6,"max":3},{"path":"motion.from","type":"range","min":0,"max":0.9},{"path":"motion.stagger","type":"range","min":0,"max":0.4},{"path":"motion.veil","type":"range","min":0,"max":0.9}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
