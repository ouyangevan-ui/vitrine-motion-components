// Framed steps accordion pin
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "kicker": "How it works",
  "heading": "Describe it. / Adjust it. / Send it anywhere.",
  "secondary": {
    "label": "Watch the demo",
    "link": "#"
  },
  "primary": {
    "label": "Start free",
    "link": "#"
  },
  "steps": [
    {
      "title": "Describe it",
      "text": "Write what you need in a sentence: a launch post, a shelf card, a menu. Paperkite drafts it with your brand kit.",
      "media": {
        "type": "image",
        "src": "media/scent00.webp",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "title": "Adjust it",
      "text": "Swap the headline, move the logo, change a colour. Every layer stays editable, no design skills needed.",
      "media": {
        "type": "image",
        "src": "media/scent10.webp",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "title": "Send it anywhere",
      "text": "Resize for every channel in one click, then export or send it straight to review.",
      "media": {
        "type": "image",
        "src": "media/scent20.webp",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "style": {
    "ground": "#050506",
    "light": "#f3f3f1",
    "panel": "#141416",
    "accent": "#ff6a1a",
    "ink": "#111111"
  },
  "motion": {
    "perStep": 0.8,
    "glideMs": 80
  },
  "font": {
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-framed-steps-accordion-pin",
  defaults,
  fields: [{"path":"kicker","maxLength":20},{"path":"heading","maxLength":60,"required":true},{"path":"secondary.label","maxLength":18},{"path":"primary.label","maxLength":18},{"path":"steps.0.title","maxLength":24,"required":true},{"path":"steps.0.text","maxLength":160},{"path":"steps.1.title","maxLength":24,"required":true},{"path":"steps.1.text","maxLength":160},{"path":"steps.2.title","maxLength":24,"required":true},{"path":"steps.2.text","maxLength":160}],
  links: [{"path":"secondary.link","maxLength":300},{"path":"primary.link","maxLength":300}],
  slots: [{"path":"steps.0.media","width":1600,"height":1000,"fit":"cover","resize":false},{"path":"steps.1.media","width":1600,"height":1000,"fit":"cover","resize":false},{"path":"steps.2.media","width":1600,"height":1000,"fit":"cover","resize":false}],
  motions: [{"path":"motion.perStep","type":"range","min":0.6,"max":1},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
