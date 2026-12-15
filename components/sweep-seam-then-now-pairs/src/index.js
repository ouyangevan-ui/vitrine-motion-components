// Sweep seam then now pairs
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Before & after",
  "heading": "Same rooms, better days",
  "intro": "Scroll slowly. Each project starts the way we found it and ends the way we left it.",
  "beforeLabel": "Before",
  "afterLabel": "After",
  "seamLabel": "Work in progress",
  "peekLabel": "Hold to see before",
  "cta": {
    "text": "See more projects",
    "link": "#"
  },
  "a11y": {
    "labelsLine": "{before} to {after}",
    "pairOf": "Project {n} of {total}",
    "peekHint": "Shows the before picture while pressed"
  },
  "pairs": [
    {
      "title": "Front room, repainted and relit",
      "place": "Sample project · Living room",
      "beforeNote": "Scuffed walls, one ceiling bulb and a window nobody opened.",
      "afterNote": "Warm white walls, two lamps and a window seat that gets used.",
      "before": {
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      "after": {
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      }
    },
    {
      "title": "Front door and porch",
      "place": "Sample project · Entrance",
      "beforeNote": "Peeling paint, a loose step and a light that flickered.",
      "afterNote": "A deep green door, a solid step and a warm lamp by the frame.",
      "before": {
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      "after": {
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      }
    }
  ],
  "style": {
    "paper": "#ece5d8",
    "ink": "#1d1b18",
    "muted": "#5c554b",
    "line": "#c6bcac",
    "accent": "#a9431f",
    "tint": "#ddd2c0",
    "art1": "#b9ae9c",
    "art2": "#9c8f7b",
    "art3": "#e8c9a2",
    "art4": "#bcd3d0",
    "art5": "#6e8b5e",
    "art6": "#2f4a3f",
    "base": "#f6f3ee",
    "text": "#1d1f24",
    "subtle": "#5b5f69",
    "rule": "#dedad2",
    "highlight": "#b04a2f",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "direction": "right",
    "mirror": false,
    "density": 1,
    "radius": 6,
    "scene": "home",
    "agePhoto": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-sweep-seam-then-now-pairs",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":150},{"path":"beforeLabel","maxLength":10,"required":true},{"path":"afterLabel","maxLength":10,"required":true},{"path":"seamLabel","maxLength":22},{"path":"peekLabel","maxLength":24},{"path":"cta.text","maxLength":26},{"path":"a11y.labelsLine","maxLength":40},{"path":"a11y.pairOf","maxLength":40},{"path":"a11y.peekHint","maxLength":60},{"path":"pairs.0.title","maxLength":44,"required":true},{"path":"pairs.0.place","maxLength":32},{"path":"pairs.0.beforeNote","maxLength":110},{"path":"pairs.0.afterNote","maxLength":110},{"path":"pairs.1.title","maxLength":44,"required":true},{"path":"pairs.1.place","maxLength":32},{"path":"pairs.1.beforeNote","maxLength":110},{"path":"pairs.1.afterNote","maxLength":110}],
  links: [{"path":"cta.link","maxLength":300}],
  slots: [{"path":"pairs.0.before.media","width":600,"height":500,"fit":"cover","resize":false},{"path":"pairs.0.after.media","width":600,"height":500,"fit":"cover","resize":false},{"path":"pairs.1.before.media","width":600,"height":500,"fit":"cover","resize":false},{"path":"pairs.1.after.media","width":600,"height":500,"fit":"cover","resize":false}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
