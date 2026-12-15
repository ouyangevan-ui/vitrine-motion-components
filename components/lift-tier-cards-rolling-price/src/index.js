// Lift tier cards with rolling price
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Membership",
  "heading": "Pick a desk that fits your week",
  "intro": "Every plan includes fast Wi-Fi, good coffee and a quiet corner when you need one.",
  "billing": {
    "labelA": "Monthly",
    "labelB": "Yearly",
    "saveNote": "2 months free"
  },
  "featuredBadge": "Most chosen",
  "tiers": [
    {
      "name": "Flex",
      "blurb": "Drop in a few days a month, at any open desk.",
      "price": "$49",
      "period": "/ month",
      "note": "Billed monthly",
      "priceB": "$41",
      "periodB": "/ month",
      "noteB": "$490 billed yearly",
      "features": {
        "0": "8 day passes a month",
        "1": "2 hours of meeting rooms",
        "2": "Kitchen and coffee bar",
        "3": "-Mail handling",
        "4": "-24/7 access",
        "5": "",
        "6": "",
        "7": ""
      },
      "cta": {
        "text": "Start with Flex",
        "link": "#"
      }
    },
    {
      "name": "Resident",
      "blurb": "Your own desk and locker, every weekday.",
      "price": "$189",
      "period": "/ month",
      "note": "Billed monthly",
      "priceB": "$158",
      "periodB": "/ month",
      "noteB": "$1,890 billed yearly",
      "features": {
        "0": "Dedicated desk and locker",
        "1": "10 hours of meeting rooms",
        "2": "Mail and package handling",
        "3": "24/7 access",
        "4": "2 guest passes a month",
        "5": "-Private room",
        "6": "",
        "7": ""
      },
      "cta": {
        "text": "Become a resident",
        "link": "#"
      }
    },
    {
      "name": "Studio",
      "blurb": "A lockable room for a team of two to six.",
      "price": "From $640",
      "period": "/ month",
      "note": "Priced by room",
      "priceB": "From $533",
      "periodB": "/ month",
      "noteB": "Billed yearly, priced by room",
      "features": {
        "0": "Private room for 2–6",
        "1": "Unlimited meeting rooms",
        "2": "A team address for mail",
        "3": "24/7 access",
        "4": "Guest passes for clients",
        "5": "",
        "6": "",
        "7": ""
      },
      "cta": {
        "text": "Book a tour",
        "link": "#"
      }
    }
  ],
  "footnote": "Prices in USD, before local sales tax. Monthly plans can be cancelled any time.",
  "footerCta": {
    "text": "Compare all plans",
    "link": "#"
  },
  "a11y": {
    "billing": "Billing period",
    "showing": "Showing {label} prices",
    "no": "Not included"
  },
  "style": {
    "paper": "#0e0f12",
    "card": "#16181d",
    "cardHi": "#1e2128",
    "ink": "#f3f2ee",
    "muted": "#a5a8b1",
    "line": "#2a2d35",
    "line2": "#41454f",
    "accent": "#f2b84b",
    "base": "#f6f4ef",
    "surface": "#ffffff",
    "text": "#16171b",
    "subtle": "#5c5f68",
    "rule": "#dedad2",
    "highlight": "#b5770f"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 14,
    "billing": true,
    "billingStart": "a",
    "featured": "2",
    "lift": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-lift-tier-cards-rolling-price",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":56,"required":true},{"path":"intro","maxLength":140},{"path":"billing.labelA","maxLength":14,"required":true},{"path":"billing.labelB","maxLength":14,"required":true},{"path":"billing.saveNote","maxLength":16},{"path":"featuredBadge","maxLength":18},{"path":"tiers.0.name","maxLength":22,"required":true},{"path":"tiers.0.blurb","maxLength":90},{"path":"tiers.0.price","maxLength":14,"required":true},{"path":"tiers.0.period","maxLength":24},{"path":"tiers.0.note","maxLength":44},{"path":"tiers.0.priceB","maxLength":14},{"path":"tiers.0.periodB","maxLength":24},{"path":"tiers.0.noteB","maxLength":44},{"path":"tiers.0.features.0","maxLength":52},{"path":"tiers.0.features.1","maxLength":52},{"path":"tiers.0.features.2","maxLength":52},{"path":"tiers.0.features.3","maxLength":52},{"path":"tiers.0.features.4","maxLength":52},{"path":"tiers.0.features.5","maxLength":52},{"path":"tiers.0.features.6","maxLength":52},{"path":"tiers.0.features.7","maxLength":52},{"path":"tiers.0.cta.text","maxLength":22},{"path":"tiers.1.name","maxLength":22,"required":true},{"path":"tiers.1.blurb","maxLength":90},{"path":"tiers.1.price","maxLength":14,"required":true},{"path":"tiers.1.period","maxLength":24},{"path":"tiers.1.note","maxLength":44},{"path":"tiers.1.priceB","maxLength":14},{"path":"tiers.1.periodB","maxLength":24},{"path":"tiers.1.noteB","maxLength":44},{"path":"tiers.1.features.0","maxLength":52},{"path":"tiers.1.features.1","maxLength":52},{"path":"tiers.1.features.2","maxLength":52},{"path":"tiers.1.features.3","maxLength":52},{"path":"tiers.1.features.4","maxLength":52},{"path":"tiers.1.features.5","maxLength":52},{"path":"tiers.1.features.6","maxLength":52},{"path":"tiers.1.features.7","maxLength":52},{"path":"tiers.1.cta.text","maxLength":22},{"path":"tiers.2.name","maxLength":22,"required":true},{"path":"tiers.2.blurb","maxLength":90},{"path":"tiers.2.price","maxLength":14,"required":true},{"path":"tiers.2.period","maxLength":24},{"path":"tiers.2.note","maxLength":44},{"path":"tiers.2.priceB","maxLength":14},{"path":"tiers.2.periodB","maxLength":24},{"path":"tiers.2.noteB","maxLength":44},{"path":"tiers.2.features.0","maxLength":52},{"path":"tiers.2.features.1","maxLength":52},{"path":"tiers.2.features.2","maxLength":52},{"path":"tiers.2.features.3","maxLength":52},{"path":"tiers.2.features.4","maxLength":52},{"path":"tiers.2.features.5","maxLength":52},{"path":"tiers.2.features.6","maxLength":52},{"path":"tiers.2.features.7","maxLength":52},{"path":"tiers.2.cta.text","maxLength":22},{"path":"footnote","maxLength":110},{"path":"footerCta.text","maxLength":24},{"path":"a11y.billing","maxLength":32},{"path":"a11y.showing","maxLength":48},{"path":"a11y.no","maxLength":24}],
  links: [{"path":"tiers.0.cta.link","maxLength":300},{"path":"tiers.1.cta.link","maxLength":300},{"path":"tiers.2.cta.link","maxLength":300},{"path":"footerCta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
