// Dark plate crosses photo corner
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './styles.js';
import { setup } from './effect.js';

export const defaults = {
  "kicker": "The single booth",
  "title": "A room inside",
  "titleItalic": "the room.",
  "body": "A glass front, a ribbed felt lining and a warm light. It takes a phone call out of an open office without taking anyone out of the team.",
  "specs": [
    {
      "label": "Front",
      "value": "Clear glass"
    },
    {
      "label": "Lining",
      "value": "Ribbed felt"
    },
    {
      "label": "Light",
      "value": "Warm LED"
    }
  ],
  "link": {
    "label": "See the booth",
    "href": "#"
  },
  "caption": "Single booth in oat felt, by the window",
  "captionMark": "Fig. 1",
  "aside": "Hush · Booth notes",
  "photo": {
    "type": "image",
    "src": "media/space1.webp",
    "alt": "",
    "fitMode": "source",
    "focus": {
      "x": 0.5,
      "y": 0.5
    },
    "focusNarrow": null
  },
  "style": {
    "paper": "#e8e2d6",
    "ink": "#1f1d1a",
    "muted": "#6f685d",
    "line": "#b9b0a1",
    "plate": "#1f1d1a",
    "plateInk": "#f1ebe0",
    "accent": "#c9a46a"
  },
  "font": {
    "serif": "",
    "body": ""
  },
  "motion": {
    "palette": "brand",
    "mirror": false,
    "radius": 0,
    "density": 1,
    "parallax": 40,
    "glideMs": 90
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-dark-plate-crosses-photo-corner",
  defaults,
  fields: [{"path":"kicker","maxLength":36},{"path":"title","maxLength":60,"required":true},{"path":"titleItalic","maxLength":40},{"path":"body","maxLength":260},{"path":"specs.0.label","maxLength":20},{"path":"specs.0.value","maxLength":28},{"path":"specs.1.label","maxLength":20},{"path":"specs.1.value","maxLength":28},{"path":"specs.2.label","maxLength":20},{"path":"specs.2.value","maxLength":28},{"path":"link.label","maxLength":28},{"path":"caption","maxLength":60},{"path":"captionMark","maxLength":10},{"path":"aside","maxLength":32}],
  links: [{"path":"link.href"}],
  slots: [{"path":"photo","width":2400,"height":1600}],
  motions: [{"path":"motion.parallax","type":"range","min":0,"max":60},{"path":"motion.glideMs","type":"range","min":0,"max":200},{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
