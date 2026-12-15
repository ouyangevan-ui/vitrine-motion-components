// Flood rows with follow image
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "What we do",
  "heading": "Services",
  "rows": [
    {
      "title": "Brand identity",
      "text": "Names, marks and the small rules that keep them consistent everywhere they show up."
    },
    {
      "title": "Websites",
      "text": "Fast, careful sites with motion that earns its place."
    },
    {
      "title": "Packaging",
      "text": "Boxes, labels and sleeves that look as good on a shelf as in a photo."
    },
    {
      "title": "Campaigns",
      "text": "Launch pages, posters and short films built around one clear idea."
    },
    {
      "title": "Art direction",
      "text": "Shoots, sets and picture choices for teams who want a steady look."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2016%201000%20C%2032%20700%2C%20192%20600%2C%20368%20600%20C%20544%20600%2C%20704%20700%2C%20720%201000%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20x%3D%22314.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%232a2e36%22%2F%3E%3Ccircle%20cx%3D%22368%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2080%201000%20C%2096%20700%2C%20256%20600%2C%20432%20600%20C%20608%20600%2C%20768%20700%2C%20784%201000%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22378.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22432%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20144%201000%20C%20160%20700%2C%20320%20600%2C%20496%20600%20C%20672%20600%2C%20832%20700%2C%20848%201000%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22442.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22496%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2016%201000%20C%2032%20700%2C%20192%20600%2C%20368%20600%20C%20544%20600%2C%20704%20700%2C%20720%201000%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20x%3D%22314.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%23111317%22%2F%3E%3Ccircle%20cx%3D%22368%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2080%201000%20C%2096%20700%2C%20256%20600%2C%20432%20600%20C%20608%20600%2C%20768%20700%2C%20784%201000%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20x%3D%22378.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%232b1c17%22%2F%3E%3Ccircle%20cx%3D%22432%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#111317",
    "text": "#f5f4f0",
    "accent": "#f2b84b",
    "ink": "#14161a",
    "line": "#3a3d44"
  },
  "motion": {
    "flood": 0.45,
    "follow": 0.5,
    "tilt": 10
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-flood-rows-follow-image",
  defaults,
  fields: [{"path":"label","maxLength":60},{"path":"heading","maxLength":40},{"path":"rows.0.title","maxLength":48},{"path":"rows.0.text","maxLength":160},{"path":"rows.1.title","maxLength":48},{"path":"rows.1.text","maxLength":160},{"path":"rows.2.title","maxLength":48},{"path":"rows.2.text","maxLength":160},{"path":"rows.3.title","maxLength":48},{"path":"rows.3.text","maxLength":160},{"path":"rows.4.title","maxLength":48},{"path":"rows.4.text","maxLength":160}],
  links: [],
  slots: [{"path":"media.0","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.1","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.2","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.3","width":800,"height":1000,"fit":"cover","resize":true},{"path":"media.4","width":800,"height":1000,"fit":"cover","resize":true}],
  motions: [{"path":"motion.flood","type":"range","min":0.15,"max":1.5},{"path":"motion.follow","type":"range","min":0.1,"max":2},{"path":"motion.tilt","type":"range","min":0,"max":20}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
