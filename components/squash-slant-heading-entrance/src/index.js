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
      "src": "media/scent01.webp",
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
