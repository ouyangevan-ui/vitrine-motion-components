// Sliced band heading assembly
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "About the studio",
  "text": "We are a team of six in a converted print works, making brands and websites for independent shops, makers and small hotels.",
  "lines": [
    "Made by",
    "a small team,",
    "on purpose",
    ""
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2016%201000%20C%2032%20700%2C%20192%20600%2C%20368%20600%20C%20544%20600%2C%20704%20700%2C%20720%201000%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20x%3D%22314.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%23111317%22%2F%3E%3Ccircle%20cx%3D%22368%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#efece6",
    "ink": "#151515",
    "accent": "#b5452f"
  },
  "motion": {
    "bands": 3,
    "spread": 0.7,
    "piece": 0.5,
    "stagger": 0.16,
    "from": "below",
    "align": "end"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-sliced-band-heading-assembly",
  defaults,
  fields: [{"path":"label","maxLength":40},{"path":"text","maxLength":200},{"path":"lines.0","maxLength":40,"required":true},{"path":"lines.1","maxLength":40},{"path":"lines.2","maxLength":40},{"path":"lines.3","maxLength":40}],
  links: [],
  slots: [{"path":"media.0","width":800,"height":1000,"fit":"cover","resize":true}],
  motions: [{"path":"motion.bands","type":"range","min":2,"max":4},{"path":"motion.spread","type":"range","min":0.2,"max":1.5},{"path":"motion.piece","type":"range","min":0.25,"max":1.2},{"path":"motion.stagger","type":"range","min":0,"max":0.5}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
