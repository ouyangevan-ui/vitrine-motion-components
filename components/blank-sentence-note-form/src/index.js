// Blank sentence note form
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Say hello",
  "intro": "Weddings, weekly vases, a single perfect stem — we read every note ourselves.",
  "sentence": {
    "a": "Hi, I’m",
    "b": "and I’d love to talk about",
    "c": ", ideally around",
    "d": ". You can reach me at",
    "e": ".",
    "ps": "P.S."
  },
  "captions": {
    "name": "your name",
    "topic": "what it’s about",
    "when": "roughly when",
    "email": "your email",
    "note": "anything else — optional"
  },
  "hints": {
    "name": "first name is fine",
    "topic": "wedding flowers",
    "when": "mid-June",
    "email": "you@example.com",
    "note": "colours, budget, a photo link…"
  },
  "form": {
    "submit": "Send it",
    "sending": "Sending",
    "sent": "Got it — we’ll write back within a day.",
    "failed": "Hmm, that didn’t send. Mind trying again?",
    "demoNote": "Preview only — notes aren’t sent from here."
  },
  "receipt": {
    "thanks": "Thanks, {name}.",
    "again": "Write another note"
  },
  "postmark": "RECEIVED",
  "stamp": {
    "value": "1",
    "image": {
      "type": "image",
      "src": "",
      "alt": "",
      "fitMode": "source",
      "focalX": 50,
      "focalY": 50
    }
  },
  "alt": {
    "or": "Or",
    "a": "write to",
    "email": "hello@juniperlane.example",
    "emailLink": "",
    "b": "or call",
    "phone": "(503) 555-0117",
    "phoneLink": "",
    "end": "."
  },
  "style": {
    "paper": "#f6efe4",
    "ink": "#2b1d16",
    "muted": "#6b5a4e",
    "rule": "#8f7f70",
    "accent": "#3b47c4",
    "accent2": "#e8833a",
    "tint": "#e3ddea",
    "surface": "#fffaf2",
    "danger": "#b3261e",
    "base": "#f4f1ea",
    "text": "#1e1c19",
    "subtle": "#5d5850",
    "highlight": "#2e6b55"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "size": 1,
    "stamp": true,
    "plane": true,
    "showWhen": true,
    "showNote": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "textPaths": ["eyebrow", "intro", "sentence.a", "sentence.b", "sentence.c", "sentence.d", "sentence.e", "sentence.ps", "captions.name", "captions.topic", "captions.when", "captions.email", "captions.note", "hints.name", "hints.topic", "hints.when", "hints.email", "hints.note", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "receipt.thanks", "receipt.again", "postmark", "stamp.value", "alt.or", "alt.a", "alt.email", "alt.b", "alt.phone", "alt.end"] };

export const { tagName, mount } = defineElement({
  tag: "vt-blank-sentence-note-form",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"intro","maxLength":160},{"path":"sentence.a","maxLength":48,"required":true},{"path":"sentence.b","maxLength":48,"required":true},{"path":"sentence.c","maxLength":48},{"path":"sentence.d","maxLength":48,"required":true},{"path":"sentence.e","maxLength":8},{"path":"sentence.ps","maxLength":8},{"path":"captions.name","maxLength":28,"required":true},{"path":"captions.topic","maxLength":28,"required":true},{"path":"captions.when","maxLength":28,"required":true},{"path":"captions.email","maxLength":28,"required":true},{"path":"captions.note","maxLength":28,"required":true},{"path":"hints.name","maxLength":40},{"path":"hints.topic","maxLength":40},{"path":"hints.when","maxLength":40},{"path":"hints.email","maxLength":40},{"path":"hints.note","maxLength":40},{"path":"form.submit","maxLength":20,"required":true},{"path":"form.sending","maxLength":20},{"path":"form.sent","maxLength":140,"required":true},{"path":"form.failed","maxLength":140,"required":true},{"path":"form.demoNote","maxLength":80},{"path":"receipt.thanks","maxLength":40},{"path":"receipt.again","maxLength":28},{"path":"postmark","maxLength":12},{"path":"stamp.value","maxLength":4},{"path":"alt.or","maxLength":20},{"path":"alt.a","maxLength":20},{"path":"alt.email","maxLength":60},{"path":"alt.b","maxLength":20},{"path":"alt.phone","maxLength":24},{"path":"alt.end","maxLength":4}],
  links: [{"path":"alt.emailLink","maxLength":600},{"path":"alt.phoneLink","maxLength":600}],
  slots: [{"path":"stamp.image","width":400,"height":500,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.size","type":"range","min":0.8,"max":1.2}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
