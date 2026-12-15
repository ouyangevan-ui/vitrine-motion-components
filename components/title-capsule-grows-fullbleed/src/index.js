// Title capsule grows fullbleed
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "lead": "The Hill House",
  "title1": "A house",
  "title2": "for slow weekends",
  "copy": "Four bedrooms, a wood stove and a long table under the oak. Book the whole house for two nights or more and bring the people you like most.",
  "media": [
    {
      "type": "image",
      "src": "media/tarnAI.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#efeee9",
    "ink": "#141414",
    "copyInk": "#ffffff",
    "veil": "#000000"
  },
  "motion": {
    "length": 2.4,
    "veil": 0.35,
    "spot": "end1"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-title-capsule-grows-fullbleed",
  defaults,
  fields: [{"path":"lead","maxLength":60},{"path":"title1","maxLength":40},{"path":"title2","maxLength":40},{"path":"copy","maxLength":320}],
  links: [],
  slots: [{"path":"media.0","width":1920,"height":1080,"fit":"cover"}],
  motions: [{"path":"motion.length","type":"range","min":1.2,"max":4},{"path":"motion.veil","type":"range","min":0,"max":0.8}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
