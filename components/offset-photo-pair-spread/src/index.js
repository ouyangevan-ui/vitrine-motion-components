// Offset photo pair spread
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './layout.js';
import { setup } from './effect.js';

export const defaults = {
  "kicker": "Two views",
  "title": "Wide open,",
  "titleItalic": "close at hand.",
  "body": "Sample text. A few lines that tie the two pictures together: the whole place at a glance, and one small thing up close that a visitor would remember.",
  "link": {
    "label": "Read more",
    "href": "#"
  },
  "pair": {
    "large": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%222400%22%20height%3D%221600%22%20viewBox%3D%220%200%202400%201600%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%222400%22%20height%3D%221600%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22960%22%20cy%3D%22576%22%20r%3D%22256%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%201056%20C%20528%20832%2C%201008%20927.9999999999999%2C%201440%201024%20S%202112%20864%2C%202400%20960%20L%202400%201600%20L%200%201600%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%201280%20C%20720%201120%2C%201440%201440%2C%202400%201216%20L%202400%201600%20L%200%201600%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%201200%201600%20C%201248%201472%2C%201392%201376%2C%201488%201312%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2240%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%222400%22%20height%3D%221600%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "alt": "",
      "caption": "Sample caption — the view from the path"
    },
    "small": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22983.9999999999999%22%20cy%3D%22240%22%20r%3D%22144%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20216%201500%20C%20240%201050%2C%20480%20900%2C%20744%20900%20C%201008%20900%2C%201248%201050%2C%201272%201500%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22663.36%22%20y%3D%22750%22%20width%3D%22161.28%22%20height%3D%22180%22%20rx%3D%2257.599999999999994%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22630%22%20r%3D%22192%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "alt": "",
      "caption": "Sample caption — a detail by the door"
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
