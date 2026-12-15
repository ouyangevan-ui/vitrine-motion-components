// Punch sleeve class passes
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Pricing",
  "heading": "Find the pass that fits your week",
  "intro": "Every pass books the same mat and reformer classes. First time here? Start with one of the new-client offers, then move to a pack or a membership.",
  "promo": {
    "label": "First month",
    "text": "$40 off any membership when you join after an intro offer.",
    "code": "WELCOME40"
  },
  "groups": [
    {
      "name": "New here",
      "text": "Lower prices for your first visits."
    },
    {
      "name": "Memberships",
      "text": "A set number of classes every month."
    },
    {
      "name": "Class packs",
      "text": "Pay once, book when it suits you."
    }
  ],
  "passes": [
    {
      "group": "1",
      "name": "Intro class",
      "price": "$20",
      "unit": "one-off",
      "count": "1 class",
      "valid": "Use within 14 days",
      "each": "",
      "terms": "New clients only. Includes a short set-up chat with your instructor.",
      "badge": "Start here",
      "cta": {
        "text": "Buy",
        "link": "#"
      }
    },
    {
      "group": "1",
      "name": "Intro week unlimited",
      "price": "$49",
      "unit": "/ week",
      "count": "Unlimited",
      "valid": "7 days from first class",
      "each": "",
      "terms": "As many classes as you like for seven days. One per person.",
      "badge": "",
      "cta": {
        "text": "Buy",
        "link": "#"
      }
    },
    {
      "group": "1",
      "name": "3-class intro pack",
      "price": "$59",
      "unit": "one-off",
      "count": "3 classes",
      "valid": "Use within 30 days",
      "each": "$19.67 a class",
      "terms": "New clients only. Mix mat and reformer.",
      "badge": "",
      "cta": {
        "text": "Buy",
        "link": "#"
      }
    },
    {
      "group": "2",
      "name": "4 a month",
      "price": "$119",
      "unit": "/ month",
      "count": "4 classes a month",
      "valid": "3-month minimum",
      "each": "$29.75 a class",
      "terms": "Renews monthly. Unused classes don't roll over.",
      "badge": "",
      "cta": {
        "text": "Join",
        "link": "#"
      }
    },
    {
      "group": "2",
      "name": "8 a month",
      "price": "$199",
      "unit": "/ month",
      "count": "8 classes a month",
      "valid": "3-month minimum",
      "each": "$24.88 a class",
      "terms": "Renews monthly. Up to two unused classes roll over.",
      "badge": "",
      "cta": {
        "text": "Join",
        "link": "#"
      }
    },
    {
      "group": "2",
      "name": "12 a month",
      "price": "$259",
      "unit": "/ month",
      "count": "12 classes a month",
      "valid": "3-month minimum",
      "each": "$21.58 a class",
      "terms": "Renews monthly. Bring a friend free once a month.",
      "badge": "",
      "cta": {
        "text": "Join",
        "link": "#"
      }
    },
    {
      "group": "2",
      "name": "Unlimited",
      "price": "$289",
      "unit": "/ month",
      "count": "Unlimited",
      "valid": "3-month minimum",
      "each": "Under $17 at 4 a week",
      "terms": "One class a day, booked up to 14 days ahead.",
      "badge": "",
      "cta": {
        "text": "Join",
        "link": "#"
      }
    },
    {
      "group": "3",
      "name": "Single class",
      "price": "$34",
      "unit": "/ class",
      "count": "1 class",
      "valid": "Valid 1 month",
      "each": "",
      "terms": "Any mat or reformer class.",
      "badge": "",
      "cta": {
        "text": "Buy",
        "link": "#"
      }
    },
    {
      "group": "3",
      "name": "10-class pack",
      "price": "$299",
      "unit": "one-off",
      "count": "10 classes",
      "valid": "Valid 6 months",
      "each": "$29.90 a class",
      "terms": "Use on any mat or reformer class.",
      "badge": "",
      "cta": {
        "text": "Buy",
        "link": "#"
      }
    },
    {
      "group": "3",
      "name": "20-class pack",
      "price": "$560",
      "unit": "one-off",
      "count": "20 classes",
      "valid": "Valid 12 months",
      "each": "$28 a class",
      "terms": "Use on any mat or reformer class, booked as you go.",
      "badge": "",
      "cta": {
        "text": "Buy",
        "link": "#"
      }
    },
    {
      "group": "3",
      "name": "Month unlimited",
      "price": "$319",
      "unit": "one-off",
      "count": "Unlimited",
      "valid": "30 days from first class",
      "each": "Under $19 at 4 a week",
      "terms": "No commitment. Starts the day of your first booking.",
      "badge": "",
      "cta": {
        "text": "Buy",
        "link": "#"
      }
    }
  ],
  "footnote": "",
  "cta": {
    "text": "Not sure? Book a free intro call",
    "link": "#"
  },
  "style": {
    "paper": "#f3efe9",
    "ink": "#1f1a1c",
    "muted": "#5f5458",
    "line": "#ddd4ca",
    "line2": "#a99c91",
    "sleeve": "#fcfaf6",
    "accent": "#9e2a2f",
    "onAccent": "#fff8f1",
    "pass1": "#d6e3ea",
    "pass2": "#5c1a20",
    "pass3": "#dfe0c8",
    "onPass1": "#1f1a1c",
    "onPass2": "#fbefe6",
    "onPass3": "#1f1a1c",
    "base": "#f6f3ee",
    "text": "#1d1a1b",
    "subtle": "#5d5659",
    "rule": "#ddd6cd",
    "highlight": "#9e2a2f",
    "surface": "#fdfbf8"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 14,
    "holes": true,
    "deal": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-punch-sleeve-class-passes",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":200},{"path":"promo.label","maxLength":20},{"path":"promo.text","maxLength":120},{"path":"promo.code","maxLength":20},{"path":"groups.0.name","maxLength":32},{"path":"groups.0.text","maxLength":140},{"path":"groups.1.name","maxLength":32},{"path":"groups.1.text","maxLength":140},{"path":"groups.2.name","maxLength":32},{"path":"groups.2.text","maxLength":140},{"path":"passes.0.group","maxLength":24},{"path":"passes.0.name","maxLength":40,"required":true},{"path":"passes.0.price","maxLength":16},{"path":"passes.0.unit","maxLength":16},{"path":"passes.0.count","maxLength":32},{"path":"passes.0.valid","maxLength":32},{"path":"passes.0.each","maxLength":24},{"path":"passes.0.terms","maxLength":120},{"path":"passes.0.badge","maxLength":16},{"path":"passes.0.cta.text","maxLength":20},{"path":"passes.1.group","maxLength":24},{"path":"passes.1.name","maxLength":40,"required":true},{"path":"passes.1.price","maxLength":16},{"path":"passes.1.unit","maxLength":16},{"path":"passes.1.count","maxLength":32},{"path":"passes.1.valid","maxLength":32},{"path":"passes.1.each","maxLength":24},{"path":"passes.1.terms","maxLength":120},{"path":"passes.1.badge","maxLength":16},{"path":"passes.1.cta.text","maxLength":20},{"path":"passes.2.group","maxLength":24},{"path":"passes.2.name","maxLength":40,"required":true},{"path":"passes.2.price","maxLength":16},{"path":"passes.2.unit","maxLength":16},{"path":"passes.2.count","maxLength":32},{"path":"passes.2.valid","maxLength":32},{"path":"passes.2.each","maxLength":24},{"path":"passes.2.terms","maxLength":120},{"path":"passes.2.badge","maxLength":16},{"path":"passes.2.cta.text","maxLength":20},{"path":"passes.3.group","maxLength":24},{"path":"passes.3.name","maxLength":40,"required":true},{"path":"passes.3.price","maxLength":16},{"path":"passes.3.unit","maxLength":16},{"path":"passes.3.count","maxLength":32},{"path":"passes.3.valid","maxLength":32},{"path":"passes.3.each","maxLength":24},{"path":"passes.3.terms","maxLength":120},{"path":"passes.3.badge","maxLength":16},{"path":"passes.3.cta.text","maxLength":20},{"path":"passes.4.group","maxLength":24},{"path":"passes.4.name","maxLength":40,"required":true},{"path":"passes.4.price","maxLength":16},{"path":"passes.4.unit","maxLength":16},{"path":"passes.4.count","maxLength":32},{"path":"passes.4.valid","maxLength":32},{"path":"passes.4.each","maxLength":24},{"path":"passes.4.terms","maxLength":120},{"path":"passes.4.badge","maxLength":16},{"path":"passes.4.cta.text","maxLength":20},{"path":"passes.5.group","maxLength":24},{"path":"passes.5.name","maxLength":40,"required":true},{"path":"passes.5.price","maxLength":16},{"path":"passes.5.unit","maxLength":16},{"path":"passes.5.count","maxLength":32},{"path":"passes.5.valid","maxLength":32},{"path":"passes.5.each","maxLength":24},{"path":"passes.5.terms","maxLength":120},{"path":"passes.5.badge","maxLength":16},{"path":"passes.5.cta.text","maxLength":20},{"path":"passes.6.group","maxLength":24},{"path":"passes.6.name","maxLength":40,"required":true},{"path":"passes.6.price","maxLength":16},{"path":"passes.6.unit","maxLength":16},{"path":"passes.6.count","maxLength":32},{"path":"passes.6.valid","maxLength":32},{"path":"passes.6.each","maxLength":24},{"path":"passes.6.terms","maxLength":120},{"path":"passes.6.badge","maxLength":16},{"path":"passes.6.cta.text","maxLength":20},{"path":"passes.7.group","maxLength":24},{"path":"passes.7.name","maxLength":40,"required":true},{"path":"passes.7.price","maxLength":16},{"path":"passes.7.unit","maxLength":16},{"path":"passes.7.count","maxLength":32},{"path":"passes.7.valid","maxLength":32},{"path":"passes.7.each","maxLength":24},{"path":"passes.7.terms","maxLength":120},{"path":"passes.7.badge","maxLength":16},{"path":"passes.7.cta.text","maxLength":20},{"path":"passes.8.group","maxLength":24},{"path":"passes.8.name","maxLength":40,"required":true},{"path":"passes.8.price","maxLength":16},{"path":"passes.8.unit","maxLength":16},{"path":"passes.8.count","maxLength":32},{"path":"passes.8.valid","maxLength":32},{"path":"passes.8.each","maxLength":24},{"path":"passes.8.terms","maxLength":120},{"path":"passes.8.badge","maxLength":16},{"path":"passes.8.cta.text","maxLength":20},{"path":"passes.9.group","maxLength":24},{"path":"passes.9.name","maxLength":40,"required":true},{"path":"passes.9.price","maxLength":16},{"path":"passes.9.unit","maxLength":16},{"path":"passes.9.count","maxLength":32},{"path":"passes.9.valid","maxLength":32},{"path":"passes.9.each","maxLength":24},{"path":"passes.9.terms","maxLength":120},{"path":"passes.9.badge","maxLength":16},{"path":"passes.9.cta.text","maxLength":20},{"path":"passes.10.group","maxLength":24},{"path":"passes.10.name","maxLength":40,"required":true},{"path":"passes.10.price","maxLength":16},{"path":"passes.10.unit","maxLength":16},{"path":"passes.10.count","maxLength":32},{"path":"passes.10.valid","maxLength":32},{"path":"passes.10.each","maxLength":24},{"path":"passes.10.terms","maxLength":120},{"path":"passes.10.badge","maxLength":16},{"path":"passes.10.cta.text","maxLength":20},{"path":"footnote","maxLength":200},{"path":"cta.text","maxLength":40}],
  links: [{"path":"passes.0.cta.link","maxLength":300},{"path":"passes.1.cta.link","maxLength":300},{"path":"passes.2.cta.link","maxLength":300},{"path":"passes.3.cta.link","maxLength":300},{"path":"passes.4.cta.link","maxLength":300},{"path":"passes.5.cta.link","maxLength":300},{"path":"passes.6.cta.link","maxLength":300},{"path":"passes.7.cta.link","maxLength":300},{"path":"passes.8.cta.link","maxLength":300},{"path":"passes.9.cta.link","maxLength":300},{"path":"passes.10.cta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
