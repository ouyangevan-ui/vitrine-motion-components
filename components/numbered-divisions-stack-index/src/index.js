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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221000%22%20viewBox%3D%220%200%201600%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22%2314121c%22%20%2F%3E%3Cpath%20d%3D%22M%20320%200%20L%20140%20750%20H%20500%20Z%22%20fill%3D%22%23f2c14e%22%20opacity%3D%22.22%22%2F%3E%3Cpath%20d%3D%22M%20800%200%20L%20620%20750%20H%20980%20Z%22%20fill%3D%22%23e2703a%22%20opacity%3D%22.22%22%2F%3E%3Cpath%20d%3D%22M%201280%200%20L%201100%20750%20H%201460%20Z%22%20fill%3D%22%238fb0c9%22%20opacity%3D%22.22%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22750%22%20width%3D%221600%22%20height%3D%22250%22%20fill%3D%22%232a2533%22%20%2F%3E%3Crect%20x%3D%22240%22%20y%3D%22720%22%20width%3D%221120%22%20height%3D%2240%22%20fill%3D%22%234a4458%22%20%2F%3E%3Ccircle%20cx%3D%22800%22%20cy%3D%22620%22%20r%3D%2250%22%20fill%3D%22%23e8ecf5%22%20%2F%3E%3Crect%20x%3D%22768%22%20y%3D%22660%22%20width%3D%2240%22%20height%3D%2260%22%20fill%3D%22%23e8ecf5%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221000%22%20viewBox%3D%220%200%201600%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22%23101218%22%20%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22180%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22350%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22520%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Crect%20x%3D%22400%22%20y%3D%22180%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%22400%22%20y%3D%22350%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%22400%22%20y%3D%22520%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22608%22%20y%3D%22180%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Crect%20x%3D%22608%22%20y%3D%22350%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%22608%22%20y%3D%22520%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%22816%22%20y%3D%22180%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22816%22%20y%3D%22350%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Crect%20x%3D%22816%22%20y%3D%22520%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%221024%22%20y%3D%22180%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%221024%22%20y%3D%22350%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%221024%22%20y%3D%22520%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Crect%20x%3D%221232%22%20y%3D%22180%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%221232%22%20y%3D%22350%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%221232%22%20y%3D%22520%22%20width%3D%22192%22%20height%3D%22155%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22740%22%20width%3D%221600%22%20height%3D%22260%22%20fill%3D%22%231d2030%22%20%2F%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%22860%22%20r%3D%2235%22%20fill%3D%22%232c3045%22%20%2F%3E%3Ccircle%20cx%3D%22368%22%20cy%3D%22860%22%20r%3D%2235%22%20fill%3D%22%232c3045%22%20%2F%3E%3Ccircle%20cx%3D%22576%22%20cy%3D%22860%22%20r%3D%2235%22%20fill%3D%22%232c3045%22%20%2F%3E%3Ccircle%20cx%3D%22784%22%20cy%3D%22860%22%20r%3D%2235%22%20fill%3D%22%232c3045%22%20%2F%3E%3Ccircle%20cx%3D%22992%22%20cy%3D%22860%22%20r%3D%2235%22%20fill%3D%22%232c3045%22%20%2F%3E%3Ccircle%20cx%3D%221200%22%20cy%3D%22860%22%20r%3D%2235%22%20fill%3D%22%232c3045%22%20%2F%3E%3Ccircle%20cx%3D%221408%22%20cy%3D%22860%22%20r%3D%2235%22%20fill%3D%22%232c3045%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221000%22%20viewBox%3D%220%200%201600%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22%23f1d9b8%22%20%2F%3E%3Ccircle%20cx%3D%221280%22%20cy%3D%22280%22%20r%3D%22100%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22680%22%20width%3D%221600%22%20height%3D%22320%22%20fill%3D%22%235b5148%22%20%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22840%22%20x2%3D%221600%22%20y2%3D%22840%22%20stroke%3D%22%23f2c14e%22%20stroke-width%3D%2210%22%20stroke-linecap%3D%22round%22%20stroke-dasharray%3D%2260%2050%22%2F%3E%3Crect%20x%3D%22288%22%20y%3D%22400%22%20width%3D%22672%22%20height%3D%22280%22%20fill%3D%22%23e8ecf5%22%20%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22500%22%20width%3D%22256%22%20height%3D%22180%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Crect%20x%3D%221024%22%20y%3D%22530%22%20width%3D%22128%22%20height%3D%2270%22%20fill%3D%22%23cfe0ea%22%20%2F%3E%3Ccircle%20cx%3D%22448%22%20cy%3D%22700%22%20r%3D%2250%22%20fill%3D%22%231d1d1f%22%20%2F%3E%3Ccircle%20cx%3D%221088%22%20cy%3D%22700%22%20r%3D%2250%22%20fill%3D%22%231d1d1f%22%20%2F%3E%3C%2Fsvg%3E",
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
