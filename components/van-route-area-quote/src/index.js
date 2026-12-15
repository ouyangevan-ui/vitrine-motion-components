// Van route area quote
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Get a quote",
  "heading": "We come to you. Here's where the van goes.",
  "intro": "Family-run plumbers covering the north side, downtown and the east end. Tell us the job and your suburb, and we'll reply with a quote by email.",
  "board": {
    "label": "Where the van goes",
    "onRoute": "On our route",
    "requested": "Quote request in"
  },
  "a11y": {
    "pick": "{name} — fill in your area"
  },
  "zones": [
    {
      "name": "North side"
    },
    {
      "name": "Downtown"
    },
    {
      "name": "East end"
    },
    {
      "name": ""
    }
  ],
  "areas": [
    {
      "name": "Larchmont Rise",
      "note": "",
      "zone": "1"
    },
    {
      "name": "Kettle Hill",
      "note": "Same day",
      "zone": "1"
    },
    {
      "name": "Bramble Heights",
      "note": "",
      "zone": "1"
    },
    {
      "name": "Oldfield",
      "note": "+$30 call-out",
      "zone": "1"
    },
    {
      "name": "Market Quarter",
      "note": "",
      "zone": "2"
    },
    {
      "name": "Riverside",
      "note": "Same day",
      "zone": "2"
    },
    {
      "name": "Canal Row",
      "note": "",
      "zone": "2"
    },
    {
      "name": "Old Town",
      "note": "",
      "zone": "2"
    },
    {
      "name": "Saltmarsh",
      "note": "Weekdays only",
      "zone": "3"
    },
    {
      "name": "Fennick",
      "note": "",
      "zone": "3"
    },
    {
      "name": "Harrow Point",
      "note": "+$30 call-out",
      "zone": "3"
    },
    {
      "name": "Lyle Park",
      "note": "",
      "zone": "3"
    }
  ],
  "emergency": {
    "text": "Burst pipe or no water?",
    "phone": "(555) 014-2290",
    "link": ""
  },
  "hours": {
    "label": "Office hours",
    "text": "Mon–Fri 7 am–5 pm · Sat 8 am–noon"
  },
  "notListed": {
    "text": "Not on the list? Ask us",
    "link": ""
  },
  "download": {
    "lead": "For a quote, call or email with the job and your suburb.",
    "phone": "(555) 014-2290",
    "phoneLink": "",
    "email": "quotes@tidewick.example",
    "emailLink": "",
    "note": "We'll reply with a quote by email."
  },
  "form": {
    "title": "Ask for a quote",
    "lead": "Tell us what's up and where. We'll reply with a quote by email — no call-out fee to ask.",
    "labels": {
      "service": "What do you need?",
      "when": "When?",
      "place": "Postcode or suburb",
      "message": "Tell us about the job",
      "name": "Your name",
      "email": "Email",
      "phone": "Phone",
      "consent": "You may contact me about this quote."
    },
    "hints": {
      "place": "Type it and watch the van.",
      "message": "What's leaking, blocked or broken?"
    },
    "serviceHint": "Choose a service",
    "whenHint": "Choose one",
    "services": {
      "0": "Leaks & dripping taps",
      "1": "Blocked drains",
      "2": "Hot water systems",
      "3": "Toilet repairs",
      "4": "Gas fitting",
      "5": "Bathroom renovation",
      "6": "",
      "7": "",
      "8": "",
      "9": "",
      "10": "",
      "11": "",
      "12": "",
      "13": "",
      "14": "",
      "15": "",
      "16": "",
      "17": "",
      "18": "",
      "19": ""
    },
    "when": {
      "0": "ASAP",
      "1": "This week",
      "2": "This month",
      "3": "No rush"
    },
    "requiredNote": "* Required",
    "submit": "Request a quote",
    "sending": "Sending",
    "sent": "Thanks — your request is in. We'll reply with a quote by email.",
    "failed": "Sorry, that didn't send. Please try again, or give us a call.",
    "demoNote": "Preview — this form does not send."
  },
  "style": {
    "paper": "#eef3f1",
    "board": "#ffffff",
    "card": "#ffffff",
    "field": "#f5f8f7",
    "ink": "#13243b",
    "muted": "#4c5a6b",
    "line": "#d3dcdf",
    "line2": "#7d8b99",
    "zone1": "#1f6fd6",
    "zone2": "#1c9a58",
    "zone3": "#c97a0a",
    "zone4": "#c2416b",
    "van": "#fbfaf6",
    "beacon": "#f4b400",
    "accent": "#15784a",
    "onAccent": "#ffffff",
    "danger": "#c0322b",
    "strip": "#13243b",
    "onStrip": "#f3f6f8",
    "base": "#f7f6f2",
    "text": "#1b1d22",
    "subtle": "#5c6068",
    "rule": "#dcdad3",
    "highlight": "#2f5fd0",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "perRow": 4,
    "density": 1,
    "radius": 12,
    "showPhone": true,
    "showConsent": true,
    "showEmergency": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "textPaths": ["eyebrow", "heading", "intro", "board.label", "board.onRoute", "board.requested", "zones.0.name", "zones.1.name", "zones.2.name", "zones.3.name", "areas.0.name", "areas.0.note", "areas.0.zone", "areas.1.name", "areas.1.note", "areas.1.zone", "areas.2.name", "areas.2.note", "areas.2.zone", "areas.3.name", "areas.3.note", "areas.3.zone", "areas.4.name", "areas.4.note", "areas.4.zone", "areas.5.name", "areas.5.note", "areas.5.zone", "areas.6.name", "areas.6.note", "areas.6.zone", "areas.7.name", "areas.7.note", "areas.7.zone", "areas.8.name", "areas.8.note", "areas.8.zone", "areas.9.name", "areas.9.note", "areas.9.zone", "areas.10.name", "areas.10.note", "areas.10.zone", "areas.11.name", "areas.11.note", "areas.11.zone", "emergency.text", "emergency.phone", "hours.label", "hours.text", "notListed.text", "download.lead", "download.phone", "download.email", "download.note", "form.title", "form.lead", "form.labels.service", "form.labels.when", "form.labels.place", "form.labels.message", "form.labels.name", "form.labels.email", "form.labels.phone", "form.labels.consent", "form.hints.place", "form.hints.message", "form.serviceHint", "form.whenHint", "form.services.0", "form.services.1", "form.services.2", "form.services.3", "form.services.4", "form.services.5", "form.services.6", "form.services.7", "form.services.8", "form.services.9", "form.services.10", "form.services.11", "form.services.12", "form.services.13", "form.services.14", "form.services.15", "form.services.16", "form.services.17", "form.services.18", "form.services.19", "form.when.0", "form.when.1", "form.when.2", "form.when.3", "form.requiredNote", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "a11y.pick"] };

