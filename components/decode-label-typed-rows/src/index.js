// Decode label typed rows
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "What we do",
  "heading": "Three things we do well, and we try not to do much else.",
  "rows": [
    {
      "tag": "Identity",
      "text": "Names, marks and the small rules that keep them consistent wherever they appear, from a shop sign to a favicon.",
      "button": "See identity work",
      "link": "#"
    },
    {
      "tag": "Websites",
      "text": "Fast, careful sites with motion that earns its place, built so your team can update them without calling us.",
      "button": "See websites",
      "link": "#"
    },
    {
      "tag": "Print",
      "text": "Menus, labels, books and posters, set with care and printed by people we have worked with for years.",
      "button": "See print work",
      "link": "#"
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22880.0000000000001%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#f1efe9",
    "ink": "#17181a",
    "accent": "#7a7f87"
  },
  "motion": {
    "count": 3,
    "decode": 1.4,
    "speed": 90,
    "flick": 60,
    "cut": 0.12
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-decode-label-typed-rows",
  defaults,
  fields: [{"path":"label","maxLength":40},{"path":"heading","maxLength":140},{"path":"rows.0.tag","maxLength":32},{"path":"rows.0.text","maxLength":360},{"path":"rows.0.button","maxLength":28},{"path":"rows.1.tag","maxLength":32},{"path":"rows.1.text","maxLength":360},{"path":"rows.1.button","maxLength":28},{"path":"rows.2.tag","maxLength":32},{"path":"rows.2.text","maxLength":360},{"path":"rows.2.button","maxLength":28}],
  links: [],
  slots: [{"path":"media.0","width":1600,"height":1200,"fit":"cover","resize":true},{"path":"media.1","width":1600,"height":1200,"fit":"cover","resize":true},{"path":"media.2","width":1600,"height":1200,"fit":"cover","resize":true}],
  motions: [{"path":"motion.count","type":"range","min":2,"max":3},{"path":"motion.decode","type":"range","min":0.3,"max":3},{"path":"motion.speed","type":"range","min":30,"max":240},{"path":"motion.flick","type":"range","min":30,"max":200},{"path":"motion.cut","type":"range","min":0,"max":0.2}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
