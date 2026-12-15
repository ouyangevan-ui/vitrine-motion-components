// Falling heading magnet
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "kicker": "Got a project?",
  "headingA": "Let's",
  "headingB": "talk",
  "note": "Tell us what you're making and when it needs to be ready. We reply within two working days.",
  "button": "Say hello",
  "buttonLink": "#",
  "wordmark": "NORTHWIND",
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22700%22%20viewBox%3D%220%200%201600%20700%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22700%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22992%22%20cy%3D%22406%22%20r%3D%22238.00000000000003%22%20fill%3D%22%23111317%22%20opacity%3D%22.88%22%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22175%22%20width%3D%22224%22%20height%3D%22224%22%20rx%3D%2228%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%228.4%22%20transform%3D%22rotate(7%20320%20244.99999999999997)%22%2F%3E%3Cpath%20d%3D%22M0%20602%20C%20480%20518%2C%20960%20686%2C%201600%20574%20L%201600%20700%20L%200%20700%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22700%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#111317",
    "text": "#f5f4f0",
    "accent": "#f2b84b",
    "ink": "#14161a"
  },
  "motion": {
    "fall": 1.4,
    "stagger": 0.05,
    "pull": 0.35
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-falling-heading-magnet",
  defaults,
  fields: [{"path":"kicker","maxLength":60},{"path":"headingA","maxLength":24},{"path":"headingB","maxLength":24},{"path":"note","maxLength":120},{"path":"button","maxLength":16},{"path":"wordmark","maxLength":24}],
  links: [],
  slots: [{"path":"media.0","width":1600,"height":700,"fit":"cover"}],
  motions: [{"path":"motion.fall","type":"range","min":0.6,"max":3},{"path":"motion.stagger","type":"range","min":0,"max":0.2},{"path":"motion.pull","type":"range","min":0,"max":0.6}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
