// Iris stage contact sheet gallery
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "The pictures",
  "heading": "Have a look around",
  "intro": "Twelve rooms, a walled garden and a kitchen that cooks what it grows. Pick a part of the house.",
  "allLabel": "Everything",
  "allNote": "Every corner we could fit in the camera, from the attic rooms to the hen house.",
  "categories": [
    {
      "name": "Rooms",
      "note": "Twelve bedrooms under the eaves and along the old corridor, no two alike.",
      "cta": {
        "text": "See the rooms",
        "link": "#"
      }
    },
    {
      "name": "The House",
      "note": "Sitting rooms with fires lit from October, a library and a boot room for muddy walks.",
      "cta": {
        "text": "About the house",
        "link": "#"
      }
    },
    {
      "name": "The Table",
      "note": "Breakfast till eleven, suppers from the garden, bread out of the oven by seven.",
      "cta": {
        "text": "See the menus",
        "link": "#"
      }
    },
    {
      "name": "The Garden",
      "note": "A walled kitchen garden, an orchard and a pond cold enough to wake you up.",
      "cta": {
        "text": "Walk the grounds",
        "link": "#"
      }
    },
    {
      "name": "Gatherings",
      "note": "Long tables in the old barn for birthdays, weddings and whole-family weekends.",
      "cta": {
        "text": "Plan an event",
        "link": "#"
      }
    },
    {
      "name": "",
      "note": "",
      "cta": {
        "text": "",
        "link": ""
      }
    }
  ],
  "photos": [
    {
      "cat": "1",
      "caption": "The Attic Room, with its round window",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "1",
      "caption": "Room 4 looks straight onto the orchard",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "1",
      "caption": "A copper bath in the Garden Suite",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "2",
      "caption": "The library fire, lit most evenings",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "2",
      "caption": "The front hall and the stairs up",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "3",
      "caption": "Eggs from our own hens, every morning",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "3",
      "caption": "Supper in the dining room",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "3",
      "caption": "The bread comes out at seven",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "4",
      "caption": "The walled garden in June",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "4",
      "caption": "The swimming pond, early",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "5",
      "caption": "The long table in the barn",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "cat": "5",
      "caption": "Drinks on the lawn before dinner",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "footnote": "Want to see a particular room before you book? Ask and we'll send a few more pictures.",
  "cta": {
    "text": "Book a stay",
    "link": "#"
  },
  "style": {
    "paper": "#e3ab45",
    "ink": "#2e1a12",
    "muted": "#5a2f1c",
    "line": "#b9842f",
    "accent": "#a3271a",
    "onAccent": "#fff4dc",
    "film": "#1f1a15",
    "filmInk": "#e8d9b8",
    "filmLine": "#5c5143",
    "stage": "#f3e3c0",
    "draw1": "#d9932b",
    "draw2": "#a8452c",
    "draw3": "#b9c2a3",
    "draw4": "#5f7a45",
    "draw5": "#ead7b0",
    "draw6": "#8fb3c4",
    "base": "#f6f2ea",
    "text": "#1f1d1a",
    "subtle": "#5f5a52",
    "rule": "#d9d2c5",
    "highlight": "#a3271a",
    "surface": "#fffcf6"
  },
  "motion": {
    "palette": "brand",
    "start": "all",
    "density": 1,
    "radius": 6,
    "iris": true,
    "develop": true,
    "frameNumbers": true,
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  },
  "counts": {
    "other": "{n} photos",
    "one": "{n} photo"
  },
  "a11y": {
    "tabs": "Photo categories",
    "viewer": "Selected photo. Use the left and right arrow keys to change photo.",
    "prev": "Previous photo",
    "next": "Next photo",
    "photo": "Photo {n} of {total}"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-iris-stage-contact-sheet-gallery",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":200},{"path":"allLabel","maxLength":18},{"path":"allNote","maxLength":140},{"path":"categories.0.name","maxLength":18},{"path":"categories.0.note","maxLength":140},{"path":"categories.0.cta.text","maxLength":24},{"path":"categories.1.name","maxLength":18},{"path":"categories.1.note","maxLength":140},{"path":"categories.1.cta.text","maxLength":24},{"path":"categories.2.name","maxLength":18},{"path":"categories.2.note","maxLength":140},{"path":"categories.2.cta.text","maxLength":24},{"path":"categories.3.name","maxLength":18},{"path":"categories.3.note","maxLength":140},{"path":"categories.3.cta.text","maxLength":24},{"path":"categories.4.name","maxLength":18},{"path":"categories.4.note","maxLength":140},{"path":"categories.4.cta.text","maxLength":24},{"path":"categories.5.name","maxLength":18},{"path":"categories.5.note","maxLength":140},{"path":"categories.5.cta.text","maxLength":24},{"path":"photos.0.cat","maxLength":18},{"path":"photos.0.caption","maxLength":90},{"path":"photos.1.cat","maxLength":18},{"path":"photos.1.caption","maxLength":90},{"path":"photos.2.cat","maxLength":18},{"path":"photos.2.caption","maxLength":90},{"path":"photos.3.cat","maxLength":18},{"path":"photos.3.caption","maxLength":90},{"path":"photos.4.cat","maxLength":18},{"path":"photos.4.caption","maxLength":90},{"path":"photos.5.cat","maxLength":18},{"path":"photos.5.caption","maxLength":90},{"path":"photos.6.cat","maxLength":18},{"path":"photos.6.caption","maxLength":90},{"path":"photos.7.cat","maxLength":18},{"path":"photos.7.caption","maxLength":90},{"path":"photos.8.cat","maxLength":18},{"path":"photos.8.caption","maxLength":90},{"path":"photos.9.cat","maxLength":18},{"path":"photos.9.caption","maxLength":90},{"path":"photos.10.cat","maxLength":18},{"path":"photos.10.caption","maxLength":90},{"path":"photos.11.cat","maxLength":18},{"path":"photos.11.caption","maxLength":90},{"path":"footnote","maxLength":140},{"path":"cta.text","maxLength":24},{"path":"counts.other","maxLength":24},{"path":"counts.one","maxLength":24},{"path":"a11y.tabs","maxLength":40},{"path":"a11y.viewer","maxLength":120},{"path":"a11y.prev","maxLength":32},{"path":"a11y.next","maxLength":32},{"path":"a11y.photo","maxLength":40}],
  links: [{"path":"categories.0.cta.link","maxLength":300},{"path":"categories.1.cta.link","maxLength":300},{"path":"categories.2.cta.link","maxLength":300},{"path":"categories.3.cta.link","maxLength":300},{"path":"categories.4.cta.link","maxLength":300},{"path":"categories.5.cta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [{"path":"photos.0.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.1.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.2.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.3.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.4.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.5.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.6.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.7.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.8.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.9.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.10.media","width":1600,"height":1200,"fit":"cover"},{"path":"photos.11.media","width":1600,"height":1200,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":20}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
