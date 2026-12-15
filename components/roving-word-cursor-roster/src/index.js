// Roving word cursor roster
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "kicker": "Where our work lives",
  "roster": "Lisbon, Oslo, Kyoto, Melbourne, Toronto, Nairobi, Bogotá, Reykjavík, Seoul, Marrakesh, Vancouver, Edinburgh, Hanoi, Cape Town, Montréal, Helsinki, Lima, Tbilisi, Auckland, Valparaíso, Ljubljana, Accra, Busan, Galway, Hobart, Tallinn, Oaxaca, Bergen, Kraków, Zanzibar",
  "cornerCaption": "Studio visit, Oslo",
  "corner": {
    "media": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20162%201200%20C%20180%20840%2C%20360%20720%2C%20558%20720%20C%20756%20720%2C%20936%20840%2C%20954%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22497.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22558%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  },
  "style": {
    "paper": "#f3f2ee",
    "ink": "#111214",
    "night": "#0c0d0f",
    "light": "#f5f4f0"
  },
  "motion": {
    "dusk": 0.4,
    "perName": 0.11,
    "dawn": 0.4,
    "span": 1.4,
    "dim": 0.16,
    "glideMs": 80
  },
  "font": {
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-roving-word-cursor-roster",
  defaults,
  fields: [{"path":"kicker","maxLength":24},{"path":"roster","maxLength":600,"required":true},{"path":"cornerCaption","maxLength":40}],
  links: [],
  slots: [{"path":"corner.media","width":900,"height":1200,"fit":"cover","resize":false}],
  motions: [{"path":"motion.dusk","type":"range","min":0.2,"max":1.5},{"path":"motion.perName","type":"range","min":0.04,"max":0.3},{"path":"motion.dawn","type":"range","min":0.2,"max":1.5},{"path":"motion.span","type":"range","min":0.6,"max":4},{"path":"motion.dim","type":"range","min":0.06,"max":0.4},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
