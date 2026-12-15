// Flood rows with follow image
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "What we do",
  "heading": "Services",
  "rows": [
    {
      "title": "Brand identity",
      "text": "Names, marks and the small rules that keep them consistent everywhere they show up."
    },
    {
      "title": "Websites",
      "text": "Fast, careful sites with motion that earns its place."
    },
    {
      "title": "Packaging",
      "text": "Boxes, labels and sleeves that look as good on a shelf as in a photo."
    },
    {
      "title": "Campaigns",
      "text": "Launch pages, posters and short films built around one clear idea."
    },
    {
      "title": "Art direction",
      "text": "Shoots, sets and picture choices for teams who want a steady look."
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
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%2296%22%20y%3D%22160%22%20width%3D%22608%22%20height%3D%22680%22%20fill%3D%22%23fffdf6%22%20rx%3D%2216%22%2F%3E%3Crect%20x%3D%2296%22%20y%3D%22160%22%20width%3D%22608%22%20height%3D%2270%22%20fill%3D%22%233a2a20%22%20rx%3D%2216%22%2F%3E%3Ccircle%20cx%3D%22120%22%20cy%3D%22195%22%20r%3D%228%22%20fill%3D%22%23e0543b%22%20%2F%3E%3Ccircle%20cx%3D%22144%22%20cy%3D%22195%22%20r%3D%228%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Ccircle%20cx%3D%22168%22%20cy%3D%22195%22%20r%3D%228%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%22144%22%20y%3D%22320%22%20width%3D%22272%22%20height%3D%2260%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Crect%20x%3D%22144%22%20y%3D%22420%22%20width%3D%22224%22%20height%3D%2225%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3Crect%20x%3D%22144%22%20y%3D%22470%22%20width%3D%22192%22%20height%3D%2225%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3Crect%20x%3D%22144%22%20y%3D%22560%22%20width%3D%2296%22%20height%3D%2250%22%20fill%3D%22%23c8553d%22%20rx%3D%2216%22%2F%3E%3Crect%20x%3D%22464%22%20y%3D%22300%22%20width%3D%22192%22%20height%3D%22440%22%20fill%3D%22%23e0b98a%22%20opacity%3D%22.6%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/scent10.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/star.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/space2.webp",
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
    "line": "#3a3d44"
  },
  "motion": {
    "flood": 0.45,
    "follow": 0.5,
    "tilt": 10
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-flood-rows-follow-image",
  defaults,
  fields: [{"path":"label","maxLength":60},{"path":"heading","maxLength":40},{"path":"rows.0.title","maxLength":48},{"path":"rows.0.text","maxLength":160},{"path":"rows.1.title","maxLength":48},{"path":"rows.1.text","maxLength":160},{"path":"rows.2.title","maxLength":48},{"path":"rows.2.text","maxLength":160},{"path":"rows.3.title","maxLength":48},{"path":"rows.3.text","maxLength":160},{"path":"rows.4.title","maxLength":48},{"path":"rows.4.text","maxLength":160}],
  links: [],
  slots: [{"path":"media.0","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.1","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.2","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.3","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.4","width":800,"height":1000,"fit":"cover","resize":true}],
  motions: [{"path":"motion.flood","type":"range","min":0.15,"max":1.5},{"path":"motion.follow","type":"range","min":0.1,"max":2},{"path":"motion.tilt","type":"range","min":0,"max":20}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
