// Open booklet story spreads
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Our story",
  "heading": "Printed slowly, by hand, since 2009",
  "intro": "How a second-hand press in a garden shed became a small shop, a print room and a Saturday class.",
  "contentsTitle": "Contents",
  "chapterLabel": "Chapter",
  "a11y": {
    "page": "page {n}"
  },
  "chapters": [
    {
      "year": "2009",
      "title": "A press in a garden shed",
      "body": "I bought my first press from a retired printer who wanted it to go somewhere it would be used. It weighed more than my car and took four friends and a borrowed van to move.\n\nFor two years it lived in the shed at the end of my garden. I printed birthday cards for friends, then for friends of friends, and learned most things by getting them wrong first.",
      "caption": "Where it began: 2009, set in three colours.",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "year": "2013",
      "title": "The shop on Wick Row",
      "body": "When the bakery next to my favourite café closed, I rented the front room and moved the press in behind the counter. People came in for a loaf out of habit and stayed to watch the handle go round.\n\nWe sold cards and notebooks at the front and took orders for invitations at the back. The bell above the door is still the bakery's.",
      "caption": "",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "year": "2017",
      "title": "Learning to say no",
      "body": "For a while we said yes to everything: rush jobs, foil, plastic sleeves. We were tired, and the work didn't feel like ours.\n\nSo we stopped. We print on cotton and recycled card, with inks we can wash off our hands, and we tell people when a job will take three weeks rather than three days. Most of them wait.",
      "caption": "The year we slowed down, set in three colours.",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "year": "Today",
      "title": "What we make now",
      "body": "Today Tansywell is four of us, two presses and a long table. We print wedding stationery, shop cards and small runs for local makers, and on Saturday mornings we open the print room to anyone who wants to try.\n\nEverything still goes through the press one sheet at a time. You can feel it with your thumb.",
      "caption": "",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "quote": "A card you can feel with your thumb gets kept. We wanted to make things people keep.",
  "quoteBy": "Ines Varga, founder",
  "closing": "Come in and turn the handle yourself.",
  "sign": {
    "name": "Ines Varga",
    "role": "Founder, Tansywell Press"
  },
  "cta": {
    "text": "Book a print morning",
    "link": "/classes"
  },
  "cta2": {
    "text": "Visit the shop",
    "link": "/visit"
  },
  "style": {
    "desk": "#d6dccd",
    "page": "#fbf7ee",
    "ink": "#27231d",
    "muted": "#625b4f",
    "line": "#ddd4c1",
    "fold": "#ece4d1",
    "spine": "#b9ae97",
    "accent": "#9e4227",
    "accentInk": "#fffaf0",
    "ribbon": "#86303c",
    "plate": "#27433c",
    "plateInk": "#f3ead4",
    "draw1": "#dda157",
    "draw2": "#6f8e78",
    "draw3": "#c76c4a",
    "base": "#f8f5ef",
    "text": "#1f1d1a",
    "subtle": "#5e5951",
    "rule": "#ddd6ca",
    "highlight": "#9e4227"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 6,
    "numbering": "roman",
    "drawings": true,
    "ribbon": true
  },
  "font": {
    "display": "",
    "serif": "",
    "body": "",
    "mono": "",
    "hand": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-open-booklet-story-spreads",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":80,"required":true},{"path":"intro","maxLength":280},{"path":"contentsTitle","maxLength":24},{"path":"chapterLabel","maxLength":16},{"path":"chapters.0.title","maxLength":60,"required":true},{"path":"chapters.0.year","maxLength":12},{"path":"chapters.0.body","maxLength":1400,"required":true},{"path":"chapters.0.caption","maxLength":90},{"path":"chapters.1.title","maxLength":60,"required":true},{"path":"chapters.1.year","maxLength":12},{"path":"chapters.1.body","maxLength":1400,"required":true},{"path":"chapters.1.caption","maxLength":90},{"path":"chapters.2.title","maxLength":60,"required":true},{"path":"chapters.2.year","maxLength":12},{"path":"chapters.2.body","maxLength":1400,"required":true},{"path":"chapters.2.caption","maxLength":90},{"path":"chapters.3.title","maxLength":60,"required":true},{"path":"chapters.3.year","maxLength":12},{"path":"chapters.3.body","maxLength":1400,"required":true},{"path":"chapters.3.caption","maxLength":90},{"path":"quote","maxLength":220},{"path":"quoteBy","maxLength":48},{"path":"closing","maxLength":90},{"path":"sign.name","maxLength":40},{"path":"sign.role","maxLength":60},{"path":"cta.text","maxLength":28},{"path":"cta2.text","maxLength":28},{"path":"a11y.page","maxLength":24}],
  links: [{"path":"cta.link","maxLength":300},{"path":"cta2.link","maxLength":300}],
  slots: [{"path":"chapters.0.media","width":1200,"height":900,"fit":"cover"},{"path":"chapters.1.media","width":1200,"height":900,"fit":"cover"},{"path":"chapters.2.media","width":1200,"height":900,"fit":"cover"},{"path":"chapters.3.media","width":1200,"height":900,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":16}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
