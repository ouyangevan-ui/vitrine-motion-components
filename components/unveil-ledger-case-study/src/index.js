// Unveil ledger case study
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Residential renovation",
  "title": "The Larch House",
  "summary": "A tired 1930s terrace opened up into one bright kitchen, a garden room and a staircase built to last another century.",
  "hero": {
    "image": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20352%20468%2C%20672%20522%2C%20960%20576%20S%201408%20486.00000000000006%2C%201600%20540%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20480%20630%2C%20960%20810%2C%201600%20684%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20800%20900%20C%20832%20828%2C%20927.9999999999999%20774%2C%20992%20738%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "alt": "",
      "fitMode": "source",
      "focalX": 50,
      "focalY": 50
    },
    "caption": "Garden room, east side"
  },
  "facts": [
    {
      "label": "Client",
      "value": "Private homeowners",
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
      "value": "Full renovation, joinery, garden room",
      "link": ""
    },
    {
      "label": "Partner",
      "value": "Fern Street Studio",
      "link": "#"
    }
  ],
  "introLabel": "Overview",
  "lead": "We kept the brick, the bay window and the original stair line, and rebuilt almost everything else around them.",
  "body": "The brief was simple: more light, one big room for cooking and eating, and storage that does not look like storage. Over fourteen weeks we took the back of the house down to its frame, added a timber garden room and built every cupboard in our own workshop.",
  "chapters": [
    {
      "heading": "Opening up the ground floor",
      "body": "Two small rooms and a dark corridor became one long space. A steel beam carries the house above, hidden behind an oak lining that runs the full length of the ceiling.",
      "caption": "Kitchen, looking towards the garden",
      "image": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "heading": "A garden room in larch",
      "body": "The new room sits on a low brick plinth and is clad in untreated larch that will weather to silver. Wide doors fold back, so kitchen and garden read as one floor.",
      "caption": "Larch cladding, week ten",
      "image": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "heading": "Joinery from our workshop",
      "body": "Every cupboard, shelf and the new stair balustrade was cut and finished in our workshop, then fitted on site in four days.",
      "caption": "Stair balustrade in oiled ash",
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
    "name": "Orchard Lane Kitchen",
    "link": "#",
    "cta": {
      "text": "View project"
    },
    "image": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22600%22%20viewBox%3D%220%200%20800%20600%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22320%22%20cy%3D%22216%22%20r%3D%2296%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20396%20C%20176%20312%2C%20336%20348%2C%20480%20384%20S%20704%20324%2C%20800%20360%20L%20800%20600%20L%200%20600%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20480%20C%20240%20420%2C%20480%20540%2C%20800%20456%20L%20800%20600%20L%200%20600%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20400%20600%20C%20416%20552%2C%20463.99999999999994%20516%2C%20496%20491.99999999999994%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2215%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
