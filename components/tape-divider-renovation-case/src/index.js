// Tape divider renovation case
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Kitchen & bathroom · Larchfield Road",
  "heading": "A dark 1990s kitchen, opened up to the garden",
  "summary": "The owners loved the house but cooked with their backs to the garden. We kept the walls where they were, moved the sink to the window and rebuilt the upstairs bath while we were at it.",
  "ticketLabel": "Job card",
  "stats": [
    {
      "label": "On site",
      "value": "11 weeks"
    },
    {
      "label": "Floor area",
      "value": "38 m²"
    },
    {
      "label": "Budget",
      "value": "$60–75k"
    },
    {
      "label": "Finished",
      "value": "2026"
    }
  ],
  "pairsLabel": "Rooms",
  "pairs": [
    {
      "name": "Kitchen",
      "caption": "Same footprint. The sink moved two metres to the window and the peninsula came out.",
      "before": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "after": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Upstairs bath",
      "caption": "The bath came out from under the eaves and the floor was levelled before anything else went in.",
      "before": {
        "type": "image",
        "src": "",
        "alt": ""
      },
      "after": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "beforeLabel": "Before",
  "afterLabel": "After",
  "hint": "Drag the tape to compare",
  "challenge": {
    "title": "What wasn't working",
    "text": "Oak cabinets ran the length of the back wall, the only window sat behind the fridge, and a peninsula cut the room in half. Upstairs, the bath had been leaking into the ceiling below for years."
  },
  "solution": {
    "title": "What we changed",
    "text": "We took out the peninsula, swapped the fridge and the sink, and widened the window into a low glazed door. Upstairs we stripped the room back to the joists, re-laid the floor and fitted a freestanding bath."
  },
  "stepsTitle": "How it went",
  "steps": [
    {
      "when": "Week 1",
      "title": "Survey and strip-out",
      "text": "We measured everything twice, then took the old kitchen out in a day and a half."
    },
    {
      "when": "Weeks 2–4",
      "title": "Walls, wiring, the new opening",
      "text": "A steel went in over the widened window, with new circuits for the island and the lights."
    },
    {
      "when": "Weeks 5–8",
      "title": "Joinery and tiling",
      "text": "Cabinets made in our workshop and painted on site; handmade green tiles behind the range."
    },
    {
      "when": "Weeks 9–11",
      "title": "Bathroom and handover",
      "text": "Bath plumbed, floor oiled, and a slow walk round with the owners before we gave back the keys."
    }
  ],
  "materialsTitle": "What went in",
  "materials": [
    {
      "name": "Painted tulipwood",
      "use": "Kitchen cabinets",
      "kind": "wood",
      "link": "#"
    },
    {
      "name": "Handmade green tile",
      "use": "Splashback & bath wall",
      "kind": "tile",
      "link": "#"
    },
    {
      "name": "Honed limestone",
      "use": "Worktops",
      "kind": "stone",
      "link": "#"
    },
    {
      "name": "Unlacquered brass",
      "use": "Taps & handles",
      "kind": "metal",
      "link": "#"
    },
    {
      "name": "Lime plaster",
      "use": "Walls",
      "kind": "paint",
      "link": "#"
    },
    {
      "name": "Reclaimed oak boards",
      "use": "Bathroom floor",
      "kind": "wood",
      "link": "#"
    }
  ],
  "quote": {
    "text": "We'd lived with that kitchen for twelve years. Now it's the room everyone ends up in.",
    "name": "Ruth & Daniel",
    "detail": "Larchfield Road"
  },
  "nextLabel": "Next project",
  "next": {
    "name": "The Mill Lane garden room",
    "meta": "Extension · 9 weeks",
    "link": "#",
    "media": {
      "type": "image",
      "src": "",
      "alt": ""
    }
  },
  "cta": {
    "text": "Start your project",
    "link": "#"
  },
  "style": {
    "paper": "#f4efe5",
    "ink": "#23201b",
    "muted": "#5d554a",
    "line": "#dcd2c0",
    "line2": "#b3a68f",
    "panel": "#e9dfcb",
    "stage": "#e2d9c8",
    "tape": "#e8bd34",
    "tapeInk": "#2a2416",
    "case": "#2b2a27",
    "onCase": "#f4efe5",
    "accent": "#6f4e1b",
    "onAccent": "#fbf6ec",
    "pin": "#b4432f",
    "deep": "#26332b",
    "onDeep": "#efe8d8",
    "draw1": "#c9a86a",
    "draw2": "#3f6b4f",
    "draw3": "#d6cdbb",
    "draw4": "#b88a3e",
    "draw5": "#9a6a45",
    "draw6": "#e9e4d8",
    "base": "#f6f3ee",
    "text": "#1d1b18",
    "subtle": "#5b5650",
    "rule": "#dad4ca",
    "highlight": "#6f4e1b",
    "surface": "#ece6dc"
  },
  "motion": {
    "palette": "brand",
    "ratio": "16:9",
    "aged": true,
    "start": 50,
    "density": 1,
    "radius": 4
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  },
  "a11y": {
    "value": "{before}% before, {after}% after"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-tape-divider-renovation-case",
  defaults,
  fields: [{"path":"eyebrow","maxLength":48},{"path":"heading","maxLength":72,"required":true},{"path":"summary","maxLength":240},{"path":"ticketLabel","maxLength":20},{"path":"stats.0.label","maxLength":18},{"path":"stats.0.value","maxLength":14},{"path":"stats.1.label","maxLength":18},{"path":"stats.1.value","maxLength":14},{"path":"stats.2.label","maxLength":18},{"path":"stats.2.value","maxLength":14},{"path":"stats.3.label","maxLength":18},{"path":"stats.3.value","maxLength":14},{"path":"pairsLabel","maxLength":16},{"path":"pairs.0.name","maxLength":18,"required":true},{"path":"pairs.0.caption","maxLength":140},{"path":"pairs.1.name","maxLength":18,"required":true},{"path":"pairs.1.caption","maxLength":140},{"path":"beforeLabel","maxLength":12},{"path":"afterLabel","maxLength":12},{"path":"hint","maxLength":36},{"path":"challenge.title","maxLength":28},{"path":"challenge.text","maxLength":320},{"path":"solution.title","maxLength":28},{"path":"solution.text","maxLength":320},{"path":"stepsTitle","maxLength":40},{"path":"steps.0.when","maxLength":16},{"path":"steps.0.title","maxLength":40,"required":true},{"path":"steps.0.text","maxLength":180},{"path":"steps.1.when","maxLength":16},{"path":"steps.1.title","maxLength":40,"required":true},{"path":"steps.1.text","maxLength":180},{"path":"steps.2.when","maxLength":16},{"path":"steps.2.title","maxLength":40,"required":true},{"path":"steps.2.text","maxLength":180},{"path":"steps.3.when","maxLength":16},{"path":"steps.3.title","maxLength":40,"required":true},{"path":"steps.3.text","maxLength":180},{"path":"materialsTitle","maxLength":40},{"path":"materials.0.name","maxLength":32,"required":true},{"path":"materials.0.use","maxLength":28},{"path":"materials.0.kind","maxLength":12},{"path":"materials.1.name","maxLength":32,"required":true},{"path":"materials.1.use","maxLength":28},{"path":"materials.1.kind","maxLength":12},{"path":"materials.2.name","maxLength":32,"required":true},{"path":"materials.2.use","maxLength":28},{"path":"materials.2.kind","maxLength":12},{"path":"materials.3.name","maxLength":32,"required":true},{"path":"materials.3.use","maxLength":28},{"path":"materials.3.kind","maxLength":12},{"path":"materials.4.name","maxLength":32,"required":true},{"path":"materials.4.use","maxLength":28},{"path":"materials.4.kind","maxLength":12},{"path":"materials.5.name","maxLength":32,"required":true},{"path":"materials.5.use","maxLength":28},{"path":"materials.5.kind","maxLength":12},{"path":"quote.text","maxLength":220},{"path":"quote.name","maxLength":40},{"path":"quote.detail","maxLength":48},{"path":"nextLabel","maxLength":20},{"path":"next.name","maxLength":48},{"path":"next.meta","maxLength":48},{"path":"cta.text","maxLength":26},{"path":"a11y.value","maxLength":48}],
  links: [{"path":"next.link","maxLength":300},{"path":"cta.link","maxLength":300},{"path":"materials.0.link","maxLength":300},{"path":"materials.1.link","maxLength":300},{"path":"materials.2.link","maxLength":300},{"path":"materials.3.link","maxLength":300},{"path":"materials.4.link","maxLength":300},{"path":"materials.5.link","maxLength":300}],
  slots: [{"path":"pairs.0.before","width":2400,"height":1350,"fit":"cover","resize":false},{"path":"pairs.0.after","width":2400,"height":1350,"fit":"cover","resize":false},{"path":"pairs.1.before","width":2400,"height":1350,"fit":"cover","resize":false},{"path":"pairs.1.after","width":2400,"height":1350,"fit":"cover","resize":false},{"path":"next.media","width":1200,"height":800,"fit":"cover","resize":false}],
  motions: [{"path":"motion.start","type":"range","min":10,"max":90},{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":16}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
