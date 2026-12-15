// Popup scene topic FAQ
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Help & answers",
  "heading": "Questions we hear a lot",
  "intro": "Sorted by topic. Tap one to jump there, or just scroll. The answers are short, we promise.",
  "topics": [
    {
      "name": "Plants & care",
      "note": "Light, water and what those yellow leaves mean.",
      "items": [
        {
          "q": "How much light does my plant actually need?",
          "a": "Every plant ships with a little card that says bright, medium or low. Bright means within a metre of a window; low means somewhere you could still read without a lamp."
        },
        {
          "q": "How often should I water?",
          "a": "Less than you think. Push a finger into the soil, and if the top two centimetres are dry, water until it runs out of the bottom. Most of ours want that every 7 to 10 days."
        },
        {
          "q": "The leaves are turning yellow. Is it dying?",
          "a": "Probably not. One or two yellow lower leaves is normal after a move. Lots at once usually means too much water. Send us a photo and we'll take a look."
        },
        {
          "q": "Do you have pet-safe plants?",
          "a": "Yes. Look for the little paw on the product card, or ask in the studio and we'll point you to the whole shelf."
        }
      ]
    },
    {
      "name": "Orders & delivery",
      "note": "Where we deliver, how plants travel and when they arrive.",
      "items": [
        {
          "q": "Where do you deliver?",
          "a": "We drive local orders ourselves on Tuesdays and Fridays, and post smaller plants anywhere in the country."
        },
        {
          "q": "How are the plants packed?",
          "a": "Pot wrapped in paper, soil held in with a card collar, the whole thing standing upright in a box that says this way up on every side."
        },
        {
          "q": "When will my order arrive?",
          "a": "Local orders come on the next delivery day. Posted orders leave on Monday or Wednesday, so they never sit in a warehouse over a weekend."
        },
        {
          "q": "Can I send a plant as a gift?",
          "a": "Of course. Add a note at checkout and we'll handwrite it on a card. Prices never go in the box."
        }
      ]
    },
    {
      "name": "Workshops",
      "note": "What happens at the big table, and what to bring.",
      "items": [
        {
          "q": "What happens at a workshop?",
          "a": "Two hours at the big table: a short talk, then you pot up or build something to take home. Tea and biscuits are included."
        },
        {
          "q": "Do I need to bring anything?",
          "a": "Just yourself. We supply tools, aprons, pots and soil. Wear something you don't mind getting a bit muddy."
        },
        {
          "q": "Can I book a private session?",
          "a": "Yes, for groups of six to twelve. Write to us with a couple of dates and we'll send back a plan."
        }
      ]
    },
    {
      "name": "Returns & refunds",
      "note": "If something isn't right, here's how we fix it.",
      "items": [
        {
          "q": "What if my plant arrives damaged?",
          "a": "Send us a photo within three days and we'll replace it or refund you, whichever you prefer."
        },
        {
          "q": "Can I return something I've changed my mind about?",
          "a": "Pots and tools can come back unused within 30 days. Living plants can't, but we're always happy to help it find a better spot."
        },
        {
          "q": "How long do refunds take?",
          "a": "We refund the same day we hear from you. Your bank may take three to five working days to show it."
        }
      ]
    }
  ],
  "contact": {
    "heading": "Didn't find it here?",
    "text": "Write to us. Someone in the studio answers, usually the same day.",
    "cta": {
      "text": "Email the studio",
      "link": "#"
    },
    "cta2": {
      "text": "Visit us",
      "link": "#"
    }
  },
  "a11y": {
    "topics": "Topics",
    "count": "{n} questions",
    "countOne": "{n} question"
  },
  "counts": {
    "other": "{n} questions",
    "one": "{n} question"
  },
  "style": {
    "paper": "#fbf5e6",
    "ink": "#1d1a17",
    "muted": "#5e574e",
    "line": "#e4d9c4",
    "line2": "#c9b99c",
    "accent": "#f2b431",
    "onAccent": "#1d1a17",
    "tile1": "#a9d3ef",
    "tile2": "#f3a489",
    "tile3": "#bdd49c",
    "tile4": "#cdb9e6",
    "slip": "#fffdf6",
    "panel": "#2c63ad",
    "onPanel": "#fffaf0",
    "draw1": "#e1533a",
    "draw2": "#2e6a4f",
    "draw3": "#f8e8c6",
    "draw4": "#b9774a",
    "draw5": "#ffd45a",
    "draw6": "#213f7a",
    "base": "#f7f4ee",
    "text": "#1d1b17",
    "subtle": "#6b665c",
    "rule": "#d9d3c7",
    "highlight": "#c2410c",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 18,
    "chips": true,
    "pictures": true,
    "pic0": "plant",
    "pic1": "parcel",
    "pic2": "calendar",
    "pic3": "tag",
    "single": true,
    "openFirst": true,
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = { "sampleQuestions": ["How much light does my plant actually need?", "How often should I water?", "The leaves are turning yellow. Is it dying?", "Do you have pet-safe plants?", "Where do you deliver?", "How are the plants packed?", "When will my order arrive?", "Can I send a plant as a gift?", "What happens at a workshop?", "Do I need to bring anything?", "Can I book a private session?", "What if my plant arrives damaged?", "Can I return something I've changed my mind about?", "How long do refunds take?", "Should I repot as soon as it arrives?", "What soil do you use?", "Do plants need feeding?", "Can you look after my plants while I'm away?", "Why are there tiny flies in the soil?", "Do you sell cut flowers?", "Can I change my delivery address?", "What if nobody is home?", "Do you ship abroad?", "Is there a minimum order?", "Can I collect from the studio?", "How much is delivery?", "Are workshops good for beginners?", "Can children come?", "What if I can't make it?", "How many people are in a class?", "Is the studio step-free?", "Do you sell gift vouchers for workshops?", "Can we bring our own pots?", "Do you cover return postage?", "Can I swap a pot for a different size?", "My plant died after a month. What now?", "Can I return a gift without the receipt?", "Are sale items returnable?", "Do gift cards expire?", "Who do I talk to about a problem?"] };

export const { tagName, mount } = defineElement({
  tag: "vt-popup-scene-topic-faq",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":56,"required":true},{"path":"intro","maxLength":180},{"path":"topics.0.name","maxLength":28},{"path":"topics.0.note","maxLength":120},{"path":"topics.0.items.0.q","maxLength":120,"required":true},{"path":"topics.0.items.0.a","maxLength":600,"required":true},{"path":"topics.0.items.1.q","maxLength":120,"required":true},{"path":"topics.0.items.1.a","maxLength":600,"required":true},{"path":"topics.0.items.2.q","maxLength":120,"required":true},{"path":"topics.0.items.2.a","maxLength":600,"required":true},{"path":"topics.0.items.3.q","maxLength":120,"required":true},{"path":"topics.0.items.3.a","maxLength":600,"required":true},{"path":"topics.1.name","maxLength":28},{"path":"topics.1.note","maxLength":120},{"path":"topics.1.items.0.q","maxLength":120,"required":true},{"path":"topics.1.items.0.a","maxLength":600,"required":true},{"path":"topics.1.items.1.q","maxLength":120,"required":true},{"path":"topics.1.items.1.a","maxLength":600,"required":true},{"path":"topics.1.items.2.q","maxLength":120,"required":true},{"path":"topics.1.items.2.a","maxLength":600,"required":true},{"path":"topics.1.items.3.q","maxLength":120,"required":true},{"path":"topics.1.items.3.a","maxLength":600,"required":true},{"path":"topics.2.name","maxLength":28},{"path":"topics.2.note","maxLength":120},{"path":"topics.2.items.0.q","maxLength":120,"required":true},{"path":"topics.2.items.0.a","maxLength":600,"required":true},{"path":"topics.2.items.1.q","maxLength":120,"required":true},{"path":"topics.2.items.1.a","maxLength":600,"required":true},{"path":"topics.2.items.2.q","maxLength":120,"required":true},{"path":"topics.2.items.2.a","maxLength":600,"required":true},{"path":"topics.3.name","maxLength":28},{"path":"topics.3.note","maxLength":120},{"path":"topics.3.items.0.q","maxLength":120,"required":true},{"path":"topics.3.items.0.a","maxLength":600,"required":true},{"path":"topics.3.items.1.q","maxLength":120,"required":true},{"path":"topics.3.items.1.a","maxLength":600,"required":true},{"path":"topics.3.items.2.q","maxLength":120,"required":true},{"path":"topics.3.items.2.a","maxLength":600,"required":true},{"path":"contact.heading","maxLength":48},{"path":"contact.text","maxLength":160},{"path":"contact.cta.text","maxLength":24},{"path":"contact.cta2.text","maxLength":24},{"path":"a11y.topics","maxLength":32},{"path":"a11y.count","maxLength":32},{"path":"a11y.countOne","maxLength":32},{"path":"counts.other","maxLength":24},{"path":"counts.one","maxLength":24}],
  links: [{"path":"contact.cta.link","maxLength":300},{"path":"contact.cta2.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":28}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
