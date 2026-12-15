// Negative develop hover cards
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "heading": "Selected work",
  "label": "2019 – 2026",
  "badge": "View",
  "cards": [
    {
      "name": "Tide 38",
      "meta": "Product · 2026"
    },
    {
      "name": "Pogo Coffee",
      "meta": "Packaging · 2025"
    },
    {
      "name": "Silt & Steam",
      "meta": "Packaging · 2025"
    },
    {
      "name": "Arc lamp",
      "meta": "Product · 2024"
    },
    {
      "name": "Hush booth",
      "meta": "Interiors · 2023"
    },
    {
      "name": "Deep",
      "meta": "Illustration · 2022"
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "media/watchA.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/pogo1.webp",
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
      "src": "media/lampC.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/booth1.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "media/vessel.webp",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#e9e7e2",
    "text": "#171717",
    "muted": "#6b6862",
    "frame": "#cfccc4",
    "badge": "#171717",
    "badgeText": "#e9e7e2"
  },
  "motion": {
    "develop": 0.8,
    "restore": 0.5,
    "follow": 0.3,
    "invert": true,
    "band": "touch"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-negative-develop-hover-cards",
  defaults,
  fields: [{"path":"heading","maxLength":60},{"path":"label","maxLength":40},{"path":"badge","maxLength":16},{"path":"cards.0.name","maxLength":48},{"path":"cards.0.meta","maxLength":60},{"path":"cards.1.name","maxLength":48},{"path":"cards.1.meta","maxLength":60},{"path":"cards.2.name","maxLength":48},{"path":"cards.2.meta","maxLength":60},{"path":"cards.3.name","maxLength":48},{"path":"cards.3.meta","maxLength":60},{"path":"cards.4.name","maxLength":48},{"path":"cards.4.meta","maxLength":60},{"path":"cards.5.name","maxLength":48},{"path":"cards.5.meta","maxLength":60}],
  links: [],
  slots: [{"path":"media.0","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.1","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.2","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.3","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.4","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.5","width":1200,"height":960,"fit":"cover","resize":true}],
  motions: [{"path":"motion.develop","type":"range","min":0.3,"max":2},{"path":"motion.restore","type":"range","min":0.2,"max":2},{"path":"motion.follow","type":"range","min":0.05,"max":1.2}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
