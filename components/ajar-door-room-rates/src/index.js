// Ajar door room rates
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Rooms & rates",
  "heading": "Four doors, four ways to stay",
  "intro": "Every room has a proper bed, good linen and a window that opens. Rates are per room, per night, and shift a little with the seasons.",
  "directory": {
    "label": "This floor"
  },
  "groups": [
    {
      "name": "Rooms"
    },
    {
      "name": "Suites"
    },
    {
      "name": "The coach house"
    },
    {
      "name": ""
    }
  ],
  "rooms": [
    {
      "name": "The Snug",
      "rate": "from $165 / night",
      "blurb": "Tucked under the eaves, with a window seat and just enough room to unpack.",
      "sleeps": "Sleeps 2",
      "bed": "Double bed",
      "size": "14 m²",
      "amenities": "Rain shower, Window seat, Tea tray, Smart TV",
      "note": "Breakfast included",
      "group": "1",
      "link": "#",
      "cta": {
        "text": "Book this room",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Garden Double",
      "rate": "from $210 / night",
      "blurb": "Opens onto the back garden, so the morning light and the birdsong come with it.",
      "sleeps": "Sleeps 2",
      "bed": "Queen bed",
      "size": "21 m²",
      "amenities": "Garden doors, Walk-in shower, Desk, Air conditioning",
      "note": "Breakfast included",
      "group": "1",
      "link": "#",
      "cta": {
        "text": "Book this room",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "The Library Room",
      "rate": "from $245 / night",
      "blurb": "Shelves to the ceiling and a deep armchair, for people who travel with a book.",
      "sleeps": "Sleeps 2",
      "bed": "King bed",
      "size": "26 m²",
      "amenities": "Clawfoot bath, Reading chair, Record player, Air conditioning",
      "note": "Two-night minimum on weekends",
      "group": "1",
      "link": "#",
      "cta": {
        "text": "Book this room",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Loft Suite",
      "rate": "from $320 / night",
      "blurb": "Our biggest room: a sofa bed for a third guest and a long view over the rooftops.",
      "sleeps": "Sleeps 3",
      "bed": "King + sofa bed",
      "size": "38 m²",
      "amenities": "Separate lounge, Clawfoot bath, Rooftop view, Espresso machine, Air conditioning, Late checkout",
      "note": "Breakfast for three included",
      "group": "2",
      "link": "#",
      "cta": {
        "text": "Book this room",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "desk": {
    "checkin": "Check-in from 3 pm",
    "checkout": "Check-out by 11 am"
  },
  "cta": {
    "text": "Check availability",
    "link": "#"
  },
  "style": {
    "paper": "#f6f0e8",
    "wall": "#ead2cb",
    "skirting": "#3a302b",
    "ink": "#1e1a17",
    "muted": "#5d544d",
    "line": "#d8cabd",
    "line2": "#2a2420",
    "frame": "#fbf8f3",
    "door1": "#2f5a4c",
    "door2": "#c79ea2",
    "door3": "#2d3a56",
    "door4": "#c98a3b",
    "brass": "#b58a3f",
    "fob": "#f1e4c9",
    "sign": "#fbf8f3",
    "tagFill": "#efe4d8",
    "accent": "#1f6a4e",
    "onAccent": "#f7f2ea",
    "draw1": "#e8d6c2",
    "draw2": "#2f5a4c",
    "draw3": "#c98a3b",
    "draw4": "#a9bccd",
    "draw5": "#b8644d",
    "draw6": "#6c7d52",
    "base": "#f7f3ec",
    "text": "#1f1c19",
    "subtle": "#5f5850",
    "rule": "#ddd3c8",
    "highlight": "#3d6b8c",
    "surface": "#fffdf9"
  },
  "motion": {
    "palette": "brand",
    "directory": true,
    "numbers": true,
    "grouped": false,
    "density": 1,
    "radius": 10,
    "swing": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-ajar-door-room-rates",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":200},{"path":"directory.label","maxLength":24},{"path":"groups.0.name","maxLength":24},{"path":"groups.1.name","maxLength":24},{"path":"groups.2.name","maxLength":24},{"path":"groups.3.name","maxLength":24},{"path":"rooms.0.name","maxLength":40,"required":true},{"path":"rooms.0.rate","maxLength":28},{"path":"rooms.0.blurb","maxLength":160},{"path":"rooms.0.sleeps","maxLength":20},{"path":"rooms.0.bed","maxLength":28},{"path":"rooms.0.size","maxLength":16},{"path":"rooms.0.amenities","maxLength":140},{"path":"rooms.0.note","maxLength":60},{"path":"rooms.0.group","maxLength":1},{"path":"rooms.0.cta.text","maxLength":22},{"path":"rooms.1.name","maxLength":40,"required":true},{"path":"rooms.1.rate","maxLength":28},{"path":"rooms.1.blurb","maxLength":160},{"path":"rooms.1.sleeps","maxLength":20},{"path":"rooms.1.bed","maxLength":28},{"path":"rooms.1.size","maxLength":16},{"path":"rooms.1.amenities","maxLength":140},{"path":"rooms.1.note","maxLength":60},{"path":"rooms.1.group","maxLength":1},{"path":"rooms.1.cta.text","maxLength":22},{"path":"rooms.2.name","maxLength":40,"required":true},{"path":"rooms.2.rate","maxLength":28},{"path":"rooms.2.blurb","maxLength":160},{"path":"rooms.2.sleeps","maxLength":20},{"path":"rooms.2.bed","maxLength":28},{"path":"rooms.2.size","maxLength":16},{"path":"rooms.2.amenities","maxLength":140},{"path":"rooms.2.note","maxLength":60},{"path":"rooms.2.group","maxLength":1},{"path":"rooms.2.cta.text","maxLength":22},{"path":"rooms.3.name","maxLength":40,"required":true},{"path":"rooms.3.rate","maxLength":28},{"path":"rooms.3.blurb","maxLength":160},{"path":"rooms.3.sleeps","maxLength":20},{"path":"rooms.3.bed","maxLength":28},{"path":"rooms.3.size","maxLength":16},{"path":"rooms.3.amenities","maxLength":140},{"path":"rooms.3.note","maxLength":60},{"path":"rooms.3.group","maxLength":1},{"path":"rooms.3.cta.text","maxLength":22},{"path":"desk.checkin","maxLength":32},{"path":"desk.checkout","maxLength":32},{"path":"cta.text","maxLength":26}],
  links: [{"path":"rooms.0.link","maxLength":300},{"path":"rooms.0.cta.link","maxLength":300},{"path":"rooms.1.link","maxLength":300},{"path":"rooms.1.cta.link","maxLength":300},{"path":"rooms.2.link","maxLength":300},{"path":"rooms.2.cta.link","maxLength":300},{"path":"rooms.3.link","maxLength":300},{"path":"rooms.3.cta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [{"path":"rooms.0.media","width":900,"height":1200,"fit":"cover"},{"path":"rooms.1.media","width":900,"height":1200,"fit":"cover"},{"path":"rooms.2.media","width":900,"height":1200,"fit":"cover"},{"path":"rooms.3.media","width":900,"height":1200,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
