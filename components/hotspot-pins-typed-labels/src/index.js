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
      "title": "Window",
      "text": "The best light in the house after lunch."
    },
    {
      "title": "Armchair",
      "text": "Wool upholstery, deep seat, high back."
    },
    {
      "title": "Shelf",
      "text": "Two hundred second-hand novels to borrow."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22%23efe4d2%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22774%22%20width%3D%221600%22%20height%3D%22126%22%20fill%3D%22%23b98654%22%20%2F%3E%3Crect%20x%3D%22928%22%20y%3D%2236%22%20width%3D%22320%22%20height%3D%22306%22%20fill%3D%22%23bfdbe6%22%20stroke%3D%22%23fffdf6%22%20stroke-width%3D%2218%22%2F%3E%3Cline%20x1%3D%221088%22%20y1%3D%2236%22%20x2%3D%221088%22%20y2%3D%22342%22%20stroke%3D%22%23fffdf6%22%20stroke-width%3D%2210.8%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%22224%22%20y1%3D%22360%22%20x2%3D%22224%22%20y2%3D%22774%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2210.8%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cpath%20d%3D%22M%20128%20378%20L%20176%20270%20H%20272%20L%20320%20378%20Z%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Cpath%20d%3D%22M%20384%20774%20V%20504%20q%200%20-90%2096%20-90%20h%20192%20q%2096%200%2096%2090%20V%20774%20Z%22%20fill%3D%22%233f6b5a%22%20%2F%3E%3Crect%20x%3D%22432%22%20y%3D%22594%22%20width%3D%22288%22%20height%3D%2272%22%20fill%3D%22%235a8a76%22%20%2F%3E%3Crect%20x%3D%221088%22%20y%3D%22630%22%20width%3D%22416%22%20height%3D%2218%22%20fill%3D%22%236b4a32%22%20%2F%3E%3Crect%20x%3D%221088%22%20y%3D%22756%22%20width%3D%22416%22%20height%3D%2218%22%20fill%3D%22%236b4a32%22%20%2F%3E%3Crect%20x%3D%221120%22%20y%3D%22648%22%20width%3D%2228.8%22%20height%3D%22108%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Crect%20x%3D%221160%22%20y%3D%22657%22%20width%3D%2228.8%22%20height%3D%2299%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Crect%20x%3D%221200%22%20y%3D%22666%22%20width%3D%2228.8%22%20height%3D%2290%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Crect%20x%3D%221240%22%20y%3D%22648%22%20width%3D%2228.8%22%20height%3D%22108%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%221280%22%20y%3D%22657%22%20width%3D%2228.8%22%20height%3D%2299%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Crect%20x%3D%221320%22%20y%3D%22666%22%20width%3D%2228.8%22%20height%3D%2290%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Crect%20x%3D%221360%22%20y%3D%22648%22%20width%3D%2228.8%22%20height%3D%22108%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Crect%20x%3D%221400%22%20y%3D%22657%22%20width%3D%2228.8%22%20height%3D%2299%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%221440%22%20y%3D%22666%22%20width%3D%2228.8%22%20height%3D%2290%22%20fill%3D%22%23c8553d%22%20%2F%3E%3C%2Fsvg%3E",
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
