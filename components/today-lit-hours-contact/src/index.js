// Today lit hours contact
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Visit",
  "heading": "Come find us",
  "intro": "Bread from seven, coffee all morning, and a small supper menu three nights a week.",
  "labels": {
    "address": "Address",
    "phone": "Phone",
    "email": "Email"
  },
  "closedText": "Closed",
  "todayText": "Today",
  "status": {
    "open": "Open now · until {time}",
    "later": "Closed now · opens {time}",
    "next": "Closed now · opens {day} {time}"
  },
  "a11y": {
    "hours": "Opening hours",
    "mapOpen": "Enlarge map",
    "map": "Map of {name}",
    "mapClose": "Close map"
  },
  "locations": [
    {
      "name": "Linden Row",
      "address": "48 Linden Row\nHollis Quarter\nPortland, OR 97214",
      "mapText": "Open in Maps ↗",
      "mapLink": "#",
      "phone": "(503) 555-0148",
      "email": "hello@secondrise.example",
      "extra": {
        "label": "Getting here",
        "value": "Two minutes from Linden Station. Bike racks out front; street parking is free after 6 pm."
      },
      "tz": "America/Los_Angeles",
      "hours": {
        "mon": "closed",
        "tue": "7:00-15:00",
        "wed": "7:00-15:00",
        "thu": "7:00-15:00, 18:00-22:00",
        "fri": "7:00-15:00, 18:00-22:00",
        "sat": "8:00-15:00, 18:00-22:00",
        "sun": "8:00-14:00"
      },
      "hoursNote": "Supper is by reservation, Thursday to Saturday. Holiday hours are posted a week ahead.",
      "cta1": {
        "text": "Reserve supper",
        "link": "#"
      },
      "cta2": {
        "text": "Get directions",
        "link": "#"
      },
      "map": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "style": {
    "paper": "#f5efe3",
    "ink": "#1e3328",
    "muted": "#56635b",
    "line": "#d8cfbd",
    "line2": "#b3a993",
    "accent": "#a83d26",
    "surface": "#ece4d4",
    "tint": "#ecdacc",
    "base": "#faf8f4",
    "text": "#1a1c21",
    "subtle": "#5d616b",
    "rule": "#dcd8d0",
    "highlight": "#a4572a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 18,
    "mirror": false,
    "locations": "tabs",
    "clock": "12h",
    "weekStart": "mon",
    "bars": true,
    "barStart": 6,
    "barEnd": 24,
    "mapTone": false,
    "today": "auto",
    "now": ""
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-today-lit-hours-contact",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":180},{"path":"labels.address","maxLength":16},{"path":"labels.phone","maxLength":16},{"path":"labels.email","maxLength":16},{"path":"closedText","maxLength":16},{"path":"todayText","maxLength":10},{"path":"status.open","maxLength":48},{"path":"status.later","maxLength":48},{"path":"status.next","maxLength":48},{"path":"locations.0.name","maxLength":32,"required":true},{"path":"locations.0.address","maxLength":120,"required":true},{"path":"locations.0.mapText","maxLength":24},{"path":"locations.0.phone","maxLength":24},{"path":"locations.0.email","maxLength":48},{"path":"locations.0.extra.label","maxLength":20},{"path":"locations.0.extra.value","maxLength":140},{"path":"locations.0.tz","maxLength":40},{"path":"locations.0.hours.mon","maxLength":40},{"path":"locations.0.hours.tue","maxLength":40},{"path":"locations.0.hours.wed","maxLength":40},{"path":"locations.0.hours.thu","maxLength":40},{"path":"locations.0.hours.fri","maxLength":40},{"path":"locations.0.hours.sat","maxLength":40},{"path":"locations.0.hours.sun","maxLength":40},{"path":"locations.0.hoursNote","maxLength":120},{"path":"locations.0.cta1.text","maxLength":26},{"path":"locations.0.cta2.text","maxLength":26},{"path":"a11y.hours","maxLength":32},{"path":"a11y.mapOpen","maxLength":32},{"path":"a11y.map","maxLength":48},{"path":"a11y.mapClose","maxLength":32}],
  links: [{"path":"locations.0.mapLink","maxLength":600},{"path":"locations.0.cta1.link","maxLength":600},{"path":"locations.0.cta2.link","maxLength":600}],
  slots: [{"path":"locations.0.map","width":1600,"height":1000,"fit":"cover","resize":true}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":32},{"path":"motion.barStart","type":"range","min":0,"max":12},{"path":"motion.barEnd","type":"range","min":14,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
