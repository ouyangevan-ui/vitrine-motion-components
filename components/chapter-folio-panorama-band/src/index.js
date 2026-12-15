// Chapter folio panorama band
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './styles.js';
import { setup } from './effect.js';

export const defaults = {
  "index": [
    {
      "label": "Arrival",
      "href": ""
    },
    {
      "label": "Rooms",
      "href": ""
    },
    {
      "label": "Garden",
      "href": ""
    },
    {
      "label": "Table",
      "href": ""
    },
    {
      "label": "Nearby",
      "href": ""
    }
  ],
  "chapter": {
    "no": "",
    "name": "The rooms"
  },
  "leadIn": "Sample chapter —",
  "line": "Everything you need,",
  "lineItalic": "nothing you don't.",
  "lede": "Sample text. A short paragraph that opens this part of the page: what the reader is about to see, and why it matters here.",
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
    "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%222800%22%20height%3D%221200%22%20viewBox%3D%220%200%202800%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%222800%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221540.0000000000002%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20616%20624%2C%201176%20696%2C%201680%20768%20S%202464%20648%2C%202800%20720%20L%202800%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20840%20840%2C%201680%201080%2C%202800%20912%20L%202800%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%201400%201200%20C%201456%201104%2C%201624%201032%2C%201736%20983.9999999999999%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%222800%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
