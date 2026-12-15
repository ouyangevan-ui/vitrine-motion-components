// Fold glance legal text
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "The small print",
  "heading": "Privacy, in plain words",
  "updated": {
    "label": "Last updated",
    "date": "2 November 2026"
  },
  "effective": {
    "label": "In effect from",
    "date": "1 December 2026"
  },
  "intro": "What we keep when you order refills from Pebblewick, why we keep it, and how to get it back or gone.",
  "note": "Sample text for a small business website. Replace it with your own policy and have a professional check it before you publish.",
  "glanceTitle": "At a glance",
  "summaryTitle": "The short version",
  "summary": [
    {
      "text": "We ask only for what it takes to fill and post your order."
    },
    {
      "text": "Your details stay with us and the few services that help us ship."
    },
    {
      "text": "Write to us and we'll show you, fix or delete what we hold."
    }
  ],
  "ledgerTitle": "What we keep, and for how long",
  "ledgerCols": {
    "item": "What",
    "keep": "How long"
  },
  "ledger": [
    {
      "item": "Name and address",
      "keep": "Six years, for the accounts"
    },
    {
      "item": "Order history",
      "keep": "Six years, for the accounts"
    },
    {
      "item": "Email for receipts",
      "keep": "Until you close your account"
    },
    {
      "item": "Newsletter sign-up",
      "keep": "Until you unsubscribe"
    }
  ],
  "neverTitle": "What we never do",
  "never": [
    {
      "text": "We never sell or rent your details."
    },
    {
      "text": "We never track you across other websites."
    },
    {
      "text": "We never see your full card number."
    }
  ],
  "tocTitle": "Sections",
  "plainLabel": "In short",
  "wordsNote": "About {n} words",
  "expandAll": {
    "open": "Full text",
    "close": "Plain words"
  },
  "clauses": [
    {
      "title": "Who we are",
      "plain": "Three people, one warehouse, one policy.",
      "body": "Pebblewick Refillery is a small refill shop run from Unit 4, Mill Yard, by Ada, Sol and Rhiannon. When this policy says \"we\" or \"us\", it means the three of us.\n\nIt covers what you share with us through this website, by email, and when you post bottles back for a refill."
    },
    {
      "title": "What we ask for",
      "plain": "Just enough to fill and post your order.",
      "body": "When you order or sign up, we ask for:\n\n- Your name, email address and delivery address\n- What you order and how often you want it\n- Anything you choose to tell us, such as a safe place to leave a parcel\n\n**Payments.** Your card details go straight to our payment provider. We only see the last four digits and whether the payment went through."
    },
    {
      "title": "Why we need it",
      "plain": "To get your refills to you, not to sell you things.",
      "body": "We use your details to pack and post your order, send your receipt, remind you before a repeat order goes out and answer you when you write to us.\n\nOur newsletter only goes to people who tick the box for it, and every issue has a one-click unsubscribe link."
    },
    {
      "title": "Who else sees it",
      "plain": "Three services that keep the shop running. Nobody buys your data.",
      "body": "We share your details only with the services that help us run the shop, and only what each one needs:\n\n(a) our shop platform, which keeps your orders;\n(b) our payment provider, which handles your card;\n(c) our courier, which needs your name and address to deliver.\n\nWe will share your details with anyone else only if the law requires us to."
    },
    {
      "title": "Cookies",
      "plain": "A few small files to keep your basket, and counting only if you say yes.",
      "body": "**Cookies we need.** Our shop uses a few small files to remember what's in your basket.\n\n**Counting visits.** If you say yes on the cookie banner, we also count how many people look at each page. You can change your answer at any time from the Cookie settings link at the foot of every page."
    },
    {
      "title": "How long we keep it",
      "plain": "Orders: six years, for the accounts. Everything else: as short as we can.",
      "body": "We keep order and payment records for six years, because our accountant and the tax office ask us to. Emails and newsletter details are deleted once we no longer need them, or straight away if you ask."
    },
    {
      "title": "Your rights",
      "plain": "Ask, and we'll show it, fix it or delete it.",
      "body": "You can ask us for a copy of what we hold about you, ask us to correct it or delete it, or ask us to stop emailing you. Write to hello@pebblewick.example and we will answer within 30 days.\n\nIf you are not happy with our answer, you can also complain to the data protection authority where you live."
    },
    {
      "title": "If this policy changes",
      "plain": "New dates at the top, and an email if it matters.",
      "body": "If we change this policy, we will put the new version on this page and change the dates at the top. If a change affects how we use your details, we will also email customers with a repeat order."
    }
  ],
  "contact": {
    "text": "Still have questions?",
    "note": "Rhiannon looks after privacy at Pebblewick and usually replies within two working days.",
    "cta": {
      "text": "hello@pebblewick.example",
      "link": "mailto:hello@pebblewick.example"
    }
  },
  "backTop": {
    "text": "Back to top ↑",
    "link": "#legal-top"
  },
  "style": {
    "paper": "#e8e3d8",
    "ink": "#1b1f2b",
    "muted": "#565b67",
    "line": "#c9bfac",
    "accent": "#2c4fb8",
    "accentInk": "#ffffff",
    "card": "#fcf8ef",
    "open": "#eaf0f5",
    "yes": "#2f7d4f",
    "no": "#b8401f",
    "base": "#f8f6f1",
    "text": "#1b1d1c",
    "subtle": "#5b5f5c",
    "rule": "#dcd8cf",
    "highlight": "#2f6b4f"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 3,
    "numbering": "01",
    "open": "first",
    "shadow": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-fold-glance-legal-text",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":60,"required":true},{"path":"updated.label","maxLength":20},{"path":"updated.date","maxLength":32},{"path":"effective.label","maxLength":20},{"path":"effective.date","maxLength":32},{"path":"intro","maxLength":240},{"path":"note","maxLength":160},{"path":"glanceTitle","maxLength":24},{"path":"summaryTitle","maxLength":24},{"path":"summary.0.text","maxLength":120},{"path":"summary.1.text","maxLength":120},{"path":"summary.2.text","maxLength":120},{"path":"ledgerTitle","maxLength":40},{"path":"ledgerCols.item","maxLength":20},{"path":"ledgerCols.keep","maxLength":20},{"path":"ledger.0.item","maxLength":40},{"path":"ledger.0.keep","maxLength":48},{"path":"ledger.1.item","maxLength":40},{"path":"ledger.1.keep","maxLength":48},{"path":"ledger.2.item","maxLength":40},{"path":"ledger.2.keep","maxLength":48},{"path":"ledger.3.item","maxLength":40},{"path":"ledger.3.keep","maxLength":48},{"path":"neverTitle","maxLength":32},{"path":"never.0.text","maxLength":80},{"path":"never.1.text","maxLength":80},{"path":"never.2.text","maxLength":80},{"path":"tocTitle","maxLength":24},{"path":"plainLabel","maxLength":24},{"path":"expandAll.open","maxLength":20},{"path":"expandAll.close","maxLength":20},{"path":"clauses.0.title","maxLength":70,"required":true},{"path":"clauses.0.body","maxLength":3000,"required":true},{"path":"clauses.0.plain","maxLength":160},{"path":"clauses.1.title","maxLength":70,"required":true},{"path":"clauses.1.body","maxLength":3000,"required":true},{"path":"clauses.1.plain","maxLength":160},{"path":"clauses.2.title","maxLength":70,"required":true},{"path":"clauses.2.body","maxLength":3000,"required":true},{"path":"clauses.2.plain","maxLength":160},{"path":"clauses.3.title","maxLength":70,"required":true},{"path":"clauses.3.body","maxLength":3000,"required":true},{"path":"clauses.3.plain","maxLength":160},{"path":"clauses.4.title","maxLength":70,"required":true},{"path":"clauses.4.body","maxLength":3000,"required":true},{"path":"clauses.4.plain","maxLength":160},{"path":"clauses.5.title","maxLength":70,"required":true},{"path":"clauses.5.body","maxLength":3000,"required":true},{"path":"clauses.5.plain","maxLength":160},{"path":"clauses.6.title","maxLength":70,"required":true},{"path":"clauses.6.body","maxLength":3000,"required":true},{"path":"clauses.6.plain","maxLength":160},{"path":"clauses.7.title","maxLength":70,"required":true},{"path":"clauses.7.body","maxLength":3000,"required":true},{"path":"clauses.7.plain","maxLength":160},{"path":"contact.text","maxLength":48},{"path":"contact.note","maxLength":140},{"path":"contact.cta.text","maxLength":40},{"path":"backTop.text","maxLength":20},{"path":"wordsNote","maxLength":32}],
  links: [{"path":"contact.cta.link","maxLength":600},{"path":"backTop.link","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
