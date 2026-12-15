// Squash slant heading entrance
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "kicker": "Open studio weekend",
  "lines": [
    "Come in,",
    "look around,",
    "stay a while"
  ],
  "note": "Saturday and Sunday, 10 am to 5 pm. Free entry, coffee on us, and every piece in the room is for sale.",
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221500%22%20height%3D%221000%22%20viewBox%3D%220%200%201500%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221500%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22825.0000000000001%22%20cy%3D%22360%22%20r%3D%22160%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20660%20C%20330%20520%2C%20630%20580%2C%20900%20640%20S%201320%20540%2C%201500%20600%20L%201500%201000%20L%200%201000%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20800%20C%20450%20700%2C%20900%20900%2C%201500%20760%20L%201500%201000%20L%200%201000%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20750%201000%20C%20780%20920%2C%20869.9999999999999%20860%2C%20930%20820%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221500%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#f4f1ea",
    "text": "#15171a",
    "accent": "#c8472d"
  },
  "motion": {
    "duration": 1.8,
    "tail": 8,
    "tilt": 82
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-squash-slant-heading-entrance",
  defaults,
  fields: [{"path":"kicker","maxLength":60},{"path":"lines.0","maxLength":32},{"path":"lines.1","maxLength":32},{"path":"lines.2","maxLength":32},{"path":"note","maxLength":240}],
  links: [],
  slots: [{"path":"media.0","width":1500,"height":1000,"fit":"cover","resize":true}],
  motions: [{"path":"motion.duration","type":"range","min":0.4,"max":6},{"path":"motion.tail","type":"range","min":1,"max":24},{"path":"motion.tilt","type":"range","min":30,"max":88}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
