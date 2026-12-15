// Chapter folio panorama band
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './styles.js';
import { setup } from './effect.js';

export const defaults = {
  "index": [
    {
      "label": "Booths",
      "href": ""
    },
    {
      "label": "Materials",
      "href": ""
    },
    {
      "label": "Light",
      "href": ""
    },
    {
      "label": "Desk",
      "href": ""
    },
    {
      "label": "Delivery",
      "href": ""
    }
  ],
  "chapter": {
    "no": "",
    "name": "The booths"
  },
  "leadIn": "Chapter two —",
  "line": "Everything you need,",
  "lineItalic": "nothing you don't.",
  "lede": "Each booth arrives flat, goes up in an afternoon and moves with you when the office does.",
  "link": {
    "label": "Go to this part",
    "href": "#"
  },
  "figure": {
    "lead": "Sample —",
    "value": "",
    "unit": "",
    "label": ""
  },
  "a11y": {
    "indexName": "Chapters",
    "chapterPrefix": "Chapter"
  },
  "photo": {
    "type": "image",
    "src": "media/space4.webp",
    "alt": "",
    "fitMode": "cover"
  },
  "style": {
    "ground": "#1c1a17",
    "light": "#eee7da",
    "muted": "#a39b8d",
    "line": "#48443d",
    "accent": "#d4a862",
    "background": "#f1ece3",
    "text": "#1d1b18"
  },
  "font": {
    "serif": "",
    "body": ""
  },
  "motion": {
    "current": 2,
    "lead": "line",
    "bandHeight": 0.48,
    "parallax": 40,
    "mirror": false,
    "density": 1,
    "glideMs": 90,
    "palette": "brand"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-chapter-folio-panorama-band",
  defaults,
  fields: [{"path":"index.0.label","maxLength":18},{"path":"index.1.label","maxLength":18},{"path":"index.2.label","maxLength":18},{"path":"index.3.label","maxLength":18},{"path":"index.4.label","maxLength":18},{"path":"chapter.no","maxLength":4},{"path":"chapter.name","maxLength":28},{"path":"leadIn","maxLength":40},{"path":"line","maxLength":48,"required":true},{"path":"lineItalic","maxLength":40},{"path":"lede","maxLength":180},{"path":"link.label","maxLength":28},{"path":"figure.lead","maxLength":32},{"path":"figure.value","maxLength":10},{"path":"figure.unit","maxLength":12},{"path":"figure.label","maxLength":32},{"path":"a11y.indexName","maxLength":24},{"path":"a11y.chapterPrefix","maxLength":16}],
  links: [{"path":"index.0.href"},{"path":"index.1.href"},{"path":"index.2.href"},{"path":"index.3.href"},{"path":"index.4.href"},{"path":"link.href"}],
  slots: [{"path":"photo","width":2800,"height":1200,"fit":"cover"}],
  motions: [{"path":"motion.current","type":"range","min":1,"max":7},{"path":"motion.bandHeight","type":"range","min":0.4,"max":0.6},{"path":"motion.parallax","type":"range","min":0,"max":60},{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
