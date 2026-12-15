// Unveil ledger case study
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Office fit-out",
  "title": "Canal Works",
  "summary": "An open-plan studio of forty people got four quiet booths, a café corner and fewer meetings in the corridor.",
  "hero": {
    "image": {
      "type": "image",
      "src": "media/space3.webp",
      "alt": "",
      "fitMode": "source",
      "focalX": 50,
      "focalY": 50
    },
    "caption": "Duo booth by the east windows"
  },
  "facts": [
    {
      "label": "Client",
      "value": "Canal Works studio",
      "link": ""
    },
    {
      "label": "Location",
      "value": "Bristol, UK",
      "link": ""
    },
    {
      "label": "Year",
      "value": "2025",
      "link": ""
    },
    {
      "label": "Scope",
      "value": "Four booths, café corner, lighting",
      "link": ""
    },
    {
      "label": "Partner",
      "value": "Fern Street Studio",
      "link": "#"
    }
  ],
  "introLabel": "Overview",
  "lead": "We kept the open floor the team liked and added small rooms for the calls that kept spilling into the kitchen.",
  "body": "The brief was simple: somewhere to take a call, somewhere to think for an hour, and nothing that felt like a cubicle. We measured the noise for a week, found the loud corners and placed the booths where people already went to talk.",
  "chapters": [
    {
      "heading": "Finding the loud corners",
      "body": "A week of quiet measuring showed the noise gathered by the café and the stairs. The duo booth went next to the café so calls could start there and move inside.",
      "caption": "Duo booth beside the café tables",
      "image": {
        "type": "image",
        "src": "media/room1.webp",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "heading": "Felt, glass and a soft door",
      "body": "Ribbed felt lines every wall, the front is clear glass so nobody feels hidden, and the door closes on a slow hinge.",
      "caption": "Door and felt lining, close up",
      "image": {
        "type": "image",
        "src": "media/edge.webp",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "heading": "Up in an afternoon",
      "body": "Each booth arrived flat and went up in a few hours, without drilling the floor, so it can move when the team does.",
      "caption": "Single booth in white and oat",
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "next": {
    "label": "Next project",
    "name": "Harbour Library",
    "link": "#",
    "cta": {
      "text": "View project"
    },
    "image": {
      "type": "image",
      "src": "media/booth3.webp",
      "alt": "",
      "fitMode": "source",
      "focalX": 50,
      "focalY": 50
    }
  },
  "all": {
    "text": "All projects",
    "link": "#"
  },
  "style": {
    "paper": "#f7f5f0",
    "ink": "#1c2330",
    "muted": "#565e6c",
    "line": "#dedad1",
    "line2": "#b5b0a4",
    "accent": "#2a55b8",
    "band": "#ea6a3c",
    "bandHover": "#d06038",
    "onBand": "#11151d",
    "ph": "#ebe6dc",
    "phShape": "#a9bde9",
    "phShape2": "#f3b496",
    "phLine": "#6d7484",
    "base": "#f4f3ef",
    "text": "#191c22",
    "subtle": "#5b606a",
    "rule": "#d9d7d0",
    "highlight": "#2f6b55",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 6,
    "layout": "alternate",
    "rulers": true,
    "next": true,
    "nextThumb": true,
    "headingLevel": "h1"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-unveil-ledger-case-study",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"title","maxLength":60,"required":true},{"path":"summary","maxLength":200},{"path":"hero.caption","maxLength":60},{"path":"facts.0.label","maxLength":18,"required":true},{"path":"facts.0.value","maxLength":60,"required":true},{"path":"facts.1.label","maxLength":18,"required":true},{"path":"facts.1.value","maxLength":60,"required":true},{"path":"facts.2.label","maxLength":18,"required":true},{"path":"facts.2.value","maxLength":60,"required":true},{"path":"facts.3.label","maxLength":18,"required":true},{"path":"facts.3.value","maxLength":60,"required":true},{"path":"facts.4.label","maxLength":18,"required":true},{"path":"facts.4.value","maxLength":60,"required":true},{"path":"introLabel","maxLength":20},{"path":"lead","maxLength":260,"required":true},{"path":"body","maxLength":620},{"path":"chapters.0.heading","maxLength":48,"required":true},{"path":"chapters.0.body","maxLength":520,"required":true},{"path":"chapters.0.caption","maxLength":60},{"path":"chapters.1.heading","maxLength":48,"required":true},{"path":"chapters.1.body","maxLength":520,"required":true},{"path":"chapters.1.caption","maxLength":60},{"path":"chapters.2.heading","maxLength":48,"required":true},{"path":"chapters.2.body","maxLength":520,"required":true},{"path":"chapters.2.caption","maxLength":60},{"path":"next.label","maxLength":20},{"path":"next.name","maxLength":48,"required":true},{"path":"next.cta.text","maxLength":22},{"path":"all.text","maxLength":22}],
  links: [{"path":"facts.0.link","maxLength":600},{"path":"facts.1.link","maxLength":600},{"path":"facts.2.link","maxLength":600},{"path":"facts.3.link","maxLength":600},{"path":"facts.4.link","maxLength":600},{"path":"next.link","maxLength":600},{"path":"all.link","maxLength":600}],
  slots: [{"path":"hero.image","width":1600,"height":900,"fit":"cover","resize":true},{"path":"chapters.0.image","width":1200,"height":900,"fit":"cover","resize":true},{"path":"chapters.1.image","width":1200,"height":900,"fit":"cover","resize":true},{"path":"next.image","width":800,"height":600,"fit":"cover","resize":true}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":28}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
