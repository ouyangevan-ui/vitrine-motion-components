// Filling rule inquiry form
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Contact",
  "heading": "Ask us anything",
  "intro": "Questions about a first visit, insurance or an ongoing plan? Send a note and a physiotherapist will reply within one working day.",
  "info": {
    "labels": {
      "address": "Visit",
      "phone": "Call",
      "email": "Email",
      "hours": "Hours"
    },
    "address": "212 Calder Street, Suite 3\nEaston, ON M4K 2P1",
    "mapText": "Get directions",
    "mapLink": "#",
    "phone": "(416) 555-0193",
    "phoneLink": "",
    "email": "hello@fernhillphysio.example",
    "emailLink": "",
    "hours": {
      "0": "Mon–Fri · 7:30 am – 7 pm",
      "1": "Sat · 8 am – 1 pm",
      "2": "Sun · Closed"
    },
    "hoursText": "Holiday hours",
    "hoursLink": "#",
    "note": "Step-free entrance from the rear car park."
  },
  "cta": {
    "text": "Book a first visit",
    "link": "#"
  },
  "form": {
    "groups": {
      "you": "About you",
      "question": "Your question"
    },
    "labels": {
      "name": "Your name",
      "email": "Email",
      "phone": "Phone",
      "topic": "Topic",
      "message": "How can we help?",
      "consent": "You may contact me about this enquiry."
    },
    "hints": {
      "name": "",
      "email": "name@example.com",
      "phone": "",
      "message": "A few lines is plenty."
    },
    "topicHint": "Choose one",
    "topics": {
      "0": "Booking a first visit",
      "1": "Insurance & billing",
      "2": "An ongoing treatment plan",
      "3": "Something else",
      "4": ""
    },
    "consentLinkText": "Privacy note",
    "consentLink": "#",
    "requiredNote": "* Required",
    "submit": "Send message",
    "sending": "Sending",
    "sent": "Thank you — your message is on its way. We'll reply within one working day.",
    "failed": "Sorry, that didn't send. Please try again, or give us a call.",
    "demoNote": "Preview — this form does not send."
  },
  "style": {
    "ground": "#23221f",
    "surface": "#2b2a26",
    "ink": "#f2eee6",
    "muted": "#aaa397",
    "line": "#46433d",
    "line2": "#807a6e",
    "accent": "#e0a868",
    "danger": "#ff8a73",
    "base": "#f6f3ec",
    "text": "#1f1d1a",
    "subtle": "#5e5950",
    "rule": "#dcd6ca",
    "highlight": "#a0581f"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 6,
    "mirror": false,
    "counter": true,
    "showPhone": true,
    "showTopic": true,
    "showConsent": false
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "textPaths": ["eyebrow", "heading", "intro", "info.labels.address", "info.labels.phone", "info.labels.email", "info.labels.hours", "info.address", "info.mapText", "info.phone", "info.email", "info.hours.0", "info.hours.1", "info.hours.2", "info.hoursText", "info.note", "cta.text", "form.groups.you", "form.groups.question", "form.labels.name", "form.labels.email", "form.labels.phone", "form.labels.topic", "form.labels.message", "form.labels.consent", "form.hints.name", "form.hints.email", "form.hints.phone", "form.hints.message", "form.topicHint", "form.topics.0", "form.topics.1", "form.topics.2", "form.topics.3", "form.topics.4", "form.consentLinkText", "form.requiredNote", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote"] };

export const { tagName, mount } = defineElement({
  tag: "vt-filling-rule-inquiry-form",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":200},{"path":"info.labels.address","maxLength":12},{"path":"info.labels.phone","maxLength":12},{"path":"info.labels.email","maxLength":12},{"path":"info.labels.hours","maxLength":12},{"path":"info.address","maxLength":120},{"path":"info.mapText","maxLength":24},{"path":"info.phone","maxLength":24},{"path":"info.email","maxLength":60},{"path":"info.hours.0","maxLength":40},{"path":"info.hours.1","maxLength":40},{"path":"info.hours.2","maxLength":40},{"path":"info.hoursText","maxLength":24},{"path":"info.note","maxLength":140},{"path":"cta.text","maxLength":26},{"path":"form.groups.you","maxLength":24},{"path":"form.groups.question","maxLength":24},{"path":"form.labels.name","maxLength":40,"required":true},{"path":"form.labels.email","maxLength":40,"required":true},{"path":"form.labels.phone","maxLength":40,"required":true},{"path":"form.labels.topic","maxLength":40,"required":true},{"path":"form.labels.message","maxLength":40,"required":true},{"path":"form.labels.consent","maxLength":80,"required":true},{"path":"form.hints.name","maxLength":40},{"path":"form.hints.email","maxLength":40},{"path":"form.hints.phone","maxLength":40},{"path":"form.hints.message","maxLength":40},{"path":"form.topicHint","maxLength":32},{"path":"form.topics.0","maxLength":60},{"path":"form.topics.1","maxLength":60},{"path":"form.topics.2","maxLength":60},{"path":"form.topics.3","maxLength":60},{"path":"form.topics.4","maxLength":60},{"path":"form.consentLinkText","maxLength":24},{"path":"form.requiredNote","maxLength":40},{"path":"form.submit","maxLength":24,"required":true},{"path":"form.sending","maxLength":20},{"path":"form.sent","maxLength":160,"required":true},{"path":"form.failed","maxLength":160,"required":true},{"path":"form.demoNote","maxLength":80}],
  links: [{"path":"info.mapLink","maxLength":600},{"path":"info.phoneLink","maxLength":600},{"path":"info.emailLink","maxLength":600},{"path":"info.hoursLink","maxLength":600},{"path":"cta.link","maxLength":600},{"path":"form.consentLink","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
