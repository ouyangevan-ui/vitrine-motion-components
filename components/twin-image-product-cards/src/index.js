// Twin image product cards
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "labels": {
    "view": "View"
  },
  "cards": [
    {
      "name": "Day Trip, light roast",
      "price": "$18",
      "type": "Coffee",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/pogo0.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "media/bag0.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Sidecar, medium roast",
      "price": "$18",
      "type": "Coffee",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/pogo1.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "media/bag1.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Night Bus, dark roast",
      "price": "$19",
      "type": "Coffee",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/pogo2.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "media/bag2.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Dune eau de parfum",
      "price": "$64",
      "type": "Fragrance",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/scent00.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "media/scent01.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Fern eau de parfum",
      "price": "$64",
      "type": "Fragrance",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/scent10.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "media/scent11.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Ember eau de parfum",
      "price": "$64",
      "type": "Fragrance",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/scent20.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "media/scent21.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Arc desk lamp",
      "price": "$120",
      "type": "Lighting",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/lampA.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "media/lampB.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Tide 38 watch",
      "price": "$340",
      "type": "Watches",
      "link": "#",
      "media": {
        "type": "image",
        "src": "media/watchA.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "media/watchD.webp",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    }
  ],
  "style": {
    "ground": "#efe7df",
    "ink": "#1b1b1b",
    "accent": "#c8141c"
  },
  "motion": {
    "lag": 0.18,
    "wipeMs": 450
  },
  "font": {
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-twin-image-product-cards",
  defaults,
  fields: [{"path":"labels.view","maxLength":10},{"path":"cards.0.name","maxLength":28},{"path":"cards.0.price","maxLength":12},{"path":"cards.0.type","maxLength":16},{"path":"cards.1.name","maxLength":28},{"path":"cards.1.price","maxLength":12},{"path":"cards.1.type","maxLength":16},{"path":"cards.2.name","maxLength":28},{"path":"cards.2.price","maxLength":12},{"path":"cards.2.type","maxLength":16},{"path":"cards.3.name","maxLength":28},{"path":"cards.3.price","maxLength":12},{"path":"cards.3.type","maxLength":16},{"path":"cards.4.name","maxLength":28},{"path":"cards.4.price","maxLength":12},{"path":"cards.4.type","maxLength":16},{"path":"cards.5.name","maxLength":28},{"path":"cards.5.price","maxLength":12},{"path":"cards.5.type","maxLength":16},{"path":"cards.6.name","maxLength":28},{"path":"cards.6.price","maxLength":12},{"path":"cards.6.type","maxLength":16},{"path":"cards.7.name","maxLength":28},{"path":"cards.7.price","maxLength":12},{"path":"cards.7.type","maxLength":16}],
  links: [{"path":"cards.0.link","maxLength":300},{"path":"cards.1.link","maxLength":300},{"path":"cards.2.link","maxLength":300},{"path":"cards.3.link","maxLength":300},{"path":"cards.4.link","maxLength":300},{"path":"cards.5.link","maxLength":300},{"path":"cards.6.link","maxLength":300},{"path":"cards.7.link","maxLength":300}],
  slots: [{"path":"cards.0.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.0.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.1.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.1.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.2.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.2.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.3.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.3.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.4.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.4.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.5.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.5.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.6.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.6.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.7.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.7.alt","width":1200,"height":1500,"fit":"cover","resize":false}],
  motions: [{"path":"motion.lag","type":"range","min":0.06,"max":0.4},{"path":"motion.wipeMs","type":"range","min":200,"max":800}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
