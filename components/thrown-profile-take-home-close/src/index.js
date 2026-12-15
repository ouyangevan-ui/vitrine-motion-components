// Thrown profile take-home close
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "From the studio",
  "heading": {
    "first": "Shaped slowly, by hand",
    "second": "now find one for your table"
  },
  "offer": {
    "text": "Every piece is thrown, trimmed and glazed here, one at a time, so no two are quite alike. A small batch of finished work is ready to ship; for sets and tableware, we'll make them with you."
  },
  "ready": {
    "label": "Ready to ship",
    "text": "Cups, bowls and small vases from the latest firing."
  },
  "custom": {
    "label": "Made to order",
    "text": "Dinner sets, gifts and pieces for your space."
  },
  "cta": {
    "text": "Bring a piece home",
    "link": "#"
  },
  "cta2": {
    "text": "Ask about a commission",
    "link": "#"
  },
  "pictures": [],
  "nav": {
    "title": "Studio"
  },
  "pages": [
    {
      "text": "Shop",
      "link": "#"
    },
    {
      "text": "Commissions",
      "link": "#"
    },
    {
      "text": "Workshops",
      "link": "#"
    },
    {
      "text": "About",
      "link": "#"
    }
  ],
  "mail": {
    "title": "Write"
  },
  "email": "studio@hollowfern.example",
  "emailLink": "mailto:studio@hollowfern.example",
  "follow": {
    "title": "Follow"
  },
  "social": [
    {
      "text": "Instagram",
      "link": "#"
    },
    {
      "text": "Pinterest",
      "link": "#"
    }
  ],
  "studio": {
    "title": "Visit"
  },
  "address": "112 Kiln Street, Unit 4\nAsheville, NC 28801",
  "mapText": "Open in maps",
  "mapLink": "#",
  "hoursSummary": "Open studio Saturdays, 11 am–4 pm",
  "copyright": "© 2026 Hollowfern Clay",
  "coords": "35.5951° N, 82.5515° W",
  "legal": [
    {
      "text": "Shipping & returns",
      "link": "#"
    },
    {
      "text": "Privacy",
      "link": "#"
    }
  ],
  "a11y": {
    "mapSuffix": "{address}",
    "footerNav": "Footer"
  },
  "style": {
    "ground": "#f4f1ea",
    "foot": "#e6ddcd",
    "glaze": "#e9eee7",
    "text": "#1f1e1b",
    "muted": "#625d55",
    "line": "#d8d1c4",
    "line2": "#9c958a",
    "accent": "#3e6a5d",
    "onAccent": "#f4f1ea",
    "base": "#f4f1ea",
    "surface": "#e6ddcd",
    "highlight": "#3e6a5d"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 0,
    "mirror": false,
    "caps": true,
    "vessel": "vase",
    "pull": 1,
    "wheel": true
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = { "examplePictures": [{ "media": { "type": "image", "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22600%22%20viewBox%3D%220%200%20800%20600%22%3E%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22%23d9cdb8%22%2F%3E%3Crect%20y%3D%22404%22%20width%3D%22800%22%20height%3D%22196%22%20fill%3D%22%23c7b89f%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22470%22%20rx%3D%22190%22%20ry%3D%2226%22%20fill%3D%22%23b5a487%22%2F%3E%3Cpath%20d%3D%22M290%20214%20C292%20300%20296%20380%20318%20452%20Q400%20478%20482%20452%20C504%20380%20508%20300%20510%20214%20Z%22%20fill%3D%22%238f8a7c%22%2F%3E%3Cpath%20d%3D%22M290%20214%20C292%20300%20296%20380%20318%20452%20Q400%20478%20482%20452%20C504%20380%20508%20300%20510%20214%20Z%22%20fill%3D%22none%22%20stroke%3D%22%234a463e%22%20stroke-width%3D%223%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22214%22%20rx%3D%22110%22%20ry%3D%2220%22%20fill%3D%22%235f5a4f%22%20stroke%3D%22%234a463e%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M293%20262%20C330%20290%20470%20290%20507%20262%20L506%20300%20C470%20330%20330%20330%20294%20300%20Z%22%20fill%3D%22%23a9a493%22%2F%3E%3Cpath%20d%3D%22M510%20270%20C580%20270%20588%20380%20500%20392%22%20fill%3D%22none%22%20stroke%3D%22%234a463e%22%20stroke-width%3D%2214%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E%0A", "fitMode": "source", "focalX": 50, "focalY": 50 }, "alt": "Grey ash-glaze cup on a linen cloth", "caption": "Ash-glaze cup" }, { "media": { "type": "image", "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22600%22%20viewBox%3D%220%200%20800%20600%22%3E%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22%23e4ddd0%22%2F%3E%3Crect%20y%3D%22410%22%20width%3D%22800%22%20height%3D%22190%22%20fill%3D%22%23d2c8b6%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22462%22%20rx%3D%22230%22%20ry%3D%2228%22%20fill%3D%22%23bfb39c%22%2F%3E%3Cpath%20d%3D%22M190%20286%20C200%20380%20300%20446%20360%20452%20L360%20462%20L440%20462%20L440%20452%20C500%20446%20600%20380%20610%20286%20Z%22%20fill%3D%22%239db8a8%22%2F%3E%3Cpath%20d%3D%22M190%20286%20C200%20380%20300%20446%20360%20452%20L360%20462%20L440%20462%20L440%20452%20C500%20446%20600%20380%20610%20286%20Z%22%20fill%3D%22none%22%20stroke%3D%22%233e5a4f%22%20stroke-width%3D%223%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22286%22%20rx%3D%22210%22%20ry%3D%2234%22%20fill%3D%22%23c9dbcf%22%20stroke%3D%22%233e5a4f%22%20stroke-width%3D%223%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22292%22%20rx%3D%22170%22%20ry%3D%2222%22%20fill%3D%22%23b3cbbc%22%2F%3E%3C%2Fsvg%3E%0A", "fitMode": "source", "focalX": 50, "focalY": 50 }, "alt": "Pale green celadon bowl", "caption": "Celadon bowl" }] };

export const { tagName, mount } = defineElement({
  tag: "vt-thrown-profile-take-home-close",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading.first","maxLength":40,"required":true},{"path":"heading.second","maxLength":40},{"path":"offer.text","maxLength":260},{"path":"ready.label","maxLength":16},{"path":"ready.text","maxLength":80},{"path":"custom.label","maxLength":16},{"path":"custom.text","maxLength":80},{"path":"cta.text","maxLength":24},{"path":"cta2.text","maxLength":32},{"path":"nav.title","maxLength":20},{"path":"pages.0.text","maxLength":24},{"path":"pages.1.text","maxLength":24},{"path":"pages.2.text","maxLength":24},{"path":"pages.3.text","maxLength":24},{"path":"mail.title","maxLength":20},{"path":"email","maxLength":48},{"path":"follow.title","maxLength":20},{"path":"social.0.text","maxLength":24},{"path":"social.1.text","maxLength":24},{"path":"studio.title","maxLength":20},{"path":"address","maxLength":120},{"path":"mapText","maxLength":24},{"path":"hoursSummary","maxLength":120},{"path":"copyright","maxLength":60},{"path":"coords","maxLength":40},{"path":"legal.0.text","maxLength":24},{"path":"legal.1.text","maxLength":24},{"path":"a11y.mapSuffix","maxLength":40},{"path":"a11y.footerNav","maxLength":24}],
  links: [{"path":"cta.link","maxLength":300},{"path":"cta2.link","maxLength":300},{"path":"pages.0.link","maxLength":300},{"path":"pages.1.link","maxLength":300},{"path":"pages.2.link","maxLength":300},{"path":"pages.3.link","maxLength":300},{"path":"emailLink","maxLength":300},{"path":"social.0.link","maxLength":300},{"path":"social.1.link","maxLength":300},{"path":"mapLink","maxLength":300},{"path":"legal.0.link","maxLength":300},{"path":"legal.1.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40},{"path":"motion.pull","type":"range","min":0,"max":1.5}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
