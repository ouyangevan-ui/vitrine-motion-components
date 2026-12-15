// Bleed photo giant word index
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './style.js';
import { setup } from './effect.js';

export const defaults = {
  "title": "Stillness",
  "kicker": "Slow mornings, open windows",
  "indexLabel": "In this chapter",
  "index": [
    {
      "label": "Rooms",
      "href": ""
    },
    {
      "label": "Garden",
      "href": ""
    },
    {
      "label": "Kitchen",
      "href": ""
    },
    {
      "label": "Studio",
      "href": ""
    }
  ],
  "lede": "Sample text. A line or two about the place in the picture: what the light does, what the room is for, what a guest notices first.",
  "link": {
    "label": "Look around",
    "href": "#"
  },
  "a11y": {
    "current": "current",
    "indexName": "Contents"
  },
  "photo": {
    "type": "image",
    "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%222400%22%20height%3D%221500%22%20viewBox%3D%220%200%202400%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%222400%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22960%22%20cy%3D%22540%22%20r%3D%22240%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20990%20C%20528%20780%2C%201008%20869.9999999999999%2C%201440%20960%20S%202112%20810%2C%202400%20900%20L%202400%201500%20L%200%201500%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%201200%20C%20720%201050%2C%201440%201350%2C%202400%201140%20L%202400%201500%20L%200%201500%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%201200%201500%20C%201248%201380%2C%201392%201290%2C%201488%201230%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2237.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%222400%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
    "alt": "",
    "fitMode": "cover",
    "focus": {
      "x": 0.5,
      "y": 0.5
    },
    "focusNarrow": null
  },
  "style": {
    "light": "#f4ede1",
    "shade": "#15120e",
    "accent": "#e7c38b",
    "paper": "#f4ede1",
    "ink": "#15120e"
  },
  "motion": {
    "headingLevel": "h1",
    "wordSize": "huge",
    "parallax": 40,
    "litFollow": true,
    "litIndex": 1,
    "imageShade": 85,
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
  tag: "vt-bleed-photo-giant-word-index",
  defaults,
  fields: [{"path":"title","required":true,"maxLength":16},{"path":"kicker","maxLength":40},{"path":"indexLabel","maxLength":24},{"path":"lede","maxLength":220},{"path":"link.label","maxLength":28},{"path":"a11y.current","maxLength":20},{"path":"a11y.indexName","maxLength":32},{"path":"index.0.label","maxLength":42},{"path":"index.1.label","maxLength":42},{"path":"index.2.label","maxLength":42},{"path":"index.3.label","maxLength":42}],
  links: [{"path":"link.href"},{"path":"index.0.href"},{"path":"index.1.href"},{"path":"index.2.href"},{"path":"index.3.href"}],
  slots: [{"path":"photo","width":2400,"height":1500,"fit":"cover","resize":false}],
  motions: [{"path":"motion.parallax","type":"range","min":0,"max":60},{"path":"motion.litIndex","type":"range","min":1,"max":6},{"path":"motion.imageShade","type":"range","min":0,"max":100},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
