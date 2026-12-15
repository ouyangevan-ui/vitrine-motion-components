// Spotlight frames scatter index
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "kicker": "Latest films",
  "projects": [
    {
      "name": "Salt Flats",
      "year": "2025",
      "client": "An outdoor brand",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%23cfe0ea%22%20%2F%3E%3Cpath%20d%3D%22M0%20450%20L%20240%20378%20L%20420%20432%20L%20660%20342%20L%20960%20423%20L%201200%20396%20V%20468%20H%200%20Z%22%20fill%3D%22%239fb3c4%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22468%22%20width%3D%221200%22%20height%3D%22432%22%20fill%3D%22%23f4f1ea%22%20%2F%3E%3Crect%20x%3D%22720%22%20y%3D%22450%22%20width%3D%2210.8%22%20height%3D%2254%22%20fill%3D%22%232a2a2a%22%20%2F%3E%3Ccircle%20cx%3D%22727.2%22%20cy%3D%22441%22%20r%3D%229%22%20fill%3D%22%232a2a2a%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Night Ferry",
      "year": "2025",
      "client": "A cycling club",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%23141b2e%22%20%2F%3E%3Ccircle%20cx%3D%22960%22%20cy%3D%22180%22%20r%3D%2263%22%20fill%3D%22%23f3e9c6%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22558%22%20width%3D%221200%22%20height%3D%22342%22%20fill%3D%22%230b1120%22%20%2F%3E%3Cpath%20d%3D%22M%20300%20558%20L%20900%20558%20L%20840%20612%20L%20360%20612%20Z%22%20fill%3D%22%23e8ecf5%22%20%2F%3E%3Crect%20x%3D%22420%22%20y%3D%22486%22%20width%3D%22336%22%20height%3D%2272%22%20fill%3D%22%23c8d0de%22%20%2F%3E%3Crect%20x%3D%22456%22%20y%3D%22504%22%20width%3D%2218%22%20height%3D%2218%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22516%22%20y%3D%22504%22%20width%3D%2218%22%20height%3D%2218%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22504%22%20width%3D%2218%22%20height%3D%2218%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22636%22%20y%3D%22504%22%20width%3D%2218%22%20height%3D%2218%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22696%22%20y%3D%22504%22%20width%3D%2218%22%20height%3D%2218%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Cline%20x1%3D%22384%22%20y1%3D%22675%22%20x2%3D%22504%22%20y2%3D%22675%22%20stroke%3D%22%23f2c14e%22%20stroke-width%3D%225.4%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.5%22%2F%3E%3Cline%20x1%3D%22528%22%20y1%3D%22720%22%20x2%3D%22648%22%20y2%3D%22720%22%20stroke%3D%22%23f2c14e%22%20stroke-width%3D%225.4%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.5%22%2F%3E%3Cline%20x1%3D%22672%22%20y1%3D%22765%22%20x2%3D%22792%22%20y2%3D%22765%22%20stroke%3D%22%23f2c14e%22%20stroke-width%3D%225.4%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.5%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Twelve Rounds",
      "year": "2024",
      "client": "A corner gym",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%232a1d1d%22%20%2F%3E%3Ccircle%20cx%3D%22600%22%20cy%3D%2290%22%20r%3D%22270%22%20fill%3D%22%23f6e3b0%22%20opacity%3D%22.25%22%2F%3E%3Cpath%20d%3D%22M%20120%20720%20L%20360%20495%20H%20840%20L%201080%20720%20Z%22%20fill%3D%22%233d7ba6%22%20%2F%3E%3Cline%20x1%3D%22120%22%20y1%3D%22558%22%20x2%3D%221080%22%20y2%3D%22558%22%20stroke%3D%22%23e8e1d6%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%22120%22%20y1%3D%22612%22%20x2%3D%221080%22%20y2%3D%22612%22%20stroke%3D%22%23e8e1d6%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%22120%22%20y1%3D%22666%22%20x2%3D%221080%22%20y2%3D%22666%22%20stroke%3D%22%23e8e1d6%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%22120%22%20y1%3D%22450%22%20x2%3D%22120%22%20y2%3D%22738%22%20stroke%3D%22%23d4453a%22%20stroke-width%3D%2218%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%22360%22%20y1%3D%22450%22%20x2%3D%22360%22%20y2%3D%22738%22%20stroke%3D%22%23d4453a%22%20stroke-width%3D%2218%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%22840%22%20y1%3D%22450%22%20x2%3D%22840%22%20y2%3D%22738%22%20stroke%3D%22%23d4453a%22%20stroke-width%3D%2218%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%221080%22%20y1%3D%22450%22%20x2%3D%221080%22%20y2%3D%22738%22%20stroke%3D%22%23d4453a%22%20stroke-width%3D%2218%22%20stroke-linecap%3D%22round%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "High Pasture",
      "year": "2024",
      "client": "A running club",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%23d8ebf3%22%20%2F%3E%3Cpath%20d%3D%22M0%20495%20L%20360%20180%20L%20600%20405%20L%20840%20225%20L%201200%20495%20Z%22%20fill%3D%22%238aa2b5%22%20%2F%3E%3Cpath%20d%3D%22M%20312%20225%20L%20360%20180%20L%20408%20225%20Z%22%20fill%3D%22%23fff%22%20%2F%3E%3Cpath%20d%3D%22M0%20540%20Q%20600%20432%201200%20540%20V%20900%20H%200%20Z%22%20fill%3D%22%237fae5e%22%20%2F%3E%3Cellipse%20cx%3D%22360%22%20cy%3D%22630%22%20rx%3D%2245%22%20ry%3D%2227%22%20fill%3D%22%23fff%22%20%2F%3E%3Ccircle%20cx%3D%22405%22%20cy%3D%22621%22%20r%3D%2216.2%22%20fill%3D%22%232a2a2a%22%20%2F%3E%3Cellipse%20cx%3D%22540%22%20cy%3D%22666%22%20rx%3D%2245%22%20ry%3D%2227%22%20fill%3D%22%23fff%22%20%2F%3E%3Ccircle%20cx%3D%22585%22%20cy%3D%22657%22%20r%3D%2216.2%22%20fill%3D%22%232a2a2a%22%20%2F%3E%3Cellipse%20cx%3D%22744%22%20cy%3D%22621%22%20rx%3D%2245%22%20ry%3D%2227%22%20fill%3D%22%23fff%22%20%2F%3E%3Ccircle%20cx%3D%22789%22%20cy%3D%22612%22%20r%3D%2216.2%22%20fill%3D%22%232a2a2a%22%20%2F%3E%3Cellipse%20cx%3D%22864%22%20cy%3D%22684%22%20rx%3D%2245%22%20ry%3D%2227%22%20fill%3D%22%23fff%22%20%2F%3E%3Ccircle%20cx%3D%22909%22%20cy%3D%22675%22%20r%3D%2216.2%22%20fill%3D%22%232a2a2a%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "The Long Count",
      "year": "2024",
      "client": "A boxing gym",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%231f2226%22%20%2F%3E%3Cline%20x1%3D%22456%22%20y1%3D%220%22%20x2%3D%22456%22%20y2%3D%22270%22%20stroke%3D%22%23d8d2c4%22%20stroke-width%3D%227.2%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cellipse%20cx%3D%22456%22%20cy%3D%22405%22%20rx%3D%22108%22%20ry%3D%22135%22%20fill%3D%22%23c8312b%22%20%2F%3E%3Cellipse%20cx%3D%22393%22%20cy%3D%22378%22%20rx%3D%2245%22%20ry%3D%2272%22%20fill%3D%22%23c8312b%22%20%2F%3E%3Crect%20x%3D%22384%22%20y%3D%22504%22%20width%3D%22144%22%20height%3D%2290%22%20fill%3D%22%23f4f1ea%22%20%2F%3E%3Cline%20x1%3D%22744%22%20y1%3D%220%22%20x2%3D%22744%22%20y2%3D%22270%22%20stroke%3D%22%23d8d2c4%22%20stroke-width%3D%227.2%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cellipse%20cx%3D%22744%22%20cy%3D%22405%22%20rx%3D%22108%22%20ry%3D%22135%22%20fill%3D%22%23c8312b%22%20%2F%3E%3Cellipse%20cx%3D%22681%22%20cy%3D%22378%22%20rx%3D%2245%22%20ry%3D%2272%22%20fill%3D%22%23c8312b%22%20%2F%3E%3Crect%20x%3D%22672%22%20y%3D%22504%22%20width%3D%22144%22%20height%3D%2290%22%20fill%3D%22%23f4f1ea%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22765%22%20width%3D%221200%22%20height%3D%22135%22%20fill%3D%22%233a3d42%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Open Water",
      "year": "2023",
      "client": "A swim school",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%232d6e8e%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22315%22%20fill%3D%22%23bfdbe6%22%20%2F%3E%3Cpath%20d%3D%22M%200%20405%20q%20120%20-27%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%22%20stroke%3D%22%23e8f3f7%22%20stroke-width%3D%229%22%20fill%3D%22none%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M%200%20495%20q%20120%20-27%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%22%20stroke%3D%22%23e8f3f7%22%20stroke-width%3D%229%22%20fill%3D%22none%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M%200%20585%20q%20120%20-27%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%22%20stroke%3D%22%23e8f3f7%22%20stroke-width%3D%229%22%20fill%3D%22none%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M%200%20675%20q%20120%20-27%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%22%20stroke%3D%22%23e8f3f7%22%20stroke-width%3D%229%22%20fill%3D%22none%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M%200%20765%20q%20120%20-27%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%22%20stroke%3D%22%23e8f3f7%22%20stroke-width%3D%229%22%20fill%3D%22none%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M%200%20855%20q%20120%20-27%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%20t%20240%200%22%20stroke%3D%22%23e8f3f7%22%20stroke-width%3D%229%22%20fill%3D%22none%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22696%22%20cy%3D%22540%22%20r%3D%2236%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Cpath%20d%3D%22M%20600%20558%20q%2045%20-54%20108%200%22%20stroke%3D%22%23e8f3f7%22%20stroke-width%3D%2213.5%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "style": {
    "ground": "#0b0c0e",
    "light": "#f2f1ee",
    "after": "#c9c8c4",
    "ink": "#141518"
  },
  "motion": {
    "radius": 110,
    "dark": 0.94,
    "follow": 0.18,
    "count": false
  },
  "font": {
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-spotlight-frames-scatter-index",
  defaults,
  fields: [{"path":"kicker","maxLength":24},{"path":"projects.0.name","maxLength":24},{"path":"projects.0.year","maxLength":8},{"path":"projects.0.client","maxLength":28},{"path":"projects.1.name","maxLength":24},{"path":"projects.1.year","maxLength":8},{"path":"projects.1.client","maxLength":28},{"path":"projects.2.name","maxLength":24},{"path":"projects.2.year","maxLength":8},{"path":"projects.2.client","maxLength":28},{"path":"projects.3.name","maxLength":24},{"path":"projects.3.year","maxLength":8},{"path":"projects.3.client","maxLength":28},{"path":"projects.4.name","maxLength":24},{"path":"projects.4.year","maxLength":8},{"path":"projects.4.client","maxLength":28},{"path":"projects.5.name","maxLength":24},{"path":"projects.5.year","maxLength":8},{"path":"projects.5.client","maxLength":28}],
  links: [{"path":"projects.0.link","maxLength":300},{"path":"projects.1.link","maxLength":300},{"path":"projects.2.link","maxLength":300},{"path":"projects.3.link","maxLength":300},{"path":"projects.4.link","maxLength":300},{"path":"projects.5.link","maxLength":300}],
  slots: [{"path":"projects.0.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"projects.1.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"projects.2.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"projects.3.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"projects.4.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"projects.5.media","width":1200,"height":900,"fit":"cover","resize":false}],
  motions: [{"path":"motion.radius","type":"range","min":60,"max":220},{"path":"motion.dark","type":"range","min":0.6,"max":1},{"path":"motion.follow","type":"range","min":0.05,"max":1}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
