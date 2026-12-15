// Quote cards step slider
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "Kind words",
  "heading": "What clients say after launch",
  "cards": [
    {
      "quote": "They asked better questions in the first call than our last agency did in a year.",
      "name": "Maya R.",
      "role": "Founder, small bakery",
      "tag": "Identity",
      "avatar": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Cpath%20d%3D%22M%2072%20400%20Q%20200%20240%20328%20400%20Z%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22168%22%20rx%3D%2280%22%20ry%3D%2292%22%20fill%3D%22%23f1c7a6%22%20%2F%3E%3Cpath%20d%3D%22M%20112%20168%20Q%20200%2032%20288%20168%20Z%22%20fill%3D%22%232a1d16%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "quote": "The site loads fast, looks calm and our bookings went up the first month.",
      "name": "Tom L.",
      "role": "Owner, guesthouse",
      "tag": "Website",
      "avatar": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22%23a9d2b0%22%20%2F%3E%3Cpath%20d%3D%22M%2072%20400%20Q%20200%20240%20328%20400%20Z%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22168%22%20rx%3D%2280%22%20ry%3D%2292%22%20fill%3D%22%23c98d64%22%20%2F%3E%3Cpath%20d%3D%22M%20104%20240%20Q%2096%2056%20200%2064%20Q%20304%2056%20296%20240%20Z%22%20fill%3D%22%236b3e22%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "quote": "Clear process, no surprises on the invoice, and they answered every email.",
      "name": "Priya S.",
      "role": "Director, physio clinic",
      "tag": "Website",
      "avatar": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22%239fc3e6%22%20%2F%3E%3Cpath%20d%3D%22M%2072%20400%20Q%20200%20240%20328%20400%20Z%22%20fill%3D%22%232f3a2a%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22168%22%20rx%3D%2280%22%20ry%3D%2292%22%20fill%3D%22%238d5a3b%22%20%2F%3E%3Cpath%20d%3D%22M%20120%20144%20Q%20200%2072%20280%20144%20Z%22%20fill%3D%22%231d1d1f%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "quote": "Our new labels finally look like the coffee tastes.",
      "name": "Jonas K.",
      "role": "Roaster",
      "tag": "Packaging",
      "avatar": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22%23f0a6a0%22%20%2F%3E%3Cpath%20d%3D%22M%2072%20400%20Q%20200%20240%20328%20400%20Z%22%20fill%3D%22%235d7fa3%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22168%22%20rx%3D%2280%22%20ry%3D%2292%22%20fill%3D%22%23e8b48f%22%20%2F%3E%3Cpath%20d%3D%22M%20108%20200%20Q%20120%2048%20240%2080%20Q%20312%20104%20292%20200%20Z%22%20fill%3D%22%23c78a3a%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "quote": "They made a tiny budget feel like plenty.",
      "name": "Elena M.",
      "role": "Community kitchen",
      "tag": "Campaign",
      "avatar": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22%23d9c7f2%22%20%2F%3E%3Cpath%20d%3D%22M%2072%20400%20Q%20200%20240%20328%20400%20Z%22%20fill%3D%22%23e0543b%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22168%22%20rx%3D%2280%22%20ry%3D%2292%22%20fill%3D%22%23a86b47%22%20%2F%3E%3Cpath%20d%3D%22M%20120%20136%20Q%20200%2048%20280%20136%20M%20200%2048%20m%20-32%200%20a%2032%2032%200%201%200%2064%200%20a%2032%2032%200%201%200%20-64%200%22%20fill%3D%22%233a2a20%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "quote": "We still use the brand guide every week, three years later.",
      "name": "Sam W.",
      "role": "Bike workshop",
      "tag": "Identity",
      "avatar": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3Cpath%20d%3D%22M%2072%20400%20Q%20200%20240%20328%20400%20Z%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22168%22%20rx%3D%2280%22%20ry%3D%2292%22%20fill%3D%22%23f3d2b8%22%20%2F%3E%3Cpath%20d%3D%22M%20120%20152%20Q%20200%20104%20280%20152%20Z%22%20fill%3D%22%238b8278%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "style": {
    "ground": "#f3f2ef",
    "paper": "#ffffff",
    "ink": "#1b1d21",
    "line": "#d6d4ce",
    "accent": "#1b1d21"
  },
  "motion": {
    "duration": 0.6,
    "lanes": 3,
    "dim": 0.45,
    "count": 6,
    "stagger": 0.08
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-quote-cards-step-slider",
  defaults,
  fields: [{"path":"label","maxLength":40},{"path":"heading","maxLength":80},{"path":"cards.0.quote","maxLength":360},{"path":"cards.0.name","maxLength":40},{"path":"cards.0.role","maxLength":60},{"path":"cards.0.tag","maxLength":24},{"path":"cards.1.quote","maxLength":360},{"path":"cards.1.name","maxLength":40},{"path":"cards.1.role","maxLength":60},{"path":"cards.1.tag","maxLength":24},{"path":"cards.2.quote","maxLength":360},{"path":"cards.2.name","maxLength":40},{"path":"cards.2.role","maxLength":60},{"path":"cards.2.tag","maxLength":24},{"path":"cards.3.quote","maxLength":360},{"path":"cards.3.name","maxLength":40},{"path":"cards.3.role","maxLength":60},{"path":"cards.3.tag","maxLength":24},{"path":"cards.4.quote","maxLength":360},{"path":"cards.4.name","maxLength":40},{"path":"cards.4.role","maxLength":60},{"path":"cards.4.tag","maxLength":24},{"path":"cards.5.quote","maxLength":360},{"path":"cards.5.name","maxLength":40},{"path":"cards.5.role","maxLength":60},{"path":"cards.5.tag","maxLength":24}],
  links: [],
  slots: [{"path":"cards.0.avatar","width":400,"height":400,"fit":"cover"},{"path":"cards.1.avatar","width":400,"height":400,"fit":"cover"},{"path":"cards.2.avatar","width":400,"height":400,"fit":"cover"},{"path":"cards.3.avatar","width":400,"height":400,"fit":"cover"},{"path":"cards.4.avatar","width":400,"height":400,"fit":"cover"},{"path":"cards.5.avatar","width":400,"height":400,"fit":"cover"}],
  motions: [{"path":"motion.duration","type":"range","min":0.25,"max":1.2},{"path":"motion.lanes","type":"range","min":2,"max":4},{"path":"motion.dim","type":"range","min":0,"max":0.8},{"path":"motion.count","type":"range","min":2,"max":6},{"path":"motion.stagger","type":"range","min":0,"max":0.2}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
