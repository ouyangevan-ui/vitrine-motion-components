// Developing print client quote
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Kind words",
  "heading": "Families we've sat across the table from",
  "quotes": [
    {
      "quote": "We came in expecting forms and left with a plan we actually understood. *Ruth explained every option twice*, and never once made us feel slow for asking.",
      "name": "Anna & David Okafor",
      "role": "Clients",
      "tag": "Wills & estate plan · 2025",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "quote": "Separating could have been the worst year of my life. Instead it was a hard few months, handled *with more kindness than I knew a law office had*.",
      "name": "Sam Ridley",
      "role": "Client",
      "tag": "Separation & mediation · 2024",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "quote": "When a family needs someone steady, I send them here. *They return calls the same day*, they explain the cost up front, and they never oversell.",
      "name": "Dr. Leah Brandt",
      "role": "Family therapist, referring partner",
      "tag": "Referral partner since 2019",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "quote": "My father's estate had three countries and one very old house in it. Jonah untangled it in eight months and *kept the four of us talking to each other*.",
      "name": "Marguerite Lowe",
      "role": "Client",
      "tag": "Probate · 2023",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "footnote": "Every family's situation is different. The first conversation is free and stays between us.",
  "cta": {
    "text": "Book a first conversation",
    "link": "#"
  },
  "a11y": {
    "carousel": "carousel",
    "region": "Client quotes",
    "slide": "slide",
    "slideOf": "{n} of {total}",
    "prev": "Previous quote",
    "next": "Next quote",
    "choose": "Choose a quote",
    "show": "Show quote {n}: {name}",
    "pause": "Pause automatic rotation",
    "play": "Start automatic rotation",
    "status": "Quote {n} of {total}, {name}"
  },
  "style": {
    "paper": "#f3eee5",
    "ink": "#24211d",
    "muted": "#625b52",
    "line": "#d6cdbf",
    "accent": "#8c3f2a",
    "onAccent": "#fbf7f0",
    "print": "#fdfbf6",
    "slot": "#2f2c29",
    "draw1": "#b9c6cf",
    "draw2": "#e2cfae",
    "draw3": "#c98a6a",
    "draw4": "#5d7a64",
    "figure": "#3b3631",
    "base": "#f6f3ee",
    "text": "#1f1d1a",
    "subtle": "#5f5a53",
    "rule": "#d9d3c9",
    "highlight": "#8c3f2a",
    "surface": "#fffdf9"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "side": "left",
    "tilt": -1.5,
    "controls": true,
    "thumbs": true,
    "autoplay": false,
    "every": 9,
    "develop": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-developing-print-client-quote",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":72},{"path":"quotes.0.quote","maxLength":320,"required":true},{"path":"quotes.0.name","maxLength":40,"required":true},{"path":"quotes.0.role","maxLength":60},{"path":"quotes.0.tag","maxLength":40},{"path":"quotes.1.quote","maxLength":320,"required":true},{"path":"quotes.1.name","maxLength":40,"required":true},{"path":"quotes.1.role","maxLength":60},{"path":"quotes.1.tag","maxLength":40},{"path":"quotes.2.quote","maxLength":320,"required":true},{"path":"quotes.2.name","maxLength":40,"required":true},{"path":"quotes.2.role","maxLength":60},{"path":"quotes.2.tag","maxLength":40},{"path":"quotes.3.quote","maxLength":320,"required":true},{"path":"quotes.3.name","maxLength":40,"required":true},{"path":"quotes.3.role","maxLength":60},{"path":"quotes.3.tag","maxLength":40},{"path":"footnote","maxLength":120},{"path":"cta.text","maxLength":26},{"path":"a11y.carousel","maxLength":24},{"path":"a11y.region","maxLength":40},{"path":"a11y.slide","maxLength":24},{"path":"a11y.slideOf","maxLength":32},{"path":"a11y.prev","maxLength":32},{"path":"a11y.next","maxLength":32},{"path":"a11y.choose","maxLength":32},{"path":"a11y.show","maxLength":40},{"path":"a11y.pause","maxLength":40},{"path":"a11y.play","maxLength":40},{"path":"a11y.status","maxLength":48}],
  links: [{"path":"cta.link","maxLength":300}],
  slots: [{"path":"quotes.0.media","width":800,"height":1000,"fit":"cover"},{"path":"quotes.1.media","width":800,"height":1000,"fit":"cover"},{"path":"quotes.2.media","width":800,"height":1000,"fit":"cover"},{"path":"quotes.3.media","width":800,"height":1000,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.tilt","type":"range","min":-4,"max":4},{"path":"motion.every","type":"range","min":6,"max":16}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
