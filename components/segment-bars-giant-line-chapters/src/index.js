// Segment bars giant line chapters
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "How we work",
  "chapters": [
    {
      "name": "Listen",
      "line": "We start by listening",
      "text": "A long first conversation about what you sell, who buys it and what has to change."
    },
    {
      "name": "Sketch",
      "line": "Then we sketch, fast",
      "text": "Rough directions you can react to in the first week, not the fifth."
    },
    {
      "name": "Build",
      "line": "We build it properly",
      "text": "Copy, pictures, motion and the small details, all made to last."
    },
    {
      "name": "Launch",
      "line": "And we stay for launch",
      "text": "We ship, test on real phones and stay around for the first few weeks."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "media/booth1.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/lampA.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/watchB.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/bag0.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#121417",
    "text": "#f3f1ea",
    "accent": "#f0a95b",
    "line": "#4a4f58"
  },
  "motion": {
    "length": 1.3,
    "shift": 0.6
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-segment-bars-giant-line-chapters",
  defaults,
  fields: [{"path":"label","maxLength":40},{"path":"chapters.0.name","maxLength":20},{"path":"chapters.0.line","maxLength":60},{"path":"chapters.0.text","maxLength":100},{"path":"chapters.1.name","maxLength":20},{"path":"chapters.1.line","maxLength":60},{"path":"chapters.1.text","maxLength":100},{"path":"chapters.2.name","maxLength":20},{"path":"chapters.2.line","maxLength":60},{"path":"chapters.2.text","maxLength":100},{"path":"chapters.3.name","maxLength":20},{"path":"chapters.3.line","maxLength":60},{"path":"chapters.3.text","maxLength":100}],
  links: [],
  slots: [{"path":"media.0","width":1920,"height":1200,"fit":"cover"},{"path":"media.1","width":1920,"height":1200,"fit":"cover"},{"path":"media.2","width":1920,"height":1200,"fit":"cover"},{"path":"media.3","width":1920,"height":1200,"fit":"cover"}],
  motions: [{"path":"motion.length","type":"range","min":0.7,"max":3},{"path":"motion.shift","type":"range","min":0,"max":0.9}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
