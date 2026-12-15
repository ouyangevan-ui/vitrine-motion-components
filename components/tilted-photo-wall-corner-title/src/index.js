// Tilted photo wall corner title
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './layout.js';
import { setup } from './effect.js';

export const defaults = {
  "title": [
    "Quiet in",
    "every corner"
  ],
  "kicker": "Hush booths",
  "lede": "Small rooms for calls and focus, made to sit in open offices, cafés and libraries.",
  "link": {
    "label": "See the booths",
    "href": "#"
  },
  "a11y": {
    "wall": "A wall of photos, slowly drifting",
    "pause": "Pause the moving photos",
    "play": "Play the moving photos"
  },
  "photos": [
    {
      "media": {
        "type": "image",
        "src": "media/space1.webp",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "media/room2.webp",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "media/booth3.webp",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "media/near.webp",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "media/desk.webp",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "media/booth2.webp",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "media/space4.webp",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "media/tall.webp",
        "alt": ""
      }
    }
  ],
  "style": {
    "ground": "#1b201a",
    "light": "#efe6d3",
    "accent": "#d8b679",
    "ink": "#1b201a",
    "paper": "#efe6d3"
  },
  "motion": {
    "headingLevel": "h1",
    "angle": -28,
    "travel": 0.45,
    "idle": 10,
    "tint": 30,
    "imageShade": 85,
    "glideMs": 120,
    "palette": "brand"
  },
  "font": {
    "serif": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-tilted-photo-wall-corner-title",
  defaults,
  fields: [{"path":"kicker","maxLength":36},{"path":"title.0","maxLength":18,"required":true},{"path":"title.1","maxLength":18},{"path":"lede","maxLength":160},{"path":"link.label","maxLength":28},{"path":"a11y.wall","maxLength":80,"required":true},{"path":"a11y.pause","maxLength":40,"required":true},{"path":"a11y.play","maxLength":40,"required":true}],
  links: [{"path":"link.href"}],
  slots: [{"path":"photos.0.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.1.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.2.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.3.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.4.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.5.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.6.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.7.media","width":900,"height":1200,"fit":"cover"}],
  motions: [{"path":"motion.angle","type":"range","min":-40,"max":40},{"path":"motion.travel","type":"range","min":0,"max":0.8},{"path":"motion.idle","type":"range","min":0,"max":30},{"path":"motion.tint","type":"range","min":0,"max":100},{"path":"motion.imageShade","type":"range","min":0,"max":100},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
