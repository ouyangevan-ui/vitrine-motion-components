// Rail index legal text
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Legal",
  "heading": "Privacy policy",
  "updated": {
    "label": "Last updated",
    "date": "4 November 2026"
  },
  "effective": {
    "label": "",
    "date": ""
  },
  "intro": "How Second Rise Bakery handles the personal information you share with us through this website.",
  "note": "Sample text for a small business website. Replace it with your own policy and have it checked before you publish.",
  "summaryTitle": "In short",
  "summary": [
    {
      "text": "We collect only what we need to take your order or booking."
    },
    {
      "text": "We never sell your information."
    },
    {
      "text": "You can ask for a copy, a correction or deletion at any time."
    }
  ],
  "tocTitle": "On this page",
  "clauses": [
    {
      "title": "Who we are",
      "body": "Second Rise Bakery (\"we\", \"us\") runs this website and the bakery at 48 Linden Row. This policy explains what personal information we collect through the website, why we collect it, and the choices you have."
    },
    {
      "title": "What we collect",
      "body": "We only collect what we need to answer you and to take your order or booking:\n\n- Your name, email address and phone number, when you contact us, book supper or place an order\n- Details of your order or booking, such as the date, the items and any notes you add\n- Basic technical information, such as your browser type and the pages you visit, collected through cookies (see section 5)"
    },
    {
      "title": "How we use it",
      "body": "We use your information to confirm and prepare orders and bookings, to reply to your messages, and to keep the website working. If you sign up for our newsletter, we use your email address to send it, and every issue has a link to unsubscribe. We do not sell your information."
    },
    {
      "title": "Who we share it with",
      "body": "We share information only with the services that help us run the bakery, such as our booking system, payment provider and email service, and only as much as each one needs to do its job. We may also share information when the law requires it."
    },
    {
      "title": "Cookies",
      "body": "**Cookies we need.** Our website uses a few cookies it needs to work, such as remembering what is in your basket.\n\n**Analytics cookies.** With your permission, we also use analytics cookies to count visits. You can change your choice at any time from the cookie settings link at the bottom of each page."
    },
    {
      "title": "How long we keep it",
      "body": "We keep order and booking records for as long as we need them for our accounts, usually up to seven years. We delete messages and newsletter details when they are no longer needed, or sooner if you ask us to."
    },
    {
      "title": "Your choices",
      "body": "You can ask us to:\n(a) send you a copy of the information we hold about you;\n(b) correct it or delete it;\n(c) stop sending you emails.\n\nWrite to us at privacy@secondrise.example and we will reply within 30 days."
    },
    {
      "title": "Changes to this policy",
      "body": "If we change this policy, we will post the new version on this page and update the date at the top. If the changes are significant, we will also let newsletter subscribers know by email."
    }
  ],
  "contact": {
    "text": "Questions about this policy?",
    "note": "Write to Ada Reyes, who looks after privacy at Second Rise.",
    "cta": {
      "text": "privacy@secondrise.example",
      "link": "mailto:privacy@secondrise.example"
    }
  },
  "backTop": {
    "text": "Back to top ↑",
    "link": "#legal-top"
  },
  "style": {
    "paper": "#1f3a2e",
    "ink": "#f3ecdc",
    "muted": "#c2c8b6",
    "line": "#3f5c4d",
    "line2": "#5c7767",
    "accent": "#e9b34c",
    "surface": "#264536",
    "tint": "#3f4d33",
    "base": "#f8f6f1",
    "text": "#1b1d1c",
    "subtle": "#5b5f5c",
    "rule": "#dcd8cf",
    "highlight": "#2f6b4f"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 14,
    "toc": "side",
    "numbering": "1.",
    "headBand": "auto"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-rail-index-legal-text",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":60,"required":true},{"path":"updated.label","maxLength":20},{"path":"updated.date","maxLength":32},{"path":"effective.label","maxLength":20},{"path":"effective.date","maxLength":32},{"path":"intro","maxLength":240},{"path":"note","maxLength":160},{"path":"summaryTitle","maxLength":24},{"path":"summary.0.text","maxLength":120},{"path":"summary.1.text","maxLength":120},{"path":"summary.2.text","maxLength":120},{"path":"tocTitle","maxLength":24,"required":true},{"path":"clauses.0.title","maxLength":70,"required":true},{"path":"clauses.0.body","maxLength":3000,"required":true},{"path":"clauses.1.title","maxLength":70,"required":true},{"path":"clauses.1.body","maxLength":3000,"required":true},{"path":"clauses.2.title","maxLength":70,"required":true},{"path":"clauses.2.body","maxLength":3000,"required":true},{"path":"clauses.3.title","maxLength":70,"required":true},{"path":"clauses.3.body","maxLength":3000,"required":true},{"path":"clauses.4.title","maxLength":70,"required":true},{"path":"clauses.4.body","maxLength":3000,"required":true},{"path":"clauses.5.title","maxLength":70,"required":true},{"path":"clauses.5.body","maxLength":3000,"required":true},{"path":"clauses.6.title","maxLength":70,"required":true},{"path":"clauses.6.body","maxLength":3000,"required":true},{"path":"clauses.7.title","maxLength":70,"required":true},{"path":"clauses.7.body","maxLength":3000,"required":true},{"path":"contact.text","maxLength":48},{"path":"contact.note","maxLength":140},{"path":"contact.cta.text","maxLength":40},{"path":"backTop.text","maxLength":20}],
  links: [{"path":"contact.cta.link","maxLength":600},{"path":"backTop.link","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":28}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
