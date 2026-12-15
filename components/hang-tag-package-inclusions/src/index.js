// Hang tag package inclusions
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Packages",
  "heading": "Three ways to say *I do*",
  "intro": "Every package is planned around your date and the place you love. Pick the one that feels closest and we’ll shape the rest together.",
  "includedLabel": "In every package",
  "included": [
    {
      "name": "A planner from first email to last photo"
    },
    {
      "name": "A shortlist of spots that suit your season"
    },
    {
      "name": "An online gallery to share with family"
    },
    {
      "name": "A rain plan, just in case"
    }
  ],
  "itemsLabel": "What’s in it",
  "packages": [
    {
      "name": "The Vows",
      "blurb": "Just the two of you, an officiant and a view.",
      "price": "From $1,450",
      "unit": "1 hour · for two",
      "flag": "",
      "cta": {
        "text": "Ask about your date",
        "link": "#"
      },
      "items": [
        {
          "name": "Registered officiant",
          "detail": "They’ll meet you on the day and handle the legal part, start to finish."
        },
        {
          "name": "One hour of photography",
          "detail": ""
        },
        {
          "name": "60 edited photos",
          "detail": ""
        },
        {
          "name": "Help with the marriage licence",
          "detail": "We send the forms and a short checklist for your county."
        },
        {
          "name": "Bouquet or buttonhole",
          "detail": ""
        }
      ]
    },
    {
      "name": "The Afternoon",
      "blurb": "Room for close family and an unhurried few hours.",
      "price": "From $2,900",
      "unit": "3 hours · up to 12 guests",
      "flag": "",
      "cta": {
        "text": "Ask about your date",
        "link": "#"
      },
      "items": [
        {
          "name": "Registered officiant",
          "detail": ""
        },
        {
          "name": "Three hours of photography",
          "detail": ""
        },
        {
          "name": "250 edited photos",
          "detail": ""
        },
        {
          "name": "Help with the marriage licence",
          "detail": ""
        },
        {
          "name": "Bouquet and buttonhole",
          "detail": ""
        },
        {
          "name": "Location permit sorted for you",
          "detail": "Most parks and beaches need one. We apply, pay and carry it on the day."
        },
        {
          "name": "Chairs and a small arbour",
          "detail": "Simple wooden chairs for up to twelve, set up and packed away by us."
        }
      ]
    },
    {
      "name": "The Whole Day",
      "blurb": "From getting ready to the last dance, with film too.",
      "price": "From $5,200",
      "unit": "8 hours · up to 30 guests",
      "flag": "",
      "cta": {
        "text": "Ask about your date",
        "link": "#"
      },
      "items": [
        {
          "name": "Registered officiant",
          "detail": ""
        },
        {
          "name": "Eight hours of photography",
          "detail": ""
        },
        {
          "name": "600 edited photos",
          "detail": ""
        },
        {
          "name": "A short wedding film",
          "detail": "Four to six minutes, cut to a song you choose, ready within six weeks."
        },
        {
          "name": "Hair and makeup for one",
          "detail": ""
        },
        {
          "name": "Bouquet and buttonhole",
          "detail": ""
        },
        {
          "name": "Location permit sorted for you",
          "detail": ""
        },
        {
          "name": "Chairs and a small arbour",
          "detail": ""
        },
        {
          "name": "Dinner reservation, handled",
          "detail": "We book a table that fits your group and send the menu ahead."
        }
      ]
    },
    {
      "name": "",
      "blurb": "Two days, a cabin and everything in The Whole Day.",
      "price": "From $7,800",
      "unit": "2 days · up to 40 guests",
      "flag": "",
      "cta": {
        "text": "Ask about your date",
        "link": "#"
      },
      "items": [
        {
          "name": "Everything in The Whole Day",
          "detail": ""
        },
        {
          "name": "Two nights in a lakeside cabin",
          "detail": "We hold the cabin for you as soon as you book."
        },
        {
          "name": "Welcome dinner the night before",
          "detail": ""
        },
        {
          "name": "A second photographer",
          "detail": ""
        },
        {
          "name": "Breakfast-after photos",
          "detail": ""
        },
        {
          "name": "Album, 30 pages",
          "detail": ""
        }
      ]
    }
  ],
  "addonsLabel": "Add to any package",
  "addonsNote": "Ask for these when you enquire, or add them later.",
  "addons": [
    {
      "name": "Extra hour of photography",
      "note": "",
      "price": "$350"
    },
    {
      "name": "Hair and makeup for a guest",
      "note": "Same artist, same morning.",
      "price": "$180"
    },
    {
      "name": "Guests beyond the limit",
      "note": "Chairs, permit and planning for more people.",
      "price": "$25 each"
    },
    {
      "name": "Printed album",
      "note": "20 pages, linen cover.",
      "price": "$420"
    }
  ],
  "footnote": "Prices are for weekdays; Saturdays add 15%. Every quote is written for your date.",
  "cta": {
    "text": "Tell us your date",
    "link": "#"
  },
  "tape": {
    "other": "{n} things included",
    "one": "{n} thing included"
  },
  "a11y": {
    "new": ""
  },
  "style": {
    "paper": "#1a1714",
    "onPaper": "#f3ebdd",
    "mutedOnPaper": "#b9ad9b",
    "lineOnPaper": "#3d3730",
    "card": "#f3ebdd",
    "ink": "#1f1b17",
    "muted": "#5d554a",
    "line": "#ddd1bf",
    "line2": "#9d907c",
    "string": "#8a6f52",
    "slip": "#e8dcc7",
    "tag": "#d5b88a",
    "eyelet": "#a58b5c",
    "tape": "#e9c9a3",
    "newDot": "#b4553d",
    "itemHi": "#ece1cf",
    "accent": "#b4553d",
    "accentSoft": "#e3a08a",
    "onAccent": "#fff8ef",
    "receipt": "#fffaf2",
    "base": "#f7f4ee",
    "text": "#1d1b17",
    "subtle": "#6b665c",
    "rule": "#d9d3c7",
    "highlight": "#b4553d",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "markNew": true,
    "tape": true,
    "density": 1,
    "radius": 20
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-hang-tag-package-inclusions",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":200},{"path":"includedLabel","maxLength":32},{"path":"included.0.name","maxLength":60,"required":true},{"path":"included.1.name","maxLength":60,"required":true},{"path":"included.2.name","maxLength":60,"required":true},{"path":"included.3.name","maxLength":60,"required":true},{"path":"itemsLabel","maxLength":24},{"path":"packages.0.name","maxLength":32,"required":true},{"path":"packages.0.blurb","maxLength":120},{"path":"packages.0.price","maxLength":16},{"path":"packages.0.unit","maxLength":28},{"path":"packages.0.flag","maxLength":18},{"path":"packages.0.cta.text","maxLength":22},{"path":"packages.0.items.0.name","maxLength":80,"required":true},{"path":"packages.0.items.0.detail","maxLength":220},{"path":"packages.0.items.1.name","maxLength":80,"required":true},{"path":"packages.0.items.1.detail","maxLength":220},{"path":"packages.0.items.2.name","maxLength":80,"required":true},{"path":"packages.0.items.2.detail","maxLength":220},{"path":"packages.0.items.3.name","maxLength":80,"required":true},{"path":"packages.0.items.3.detail","maxLength":220},{"path":"packages.0.items.4.name","maxLength":80,"required":true},{"path":"packages.0.items.4.detail","maxLength":220},{"path":"packages.1.name","maxLength":32},{"path":"packages.1.blurb","maxLength":120},{"path":"packages.1.price","maxLength":16},{"path":"packages.1.unit","maxLength":28},{"path":"packages.1.flag","maxLength":18},{"path":"packages.1.cta.text","maxLength":22},{"path":"packages.1.items.0.name","maxLength":80,"required":true},{"path":"packages.1.items.0.detail","maxLength":220},{"path":"packages.1.items.1.name","maxLength":80,"required":true},{"path":"packages.1.items.1.detail","maxLength":220},{"path":"packages.1.items.2.name","maxLength":80,"required":true},{"path":"packages.1.items.2.detail","maxLength":220},{"path":"packages.1.items.3.name","maxLength":80,"required":true},{"path":"packages.1.items.3.detail","maxLength":220},{"path":"packages.1.items.4.name","maxLength":80,"required":true},{"path":"packages.1.items.4.detail","maxLength":220},{"path":"packages.1.items.5.name","maxLength":80,"required":true},{"path":"packages.1.items.5.detail","maxLength":220},{"path":"packages.1.items.6.name","maxLength":80,"required":true},{"path":"packages.1.items.6.detail","maxLength":220},{"path":"packages.2.name","maxLength":32},{"path":"packages.2.blurb","maxLength":120},{"path":"packages.2.price","maxLength":16},{"path":"packages.2.unit","maxLength":28},{"path":"packages.2.flag","maxLength":18},{"path":"packages.2.cta.text","maxLength":22},{"path":"packages.2.items.0.name","maxLength":80,"required":true},{"path":"packages.2.items.0.detail","maxLength":220},{"path":"packages.2.items.1.name","maxLength":80,"required":true},{"path":"packages.2.items.1.detail","maxLength":220},{"path":"packages.2.items.2.name","maxLength":80,"required":true},{"path":"packages.2.items.2.detail","maxLength":220},{"path":"packages.2.items.3.name","maxLength":80,"required":true},{"path":"packages.2.items.3.detail","maxLength":220},{"path":"packages.2.items.4.name","maxLength":80,"required":true},{"path":"packages.2.items.4.detail","maxLength":220},{"path":"packages.2.items.5.name","maxLength":80,"required":true},{"path":"packages.2.items.5.detail","maxLength":220},{"path":"packages.2.items.6.name","maxLength":80,"required":true},{"path":"packages.2.items.6.detail","maxLength":220},{"path":"packages.2.items.7.name","maxLength":80,"required":true},{"path":"packages.2.items.7.detail","maxLength":220},{"path":"packages.2.items.8.name","maxLength":80,"required":true},{"path":"packages.2.items.8.detail","maxLength":220},{"path":"packages.3.name","maxLength":32},{"path":"packages.3.blurb","maxLength":120},{"path":"packages.3.price","maxLength":16},{"path":"packages.3.unit","maxLength":28},{"path":"packages.3.flag","maxLength":18},{"path":"packages.3.cta.text","maxLength":22},{"path":"packages.3.items.0.name","maxLength":80,"required":true},{"path":"packages.3.items.0.detail","maxLength":220},{"path":"packages.3.items.1.name","maxLength":80,"required":true},{"path":"packages.3.items.1.detail","maxLength":220},{"path":"packages.3.items.2.name","maxLength":80,"required":true},{"path":"packages.3.items.2.detail","maxLength":220},{"path":"packages.3.items.3.name","maxLength":80,"required":true},{"path":"packages.3.items.3.detail","maxLength":220},{"path":"packages.3.items.4.name","maxLength":80,"required":true},{"path":"packages.3.items.4.detail","maxLength":220},{"path":"packages.3.items.5.name","maxLength":80,"required":true},{"path":"packages.3.items.5.detail","maxLength":220},{"path":"addonsLabel","maxLength":36},{"path":"addonsNote","maxLength":120},{"path":"addons.0.name","maxLength":50,"required":true},{"path":"addons.0.note","maxLength":90},{"path":"addons.0.price","maxLength":14},{"path":"addons.1.name","maxLength":50,"required":true},{"path":"addons.1.note","maxLength":90},{"path":"addons.1.price","maxLength":14},{"path":"addons.2.name","maxLength":50,"required":true},{"path":"addons.2.note","maxLength":90},{"path":"addons.2.price","maxLength":14},{"path":"addons.3.name","maxLength":50,"required":true},{"path":"addons.3.note","maxLength":90},{"path":"addons.3.price","maxLength":14},{"path":"footnote","maxLength":140},{"path":"cta.text","maxLength":26},{"path":"tape.other","maxLength":32},{"path":"tape.one","maxLength":32},{"path":"a11y.new","maxLength":32}],
  links: [{"path":"packages.0.cta.link","maxLength":300},{"path":"packages.1.cta.link","maxLength":300},{"path":"packages.2.cta.link","maxLength":300},{"path":"packages.3.cta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":28}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
