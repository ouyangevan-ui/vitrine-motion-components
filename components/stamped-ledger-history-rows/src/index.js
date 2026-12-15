// Stamped ledger history rows
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Our history",
  "heading": "Four generations, one oven at a time",
  "intro": "We kept a ledger from the first morning. Most of it is flour and butter, but in between are the years that made us. Here are a few.",
  "milestones": [
    {
      "year": "1908",
      "title": "A shop on Mill Lane",
      "text": "Agnes and Walter Brindle rent a narrow shop with one coal oven and sell out of rye loaves by ten every morning.",
      "caption": "Mill Lane, 1908",
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "1921",
      "title": "The second oven",
      "text": "Business doubles after the war. A second oven goes in, and Walter starts baking through the night.",
      "caption": "",
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "1934",
      "title": "Bread by bicycle",
      "text": "Their son Harold begins delivering to farms on a cargo bike. The route is eleven miles and he never misses a Saturday.",
      "caption": "Harold's round, 1934",
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "1940–45",
      "title": "Rationing years",
      "text": "Flour is short, so the shop bakes one plain loaf for the whole street and keeps a tab for anyone who can't pay.",
      "caption": "",
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "1968",
      "title": "The brick oven",
      "text": "Harold's daughter June builds the wood-fired brick oven we still use. The sourdough starter from that winter is still alive.",
      "caption": "June's oven, 1968",
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "1996",
      "title": "Cakes on the counter",
      "text": "June's son Tom adds layer cakes and a small café table. The queue now starts at seven.",
      "caption": "",
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "Today",
      "title": "Still on Mill Lane",
      "text": "Tom and his daughter Rosa run the shop together. Same lane, same oven, and the ledger is on its ninth volume.",
      "caption": "The counter, today",
      "media": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "footnote": "The ledger is still open. Come in and add a chapter.",
  "cta": {
    "text": "Visit the bakery",
    "link": "#"
  },
  "decades": {
    "label": "{n}s"
  },
  "a11y": {
    "decades": "Decades",
    "jump": "Jump to {label}"
  },
  "style": {
    "paper": "#f0e8d4",
    "ink": "#1b2538",
    "muted": "#4d5466",
    "rule": "#b9c8cc",
    "rule2": "#dcdccb",
    "margin": "#b5412f",
    "stamp": "#33489a",
    "frame": "#fbf7ec",
    "stage": "#d9cdb4",
    "corner": "#1e1a17",
    "tab": "#e4d7b5",
    "tabActive": "#c39a3e",
    "onTab": "#1b2538",
    "ruler": "#e3e7d9",
    "draw1": "#4a3a2c",
    "draw2": "#7a5f45",
    "draw3": "#a88b69",
    "draw4": "#c9ae84",
    "draw5": "#e6d7b8",
    "base": "#faf8f4",
    "text": "#1c1b18",
    "subtle": "#5f5c55",
    "line": "#dedad1",
    "highlight": "#b4472a",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "tabs": true,
    "photos": true,
    "tilt": true,
    "ruler": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": "",
    "hand": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-stamped-ledger-history-rows",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":200},{"path":"milestones.0.year","maxLength":12,"required":true},{"path":"milestones.0.title","maxLength":70,"required":true},{"path":"milestones.0.text","maxLength":220},{"path":"milestones.0.caption","maxLength":36},{"path":"milestones.1.year","maxLength":12,"required":true},{"path":"milestones.1.title","maxLength":70,"required":true},{"path":"milestones.1.text","maxLength":220},{"path":"milestones.1.caption","maxLength":36},{"path":"milestones.2.year","maxLength":12,"required":true},{"path":"milestones.2.title","maxLength":70,"required":true},{"path":"milestones.2.text","maxLength":220},{"path":"milestones.2.caption","maxLength":36},{"path":"milestones.3.year","maxLength":12,"required":true},{"path":"milestones.3.title","maxLength":70,"required":true},{"path":"milestones.3.text","maxLength":220},{"path":"milestones.3.caption","maxLength":36},{"path":"milestones.4.year","maxLength":12,"required":true},{"path":"milestones.4.title","maxLength":70,"required":true},{"path":"milestones.4.text","maxLength":220},{"path":"milestones.4.caption","maxLength":36},{"path":"milestones.5.year","maxLength":12,"required":true},{"path":"milestones.5.title","maxLength":70,"required":true},{"path":"milestones.5.text","maxLength":220},{"path":"milestones.5.caption","maxLength":36},{"path":"milestones.6.year","maxLength":12,"required":true},{"path":"milestones.6.title","maxLength":70,"required":true},{"path":"milestones.6.text","maxLength":220},{"path":"milestones.6.caption","maxLength":36},{"path":"footnote","maxLength":140},{"path":"cta.text","maxLength":26},{"path":"decades.label","maxLength":16},{"path":"a11y.decades","maxLength":32},{"path":"a11y.jump","maxLength":40}],
  links: [{"path":"cta.link","maxLength":600}],
  slots: [{"path":"milestones.0.media","width":1200,"height":900,"fit":"cover"},{"path":"milestones.1.media","width":1200,"height":900,"fit":"cover"},{"path":"milestones.2.media","width":1200,"height":900,"fit":"cover"},{"path":"milestones.3.media","width":1200,"height":900,"fit":"cover"},{"path":"milestones.4.media","width":1200,"height":900,"fit":"cover"},{"path":"milestones.5.media","width":1200,"height":900,"fit":"cover"},{"path":"milestones.6.media","width":1200,"height":900,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
