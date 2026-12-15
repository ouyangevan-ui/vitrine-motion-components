// Spread letters wordmark opening
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "mark": "ORBIT",
  "label": "Orbit Coffee Roasters",
  "text": "Small-batch coffee roasted every Tuesday and delivered by Friday.",
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221800%22%20height%3D%221100%22%20viewBox%3D%220%200%201800%201100%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221800%22%20height%3D%221100%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22720%22%20cy%3D%22396%22%20r%3D%22176%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20726%20C%20396%20572%2C%20756%20638%2C%201080%20704%20S%201584%20594%2C%201800%20660%20L%201800%201100%20L%200%201100%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20880%20C%20540%20770%2C%201080%20990%2C%201800%20836%20L%201800%201100%20L%200%201100%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20900%201100%20C%20936%201012%2C%201044%20946%2C%201116%20902%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2227.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221800%22%20height%3D%221100%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#f2f1ee",
    "text": "#141414",
    "accent": "#5a6b7d"
  },
  "motion": {
    "spread": 1.9,
    "origin": 0.5,
    "veil": 0.35
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-spread-letters-wordmark-opening",
  defaults,
  fields: [{"path":"mark","maxLength":16,"required":true},{"path":"label","maxLength":60},{"path":"text","maxLength":140}],
  links: [],
  slots: [{"path":"media.0","width":1800,"height":1100,"fit":"cover"}],
  motions: [{"path":"motion.spread","type":"range","min":0.8,"max":4},{"path":"motion.origin","type":"range","min":0,"max":1},{"path":"motion.veil","type":"range","min":0,"max":0.8}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
