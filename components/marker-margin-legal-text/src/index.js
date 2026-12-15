// Marker margin legal text
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Legal",
  "heading": "Privacy policy",
  "updated": {
    "label": "Last updated",
    "date": "2 November 2026"
  },
  "effective": {
    "label": "In effect from",
    "date": "1 December 2026"
  },
  "intro": "How we look after the details you share with us when you book a room, ask a question or stay at Larkspur House.",
  "note": "Sample text for a small business website. Replace it with your own policy and have a professional check it before you publish.",
  "summaryTitle": "The short version",
  "summary": [
    {
      "text": "We ask only for what we need to hold your room and make your breakfast."
    },
    {
      "text": "We never sell or rent your details to anyone."
    },
    {
      "text": "Write to us and we will show you, correct or delete what we hold."
    }
  ],
  "tocTitle": "Jump to",
  "plainLabel": "In plain words",
  "clauses": [
    {
      "title": "Who we are",
      "body": "Larkspur House is a six-room bed and breakfast at 14 Quarry Lane, run by Nell and Tomas Ashby. When this policy says \"we\" or \"us\", it means the two of us and the small team who help us look after guests.\n\nIt covers the details you give us through this website, by email or phone, and while you stay with us.",
      "plain": "A small guesthouse, two owners, one policy for all of it."
    },
    {
      "title": "What we ask for",
      "body": "When you book a room or send us a question, we ask for:\n\n- Your name, email address and phone number\n- Your dates, the room you choose and how many of you are coming\n- Anything you choose to tell us, such as a late arrival, a breakfast preference or an allergy\n\n**Payments.** Your card details go straight to our payment provider. We only see the last four digits and whether the payment went through.",
      "plain": "Just enough to hold your room and cook you breakfast."
    },
    {
      "title": "Why we need it",
      "body": "We use your details to confirm your booking, get your room ready, tell you about anything that affects your stay and reply when you write to us. If you mention an allergy, we use it only to plan your breakfast and share it only with whoever is cooking that morning.\n\nWe send a booking confirmation and a short note a few days before you arrive. Our seasonal newsletter only goes to guests who tick the box to ask for it, and every issue has a one-click unsubscribe link.",
      "plain": "To look after your stay, not to sell you things."
    },
    {
      "title": "Who else sees it",
      "body": "We share your details only with the services that help us run the house, and only what each one needs:\n\n(a) our booking system, which keeps your reservation;\n(b) our payment provider, which handles your card;\n(c) our email service, which sends confirmations and, if you asked for it, the newsletter.\n\nWe never sell or rent your information. We will share it with someone else only if the law requires us to.",
      "plain": "Three services that keep the house running. Nobody buys your data."
    },
    {
      "title": "Cookies",
      "body": "**Cookies we need.** Our booking page uses a few small files to remember your dates while you book.\n\n**Counting visits.** If you say yes on the cookie banner, we also count how many people look at each page. You can change your answer at any time from the Cookie settings link at the foot of every page.",
      "plain": ""
    },
    {
      "title": "How long we keep it",
      "body": "We keep booking and payment records for six years, because our accountant and the tax office ask us to. Messages and newsletter details are deleted once we no longer need them, or straight away if you ask.",
      "plain": "Bookings: six years, for the accounts. Everything else: as short as we can."
    },
    {
      "title": "Your rights",
      "body": "You can ask us for a copy of what we hold about you, ask us to correct it or delete it, or ask us to stop emailing you. Write to hello@larkspurhouse.example and we will answer within 30 days.\n\nIf you are not happy with our answer, you can also complain to the data protection authority where you live.",
      "plain": "Ask, and we'll show it, fix it or delete it."
    },
    {
      "title": "If this policy changes",
      "body": "If we change this policy, we will put the new version on this page and change the dates at the top. If a change affects how we use your details, we will also email guests who have an upcoming booking.",
      "plain": ""
    }
  ],
  "contact": {
    "text": "Questions about your details?",
    "note": "Nell looks after privacy at Larkspur House and usually replies within two days.",
    "cta": {
      "text": "hello@larkspurhouse.example",
      "link": "mailto:hello@larkspurhouse.example"
    }
  },
  "backTop": {
    "text": "Back to top ↑",
    "link": "#legal-top"
  },
  "style": {
    "paper": "#f7f1e6",
    "ink": "#2b211c",
    "muted": "#6b5c52",
    "line": "#ddd1bd",
    "accent": "#b0391d",
    "accentInk": "#fff4e3",
    "band": "#a8371a",
    "bandInk": "#fff4e3",
    "stamp": "#ffe4a8",
    "marker": "#f2cf63",
    "note": "#f8e6a0",
    "aside": "#efe4cf",
    "base": "#f8f6f1",
    "text": "#1b1d1c",
    "subtle": "#5b5f5c",
    "rule": "#dcd8cf",
    "highlight": "#2f6b4f"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 10,
    "numbering": "01",
    "chips": true,
    "dates": "stamp"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-marker-margin-legal-text",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":60,"required":true},{"path":"updated.label","maxLength":20},{"path":"updated.date","maxLength":32},{"path":"effective.label","maxLength":20},{"path":"effective.date","maxLength":32},{"path":"intro","maxLength":240},{"path":"note","maxLength":160},{"path":"summaryTitle","maxLength":24},{"path":"summary.0.text","maxLength":120},{"path":"summary.1.text","maxLength":120},{"path":"summary.2.text","maxLength":120},{"path":"tocTitle","maxLength":24},{"path":"plainLabel","maxLength":24},{"path":"clauses.0.title","maxLength":70,"required":true},{"path":"clauses.0.body","maxLength":3000,"required":true},{"path":"clauses.0.plain","maxLength":160},{"path":"clauses.1.title","maxLength":70,"required":true},{"path":"clauses.1.body","maxLength":3000,"required":true},{"path":"clauses.1.plain","maxLength":160},{"path":"clauses.2.title","maxLength":70,"required":true},{"path":"clauses.2.body","maxLength":3000,"required":true},{"path":"clauses.2.plain","maxLength":160},{"path":"clauses.3.title","maxLength":70,"required":true},{"path":"clauses.3.body","maxLength":3000,"required":true},{"path":"clauses.3.plain","maxLength":160},{"path":"clauses.4.title","maxLength":70,"required":true},{"path":"clauses.4.body","maxLength":3000,"required":true},{"path":"clauses.4.plain","maxLength":160},{"path":"clauses.5.title","maxLength":70,"required":true},{"path":"clauses.5.body","maxLength":3000,"required":true},{"path":"clauses.5.plain","maxLength":160},{"path":"clauses.6.title","maxLength":70,"required":true},{"path":"clauses.6.body","maxLength":3000,"required":true},{"path":"clauses.6.plain","maxLength":160},{"path":"clauses.7.title","maxLength":70,"required":true},{"path":"clauses.7.body","maxLength":3000,"required":true},{"path":"clauses.7.plain","maxLength":160},{"path":"contact.text","maxLength":48},{"path":"contact.note","maxLength":140},{"path":"contact.cta.text","maxLength":40},{"path":"backTop.text","maxLength":20}],
  links: [{"path":"contact.cta.link","maxLength":600},{"path":"backTop.link","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
