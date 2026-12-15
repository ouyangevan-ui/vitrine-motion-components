// Inverted row peek list
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "heading": "Selected clients",
  "items": [
    {
      "name": "Larkspur",
      "type": "Start-up",
      "year": "2026",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/pogo2.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Hollow Pine",
      "type": "Product",
      "year": "2026",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/scent20.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Northwind",
      "type": "Start-up",
      "year": "2026",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/watchC.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Pebble & Co",
      "type": "Brand",
      "year": "2025",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/lampB.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Arcadia Run",
      "type": "Product",
      "year": "2025",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/booth2.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Fernway",
      "type": "Start-up",
      "year": "2025",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/angler.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Quietmark",
      "type": "Brand",
      "year": "2024",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/star.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Saltbox",
      "type": "Product",
      "year": "2024",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/scent00.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    }
  ],
  "style": {
    "ground": "#1236c4",
    "light": "#f7f7f2"
  },
  "motion": {
    "peekMs": 400,
    "rise": true,
    "count": false
  },
  "font": {
    "serif": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-inverted-row-peek-list",
  defaults,
  fields: [{"path":"heading","maxLength":32},{"path":"items.0.name","maxLength":20},{"path":"items.0.type","maxLength":16},{"path":"items.0.year","maxLength":8},{"path":"items.1.name","maxLength":20},{"path":"items.1.type","maxLength":16},{"path":"items.1.year","maxLength":8},{"path":"items.2.name","maxLength":20},{"path":"items.2.type","maxLength":16},{"path":"items.2.year","maxLength":8},{"path":"items.3.name","maxLength":20},{"path":"items.3.type","maxLength":16},{"path":"items.3.year","maxLength":8},{"path":"items.4.name","maxLength":20},{"path":"items.4.type","maxLength":16},{"path":"items.4.year","maxLength":8},{"path":"items.5.name","maxLength":20},{"path":"items.5.type","maxLength":16},{"path":"items.5.year","maxLength":8},{"path":"items.6.name","maxLength":20},{"path":"items.6.type","maxLength":16},{"path":"items.6.year","maxLength":8},{"path":"items.7.name","maxLength":20},{"path":"items.7.type","maxLength":16},{"path":"items.7.year","maxLength":8}],
  links: [{"path":"items.0.link","maxLength":300},{"path":"items.1.link","maxLength":300},{"path":"items.2.link","maxLength":300},{"path":"items.3.link","maxLength":300},{"path":"items.4.link","maxLength":300},{"path":"items.5.link","maxLength":300},{"path":"items.6.link","maxLength":300},{"path":"items.7.link","maxLength":300}],
  slots: [{"path":"items.0.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.1.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.2.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.3.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.4.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.5.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.6.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.7.media","width":1200,"height":900,"fit":"cover","resize":false}],
  motions: [{"path":"motion.peekMs","type":"range","min":200,"max":800}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
