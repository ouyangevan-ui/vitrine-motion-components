// Outline fill stamp statement
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "Our approach",
  "phraseA": "We make fewer things,",
  "phraseB": "take longer over each one,",
  "phraseC": "and keep them simple.",
  "punch": "Made to last",
  "note": "Small studio, est. 2014.",
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22920%22%20height%3D%22400%22%20viewBox%3D%220%200%20920%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22920%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22368%22%20cy%3D%22144%22%20r%3D%2264%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20264%20C%20202.4%20208%2C%20386.4%20231.99999999999997%2C%20552%20256%20S%20809.6%20216%2C%20920%20240%20L%20920%20400%20L%200%20400%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20320%20C%20276%20280%2C%20552%20360%2C%20920%20304%20L%20920%20400%20L%200%20400%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20460%20400%20C%20478.40000000000003%20368%2C%20533.5999999999999%20344%2C%20570.4%20328%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2210%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22920%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22920%22%20height%3D%22400%22%20viewBox%3D%220%200%20920%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22920%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22506.00000000000006%22%20cy%3D%22144%22%20r%3D%2264%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20264%20C%20202.4%20208%2C%20386.4%20231.99999999999997%2C%20552%20256%20S%20809.6%20216%2C%20920%20240%20L%20920%20400%20L%200%20400%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20320%20C%20276%20280%2C%20552%20360%2C%20920%20304%20L%20920%20400%20L%200%20400%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20460%20400%20C%20478.40000000000003%20368%2C%20533.5999999999999%20344%2C%20570.4%20328%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2210%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22920%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "paper": "#f3f2ee",
    "ink": "#16181c",
    "accent": "#f2b84b"
  },
  "motion": {
    "length": 2.6,
    "zoom": 2.6,
    "tilt": 6
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-outline-fill-stamp-statement",
  defaults,
  fields: [{"path":"label","maxLength":60},{"path":"phraseA","maxLength":80,"required":true},{"path":"phraseB","maxLength":80},{"path":"phraseC","maxLength":80},{"path":"punch","maxLength":48,"required":true},{"path":"note","maxLength":120}],
  links: [],
  slots: [{"path":"media.0","width":920,"height":400,"fit":"cover"},{"path":"media.1","width":920,"height":400,"fit":"cover"}],
  motions: [{"path":"motion.length","type":"range","min":1.2,"max":5},{"path":"motion.zoom","type":"range","min":1.2,"max":5},{"path":"motion.tilt","type":"range","min":0,"max":20}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
