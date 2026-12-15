// Offset photo pair spread
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './layout.js';
import { setup } from './effect.js';

export const defaults = {
  "kicker": "Two views",
  "title": "Wide open,",
  "titleItalic": "close at hand.",
  "body": "The duo booth sits by the café tables; inside there is just enough room for a laptop, a cup and the door closed behind you.",
  "link": {
    "label": "Read more",
    "href": "#"
  },
  "pair": {
    "large": {
      "type": "image",
      "src": "media/room2.webp",
      "alt": "",
      "caption": "The duo booth, next to the café"
    },
    "small": {
      "type": "image",
      "src": "media/desk.webp",
      "alt": "",
      "caption": "Inside: the desk and a warm light"
    }
  },
  "style": {
    "paper": "#f2ede3",
    "ink": "#24211d",
    "muted": "#776f63",
    "line": "#cfc6b6",
    "mat": "#fbf8f2",
    "accent": "#9a3b2e",
    "base": "#f2ede3",
    "highlight": "#9a3b2e"
  },
  "motion": {
    "parallax": 30,
    "tilt": 1.5,
    "mirror": false,
    "radius": 0,
    "density": 1,
    "captionNumbers": true,
    "glideMs": 90,
    "palette": "brand"
  },
  "font": {
    "serif": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-offset-photo-pair-spread",
  defaults,
  fields: [{"path":"kicker","maxLength":32},{"path":"title","maxLength":40,"required":true},{"path":"titleItalic","maxLength":40},{"path":"body","maxLength":220},{"path":"link.label","maxLength":28},{"path":"pair.large.caption","maxLength":60},{"path":"pair.small.caption","maxLength":60}],
  links: [{"path":"link.href"}],
  slots: [{"path":"pair.large","width":2400,"height":1600},{"path":"pair.small","width":1200,"height":1500}],
  motions: [{"path":"motion.parallax","type":"range","min":0,"max":60},{"path":"motion.tilt","type":"range","min":0,"max":4},{"path":"motion.radius","type":"range","min":0,"max":40},{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
