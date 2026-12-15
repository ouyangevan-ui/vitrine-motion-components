// Pencilled hour slot request
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Book a table",
  "heading": "Ask us for a table",
  "intro": "Choose a day, a time and how many of you. It's a request — we check the book and confirm by email, usually the same day.",
  "sheet": {
    "label": "Day sheet",
    "emptyDay": "Pick a day",
    "forLabel": "for",
    "pencilled": "pencilled in",
    "note": "Pencil, not ink — nothing is booked until we write back."
  },
  "fine": {
    "text": "Tables are held for 15 minutes. For groups over 12, please call.",
    "linkText": "See tonight's menu",
    "link": "#"
  },
  "download": {
    "lead": "To ask for a table, write or call with the day, the time and how many of you.",
    "email": "tables@brindlewick.example",
    "emailLink": "",
    "phone": "(613) 555-0172",
    "phoneLink": "",
    "note": "We reply the same day."
  },
  "form": {
    "groupWhen": "When",
    "groupWho": "You",
    "labels": {
      "day": "Day",
      "at": "Time",
      "party": "Party size",
      "service": "Service",
      "name": "Name",
      "email": "Email",
      "phone": "Phone",
      "message": "Anything we should know?"
    },
    "hints": {
      "day": "Up to four months ahead",
      "at": "We seat 11:30 am – 9:30 pm",
      "party": "Over 12? Tell us below.",
      "name": "",
      "email": "name@example.com",
      "message": "Allergies, a high chair, a birthday…"
    },
    "serviceHint": "Choose one",
    "services": {
      "0": "Cut & finish",
      "1": "Colour",
      "2": "Beard trim",
      "3": "Consultation",
      "4": "",
      "5": "",
      "6": "",
      "7": ""
    },
    "requiredNote": "* Required",
    "submit": "Request this time",
    "sending": "Sending",
    "sent": "Thank you — your request is pencilled in. We'll confirm by email, usually the same day.",
    "failed": "Sorry, that didn't go through. Please try again, or call us on (613) 555-0172.",
    "demoNote": "Preview — this form does not send."
  },
  "slots": {
    "start": "11:00",
    "end": "22:00"
  },
  "style": {
    "ground": "#efe7d6",
    "field": "#fbf7ee",
    "sheet": "#fdfaf3",
    "ink": "#1f1c18",
    "muted": "#625a4e",
    "line": "#d9cfbb",
    "line2": "#94876f",
    "graphite": "#55555c",
    "accent": "#a93f26",
    "onAccent": "#fdfaf3",
    "danger": "#a3201a",
    "base": "#f6f3ee",
    "text": "#1f1c1a",
    "subtle": "#5f5853",
    "rule": "#ddd5cc",
    "highlight": "#9a4a2a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 4,
    "tilt": 0.6,
    "firstHour": 11,
    "lastHour": 22,
    "slotMinutes": 90,
    "askParty": true,
    "askService": false,
    "showPhone": false
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = { "textPaths": ["eyebrow", "heading", "intro", "form.groupWhen", "form.groupWho", "form.labels.day", "form.labels.at", "form.labels.party", "form.labels.service", "form.labels.name", "form.labels.email", "form.labels.phone", "form.labels.message", "form.hints.day", "form.hints.at", "form.hints.party", "form.hints.name", "form.hints.email", "form.hints.message", "form.serviceHint", "form.services.0", "form.services.1", "form.services.2", "form.services.3", "form.services.4", "form.services.5", "form.services.6", "form.services.7", "form.requiredNote", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "sheet.label", "sheet.emptyDay", "sheet.forLabel", "sheet.pencilled", "sheet.note", "fine.text", "fine.linkText", "download.lead", "download.email", "download.phone", "download.note", "slots.start", "slots.end"] };

export const { tagName, mount } = defineElement({
  tag: "vt-pencilled-hour-slot-request",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":200},{"path":"form.groupWhen","maxLength":20},{"path":"form.groupWho","maxLength":20},{"path":"form.labels.day","maxLength":32,"required":true},{"path":"form.labels.at","maxLength":32,"required":true},{"path":"form.labels.party","maxLength":32,"required":true},{"path":"form.labels.service","maxLength":32,"required":true},{"path":"form.labels.name","maxLength":32,"required":true},{"path":"form.labels.email","maxLength":32,"required":true},{"path":"form.labels.phone","maxLength":32,"required":true},{"path":"form.labels.message","maxLength":32,"required":true},{"path":"form.hints.day","maxLength":60},{"path":"form.hints.at","maxLength":60},{"path":"form.hints.party","maxLength":60},{"path":"form.hints.name","maxLength":40},{"path":"form.hints.email","maxLength":40},{"path":"form.hints.message","maxLength":40},{"path":"form.serviceHint","maxLength":24},{"path":"form.services.0","maxLength":40},{"path":"form.services.1","maxLength":40},{"path":"form.services.2","maxLength":40},{"path":"form.services.3","maxLength":40},{"path":"form.services.4","maxLength":40},{"path":"form.services.5","maxLength":40},{"path":"form.services.6","maxLength":40},{"path":"form.services.7","maxLength":40},{"path":"form.requiredNote","maxLength":40},{"path":"form.submit","maxLength":24,"required":true},{"path":"form.sending","maxLength":20},{"path":"form.sent","maxLength":160,"required":true},{"path":"form.failed","maxLength":160,"required":true},{"path":"form.demoNote","maxLength":80},{"path":"sheet.label","maxLength":20},{"path":"sheet.emptyDay","maxLength":24},{"path":"sheet.forLabel","maxLength":8},{"path":"sheet.pencilled","maxLength":20},{"path":"sheet.note","maxLength":110},{"path":"fine.text","maxLength":160},{"path":"fine.linkText","maxLength":26},{"path":"download.lead","maxLength":140},{"path":"download.email","maxLength":60},{"path":"download.phone","maxLength":24},{"path":"download.note","maxLength":100},{"path":"slots.start","maxLength":5},{"path":"slots.end","maxLength":5}],
  links: [{"path":"fine.link","maxLength":600},{"path":"download.emailLink","maxLength":600},{"path":"download.phoneLink","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":14},{"path":"motion.tilt","type":"range","min":-2,"max":2},{"path":"motion.firstHour","type":"range","min":7,"max":14},{"path":"motion.lastHour","type":"range","min":15,"max":23},{"path":"motion.slotMinutes","type":"range","min":30,"max":180}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
