// Tilted photo wall corner title
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css } from './layout.js';
import { setup } from './effect.js';

export const defaults = {
  "title": [
    "Light in",
    "every corner"
  ],
  "kicker": "A sample heading",
  "lede": "Sample text. A line about what it feels like to arrive here; swap in your own photos and words.",
  "link": {
    "label": "See the place",
    "href": "#"
  },
  "a11y": {
    "wall": "A wall of photos, slowly drifting",
    "pause": "Pause the moving photos",
    "play": "Play the moving photos"
  },
  "photos": [
    {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2090.00000000000006%201200%20C%20108.00000000000006%20840%2C%20288.00000000000006%20720%2C%20486.00000000000006%20720%20C%20684%20720%2C%20864%20840%2C%20882%201200%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22425.52000000000004%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22486.00000000000006%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20162%201200%20C%20180%20840%2C%20360%20720%2C%20558%20720%20C%20756%20720%2C%20936%20840%2C%20954%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22497.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22558%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2018%201200%20C%2036%20840%2C%20216%20720%2C%20414%20720%20C%20612%20720%2C%20792%20840%2C%20810%201200%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20x%3D%22353.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%23111317%22%2F%3E%3Ccircle%20cx%3D%22414%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2090.00000000000006%201200%20C%20108.00000000000006%20840%2C%20288.00000000000006%20720%2C%20486.00000000000006%20720%20C%20684%20720%2C%20864%20840%2C%20882%201200%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20x%3D%22425.52000000000004%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%232b1c17%22%2F%3E%3Ccircle%20cx%3D%22486.00000000000006%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20162%201200%20C%20180%20840%2C%20360%20720%2C%20558%20720%20C%20756%20720%2C%20936%20840%2C%20954%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20x%3D%22497.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%231c2312%22%2F%3E%3Ccircle%20cx%3D%22558%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2018%201200%20C%2036%20840%2C%20216%20720%2C%20414%20720%20C%20612%20720%2C%20792%20840%2C%20810%201200%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20x%3D%22353.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%232a2e36%22%2F%3E%3Ccircle%20cx%3D%22414%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2090.00000000000006%201200%20C%20108.00000000000006%20840%2C%20288.00000000000006%20720%2C%20486.00000000000006%20720%20C%20684%20720%2C%20864%20840%2C%20882%201200%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22425.52000000000004%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22486.00000000000006%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    },
    {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20162%201200%20C%20180%20840%2C%20360%20720%2C%20558%20720%20C%20756%20720%2C%20936%20840%2C%20954%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22497.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22558%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": ""
      }
    }
  ],
  "style": {
    "ground": "#1b201a",
    "light": "#efe6d3",
    "accent": "#d8b679",
    "ink": "#1b201a",
    "paper": "#efe6d3"
  },
  "motion": {
    "headingLevel": "h1",
    "angle": -28,
    "travel": 0.45,
    "idle": 10,
    "tint": 30,
    "imageShade": 85,
    "glideMs": 120,
    "palette": "brand"
  },
  "font": {
    "serif": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-tilted-photo-wall-corner-title",
  defaults,
  fields: [{"path":"kicker","maxLength":36},{"path":"title.0","maxLength":18,"required":true},{"path":"title.1","maxLength":18},{"path":"lede","maxLength":160},{"path":"link.label","maxLength":28},{"path":"a11y.wall","maxLength":80,"required":true},{"path":"a11y.pause","maxLength":40,"required":true},{"path":"a11y.play","maxLength":40,"required":true}],
  links: [{"path":"link.href"}],
  slots: [{"path":"photos.0.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.1.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.2.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.3.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.4.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.5.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.6.media","width":900,"height":1200,"fit":"cover"},{"path":"photos.7.media","width":900,"height":1200,"fit":"cover"}],
  motions: [{"path":"motion.angle","type":"range","min":-40,"max":40},{"path":"motion.travel","type":"range","min":0,"max":0.8},{"path":"motion.idle","type":"range","min":0,"max":30},{"path":"motion.tint","type":"range","min":0,"max":100},{"path":"motion.imageShade","type":"range","min":0,"max":100},{"path":"motion.glideMs","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
