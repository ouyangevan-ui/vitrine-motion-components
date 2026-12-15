// Crossing speed marquee
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "wordA": "Strategy",
  "wordB": "Identity",
  "wordC": "Motion",
  "wordD": "Launch",
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22840%22%20height%3D%22400%22%20viewBox%3D%220%200%20840%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22840%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22336%22%20cy%3D%22144%22%20r%3D%2264%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20264%20C%20184.8%20208%2C%20352.8%20231.99999999999997%2C%20504%20256%20S%20739.2%20216%2C%20840%20240%20L%20840%20400%20L%200%20400%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20320%20C%20252%20280%2C%20504%20360%2C%20840%20304%20L%20840%20400%20L%200%20400%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20420%20400%20C%20436.8%20368%2C%20487.2%20344%2C%20520.8%20328%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2210%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22840%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22840%22%20height%3D%22400%22%20viewBox%3D%220%200%20840%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22840%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22462.00000000000006%22%20cy%3D%22144%22%20r%3D%2264%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20264%20C%20184.8%20208%2C%20352.8%20231.99999999999997%2C%20504%20256%20S%20739.2%20216%2C%20840%20240%20L%20840%20400%20L%200%20400%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20320%20C%20252%20280%2C%20504%20360%2C%20840%20304%20L%20840%20400%20L%200%20400%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20420%20400%20C%20436.8%20368%2C%20487.2%20344%2C%20520.8%20328%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2210%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22840%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#111317",
    "accent": "#f2b84b",
    "ink": "#14161a",
    "line": "#f5f4f0"
  },
  "motion": {
    "speed": 80,
    "boost": 0.3,
    "tilt": 5
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-crossing-speed-marquee",
  defaults,
  fields: [{"path":"wordA","maxLength":32},{"path":"wordB","maxLength":32},{"path":"wordC","maxLength":32},{"path":"wordD","maxLength":32}],
  links: [],
  slots: [{"path":"media.0","width":840,"height":400,"fit":"cover"},{"path":"media.1","width":840,"height":400,"fit":"cover"}],
  motions: [{"path":"motion.speed","type":"range","min":0,"max":400},{"path":"motion.boost","type":"range","min":0,"max":1.5},{"path":"motion.tilt","type":"range","min":0,"max":12}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
