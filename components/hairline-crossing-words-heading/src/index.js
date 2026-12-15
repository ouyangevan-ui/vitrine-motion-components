// Hairline crossing words heading
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "upper": "Slow",
  "lower": "MADE",
  "text": "Furniture built one piece at a time, from timber we can trace back to the forest.",
  "items": [
    {
      "title": "Oak",
      "text": "Dense, honest and darker with age."
    },
    {
      "title": "Ash",
      "text": "Pale, springy and light on its feet."
    },
    {
      "title": "Walnut",
      "text": "Rich grain for the pieces you keep longest."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%221200%22%20viewBox%3D%220%200%20960%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22787.1999999999999%22%20cy%3D%22192%22%20r%3D%22115.19999999999999%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2096.00000000000011%201200%20C%20115.2000000000001%20840%2C%20307.2000000000001%20720%2C%20518.4000000000001%20720%20C%20729.6000000000001%20720%2C%20921.6000000000001%20840%2C%20940.8000000000001%201200%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20x%3D%22453.8880000000001%22%20y%3D%22600%22%20width%3D%22129.024%22%20height%3D%22144%22%20rx%3D%2246.08%22%20fill%3D%22%232b1c17%22%2F%3E%3Ccircle%20cx%3D%22518.4000000000001%22%20cy%3D%22504%22%20r%3D%22153.6%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%221200%22%20viewBox%3D%220%200%20960%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22787.1999999999999%22%20cy%3D%22192%22%20r%3D%22115.19999999999999%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20172.80000000000007%201200%20C%20192.00000000000006%20840%2C%20384.00000000000006%20720%2C%20595.2%20720%20C%20806.4000000000001%20720%2C%20998.4000000000001%20840%2C%201017.6%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20x%3D%22530.6880000000001%22%20y%3D%22600%22%20width%3D%22129.024%22%20height%3D%22144%22%20rx%3D%2246.08%22%20fill%3D%22%231c2312%22%2F%3E%3Ccircle%20cx%3D%22595.2%22%20cy%3D%22504%22%20r%3D%22153.6%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%221200%22%20viewBox%3D%220%200%20960%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22787.1999999999999%22%20cy%3D%22192%22%20r%3D%22115.19999999999999%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2019.200000000000045%201200%20C%2038.400000000000034%20840%2C%20230.40000000000003%20720%2C%20441.6%20720%20C%20652.8%20720%2C%20844.8%20840%2C%20864%201200%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20x%3D%22377.088%22%20y%3D%22600%22%20width%3D%22129.024%22%20height%3D%22144%22%20rx%3D%2246.08%22%20fill%3D%22%232a2e36%22%2F%3E%3Ccircle%20cx%3D%22441.6%22%20cy%3D%22504%22%20r%3D%22153.6%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#f4f3ef",
    "ink": "#141414",
    "upper": "#3a3833",
    "line": "#9c9a92"
  },
  "motion": {
    "rise": 0.75,
    "lag": 0.15,
    "line": 0.9,
    "count": 3
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-hairline-crossing-words-heading",
  defaults,
  fields: [{"path":"upper","maxLength":40},{"path":"lower","maxLength":40,"required":true},{"path":"text","maxLength":160},{"path":"items.0.title","maxLength":40},{"path":"items.0.text","maxLength":100},{"path":"items.1.title","maxLength":40},{"path":"items.1.text","maxLength":100},{"path":"items.2.title","maxLength":40},{"path":"items.2.text","maxLength":100}],
  links: [],
  slots: [{"path":"media.0","width":960,"height":1200,"fit":"cover","resize":true},{"path":"media.1","width":960,"height":1200,"fit":"cover","resize":true},{"path":"media.2","width":960,"height":1200,"fit":"cover","resize":true}],
  motions: [{"path":"motion.rise","type":"range","min":0.3,"max":2.5},{"path":"motion.lag","type":"range","min":0,"max":0.8},{"path":"motion.line","type":"range","min":0.2,"max":3},{"path":"motion.count","type":"range","min":1,"max":3}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
