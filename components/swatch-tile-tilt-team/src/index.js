// Swatch tile tilt team
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Our team",
  "heading": "The people you'll see",
  "intro": "Small on purpose: the same faces at every visit, from your first call to your last session.",
  "people": [
    {
      "name": "Maren Okafor",
      "role": "Clinical lead · Physiotherapist",
      "bio": "Fifteen years in sports and spinal rehab. Likes a plan you can follow at home.",
      "link": {
        "text": "Profile",
        "link": "#"
      },
      "photo": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Tomás Reyes",
      "role": "Physiotherapist",
      "bio": "Works with runners, cyclists and anyone whose knee has opinions.",
      "link": {
        "text": "Profile",
        "link": "#"
      },
      "photo": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Priya Lund",
      "role": "Pelvic health physiotherapist",
      "bio": "Pre- and postnatal care, with longer first visits and no rush.",
      "link": {
        "text": "Profile",
        "link": "#"
      },
      "photo": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Ellis Hart",
      "role": "Front desk & bookings",
      "bio": "Answers the phone, moves your appointment and finds you a parking space.",
      "link": {
        "text": "",
        "link": ""
      },
      "photo": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "footnote": "New patients are usually seen within the week.",
  "cta": {
    "text": "Book with our team",
    "link": "#"
  },
  "style": {
    "paper": "#f5f1e8",
    "ink": "#1a1c23",
    "muted": "#555866",
    "line": "#d9d3c6",
    "line2": "#a5a39b",
    "accent": "#2a45c4",
    "sw0": "#2a45c4",
    "sw1": "#ec6a4b",
    "sw2": "#f0b43c",
    "sw3": "#86b39b",
    "sw4": "#b6a2ec",
    "on0": "#f5f1e8",
    "on1": "#1a1c23",
    "on2": "#1a1c23",
    "on3": "#1a1c23",
    "on4": "#1a1c23",
    "base": "#f7f4ee",
    "text": "#1a1c21",
    "subtle": "#5d616b",
    "rule": "#dcd8d0",
    "highlight": "#b4532a",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 18,
    "tone": "natural",
    "marks": true,
    "tilt": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-swatch-tile-tilt-team",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":180},{"path":"people.0.name","maxLength":32,"required":true},{"path":"people.0.role","maxLength":40},{"path":"people.0.bio","maxLength":140},{"path":"people.0.link.text","maxLength":20},{"path":"people.1.name","maxLength":32,"required":true},{"path":"people.1.role","maxLength":40},{"path":"people.1.bio","maxLength":140},{"path":"people.1.link.text","maxLength":20},{"path":"people.2.name","maxLength":32,"required":true},{"path":"people.2.role","maxLength":40},{"path":"people.2.bio","maxLength":140},{"path":"people.2.link.text","maxLength":20},{"path":"people.3.name","maxLength":32,"required":true},{"path":"people.3.role","maxLength":40},{"path":"people.3.bio","maxLength":140},{"path":"people.3.link.text","maxLength":20},{"path":"footnote","maxLength":110},{"path":"cta.text","maxLength":26}],
  links: [{"path":"people.0.link.link","maxLength":600},{"path":"people.1.link.link","maxLength":600},{"path":"people.2.link.link","maxLength":600},{"path":"people.3.link.link","maxLength":600},{"path":"cta.link","maxLength":600}],
  slots: [{"path":"people.0.photo","width":800,"height":1000,"fit":"cover","resize":true},{"path":"people.1.photo","width":800,"height":1000,"fit":"cover","resize":true}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
