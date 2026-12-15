// Folding stub booking request
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Private dining",
  "heading": "Tell us about your evening",
  "intro": "Birthdays, long lunches, rehearsal dinners — send a request and we'll write back within a day to confirm.",
  "card": {
    "title": "Reservation request",
    "ref": "Supper room · Up to 24"
  },
  "stub": {
    "title": "Your request",
    "labels": {
      "for": "For",
      "date": "Date",
      "party": "Party",
      "occasion": "Occasion"
    },
    "note": "Nothing is booked until we write back — usually within a day.",
    "backTitle": "Received",
    "backNote": "Watch your inbox — we'll reply to confirm."
  },
  "notes": {
    "0": {
      "title": "Groups over 12",
      "text": "Call us and we'll plan the room together."
    },
    "1": {
      "title": "Set menus",
      "text": "Three courses or a sharing feast, sent with our reply."
    },
    "2": {
      "title": "Deposit",
      "text": "Only for exclusive hire of the whole room."
    }
  },
  "cta": {
    "text": "See the supper room",
    "link": "#"
  },
  "download": {
    "lead": "To book, write to us with the date, how many of you, and the occasion.",
    "email": "tables@pellandthistle.example",
    "emailLink": "",
    "phone": "(705) 555-0148",
    "phoneLink": "",
    "note": "We reply within a day."
  },
  "form": {
    "labels": {
      "name": "Name",
      "email": "Email",
      "date": "Preferred date",
      "guests": "Guests",
      "occasion": "Occasion",
      "phone": "Phone",
      "message": "Anything else?",
      "consent": "You may contact me about this request."
    },
    "hints": {
      "date": "e.g. Sat 14 Dec, evening — say if you're flexible",
      "name": "",
      "email": "name@example.com",
      "message": "Allergies, a cake, a speech…"
    },
    "guestsHint": "How many?",
    "guests": {
      "0": "1",
      "1": "2",
      "2": "3",
      "3": "4",
      "4": "5",
      "5": "6",
      "6": "7",
      "7": "8",
      "8": "9–12",
      "9": "13 or more"
    },
    "occasionHint": "Choose one",
    "occasions": {
      "0": "Dinner",
      "1": "Birthday",
      "2": "Anniversary",
      "3": "Work dinner",
      "4": "Rehearsal dinner",
      "5": "Something else"
    },
    "consentLinkText": "Privacy",
    "consentLink": "#",
    "requiredNote": "* Required",
    "submit": "Send request",
    "sending": "Sending",
    "sent": "Thank you — your request is with us. We'll write back within a day to confirm.",
    "failed": "Sorry, that didn't go through. Please try again, or call us on (705) 555-0148.",
    "demoNote": "Preview — this form does not send."
  },
  "style": {
    "ground": "#f4ece6",
    "surface": "#fffaf5",
    "tint": "#f3e2d8",
    "ink": "#33252a",
    "muted": "#74615f",
    "line": "#e3d2c8",
    "line2": "#a87d74",
    "accent": "#8c3b3f",
    "danger": "#b3261e",
    "base": "#f6f3ee",
    "text": "#1f1c1a",
    "subtle": "#5f5853",
    "rule": "#ddd5cc",
    "highlight": "#9a4a2a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 2,
    "showOccasion": true,
    "showPhone": true,
    "showConsent": false
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = { "textPaths": ["eyebrow", "heading", "intro", "card.title", "card.ref", "stub.title", "stub.labels.for", "stub.labels.date", "stub.labels.party", "stub.labels.occasion", "stub.note", "stub.backTitle", "stub.backNote", "notes.0.title", "notes.0.text", "notes.1.title", "notes.1.text", "notes.2.title", "notes.2.text", "cta.text", "download.lead", "download.email", "download.phone", "download.note", "form.labels.name", "form.labels.email", "form.labels.date", "form.labels.guests", "form.labels.occasion", "form.labels.phone", "form.labels.message", "form.labels.consent", "form.hints.date", "form.hints.name", "form.hints.email", "form.hints.message", "form.guestsHint", "form.guests.0", "form.guests.1", "form.guests.2", "form.guests.3", "form.guests.4", "form.guests.5", "form.guests.6", "form.guests.7", "form.guests.8", "form.guests.9", "form.occasionHint", "form.occasions.0", "form.occasions.1", "form.occasions.2", "form.occasions.3", "form.occasions.4", "form.occasions.5", "form.consentLinkText", "form.requiredNote", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote"] };

export const { tagName, mount } = defineElement({
  tag: "vt-folding-stub-booking-request",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":70,"required":true},{"path":"intro","maxLength":200},{"path":"card.title","maxLength":40},{"path":"card.ref","maxLength":40},{"path":"stub.title","maxLength":24},{"path":"stub.labels.for","maxLength":16},{"path":"stub.labels.date","maxLength":16},{"path":"stub.labels.party","maxLength":16},{"path":"stub.labels.occasion","maxLength":16},{"path":"stub.note","maxLength":120},{"path":"stub.backTitle","maxLength":24},{"path":"stub.backNote","maxLength":100},{"path":"notes.0.title","maxLength":32},{"path":"notes.0.text","maxLength":120},{"path":"notes.1.title","maxLength":32},{"path":"notes.1.text","maxLength":120},{"path":"notes.2.title","maxLength":32},{"path":"notes.2.text","maxLength":120},{"path":"cta.text","maxLength":26},{"path":"download.lead","maxLength":140},{"path":"download.email","maxLength":60},{"path":"download.phone","maxLength":24},{"path":"download.note","maxLength":100},{"path":"form.labels.name","maxLength":32,"required":true},{"path":"form.labels.email","maxLength":32,"required":true},{"path":"form.labels.date","maxLength":32,"required":true},{"path":"form.labels.guests","maxLength":32,"required":true},{"path":"form.labels.occasion","maxLength":32,"required":true},{"path":"form.labels.phone","maxLength":32,"required":true},{"path":"form.labels.message","maxLength":32,"required":true},{"path":"form.labels.consent","maxLength":80,"required":true},{"path":"form.hints.date","maxLength":80},{"path":"form.hints.name","maxLength":40},{"path":"form.hints.email","maxLength":40},{"path":"form.hints.message","maxLength":40},{"path":"form.guestsHint","maxLength":24},{"path":"form.guests.0","maxLength":24},{"path":"form.guests.1","maxLength":24},{"path":"form.guests.2","maxLength":24},{"path":"form.guests.3","maxLength":24},{"path":"form.guests.4","maxLength":24},{"path":"form.guests.5","maxLength":24},{"path":"form.guests.6","maxLength":24},{"path":"form.guests.7","maxLength":24},{"path":"form.guests.8","maxLength":24},{"path":"form.guests.9","maxLength":24},{"path":"form.occasionHint","maxLength":24},{"path":"form.occasions.0","maxLength":40},{"path":"form.occasions.1","maxLength":40},{"path":"form.occasions.2","maxLength":40},{"path":"form.occasions.3","maxLength":40},{"path":"form.occasions.4","maxLength":40},{"path":"form.occasions.5","maxLength":40},{"path":"form.consentLinkText","maxLength":24},{"path":"form.requiredNote","maxLength":40},{"path":"form.submit","maxLength":24,"required":true},{"path":"form.sending","maxLength":20},{"path":"form.sent","maxLength":160,"required":true},{"path":"form.failed","maxLength":160,"required":true},{"path":"form.demoNote","maxLength":80}],
  links: [{"path":"cta.link","maxLength":600},{"path":"form.consentLink","maxLength":600},{"path":"download.emailLink","maxLength":600},{"path":"download.phoneLink","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":16}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
