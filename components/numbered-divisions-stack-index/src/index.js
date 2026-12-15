// Numbered divisions stack index
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "divisions": [
    {
      "name": "Stages",
      "text": "We design and build the shows that fill arenas, from the first sketch to the last cue.",
      "label": "Learn more",
      "link": "#",
      "caption": "Harbour Lights Festival — Main stage",
      "tags": "Stages",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221000%22%20viewBox%3D%220%200%201600%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22880.0000000000001%22%20cy%3D%22360%22%20r%3D%22160%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20660%20C%20352%20520%2C%20672%20580%2C%20960%20640%20S%201408%20540%2C%201600%20600%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20800%20C%20480%20700%2C%20960%20900%2C%201600%20760%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20800%201000%20C%20832%20920%2C%20927.9999999999999%20860%2C%20992%20820%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Screens",
      "text": "We develop and produce programmes for film, streaming and broadcast, written and shot in house.",
      "label": "Learn more",
      "link": "#",
      "caption": "Night Market — Season two",
      "tags": "Screens, Stages",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221000%22%20viewBox%3D%220%200%201600%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22360%22%20r%3D%22160%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20660%20C%20352%20520%2C%20672%20580%2C%20960%20640%20S%201408%20540%2C%201600%20600%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20800%20C%20480%20700%2C%20960%20900%2C%201600%20760%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20800%201000%20C%20832%20920%2C%20927.9999999999999%20860%2C%20992%20820%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Tours",
      "text": "We take live shows on the road and make every city feel like the first night.",
      "label": "Learn more",
      "link": "#",
      "caption": "The Lantern Tour — Twelve cities",
      "tags": "Tours, Stages",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221000%22%20viewBox%3D%220%200%201600%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22360%22%20r%3D%22160%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20660%20C%20352%20520%2C%20672%20580%2C%20960%20640%20S%201408%20540%2C%201600%20600%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20800%20C%20480%20700%2C%20960%20900%2C%201600%20760%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20800%201000%20C%20832%20920%2C%20927.9999999999999%20860%2C%20992%20820%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "style": {
    "paper": "#ffffff",
    "ink": "#141416",
    "tint1": "#f0d97a",
    "tint2": "#c8e86a",
    "tint3": "#f27a86",
    "tint4": "#7aa8f0"
  },
  "motion": {
    "perItem": 1,
    "glideMs": 80
  },
  "font": {
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-numbered-divisions-stack-index",
  defaults,
  fields: [{"path":"divisions.0.name","maxLength":24,"required":true},{"path":"divisions.0.text","maxLength":140},{"path":"divisions.0.label","maxLength":16},{"path":"divisions.0.caption","maxLength":50},{"path":"divisions.0.tags","maxLength":30},{"path":"divisions.1.name","maxLength":24,"required":true},{"path":"divisions.1.text","maxLength":140},{"path":"divisions.1.label","maxLength":16},{"path":"divisions.1.caption","maxLength":50},{"path":"divisions.1.tags","maxLength":30},{"path":"divisions.2.name","maxLength":24,"required":true},{"path":"divisions.2.text","maxLength":140},{"path":"divisions.2.label","maxLength":16},{"path":"divisions.2.caption","maxLength":50},{"path":"divisions.2.tags","maxLength":30}],
  links: [{"path":"divisions.0.link","maxLength":300},{"path":"divisions.1.link","maxLength":300},{"path":"divisions.2.link","maxLength":300}],
  slots: [{"path":"divisions.0.media","width":1600,"height":1000,"fit":"cover","resize":false},{"path":"divisions.1.media","width":1600,"height":1000,"fit":"cover","resize":false},{"path":"divisions.2.media","width":1600,"height":1000,"fit":"cover","resize":false}],
  motions: [{"path":"motion.perItem","type":"range","min":0.6,"max":2},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
