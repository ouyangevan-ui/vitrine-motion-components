// Sliding thread FAQ accordion
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Good to know",
  "heading": "Before you arrive",
  "intro": "Short answers to what guests ask us most. For anything else, the front desk is awake all night.",
  "contact": {
    "text": "Still have a question?",
    "note": "We usually reply within the hour.",
    "cta": {
      "text": "Write to the front desk",
      "link": "#"
    }
  },
  "items": [
    {
      "q": "What time are check-in and check-out?",
      "a": "Rooms are ready from 3 pm and check-out is at 11 am. If your room is free earlier, we will text you the moment it is ready."
    },
    {
      "q": "Can you hold my bags?",
      "a": "Yes. Leave them with us before check-in or after check-out, for as long as you need on the day."
    },
    {
      "q": "Do you welcome dogs?",
      "a": "Dogs under 20 kg are welcome in our garden rooms. We add a bed and a bowl, and a one-time cleaning fee of $40."
    },
    {
      "q": "Is there parking nearby?",
      "a": "We have no lot of our own, but the public garage two minutes away gives our guests a lower day rate. Ask the desk for a voucher."
    },
    {
      "q": "Is breakfast included?",
      "a": "Most rates include breakfast in the café from 7 to 10:30 am. Your confirmation email shows which rate you booked."
    },
    {
      "q": "How do I change or cancel a booking?",
      "a": "Most bookings can be changed or cancelled at no cost up to 48 hours before arrival. Reply to your confirmation email and we will take care of it."
    }
  ],
  "style": {
    "paper": "#f6f1e8",
    "ink": "#23283b",
    "muted": "#5c6072",
    "line": "#d9d2c5",
    "line2": "#b9b1a2",
    "accent": "#b0502a",
    "surface": "#ede6d8",
    "base": "#faf8f4",
    "text": "#1a1c21",
    "subtle": "#5d616b",
    "rule": "#dcd8d0",
    "highlight": "#2c6e8a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 16,
    "mirror": false,
    "single": true,
    "openFirst": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-sliding-thread-faq-accordion",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":160},{"path":"contact.text","maxLength":40},{"path":"contact.note","maxLength":90},{"path":"contact.cta.text","maxLength":26},{"path":"items.0.q","maxLength":110},{"path":"items.0.a","maxLength":480,"required":true},{"path":"items.1.q","maxLength":110},{"path":"items.1.a","maxLength":480,"required":true},{"path":"items.2.q","maxLength":110},{"path":"items.2.a","maxLength":480,"required":true},{"path":"items.3.q","maxLength":110},{"path":"items.3.a","maxLength":480,"required":true},{"path":"items.4.q","maxLength":110},{"path":"items.4.a","maxLength":480,"required":true},{"path":"items.5.q","maxLength":110},{"path":"items.5.a","maxLength":480,"required":true}],
  links: [{"path":"contact.cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
