// Sun track day agenda
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Programme",
  "heading": "Two days, hour by hour",
  "intro": "Talks in the hall, hands-on workshops in the studios, and long lunches in between. Times may shift by a few minutes on the day.",
  "days": [
    {
      "name": "Day 1",
      "date": ""
    },
    {
      "name": "Day 2",
      "date": ""
    },
    {
      "name": "",
      "date": ""
    },
    {
      "name": "",
      "date": ""
    }
  ],
  "types": [
    {
      "name": "Talk"
    },
    {
      "name": "Workshop"
    },
    {
      "name": "Break"
    },
    {
      "name": "Meal"
    }
  ],
  "rooms": [
    {
      "name": "Main Hall"
    },
    {
      "name": "Print Room"
    },
    {
      "name": "Garden Studio"
    },
    {
      "name": "Courtyard"
    }
  ],
  "slots": [
    {
      "day": "1",
      "start": "8:30",
      "end": "9:15",
      "title": "Doors open, coffee and name badges",
      "who": "",
      "room": "4",
      "type": "3",
      "detail": "Pick up your wristband at the Courtyard gate. Pastries from the bakery next door."
    },
    {
      "day": "1",
      "start": "9:15",
      "end": "10:00",
      "title": "Why we still make things by hand",
      "who": "Ines Varga, furniture maker",
      "room": "1",
      "type": "1",
      "detail": "An opening talk about slow work, small runs and the joy of a well-fitted drawer."
    },
    {
      "day": "1",
      "start": "10:15",
      "end": "12:15",
      "title": "Letterpress for beginners",
      "who": "Tomas Okafor, Hollow Type Press",
      "room": "2",
      "type": "2",
      "detail": "Set a short line in wood type and print your own postcard to take home. Aprons provided."
    },
    {
      "day": "1",
      "start": "12:15",
      "end": "13:15",
      "title": "Lunch in the courtyard",
      "who": "",
      "room": "4",
      "type": "4",
      "detail": ""
    },
    {
      "day": "1",
      "start": "13:30",
      "end": "14:15",
      "title": "Small studios, long careers",
      "who": "Priya Halden, ceramicist",
      "room": "1",
      "type": "1",
      "detail": "What fifteen years of markets, kilns and commissions taught her about pricing and rest."
    },
    {
      "day": "1",
      "start": "14:30",
      "end": "16:30",
      "title": "Natural dyes from the kitchen garden",
      "who": "Maren Ashby, textile artist",
      "room": "3",
      "type": "2",
      "detail": "Onion skins, avocado stones and marigolds. You will leave with three dyed silk swatches."
    },
    {
      "day": "1",
      "start": "18:30",
      "end": "",
      "title": "Supper and the makers' market",
      "who": "",
      "room": "4",
      "type": "4",
      "detail": "Long tables under the lights, and a small market of work by this year's speakers."
    },
    {
      "day": "2",
      "start": "9:30",
      "end": "10:15",
      "title": "The quiet economics of repair",
      "who": "Joel Brennick, bicycle mechanic",
      "room": "1",
      "type": "1",
      "detail": ""
    },
    {
      "day": "2",
      "start": "10:30",
      "end": "12:30",
      "title": "Bind a sketchbook in an hour",
      "who": "Ada Lindqvist, bookbinder",
      "room": "2",
      "type": "2",
      "detail": "Coptic stitch, linen thread and a stack of offcut paper. No experience needed."
    },
    {
      "day": "2",
      "start": "12:30",
      "end": "13:00",
      "title": "Coffee and cake",
      "who": "",
      "room": "4",
      "type": "3",
      "detail": ""
    },
    {
      "day": "2",
      "start": "13:00",
      "end": "14:30",
      "title": "Wild clay walk and pinch pots",
      "who": "Priya Halden, ceramicist",
      "room": "3",
      "type": "2",
      "detail": ""
    },
    {
      "day": "2",
      "start": "15:00",
      "end": "15:45",
      "title": "Closing circle: what will you make next?",
      "who": "Ines Varga and guests",
      "room": "1",
      "type": "1",
      "detail": ""
    }
  ],
  "detailLabel": "Details",
  "nextLabel": "Next:",
  "footnote": "Workshops have 16 places each and are first come, first served on the day.",
  "cta": {
    "text": "Get tickets",
    "link": "#"
  },
  "cta2": {
    "text": "Meet the speakers",
    "link": "#"
  },
  "style": {
    "paper": "#fbf6ec",
    "card": "#fffdf8",
    "ink": "#231d19",
    "muted": "#625a52",
    "line": "#e3d9c9",
    "rest": "#f2e9da",
    "tone1": "#f5b9c4",
    "tone2": "#a7d8cb",
    "onTone": "#231d19",
    "room1": "#d4552d",
    "room2": "#3c78a8",
    "room3": "#6b9a3a",
    "room4": "#c7901c",
    "dawn": "#f8c8b6",
    "day": "#bcdcf2",
    "dusk": "#f1a65f",
    "night": "#2c305e",
    "sun": "#ffcd3c",
    "moon": "#f5edd3",
    "accent": "#b5401d",
    "onAccent": "#ffffff",
    "base": "#f7f4ee",
    "text": "#1f1c1a",
    "subtle": "#5f5953",
    "rule": "#ddd6cb",
    "highlight": "#b5401d",
    "surface": "#fffdf9"
  },
  "motion": {
    "palette": "brand",
    "view": "tabs",
    "sun": true,
    "rooms": true,
    "density": 1,
    "radius": 12
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-sun-track-day-agenda",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":200},{"path":"days.0.name","maxLength":16},{"path":"days.0.date","maxLength":28},{"path":"days.1.name","maxLength":16},{"path":"days.1.date","maxLength":28},{"path":"days.2.name","maxLength":16},{"path":"days.2.date","maxLength":28},{"path":"days.3.name","maxLength":16},{"path":"days.3.date","maxLength":28},{"path":"types.0.name","maxLength":16},{"path":"types.1.name","maxLength":16},{"path":"types.2.name","maxLength":16},{"path":"types.3.name","maxLength":16},{"path":"rooms.0.name","maxLength":24},{"path":"rooms.1.name","maxLength":24},{"path":"rooms.2.name","maxLength":24},{"path":"rooms.3.name","maxLength":24},{"path":"slots.0.day","maxLength":16},{"path":"slots.0.start","maxLength":10,"required":true},{"path":"slots.0.end","maxLength":10},{"path":"slots.0.title","maxLength":80,"required":true},{"path":"slots.0.who","maxLength":60},{"path":"slots.0.room","maxLength":24},{"path":"slots.0.type","maxLength":16},{"path":"slots.0.detail","maxLength":280},{"path":"slots.1.day","maxLength":16},{"path":"slots.1.start","maxLength":10,"required":true},{"path":"slots.1.end","maxLength":10},{"path":"slots.1.title","maxLength":80,"required":true},{"path":"slots.1.who","maxLength":60},{"path":"slots.1.room","maxLength":24},{"path":"slots.1.type","maxLength":16},{"path":"slots.1.detail","maxLength":280},{"path":"slots.2.day","maxLength":16},{"path":"slots.2.start","maxLength":10,"required":true},{"path":"slots.2.end","maxLength":10},{"path":"slots.2.title","maxLength":80,"required":true},{"path":"slots.2.who","maxLength":60},{"path":"slots.2.room","maxLength":24},{"path":"slots.2.type","maxLength":16},{"path":"slots.2.detail","maxLength":280},{"path":"slots.3.day","maxLength":16},{"path":"slots.3.start","maxLength":10,"required":true},{"path":"slots.3.end","maxLength":10},{"path":"slots.3.title","maxLength":80,"required":true},{"path":"slots.3.who","maxLength":60},{"path":"slots.3.room","maxLength":24},{"path":"slots.3.type","maxLength":16},{"path":"slots.3.detail","maxLength":280},{"path":"slots.4.day","maxLength":16},{"path":"slots.4.start","maxLength":10,"required":true},{"path":"slots.4.end","maxLength":10},{"path":"slots.4.title","maxLength":80,"required":true},{"path":"slots.4.who","maxLength":60},{"path":"slots.4.room","maxLength":24},{"path":"slots.4.type","maxLength":16},{"path":"slots.4.detail","maxLength":280},{"path":"slots.5.day","maxLength":16},{"path":"slots.5.start","maxLength":10,"required":true},{"path":"slots.5.end","maxLength":10},{"path":"slots.5.title","maxLength":80,"required":true},{"path":"slots.5.who","maxLength":60},{"path":"slots.5.room","maxLength":24},{"path":"slots.5.type","maxLength":16},{"path":"slots.5.detail","maxLength":280},{"path":"slots.6.day","maxLength":16},{"path":"slots.6.start","maxLength":10,"required":true},{"path":"slots.6.end","maxLength":10},{"path":"slots.6.title","maxLength":80,"required":true},{"path":"slots.6.who","maxLength":60},{"path":"slots.6.room","maxLength":24},{"path":"slots.6.type","maxLength":16},{"path":"slots.6.detail","maxLength":280},{"path":"slots.7.day","maxLength":16},{"path":"slots.7.start","maxLength":10,"required":true},{"path":"slots.7.end","maxLength":10},{"path":"slots.7.title","maxLength":80,"required":true},{"path":"slots.7.who","maxLength":60},{"path":"slots.7.room","maxLength":24},{"path":"slots.7.type","maxLength":16},{"path":"slots.7.detail","maxLength":280},{"path":"slots.8.day","maxLength":16},{"path":"slots.8.start","maxLength":10,"required":true},{"path":"slots.8.end","maxLength":10},{"path":"slots.8.title","maxLength":80,"required":true},{"path":"slots.8.who","maxLength":60},{"path":"slots.8.room","maxLength":24},{"path":"slots.8.type","maxLength":16},{"path":"slots.8.detail","maxLength":280},{"path":"slots.9.day","maxLength":16},{"path":"slots.9.start","maxLength":10,"required":true},{"path":"slots.9.end","maxLength":10},{"path":"slots.9.title","maxLength":80,"required":true},{"path":"slots.9.who","maxLength":60},{"path":"slots.9.room","maxLength":24},{"path":"slots.9.type","maxLength":16},{"path":"slots.9.detail","maxLength":280},{"path":"slots.10.day","maxLength":16},{"path":"slots.10.start","maxLength":10,"required":true},{"path":"slots.10.end","maxLength":10},{"path":"slots.10.title","maxLength":80,"required":true},{"path":"slots.10.who","maxLength":60},{"path":"slots.10.room","maxLength":24},{"path":"slots.10.type","maxLength":16},{"path":"slots.10.detail","maxLength":280},{"path":"slots.11.day","maxLength":16},{"path":"slots.11.start","maxLength":10,"required":true},{"path":"slots.11.end","maxLength":10},{"path":"slots.11.title","maxLength":80,"required":true},{"path":"slots.11.who","maxLength":60},{"path":"slots.11.room","maxLength":24},{"path":"slots.11.type","maxLength":16},{"path":"slots.11.detail","maxLength":280},{"path":"detailLabel","maxLength":14,"required":true},{"path":"nextLabel","maxLength":16},{"path":"footnote","maxLength":160},{"path":"cta.text","maxLength":24},{"path":"cta2.text","maxLength":24}],
  links: [{"path":"cta.link","maxLength":300},{"path":"cta2.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
