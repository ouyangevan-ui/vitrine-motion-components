// Typed lines tall photo pan
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "title": "Every room keeps a slower clock — we photograph what it remembers.",
  "caption": "Photography studio, Porto",
  "hero": {
    "media": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221080%22%20viewBox%3D%220%200%201920%201080%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22768%22%20cy%3D%22388.8%22%20r%3D%22172.8%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20712.8000000000001%20C%20422.4%20561.6%2C%20806.4%20626.4%2C%201152%20691.2%20S%201689.6%20583.2%2C%201920%20648%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20864%20C%20576%20756%2C%201152%20972%2C%201920%20820.8%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20960%201080%20C%20998.4000000000001%20993.6%2C%201113.6%20928.8%2C%201190.4%20885.5999999999999%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2227%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50,
      "alt": "Image"
    }
  },
  "tall": {
    "media": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221800%22%20viewBox%3D%220%200%201200%201800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221800%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22983.9999999999999%22%20cy%3D%22288%22%20r%3D%22144%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20216%201800%20C%20240%201260%2C%20480%201080%2C%20744%201080%20C%201008%201080%2C%201248%201260%2C%201272%201800%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22663.36%22%20y%3D%22900%22%20width%3D%22161.28%22%20height%3D%22216%22%20rx%3D%2257.599999999999994%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22756%22%20r%3D%22192%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221800%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50,
      "alt": "Image"
    }
  },
  "lines": [
    "Most days move at one steady tempo.",
    "Then a single moment slips out of step.",
    "We are there to hold it still for you."
  ],
  "style": {
    "ground": "#0f0f0e",
    "ink": "#f1f0ec",
    "veil": "#000000"
  },
  "motion": {
    "type": 2.6,
    "erase": 1.2,
    "veil": 0.3,
    "mono": true,
    "caret": true,
    "glideMs": 80,
    "headingLevel": "h1"
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-typed-lines-tall-photo-pan",
  defaults,
  fields: [{"path":"title","maxLength":90},{"path":"caption","maxLength":40},{"path":"lines.0","maxLength":70},{"path":"lines.1","maxLength":70},{"path":"lines.2","maxLength":70}],
  links: [],
  slots: [{"path":"hero.media","width":1920,"height":1080,"fit":"cover","resize":false},{"path":"tall.media","width":1200,"height":1800,"fit":"cover","resize":false}],
  motions: [{"path":"motion.type","type":"range","min":1.6,"max":4},{"path":"motion.erase","type":"range","min":0,"max":2},{"path":"motion.veil","type":"range","min":0,"max":0.6},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
