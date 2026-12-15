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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
