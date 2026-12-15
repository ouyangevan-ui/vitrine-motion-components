// Labelled works turnover viewer
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Works",
  "countLabel": "pieces",
  "heading": "Made *slowly*, in small numbers",
  "intro": "Paintings, pots and furniture from Lantern Yard Studio. Every piece is one of a kind — tap one to see it closer.",
  "works": [
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "name": "Tidewater Jar",
      "details": "Stoneware, ash glaze · 32 × 24 cm",
      "price": "£420",
      "note": "Wood-ash glaze pooled thick at the shoulder, thin at the foot.",
      "link": {
        "text": "Enquire",
        "link": "#"
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "name": "Field in October",
      "details": "Oil on linen · 60 × 80 cm",
      "price": "",
      "note": "Painted over a week of low light, from the lane behind the studio.",
      "link": {
        "text": "Enquire",
        "link": "#"
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "name": "Moon Jar No. 3",
      "details": "Porcelain · 38 × 36 cm",
      "price": "£1,150",
      "note": "Thrown in two halves and joined, so no two are quite round.",
      "link": {
        "text": "Enquire",
        "link": "#"
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "name": "Low Stool",
      "details": "Ash, woven paper cord · 45 × 38 × 38 cm",
      "price": "£560",
      "note": "Made to order in about six weeks; the seat softens with use.",
      "link": {
        "text": "Order one",
        "link": "#"
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "name": "Saltings",
      "details": "Linen and wool, handwoven · 120 × 70 cm",
      "price": "£780",
      "note": "Woven on a floor loom in the colours of the marsh in winter.",
      "link": {
        "text": "Enquire",
        "link": "#"
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "name": "Arch Study II",
      "details": "Linocut, edition of 20 · 40 × 30 cm",
      "price": "£140",
      "note": "Printed by hand on Japanese paper, signed and numbered.",
      "link": {
        "text": "Buy a print",
        "link": "#"
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "name": "Nesting Bowls",
      "details": "Stoneware, set of three · Ø 22, 17, 12 cm",
      "price": "£210",
      "note": "Glazed inside only, so the clay stays warm to hold.",
      "link": {
        "text": "Enquire",
        "link": "#"
      }
    },
    {
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "name": "One Breath",
      "details": "Sumi ink on paper · 50 × 50 cm",
      "price": "Sold",
      "note": "A single stroke, made on the third morning of trying.",
      "link": {
        "text": "",
        "link": ""
      }
    }
  ],
  "closing": "Looking for something made to measure?",
  "cta": {
    "text": "Commission a piece",
    "link": "#"
  },
  "footnote": "",
  "a11y": {
    "view": "View {name}",
    "link": "{link} about {name}",
    "prev": "Previous work",
    "next": "Next work",
    "close": "Close",
    "status": "Work {n} of {total}: {name}"
  },
  "style": {
    "paper": "#141a1b",
    "ink": "#ede6d8",
    "muted": "#a59e91",
    "line": "#363f40",
    "accent": "#e2683d",
    "accentInk": "#e2683d",
    "onAccent": "#141a1b",
    "veil": "#0f1415",
    "shade": "#000000",
    "ph0": "#2d6f74",
    "ph1": "#c4512f",
    "ph2": "#b98a3e",
    "ph3": "#d8c9ad",
    "phA": "#1a1714",
    "phB": "#efe4cc",
    "base": "#f6f3ee",
    "text": "#1d1f22",
    "subtle": "#5c5f66",
    "rule": "#dbd6cd",
    "highlight": "#b4532a",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "rowHeight": 1,
    "radius": 0,
    "notes": true,
    "grain": true,
    "count": false
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-labelled-works-turnover-viewer",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"countLabel","maxLength":16},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":180},{"path":"works.0.name","maxLength":40,"required":true},{"path":"works.0.details","maxLength":60},{"path":"works.0.price","maxLength":16},{"path":"works.0.note","maxLength":110},{"path":"works.0.link.text","maxLength":26},{"path":"works.1.name","maxLength":40,"required":true},{"path":"works.1.details","maxLength":60},{"path":"works.1.price","maxLength":16},{"path":"works.1.note","maxLength":110},{"path":"works.1.link.text","maxLength":26},{"path":"works.2.name","maxLength":40,"required":true},{"path":"works.2.details","maxLength":60},{"path":"works.2.price","maxLength":16},{"path":"works.2.note","maxLength":110},{"path":"works.2.link.text","maxLength":26},{"path":"works.3.name","maxLength":40,"required":true},{"path":"works.3.details","maxLength":60},{"path":"works.3.price","maxLength":16},{"path":"works.3.note","maxLength":110},{"path":"works.3.link.text","maxLength":26},{"path":"works.4.name","maxLength":40,"required":true},{"path":"works.4.details","maxLength":60},{"path":"works.4.price","maxLength":16},{"path":"works.4.note","maxLength":110},{"path":"works.4.link.text","maxLength":26},{"path":"works.5.name","maxLength":40,"required":true},{"path":"works.5.details","maxLength":60},{"path":"works.5.price","maxLength":16},{"path":"works.5.note","maxLength":110},{"path":"works.5.link.text","maxLength":26},{"path":"works.6.name","maxLength":40,"required":true},{"path":"works.6.details","maxLength":60},{"path":"works.6.price","maxLength":16},{"path":"works.6.note","maxLength":110},{"path":"works.6.link.text","maxLength":26},{"path":"works.7.name","maxLength":40,"required":true},{"path":"works.7.details","maxLength":60},{"path":"works.7.price","maxLength":16},{"path":"works.7.note","maxLength":110},{"path":"works.7.link.text","maxLength":26},{"path":"closing","maxLength":80},{"path":"cta.text","maxLength":28},{"path":"footnote","maxLength":100},{"path":"a11y.view","maxLength":40},{"path":"a11y.link","maxLength":40},{"path":"a11y.prev","maxLength":32},{"path":"a11y.next","maxLength":32},{"path":"a11y.close","maxLength":32},{"path":"a11y.status","maxLength":48}],
  links: [{"path":"works.0.link.link","maxLength":600},{"path":"works.1.link.link","maxLength":600},{"path":"works.2.link.link","maxLength":600},{"path":"works.3.link.link","maxLength":600},{"path":"works.4.link.link","maxLength":600},{"path":"works.5.link.link","maxLength":600},{"path":"works.6.link.link","maxLength":600},{"path":"works.7.link.link","maxLength":600},{"path":"cta.link","maxLength":600}],
  slots: [{"path":"works.0.image","width":1200,"height":1500,"fit":"cover","resize":true},{"path":"works.1.image","width":1200,"height":1500,"fit":"cover","resize":true},{"path":"works.2.image","width":1200,"height":1500,"fit":"cover","resize":true},{"path":"works.3.image","width":1200,"height":1500,"fit":"cover","resize":true},{"path":"works.4.image","width":1200,"height":1500,"fit":"cover","resize":true},{"path":"works.5.image","width":1200,"height":1500,"fit":"cover","resize":true},{"path":"works.6.image","width":1200,"height":1500,"fit":"cover","resize":true},{"path":"works.7.image","width":1200,"height":1500,"fit":"cover","resize":true}],
  motions: [{"path":"motion.density","type":"range","min":0.7,"max":1.3},{"path":"motion.rowHeight","type":"range","min":0.8,"max":1.3},{"path":"motion.radius","type":"range","min":0,"max":12}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
