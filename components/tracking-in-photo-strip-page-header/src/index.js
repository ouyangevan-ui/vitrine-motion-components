// Tracking in photo strip page header
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "crumbs": [
    {
      "text": "Home",
      "link": "/"
    },
    {
      "text": "The Bakery",
      "link": ""
    }
  ],
  "welcome": "Welcome to Copperwell",
  "mark": {
    "type": "image",
    "src": "",
    "alt": "",
    "fitMode": "source",
    "focalX": 50,
    "focalY": 50
  },
  "title": "The Bakery",
  "info": [
    {
      "text": "9 Furnace Yard, Bristol",
      "link": "#"
    },
    {
      "text": "Tue–Sat 7.30am–3pm · Sun 8am–1pm",
      "link": ""
    }
  ],
  "cta": {
    "text": "Order a celebration cake",
    "link": "#"
  },
  "a11y": {
    "breadcrumb": "Breadcrumb"
  },
  "strip": [
    {
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "tagline": "Baked through the night, sold until it’s gone.",
  "style": {
    "paper": "#faf5ec",
    "ink": "#1c1813",
    "muted": "#645b50",
    "line": "#ddd2c2",
    "line2": "#b9a993",
    "accent": "#b8612e",
    "band": "#2d463c",
    "bandLine": "#1e3029",
    "tab": "#f3e6cf",
    "tile1": "#dca46a",
    "tile2": "#9db396",
    "tile3": "#e3c27a",
    "tile4": "#c97b62",
    "base": "#faf5ec",
    "highlight": "#b8612e",
    "surface": "#fffaf1"
  },
  "motion": {
    "palette": "brand",
    "scene": "shop",
    "speed": 1,
    "strip": true,
    "frames": "4",
    "stripHeight": 172,
    "band": true,
    "radius": 3,
    "mirror": false,
    "headingLevel": "h1"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "editing": false };

export const { tagName, mount } = defineElement({
  tag: "vt-tracking-in-photo-strip-page-header",
  defaults,
  fields: [{"path":"crumbs.0.text","maxLength":24},{"path":"crumbs.1.text","maxLength":24},{"path":"welcome","maxLength":40},{"path":"title","maxLength":48,"required":true},{"path":"info.0.text","maxLength":48},{"path":"info.1.text","maxLength":48},{"path":"cta.text","maxLength":24},{"path":"tagline","maxLength":90},{"path":"a11y.breadcrumb","maxLength":32}],
  links: [{"path":"crumbs.0.link","maxLength":600},{"path":"crumbs.1.link","maxLength":600},{"path":"info.0.link","maxLength":600},{"path":"info.1.link","maxLength":600},{"path":"cta.link","maxLength":600}],
  slots: [{"path":"mark","width":200,"height":200,"fit":"cover"},{"path":"strip.0.media","width":700,"height":560,"fit":"cover","resize":true},{"path":"strip.1.media","width":560,"height":460,"fit":"cover","resize":true},{"path":"strip.2.media","width":860,"height":530,"fit":"cover","resize":true},{"path":"strip.3.media","width":500,"height":415,"fit":"cover","resize":true}],
  motions: [{"path":"motion.speed","type":"range","min":0.6,"max":1.6},{"path":"motion.stripHeight","type":"range","min":100,"max":220},{"path":"motion.radius","type":"range","min":0,"max":16}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
