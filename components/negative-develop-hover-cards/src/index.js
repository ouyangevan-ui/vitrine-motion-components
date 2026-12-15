// Negative develop hover cards
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "heading": "Selected work",
  "label": "2019 – 2026",
  "badge": "View",
  "cards": [
    {
      "name": "Harbour Lane",
      "meta": "Identity · 2026"
    },
    {
      "name": "Field Notes",
      "meta": "Editorial · 2025"
    },
    {
      "name": "Common Ground",
      "meta": "Website · 2025"
    },
    {
      "name": "Low Tide",
      "meta": "Packaging · 2024"
    },
    {
      "name": "North Room",
      "meta": "Interiors · 2023"
    },
    {
      "name": "Small Hours",
      "meta": "Campaign · 2022"
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#e9e7e2",
    "text": "#171717",
    "muted": "#6b6862",
    "frame": "#cfccc4",
    "badge": "#171717",
    "badgeText": "#e9e7e2"
  },
  "motion": {
    "develop": 0.8,
    "restore": 0.5,
    "follow": 0.3,
    "invert": true,
    "band": "touch"
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-negative-develop-hover-cards",
  defaults,
  fields: [{"path":"heading","maxLength":60},{"path":"label","maxLength":40},{"path":"badge","maxLength":16},{"path":"cards.0.name","maxLength":48},{"path":"cards.0.meta","maxLength":60},{"path":"cards.1.name","maxLength":48},{"path":"cards.1.meta","maxLength":60},{"path":"cards.2.name","maxLength":48},{"path":"cards.2.meta","maxLength":60},{"path":"cards.3.name","maxLength":48},{"path":"cards.3.meta","maxLength":60},{"path":"cards.4.name","maxLength":48},{"path":"cards.4.meta","maxLength":60},{"path":"cards.5.name","maxLength":48},{"path":"cards.5.meta","maxLength":60}],
  links: [],
  slots: [{"path":"media.0","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.1","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.2","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.3","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.4","width":1200,"height":960,"fit":"cover","resize":true},{"path":"media.5","width":1200,"height":960,"fit":"cover","resize":true}],
  motions: [{"path":"motion.develop","type":"range","min":0.3,"max":2},{"path":"motion.restore","type":"range","min":0.2,"max":2},{"path":"motion.follow","type":"range","min":0.05,"max":1.2}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