export const { tagName, mount } = defineElement({
  tag: "vt-van-route-area-quote",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":200},{"path":"board.label","maxLength":28},{"path":"board.onRoute","maxLength":22},{"path":"board.requested","maxLength":22},{"path":"zones.0.name","maxLength":24},{"path":"zones.1.name","maxLength":24},{"path":"zones.2.name","maxLength":24},{"path":"zones.3.name","maxLength":24},{"path":"areas.0.name","maxLength":28},{"path":"areas.0.note","maxLength":22},{"path":"areas.0.zone","maxLength":1},{"path":"areas.1.name","maxLength":28},{"path":"areas.1.note","maxLength":22},{"path":"areas.1.zone","maxLength":1},{"path":"areas.2.name","maxLength":28},{"path":"areas.2.note","maxLength":22},{"path":"areas.2.zone","maxLength":1},{"path":"areas.3.name","maxLength":28},{"path":"areas.3.note","maxLength":22},{"path":"areas.3.zone","maxLength":1},{"path":"areas.4.name","maxLength":28},{"path":"areas.4.note","maxLength":22},{"path":"areas.4.zone","maxLength":1},{"path":"areas.5.name","maxLength":28},{"path":"areas.5.note","maxLength":22},{"path":"areas.5.zone","maxLength":1},{"path":"areas.6.name","maxLength":28},{"path":"areas.6.note","maxLength":22},{"path":"areas.6.zone","maxLength":1},{"path":"areas.7.name","maxLength":28},{"path":"areas.7.note","maxLength":22},{"path":"areas.7.zone","maxLength":1},{"path":"areas.8.name","maxLength":28},{"path":"areas.8.note","maxLength":22},{"path":"areas.8.zone","maxLength":1},{"path":"areas.9.name","maxLength":28},{"path":"areas.9.note","maxLength":22},{"path":"areas.9.zone","maxLength":1},{"path":"areas.10.name","maxLength":28},{"path":"areas.10.note","maxLength":22},{"path":"areas.10.zone","maxLength":1},{"path":"areas.11.name","maxLength":28},{"path":"areas.11.note","maxLength":22},{"path":"areas.11.zone","maxLength":1},{"path":"emergency.text","maxLength":48},{"path":"emergency.phone","maxLength":24},{"path":"hours.label","maxLength":20},{"path":"hours.text","maxLength":90},{"path":"notListed.text","maxLength":40},{"path":"download.lead","maxLength":140},{"path":"download.phone","maxLength":24},{"path":"download.email","maxLength":60},{"path":"download.note","maxLength":100},{"path":"form.title","maxLength":40,"required":true},{"path":"form.lead","maxLength":160},{"path":"form.labels.service","maxLength":32,"required":true},{"path":"form.labels.when","maxLength":32,"required":true},{"path":"form.labels.place","maxLength":32,"required":true},{"path":"form.labels.message","maxLength":32,"required":true},{"path":"form.labels.name","maxLength":32,"required":true},{"path":"form.labels.email","maxLength":32,"required":true},{"path":"form.labels.phone","maxLength":32,"required":true},{"path":"form.labels.consent","maxLength":80,"required":true},{"path":"form.hints.place","maxLength":60},{"path":"form.hints.message","maxLength":40},{"path":"form.serviceHint","maxLength":24},{"path":"form.whenHint","maxLength":24},{"path":"form.services.0","maxLength":60},{"path":"form.services.1","maxLength":60},{"path":"form.services.2","maxLength":60},{"path":"form.services.3","maxLength":60},{"path":"form.services.4","maxLength":60},{"path":"form.services.5","maxLength":60},{"path":"form.services.6","maxLength":60},{"path":"form.services.7","maxLength":60},{"path":"form.services.8","maxLength":60},{"path":"form.services.9","maxLength":60},{"path":"form.services.10","maxLength":60},{"path":"form.services.11","maxLength":60},{"path":"form.services.12","maxLength":60},{"path":"form.services.13","maxLength":60},{"path":"form.services.14","maxLength":60},{"path":"form.services.15","maxLength":60},{"path":"form.services.16","maxLength":60},{"path":"form.services.17","maxLength":60},{"path":"form.services.18","maxLength":60},{"path":"form.services.19","maxLength":60},{"path":"form.when.0","maxLength":40},{"path":"form.when.1","maxLength":40},{"path":"form.when.2","maxLength":40},{"path":"form.when.3","maxLength":40},{"path":"form.requiredNote","maxLength":40},{"path":"form.submit","maxLength":24,"required":true},{"path":"form.sending","maxLength":20},{"path":"form.sent","maxLength":160,"required":true},{"path":"form.failed","maxLength":160,"required":true},{"path":"form.demoNote","maxLength":80},{"path":"a11y.pick","maxLength":80}],
  links: [{"path":"emergency.link","maxLength":600},{"path":"notListed.link","maxLength":600},{"path":"download.phoneLink","maxLength":600},{"path":"download.emailLink","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.perRow","type":"range","min":3,"max":5},{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":20}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
