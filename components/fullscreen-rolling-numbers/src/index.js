// Fullscreen rolling numbers
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "A year in numbers",
  "items": [
    {
      "value": "128",
      "label": "Projects shipped for small teams and founders."
    },
    {
      "value": "36",
      "label": "Cities our clients work from."
    },
    {
      "value": "4.8",
      "label": "Average rating from clients after launch."
    },
    {
      "value": "97%",
      "label": "Clients who came back for a second project."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "media/pogo0.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/scent01.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/watchA.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/lampB.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#111317",
    "text": "#f5f4f0",
    "accent": "#f2b84b",
    "ink": "#14161a",
    "paper": "#ece9e1"
  },
  "motion": {
    "length": 1,
    "roll": 1.8,
    "recede": 0.3
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-fullscreen-rolling-numbers",
  defaults,
  fields: [{"path":"label","maxLength":60},{"path":"items.0.value","maxLength":12},{"path":"items.0.label","maxLength":80},{"path":"items.1.value","maxLength":12},{"path":"items.1.label","maxLength":80},{"path":"items.2.value","maxLength":12},{"path":"items.2.label","maxLength":80},{"path":"items.3.value","maxLength":12},{"path":"items.3.label","maxLength":80}],
  links: [],
  slots: [{"path":"media.0","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.1","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.2","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.3","width":800,"height":1000,"fit":"cover","resize":true}],
  motions: [{"path":"motion.length","type":"range","min":0.5,"max":2.5},{"path":"motion.roll","type":"range","min":0.6,"max":4},{"path":"motion.recede","type":"range","min":0,"max":1}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
