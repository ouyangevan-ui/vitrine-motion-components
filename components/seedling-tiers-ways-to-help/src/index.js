// Seedling tiers ways to help
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Get involved",
  "heading": "Every gift grows a reader",
  "intro": "Fernhollow is a free reading room for children after school. It runs on small gifts, a few spare hours and neighbours who spread the word.",
  "ways": [
    {
      "name": "Give",
      "line": "Fund books, snacks and story time.",
      "body": "Give once or every month through our donation page.\nEvery gift goes to the reading room — books, snacks, heating and Saturday story time.",
      "cta": {
        "text": "Donate",
        "link": "#"
      }
    },
    {
      "name": "Volunteer",
      "line": "Read with a child for an hour a week.",
      "body": "- Listen to young readers after school\n- Help with homework on Tuesdays\n- Run a Saturday story session\nNo teaching experience needed. We’ll show you the ropes.",
      "cta": {
        "text": "Volunteer with us",
        "link": "#"
      }
    },
    {
      "name": "Fundraise or partner",
      "line": "Bring your class, team or company along.",
      "body": "Host a book swap, a bake sale or a sponsored read. Local businesses can sponsor a term of after-school sessions.",
      "cta": {
        "text": "Start something",
        "link": "#"
      }
    }
  ],
  "tiersLabel": "What a gift can do",
  "tiersIntro": "A few examples of where your gift goes. Every amount helps, and you choose once or monthly on the next page.",
  "calloutLabel": "Your gift",
  "giveCta": {
    "text": "Go to donation page",
    "link": "#"
  },
  "tiers": [
    {
      "amount": "$15",
      "impact": "two new picture books for the lending shelf"
    },
    {
      "amount": "$40",
      "impact": "a month of after-school snacks for the homework club"
    },
    {
      "amount": "$120",
      "impact": "a term of weekly reading sessions for one child"
    }
  ],
  "footnote": "",
  "style": {
    "paper": "#fcf4e6",
    "card": "#f1d9b0",
    "ink": "#1c1f2a",
    "muted": "#585c68",
    "line": "#d6b98c",
    "glow1": "#ffd25a",
    "glow2": "#ff9f8a",
    "glow3": "#9fe0d2",
    "glow4": "#ffa65c",
    "leaf": "#2f8f57",
    "stem": "#7b5536",
    "bloom": "#ff5a7a",
    "soil": "#4b3221",
    "selected": "#ffb3c1",
    "callout": "#ffeeb0",
    "accent": "#c63a26",
    "onAccent": "#ffffff",
    "base": "#fbf7f0",
    "text": "#1f2230",
    "subtle": "#5c606b",
    "rule": "#e3dccd",
    "highlight": "#c63a26",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "primary": "1",
    "featured": "2",
    "lamps": true,
    "density": 1,
    "radius": 16,
    "icon0": "seed",
    "icon1": "hands",
    "icon2": "link",
    "icon3": "basket"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-seedling-tiers-ways-to-help",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":220},{"path":"ways.0.name","maxLength":32,"required":true},{"path":"ways.0.line","maxLength":100},{"path":"ways.0.body","maxLength":360},{"path":"ways.0.cta.text","maxLength":24},{"path":"ways.1.name","maxLength":32,"required":true},{"path":"ways.1.line","maxLength":100},{"path":"ways.1.body","maxLength":360},{"path":"ways.1.cta.text","maxLength":24},{"path":"ways.2.name","maxLength":32,"required":true},{"path":"ways.2.line","maxLength":100},{"path":"ways.2.body","maxLength":360},{"path":"ways.2.cta.text","maxLength":24},{"path":"tiersLabel","maxLength":48},{"path":"tiersIntro","maxLength":160},{"path":"giveCta.text","maxLength":24},{"path":"calloutLabel","maxLength":20},{"path":"tiers.0.amount","maxLength":16},{"path":"tiers.0.impact","maxLength":70},{"path":"tiers.1.amount","maxLength":16},{"path":"tiers.1.impact","maxLength":70},{"path":"tiers.2.amount","maxLength":16},{"path":"tiers.2.impact","maxLength":70},{"path":"footnote","maxLength":200}],
  links: [{"path":"ways.0.cta.link","maxLength":300},{"path":"ways.1.cta.link","maxLength":300},{"path":"ways.2.cta.link","maxLength":300},{"path":"giveCta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":28}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
