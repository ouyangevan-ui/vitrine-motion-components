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
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23ecebe7%22%20%2F%3E%3Cg%20transform%3D%22translate(352%20396)%22%3E%3Crect%20x%3D%22-156%22%20y%3D%22-156%22%20width%3D%22312%22%20height%3D%22312%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2296%22%20fill%3D%22%23e0543b%22%20%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(800%20396)%22%3E%3Crect%20x%3D%22-156%22%20y%3D%22-156%22%20width%3D%22312%22%20height%3D%22312%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Crect%20x%3D%22-96%22%20y%3D%22-96%22%20width%3D%22192%22%20height%3D%22192%22%20fill%3D%22%231d1d1f%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(1248%20396)%22%3E%3Crect%20x%3D%22-156%22%20y%3D%22-156%22%20width%3D%22312%22%20height%3D%22312%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Cpath%20d%3D%22M%200%20-108%20L%20108%2084%20H%20-108%20Z%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(352%20804)%22%3E%3Crect%20x%3D%22-156%22%20y%3D%22-156%22%20width%3D%22312%22%20height%3D%22312%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2296%22%20fill%3D%22none%22%20stroke%3D%22%231d1d1f%22%20stroke-width%3D%2224%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(800%20804)%22%3E%3Crect%20x%3D%22-156%22%20y%3D%22-156%22%20width%3D%22312%22%20height%3D%22312%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Crect%20x%3D%22-108%22%20y%3D%22-48%22%20width%3D%22216%22%20height%3D%2296%22%20rx%3D%2248%22%20fill%3D%22%23e0543b%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(1248%20804)%22%3E%3Crect%20x%3D%22-156%22%20y%3D%22-156%22%20width%3D%22312%22%20height%3D%22312%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2260%22%20fill%3D%22%231d1d1f%22%20%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23ecebe7%22%20%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22192%22%20width%3D%221216%22%20height%3D%22816%22%20fill%3D%22%23fffdf6%22%20rx%3D%2224%22%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22192%22%20width%3D%221216%22%20height%3D%2284%22%20fill%3D%22%231d1d1f%22%20rx%3D%2224%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22234%22%20r%3D%2212%22%20fill%3D%22%23e0543b%22%20%2F%3E%3Ccircle%20cx%3D%22288%22%20cy%3D%22234%22%20r%3D%2212%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Ccircle%20cx%3D%22336%22%20cy%3D%22234%22%20r%3D%2212%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%22288%22%20y%3D%22384%22%20width%3D%22544%22%20height%3D%2272%22%20fill%3D%22%231d1d1f%22%20%2F%3E%3Crect%20x%3D%22288%22%20y%3D%22504%22%20width%3D%22448%22%20height%3D%2230%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Crect%20x%3D%22288%22%20y%3D%22564%22%20width%3D%22384%22%20height%3D%2230%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Crect%20x%3D%22288%22%20y%3D%22672%22%20width%3D%22192%22%20height%3D%2260%22%20fill%3D%22%23e0543b%22%20rx%3D%2224%22%2F%3E%3Crect%20x%3D%22928%22%20y%3D%22360%22%20width%3D%22384%22%20height%3D%22528%22%20fill%3D%22%23b9b4aa%22%20opacity%3D%22.6%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23ecebe7%22%20%2F%3E%3Cg%20transform%3D%22rotate(-8%20640%20600)%22%3E%3Crect%20x%3D%22320%22%20y%3D%22216%22%20width%3D%22480%22%20height%3D%22720%22%20fill%3D%22%23e0543b%22%20%2F%3E%3Ccircle%20cx%3D%22560%22%20cy%3D%22480%22%20r%3D%2296%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22rotate(5%20960%20600)%22%3E%3Crect%20x%3D%22720%22%20y%3D%22180%22%20width%3D%22512%22%20height%3D%22768%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Crect%20x%3D%22800%22%20y%3D%22264%22%20width%3D%22320%22%20height%3D%2272%22%20fill%3D%22%231d1d1f%22%20%2F%3E%3Crect%20x%3D%22800%22%20y%3D%22408%22%20width%3D%22352%22%20height%3D%22360%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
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
