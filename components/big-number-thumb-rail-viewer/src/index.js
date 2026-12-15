// Big number thumb rail viewer
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './styles.js';
import { setup } from './effect.js';

export const defaults = {
  "kicker": "Hush booths",
  "heading": "A closer look",
  "looks": [
    {
      "title": "The single booth",
      "note": "Room for one person and a laptop. Glass front, felt inside, a light that stays warm.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "media/near.webp",
        "alt": ""
      }
    },
    {
      "title": "Duo booth in the café",
      "note": "Two seats and a small table, for calls that need a second person.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "media/room1.webp",
        "alt": ""
      }
    },
    {
      "title": "Oat felt, white shell",
      "note": "Our lightest finish, for bright rooms and pale floors.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "media/booth1.webp",
        "alt": ""
      }
    },
    {
      "title": "Moss green shell",
      "note": "A darker shell that sits quietly next to plants and timber.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "media/space2.webp",
        "alt": ""
      }
    },
    {
      "title": "The desk inside",
      "note": "A shelf deep enough for a laptop, a cup and a notebook.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "media/desk.webp",
        "alt": ""
      }
    }
  ],
  "a11y": {
    "rail": "Choose an image",
    "show": "Show {title}",
    "prev": "Previous image",
    "next": "Next image"
  },
  "style": {
    "paper": "#efe8dc",
    "ink": "#1d1a16",
    "muted": "#6f675c",
    "shade": "#14110d",
    "base": "#efe8dc",
    "text": "#1d1a16",
    "subtle": "#6f675c"
  },
  "motion": {
    "swapMs": 760,
    "parallax": 32,
    "showTotal": true,
    "imageShade": 80,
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
  tag: "vt-big-number-thumb-rail-viewer",
  defaults,
  fields: [{"path":"kicker","maxLength":32},{"path":"heading","maxLength":60},{"path":"looks.0.title","maxLength":40,"required":true},{"path":"looks.0.note","maxLength":180},{"path":"looks.0.linkLabel","maxLength":28},{"path":"looks.1.title","maxLength":40,"required":true},{"path":"looks.1.note","maxLength":180},{"path":"looks.1.linkLabel","maxLength":28},{"path":"looks.2.title","maxLength":40,"required":true},{"path":"looks.2.note","maxLength":180},{"path":"looks.2.linkLabel","maxLength":28},{"path":"looks.3.title","maxLength":40,"required":true},{"path":"looks.3.note","maxLength":180},{"path":"looks.3.linkLabel","maxLength":28},{"path":"looks.4.title","maxLength":40,"required":true},{"path":"looks.4.note","maxLength":180},{"path":"looks.4.linkLabel","maxLength":28},{"path":"a11y.rail","maxLength":40,"required":true},{"path":"a11y.show","maxLength":40,"required":true},{"path":"a11y.prev","maxLength":32,"required":true},{"path":"a11y.next","maxLength":32,"required":true}],
  links: [{"path":"looks.0.href"},{"path":"looks.1.href"},{"path":"looks.2.href"},{"path":"looks.3.href"},{"path":"looks.4.href"}],
  slots: [{"path":"looks.0.media","width":1600,"height":2000,"fit":"cover"},{"path":"looks.1.media","width":1600,"height":2000,"fit":"cover"},{"path":"looks.2.media","width":1600,"height":2000,"fit":"cover"},{"path":"looks.3.media","width":1600,"height":2000,"fit":"cover"},{"path":"looks.4.media","width":1600,"height":2000,"fit":"cover"}],
  motions: [{"path":"motion.swapMs","type":"range","min":400,"max":1200},{"path":"motion.parallax","type":"range","min":0,"max":48},{"path":"motion.imageShade","type":"range","min":0,"max":100},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
