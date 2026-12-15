// Hotspot pins typed labels
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "heading": "Inside the reading room",
  "text": "Everything in this corner was chosen so you can stay for an afternoon.",
  "pins": [
    {
      "title": "Lamp",
      "text": "Warm light that won't glare on the page."
    },
    {
      "title": "Armchair",
      "text": "Wool upholstery, deep seat, high back."
    },
    {
      "title": "Shelf",
      "text": "Two hundred second-hand novels to borrow."
    },
    {
      "title": "Window seat",
      "text": "The best spot when it rains."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22880.0000000000001%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20352%20468%2C%20672%20522%2C%20960%20576%20S%201408%20486.00000000000006%2C%201600%20540%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20480%20630%2C%20960%20810%2C%201600%20684%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20800%20900%20C%20832%20828%2C%20927.9999999999999%20774%2C%20992%20738%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#f2f1ed",
    "ink": "#151515",
    "pin": "#ffffff",
    "accent": "#ff6b3d",
    "chip": "#141414",
    "chipInk": "#ffffff"
  },
  "motion": {
    "stagger": 0.35,
    "type": 24,
    "count": 4,
    "p1x": 14,
    "p1y": 36,
    "p2x": 68,
    "p2y": 14,
    "p3x": 36,
    "p3y": 62,
    "p4x": 80,
    "p4y": 80
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-hotspot-pins-typed-labels",
  defaults,
  fields: [{"path":"heading","maxLength":80},{"path":"text","maxLength":200},{"path":"pins.0.title","maxLength":24},{"path":"pins.0.text","maxLength":80},{"path":"pins.1.title","maxLength":24},{"path":"pins.1.text","maxLength":80},{"path":"pins.2.title","maxLength":24},{"path":"pins.2.text","maxLength":80},{"path":"pins.3.title","maxLength":24},{"path":"pins.3.text","maxLength":80}],
  links: [],
  slots: [{"path":"media.0","width":1600,"height":900,"fit":"cover","resize":true}],
  motions: [{"path":"motion.stagger","type":"range","min":0.1,"max":1},{"path":"motion.type","type":"range","min":8,"max":80},{"path":"motion.count","type":"range","min":2,"max":4},{"path":"motion.p1x","type":"range","min":4,"max":96},{"path":"motion.p1y","type":"range","min":4,"max":96},{"path":"motion.p2x","type":"range","min":4,"max":96},{"path":"motion.p2y","type":"range","min":4,"max":96},{"path":"motion.p3x","type":"range","min":4,"max":96},{"path":"motion.p3y","type":"range","min":4,"max":96},{"path":"motion.p4x","type":"range","min":4,"max":96},{"path":"motion.p4y","type":"range","min":4,"max":96}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
