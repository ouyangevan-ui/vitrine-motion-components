// Big number thumb rail viewer
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './styles.js';
import { setup } from './effect.js';

export const defaults = {
  "kicker": "A sample set",
  "heading": "A closer look",
  "looks": [
    {
      "title": "The reading corner",
      "note": "Sample text. A chair by the window and the light that comes in after lunch.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2032%202000%20C%2064%201400%2C%20384%201200%2C%20736%201200%20C%201088%201200%2C%201408%201400%2C%201440%202000%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20x%3D%22628.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%23111317%22%2F%3E%3Ccircle%20cx%3D%22736%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "title": "Morning kitchen",
      "note": "Sample text. A long table, open shelves, the first coffee of the day.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20160%202000%20C%20192%201400%2C%20512%201200%2C%20864%201200%20C%201216%201200%2C%201536%201400%2C%201568%202000%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20x%3D%22756.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%232b1c17%22%2F%3E%3Ccircle%20cx%3D%22864%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "title": "Garden room",
      "note": "Sample text. Doors that fold back so the room and the garden become one.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20288%202000%20C%20320%201400%2C%20640%201200%2C%20992%201200%20C%201344%201200%2C%201664%201400%2C%201696%202000%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20x%3D%22884.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%231c2312%22%2F%3E%3Ccircle%20cx%3D%22992%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "title": "Upper landing",
      "note": "Sample text. A quiet stop between floors, with a view down the stairwell.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2032%202000%20C%2064%201400%2C%20384%201200%2C%20736%201200%20C%201088%201200%2C%201408%201400%2C%201440%202000%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20x%3D%22628.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%232a2e36%22%2F%3E%3Ccircle%20cx%3D%22736%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "title": "Bath with a view",
      "note": "Sample text. Stone, warm water and a window at eye level.",
      "linkLabel": "",
      "href": "",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20160%202000%20C%20192%201400%2C%20512%201200%2C%20864%201200%20C%201216%201200%2C%201536%201400%2C%201568%202000%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22756.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22864%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    }
  ],
  "a11y": {
    "rail": "Choose an image",
    "show": "Show {title}",
    "prev": "Previous image",
    "next": "Next image"
  },
  "style": {
    "paper": "#efe8dc",
    "ink": "#1d1a16",
    "muted": "#6f675c",
    "shade": "#14110d",
    "base": "#efe8dc",
    "text": "#1d1a16",
    "subtle": "#6f675c"
  },
  "motion": {
    "swapMs": 760,
    "parallax": 32,
    "showTotal": true,
    "imageShade": 80,
    "glideMs": 90,
    "palette": "brand"
  },
  "font": {
    "serif": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-big-number-thumb-rail-viewer",
  defaults,
  fields: [{"path":"kicker","maxLength":32},{"path":"heading","maxLength":60},{"path":"looks.0.title","maxLength":40,"required":true},{"path":"looks.0.note","maxLength":180},{"path":"looks.0.linkLabel","maxLength":28},{"path":"looks.1.title","maxLength":40,"required":true},{"path":"looks.1.note","maxLength":180},{"path":"looks.1.linkLabel","maxLength":28},{"path":"looks.2.title","maxLength":40,"required":true},{"path":"looks.2.note","maxLength":180},{"path":"looks.2.linkLabel","maxLength":28},{"path":"looks.3.title","maxLength":40,"required":true},{"path":"looks.3.note","maxLength":180},{"path":"looks.3.linkLabel","maxLength":28},{"path":"looks.4.title","maxLength":40,"required":true},{"path":"looks.4.note","maxLength":180},{"path":"looks.4.linkLabel","maxLength":28},{"path":"a11y.rail","maxLength":40,"required":true},{"path":"a11y.show","maxLength":40,"required":true},{"path":"a11y.prev","maxLength":32,"required":true},{"path":"a11y.next","maxLength":32,"required":true}],
  links: [{"path":"looks.0.href"},{"path":"looks.1.href"},{"path":"looks.2.href"},{"path":"looks.3.href"},{"path":"looks.4.href"}],
  slots: [{"path":"looks.0.media","width":1600,"height":2000,"fit":"cover"},{"path":"looks.1.media","width":1600,"height":2000,"fit":"cover"},{"path":"looks.2.media","width":1600,"height":2000,"fit":"cover"},{"path":"looks.3.media","width":1600,"height":2000,"fit":"cover"},{"path":"looks.4.media","width":1600,"height":2000,"fit":"cover"}],
  motions: [{"path":"motion.swapMs","type":"range","min":400,"max":1200},{"path":"motion.parallax","type":"range","min":0,"max":48},{"path":"motion.imageShade","type":"range","min":0,"max":100},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
