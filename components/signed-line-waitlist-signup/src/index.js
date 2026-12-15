// Signed line waitlist signup
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Kiln openings",
  "heading": "Be first to the shelves",
  "intro": "Every firing sells out in a weekend. Leave your email and we'll write when the next kiln opens.",
  "notes": {
    "0": "When the kiln opens, and what's in it",
    "1": "New mug and bowl colours",
    "2": "The odd seconds sale"
  },
  "cta": {
    "text": "See the last firing",
    "link": "#"
  },
  "sheet": {
    "title": "The kiln list",
    "tag": "Next firing · March",
    "signLabel": "Signed",
    "hint": "your name goes here, once you're on the list",
    "footnote": "— Brackwater Pottery"
  },
  "form": {
    "labels": {
      "email": "Your email",
      "name": "First name",
      "interest": "Tell me about",
      "consent": "Yes, you may email me about kiln openings."
    },
    "hints": {
      "email": "you@example.com",
      "name": ""
    },
    "interestHint": "Everything",
    "interests": {
      "0": "Kiln openings",
      "1": "Classes & open studio",
      "2": "Seconds sales",
      "3": "",
      "4": ""
    },
    "consentLinkText": "",
    "consentLink": "",
    "submit": "Add me",
    "sending": "Adding you",
    "sent": "You're on the list. We'll write when the kiln opens.",
    "failed": "Sorry, that didn't go through. Please try again in a moment.",
    "demoNote": "Preview — this form does not send."
  },
  "download": {
    "lead": "To join the list, send us a line:",
    "email": "kiln@brackwaterpottery.example",
    "emailLink": "",
    "subject": "Kiln list",
    "button": "Write to us"
  },
  "style": {
    "ground": "#d9a85a",
    "shade": "#c48f45",
    "surface": "#f6eedf",
    "ink": "#24190f",
    "muted": "#6b5a45",
    "line": "#e2d5bd",
    "line2": "#9a8466",
    "accent": "#4f5a1c",
    "mark": "#f0d77e",
    "danger": "#a3261c",
    "base": "#f6f3ee",
    "text": "#1f1c1a",
    "subtle": "#5f5853",
    "rule": "#ddd5cc",
    "highlight": "#5b6a2a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 3,
    "tilt": -1.2,
    "showName": true,
    "showInterest": true,
    "showConsent": true,
    "mirror": false
  },
  "font": {
    "display": "",
    "serif": "",
    "body": ""
  }
};

const extras = { "textPaths": ["eyebrow", "heading", "intro", "notes.0", "notes.1", "notes.2", "cta.text", "sheet.title", "sheet.tag", "sheet.signLabel", "sheet.hint", "sheet.footnote", "download.lead", "download.email", "download.subject", "download.button", "form.labels.email", "form.labels.name", "form.labels.interest", "form.labels.consent", "form.hints.email", "form.hints.name", "form.interestHint", "form.interests.0", "form.interests.1", "form.interests.2", "form.interests.3", "form.interests.4", "form.consentLinkText", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote"] };

export const { tagName, mount } = defineElement({
  tag: "vt-signed-line-waitlist-signup",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":180},{"path":"notes.0","maxLength":60},{"path":"notes.1","maxLength":60},{"path":"notes.2","maxLength":60},{"path":"cta.text","maxLength":28},{"path":"sheet.title","maxLength":30},{"path":"sheet.tag","maxLength":28},{"path":"sheet.signLabel","maxLength":12},{"path":"sheet.hint","maxLength":60},{"path":"sheet.footnote","maxLength":100},{"path":"download.lead","maxLength":80},{"path":"download.email","maxLength":60},{"path":"download.subject","maxLength":40},{"path":"download.button","maxLength":20},{"path":"form.labels.email","maxLength":32,"required":true},{"path":"form.labels.name","maxLength":32,"required":true},{"path":"form.labels.interest","maxLength":32,"required":true},{"path":"form.labels.consent","maxLength":80,"required":true},{"path":"form.hints.email","maxLength":40},{"path":"form.hints.name","maxLength":40},{"path":"form.interestHint","maxLength":24},{"path":"form.interests.0","maxLength":40},{"path":"form.interests.1","maxLength":40},{"path":"form.interests.2","maxLength":40},{"path":"form.interests.3","maxLength":40},{"path":"form.interests.4","maxLength":40},{"path":"form.consentLinkText","maxLength":24},{"path":"form.submit","maxLength":20,"required":true},{"path":"form.sending","maxLength":20},{"path":"form.sent","maxLength":140,"required":true},{"path":"form.failed","maxLength":140,"required":true},{"path":"form.demoNote","maxLength":80}],
  links: [{"path":"cta.link","maxLength":600},{"path":"form.consentLink","maxLength":600},{"path":"download.emailLink","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":16},{"path":"motion.tilt","type":"range","min":-3,"max":3}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
