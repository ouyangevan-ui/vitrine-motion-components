// Pill sift service cards
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Treatments & prices",
  "heading": "Pick a ritual, then pick your time",
  "intro": "Filter by what you need, switch the length, and book the one that fits your afternoon.",
  "filterLabel": "Filter treatments",
  "allLabel": "All",
  "categories": [
    {
      "name": "Facials"
    },
    {
      "name": "Massage"
    },
    {
      "name": "Hands & Feet"
    },
    {
      "name": "Soak & Sweat"
    },
    {
      "name": ""
    }
  ],
  "durationLabel": "Length",
  "durations": [
    {
      "label": "30 min"
    },
    {
      "label": "60 min"
    },
    {
      "label": "90 min"
    }
  ],
  "countNoun": "treatments",
  "countNounOne": "treatment",
  "naText": "Not at this length",
  "services": [
    {
      "name": "Glow Reset Facial",
      "desc": "Cleanse, a gentle peel and a cooling mask for skin that looks rested.",
      "cat": "1",
      "time": "30 · 60 · 90 min",
      "price": "$70",
      "price2": "$120",
      "price3": "$165",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Deep Calm Facial",
      "desc": "Lymphatic massage and a hydrating mask, made for dry or tired skin.",
      "cat": "1",
      "time": "60 · 90 min",
      "price": "",
      "price2": "$135",
      "price3": "$180",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Swedish Massage",
      "desc": "Long, even strokes with medium pressure to loosen the whole body.",
      "cat": "2",
      "time": "30 · 60 · 90 min",
      "price": "$65",
      "price2": "$110",
      "price3": "$150",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Deep Tissue Massage",
      "desc": "Slow, focused pressure for tight shoulders, backs and legs.",
      "cat": "2",
      "time": "30 · 60 · 90 min",
      "price": "$75",
      "price2": "$125",
      "price3": "$170",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Hot Stone Massage",
      "desc": "Warm basalt stones soften the muscles before the hands even start.",
      "cat": "2",
      "time": "60 · 90 min",
      "price": "",
      "price2": "$140",
      "price3": "$190",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Classic Manicure",
      "desc": "Shaping, cuticle care, a short hand massage and the polish you pick.",
      "cat": "3",
      "time": "30 · 60 min",
      "price": "$35",
      "price2": "$55",
      "price3": "",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Paraffin Hand Dip",
      "desc": "A warm wax wrap that leaves dry hands soft for days.",
      "cat": "3",
      "time": "30 min",
      "price": "$25",
      "price2": "",
      "price3": "",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Sauna & Cold Plunge",
      "desc": "A private infrared sauna, a cold plunge and herbal tea to finish.",
      "cat": "4",
      "time": "30 · 60 · 90 min",
      "price": "$40",
      "price2": "$60",
      "price3": "$80",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "emptyText": "Nothing in this category yet.",
  "emptyCta": {
    "text": "Ask the front desk",
    "link": "#"
  },
  "addonsTitle": "Add to any treatment",
  "addons": [
    {
      "name": "Scalp massage",
      "price": "+$20"
    },
    {
      "name": "Hot stones",
      "price": "+$25"
    },
    {
      "name": "LED light therapy",
      "price": "+$30"
    },
    {
      "name": "Aromatherapy oil",
      "price": "+$10"
    }
  ],
  "footnote": "Not sure which one to book? Send a note and we will help you pick.",
  "cta": {
    "text": "Book a visit",
    "link": "#"
  },
  "a11y": {
    "filter": "Filter",
    "length": "Length",
    "notOffered": "not offered at {label}",
    "prices": "Prices for {label}"
  },
  "style": {
    "paper": "#fbf3e8",
    "ink": "#2a1f35",
    "muted": "#66596f",
    "card": "#fffaf3",
    "cardDim": "#efe6d9",
    "line": "#e6d9c7",
    "line2": "#b9aab8",
    "accent": "#c8431d",
    "onAccent": "#fffaf3",
    "tint": "#f6e7d6",
    "tint2": "#f1d9c2",
    "pillAll": "#f3d7c6",
    "cat1": "#ffb48c",
    "cat2": "#c9b8ff",
    "cat3": "#a3e4cb",
    "cat4": "#ffd873",
    "cat5": "#ffa6c9",
    "base": "#f7f5f0",
    "text": "#1d1b20",
    "subtle": "#5e5a63",
    "rule": "#ddd8cf",
    "highlight": "#b4532a",
    "surface": "#fffdf9"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 40,
    "durations": true,
    "durationStart": "2",
    "pictures": true,
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "sampleNames": new Set(["glow reset facial","deep calm facial","swedish massage","deep tissue massage","hot stone massage","classic manicure","paraffin hand dip","sauna & cold plunge","pedicure ritual","prenatal massage","steam & scrub","brow & lash tint"]) };

export const { tagName, mount } = defineElement({
  tag: "vt-pill-sift-service-cards",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":180},{"path":"filterLabel","maxLength":32},{"path":"allLabel","maxLength":14},{"path":"categories.0.name","maxLength":16},{"path":"categories.1.name","maxLength":16},{"path":"categories.2.name","maxLength":16},{"path":"categories.3.name","maxLength":16},{"path":"categories.4.name","maxLength":16},{"path":"durationLabel","maxLength":16},{"path":"durations.0.label","maxLength":12},{"path":"durations.1.label","maxLength":12},{"path":"durations.2.label","maxLength":12},{"path":"countNoun","maxLength":20},{"path":"countNounOne","maxLength":20},{"path":"naText","maxLength":28},{"path":"services.0.name","maxLength":40},{"path":"services.0.cat","maxLength":16},{"path":"services.0.time","maxLength":20},{"path":"services.0.desc","maxLength":140},{"path":"services.0.price","maxLength":14},{"path":"services.0.price2","maxLength":14},{"path":"services.0.price3","maxLength":14},{"path":"services.0.cta.text","maxLength":18},{"path":"services.1.name","maxLength":40},{"path":"services.1.cat","maxLength":16},{"path":"services.1.time","maxLength":20},{"path":"services.1.desc","maxLength":140},{"path":"services.1.price","maxLength":14},{"path":"services.1.price2","maxLength":14},{"path":"services.1.price3","maxLength":14},{"path":"services.1.cta.text","maxLength":18},{"path":"services.2.name","maxLength":40},{"path":"services.2.cat","maxLength":16},{"path":"services.2.time","maxLength":20},{"path":"services.2.desc","maxLength":140},{"path":"services.2.price","maxLength":14},{"path":"services.2.price2","maxLength":14},{"path":"services.2.price3","maxLength":14},{"path":"services.2.cta.text","maxLength":18},{"path":"services.3.name","maxLength":40},{"path":"services.3.cat","maxLength":16},{"path":"services.3.time","maxLength":20},{"path":"services.3.desc","maxLength":140},{"path":"services.3.price","maxLength":14},{"path":"services.3.price2","maxLength":14},{"path":"services.3.price3","maxLength":14},{"path":"services.3.cta.text","maxLength":18},{"path":"services.4.name","maxLength":40},{"path":"services.4.cat","maxLength":16},{"path":"services.4.time","maxLength":20},{"path":"services.4.desc","maxLength":140},{"path":"services.4.price","maxLength":14},{"path":"services.4.price2","maxLength":14},{"path":"services.4.price3","maxLength":14},{"path":"services.4.cta.text","maxLength":18},{"path":"services.5.name","maxLength":40},{"path":"services.5.cat","maxLength":16},{"path":"services.5.time","maxLength":20},{"path":"services.5.desc","maxLength":140},{"path":"services.5.price","maxLength":14},{"path":"services.5.price2","maxLength":14},{"path":"services.5.price3","maxLength":14},{"path":"services.5.cta.text","maxLength":18},{"path":"services.6.name","maxLength":40},{"path":"services.6.cat","maxLength":16},{"path":"services.6.time","maxLength":20},{"path":"services.6.desc","maxLength":140},{"path":"services.6.price","maxLength":14},{"path":"services.6.price2","maxLength":14},{"path":"services.6.price3","maxLength":14},{"path":"services.6.cta.text","maxLength":18},{"path":"services.7.name","maxLength":40},{"path":"services.7.cat","maxLength":16},{"path":"services.7.time","maxLength":20},{"path":"services.7.desc","maxLength":140},{"path":"services.7.price","maxLength":14},{"path":"services.7.price2","maxLength":14},{"path":"services.7.price3","maxLength":14},{"path":"services.7.cta.text","maxLength":18},{"path":"emptyText","maxLength":60},{"path":"emptyCta.text","maxLength":26},{"path":"addonsTitle","maxLength":40},{"path":"addons.0.name","maxLength":32,"required":true},{"path":"addons.0.price","maxLength":12},{"path":"addons.1.name","maxLength":32,"required":true},{"path":"addons.1.price","maxLength":12},{"path":"addons.2.name","maxLength":32,"required":true},{"path":"addons.2.price","maxLength":12},{"path":"addons.3.name","maxLength":32,"required":true},{"path":"addons.3.price","maxLength":12},{"path":"footnote","maxLength":120},{"path":"cta.text","maxLength":26},{"path":"a11y.filter","maxLength":32},{"path":"a11y.length","maxLength":32},{"path":"a11y.notOffered","maxLength":40},{"path":"a11y.prices","maxLength":40}],
  links: [{"path":"services.0.cta.link","maxLength":300},{"path":"services.1.cta.link","maxLength":300},{"path":"services.2.cta.link","maxLength":300},{"path":"services.3.cta.link","maxLength":300},{"path":"services.4.cta.link","maxLength":300},{"path":"services.5.cta.link","maxLength":300},{"path":"services.6.cta.link","maxLength":300},{"path":"services.7.cta.link","maxLength":300},{"path":"emptyCta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [{"path":"services.0.media","width":800,"height":400,"fit":"cover"},{"path":"services.1.media","width":800,"height":400,"fit":"cover"},{"path":"services.2.media","width":800,"height":400,"fit":"cover"},{"path":"services.3.media","width":800,"height":400,"fit":"cover"},{"path":"services.4.media","width":800,"height":400,"fit":"cover"},{"path":"services.5.media","width":800,"height":400,"fit":"cover"},{"path":"services.6.media","width":800,"height":400,"fit":"cover"},{"path":"services.7.media","width":800,"height":400,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
