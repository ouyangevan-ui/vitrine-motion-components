// Lit nights stay request
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Stay with us",
  "heading": "Ask about your nights",
  "intro": "Tell us when you'd like to come and how many of you. This is a request, not a booking — we check the rooms and confirm by email within a day.",
  "strip": {
    "empty": "Choose your dates",
    "nightOne": "night",
    "nightMany": "nights",
    "guestOne": "guest",
    "guestMany": "guests",
    "inLabel": "in",
    "outLabel": "out",
    "sentTag": "Requested"
  },
  "download": {
    "lead": "To stay, write or call with your dates and how many of you.",
    "email": "stay@ottervale.example",
    "emailLink": "",
    "phone": "(902) 555-0136",
    "phoneLink": "",
    "note": "We reply within a day."
  },
  "form": {
    "labels": {
      "checkin": "Check-in",
      "checkout": "Check-out",
      "guests": "Guests",
      "name": "Name",
      "email": "Email",
      "phone": "Phone",
      "room": "Room",
      "message": "Anything we should know?"
    },
    "hints": {
      "checkin": "Arrivals from 3 pm",
      "checkout": "Departures by 11 am",
      "guests": "Up to 12 across all rooms",
      "name": "",
      "email": "name@example.com",
      "message": "A late arrival, a dog, a cot for the baby…"
    },
    "roomHint": "No preference",
    "rooms": {
      "0": "The Loft",
      "1": "Garden Room",
      "2": "Harbour Room",
      "3": "Two connecting rooms",
      "4": "",
      "5": ""
    },
    "requiredNote": "* Required",
    "submit": "Send stay request",
    "sending": "Sending",
    "sent": "Thank you — your request is with us. We'll check the rooms and confirm by email within a day.",
    "failed": "Sorry, that didn't go through. Please try again, or call us on (902) 555-0136.",
    "demoNote": "Preview — this form does not send."
  },
  "style": {
    "ground": "#1c2431",
    "surface": "#243042",
    "field": "#2b384c",
    "fieldFocus": "#33425a",
    "ink": "#f3ecdf",
    "muted": "#b4ad9f",
    "line": "#34404f",
    "line2": "#7c8698",
    "lamp": "#f2c46d",
    "lampHalo": "#5a4a2c",
    "lampDim": "#b38a45",
    "moon": "#f3ecdf",
    "accent": "#e9b45a",
    "onAccent": "#1c2431",
    "danger": "#ff8f7a",
    "base": "#f6f3ee",
    "text": "#1f1c1a",
    "subtle": "#5f5853",
    "rule": "#ddd5cc",
    "highlight": "#9a4a2a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 6,
    "showPhone": true,
    "askRoom": false
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = { "textPaths": ["eyebrow", "heading", "intro", "strip.empty", "strip.nightOne", "strip.nightMany", "strip.guestOne", "strip.guestMany", "strip.inLabel", "strip.outLabel", "strip.sentTag", "form.labels.checkin", "form.labels.checkout", "form.labels.guests", "form.labels.name", "form.labels.email", "form.labels.phone", "form.labels.room", "form.labels.message", "form.hints.checkin", "form.hints.checkout", "form.hints.guests", "form.hints.name", "form.hints.email", "form.hints.message", "form.roomHint", "form.rooms.0", "form.rooms.1", "form.rooms.2", "form.rooms.3", "form.rooms.4", "form.rooms.5", "form.requiredNote", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "download.lead", "download.email", "download.phone", "download.note"] };

export const { tagName, mount } = defineElement({
  tag: "vt-lit-nights-stay-request",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":220},{"path":"strip.empty","maxLength":32},{"path":"strip.nightOne","maxLength":12},{"path":"strip.nightMany","maxLength":12},{"path":"strip.guestOne","maxLength":12},{"path":"strip.guestMany","maxLength":12},{"path":"strip.inLabel","maxLength":8},{"path":"strip.outLabel","maxLength":8},{"path":"strip.sentTag","maxLength":16},{"path":"form.labels.checkin","maxLength":32,"required":true},{"path":"form.labels.checkout","maxLength":32,"required":true},{"path":"form.labels.guests","maxLength":32,"required":true},{"path":"form.labels.name","maxLength":32,"required":true},{"path":"form.labels.email","maxLength":32,"required":true},{"path":"form.labels.phone","maxLength":32,"required":true},{"path":"form.labels.room","maxLength":32,"required":true},{"path":"form.labels.message","maxLength":32,"required":true},{"path":"form.hints.checkin","maxLength":50},{"path":"form.hints.checkout","maxLength":50},{"path":"form.hints.guests","maxLength":50},{"path":"form.hints.name","maxLength":40},{"path":"form.hints.email","maxLength":40},{"path":"form.hints.message","maxLength":60},{"path":"form.roomHint","maxLength":24},{"path":"form.rooms.0","maxLength":40},{"path":"form.rooms.1","maxLength":40},{"path":"form.rooms.2","maxLength":40},{"path":"form.rooms.3","maxLength":40},{"path":"form.rooms.4","maxLength":40},{"path":"form.rooms.5","maxLength":40},{"path":"form.requiredNote","maxLength":40},{"path":"form.submit","maxLength":24,"required":true},{"path":"form.sending","maxLength":20},{"path":"form.sent","maxLength":160,"required":true},{"path":"form.failed","maxLength":160,"required":true},{"path":"form.demoNote","maxLength":80},{"path":"download.lead","maxLength":140},{"path":"download.email","maxLength":60},{"path":"download.phone","maxLength":24},{"path":"download.note","maxLength":100}],
  links: [{"path":"download.emailLink","maxLength":600},{"path":"download.phoneLink","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":16}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
