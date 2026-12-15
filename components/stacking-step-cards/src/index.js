// Stacking step cards
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "How it works",
  "heading": "Four steps, no surprises",
  "steps": [
    {
      "title": "Listen",
      "text": "A first call to understand what you sell, who buys it and what has to be true when we're done."
    },
    {
      "title": "Sketch",
      "text": "Rough directions on paper and in the browser, so you can react to something real early."
    },
    {
      "title": "Build",
      "text": "We make the chosen direction properly: copy, pictures, motion and the small details."
    },
    {
      "title": "Launch",
      "text": "We ship it, check it on real phones and stay around for the first few weeks."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22700%22%20width%3D%221200%22%20height%3D%22300%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20424%20300%20L%20584%20300%20C%20604%20400%2C%20724%20460%2C%20704%20600%20C%20684%20700%2C%20604%20740%2C%20504%20740%20C%20404%20740%2C%20324%20700%2C%20304%20600%20C%20284%20460%2C%20404%20400%2C%20424%20300%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20640%20L%201008%20640%20C%20996%20720%2C%20936%20750%2C%20864%20750%20C%20792%20750%2C%20732%20720%2C%20720%20640%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22240%22%20r%3D%22100%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22700%22%20width%3D%221200%22%20height%3D%22300%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20424%20300%20L%20584%20300%20C%20604%20400%2C%20724%20460%2C%20704%20600%20C%20684%20700%2C%20604%20740%2C%20504%20740%20C%20404%20740%2C%20324%20700%2C%20304%20600%20C%20284%20460%2C%20404%20400%2C%20424%20300%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20640%20L%201008%20640%20C%20996%20720%2C%20936%20750%2C%20864%20750%20C%20792%20750%2C%20732%20720%2C%20720%20640%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22240%22%20r%3D%22100%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22700%22%20width%3D%221200%22%20height%3D%22300%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20424%20300%20L%20584%20300%20C%20604%20400%2C%20724%20460%2C%20704%20600%20C%20684%20700%2C%20604%20740%2C%20504%20740%20C%20404%20740%2C%20324%20700%2C%20304%20600%20C%20284%20460%2C%20404%20400%2C%20424%20300%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20720%20640%20L%201008%20640%20C%20996%20720%2C%20936%20750%2C%20864%20750%20C%20792%20750%2C%20732%20720%2C%20720%20640%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22240%22%20r%3D%22100%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22700%22%20width%3D%221200%22%20height%3D%22300%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20424%20300%20L%20584%20300%20C%20604%20400%2C%20724%20460%2C%20704%20600%20C%20684%20700%2C%20604%20740%2C%20504%20740%20C%20404%20740%2C%20324%20700%2C%20304%20600%20C%20284%20460%2C%20404%20400%2C%20424%20300%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20720%20640%20L%201008%20640%20C%20996%20720%2C%20936%20750%2C%20864%20750%20C%20792%20750%2C%20732%20720%2C%20720%20640%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22240%22%20r%3D%22100%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
    "paper": "#ece9e1",
    "slate": "#2a2e36",
    "tint": "#c5d3cc"
  },
  "motion": {
    "gap": 0.2,
    "shrink": 0.04,
    "dim": 0.28,
    "offset": 20
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-stacking-step-cards",
  defaults,
  fields: [{"path":"label","maxLength":60},{"path":"heading","maxLength":48},{"path":"steps.0.title","maxLength":28},{"path":"steps.0.text","maxLength":240},{"path":"steps.1.title","maxLength":28},{"path":"steps.1.text","maxLength":240},{"path":"steps.2.title","maxLength":28},{"path":"steps.2.text","maxLength":240},{"path":"steps.3.title","maxLength":28},{"path":"steps.3.text","maxLength":240}],
  links: [],
  slots: [{"path":"media.0","width":1200,"height":1000,"fit":"cover"},{"path":"media.1","width":1200,"height":1000,"fit":"cover"},{"path":"media.2","width":1200,"height":1000,"fit":"cover"},{"path":"media.3","width":1200,"height":1000,"fit":"cover"}],
  motions: [{"path":"motion.gap","type":"range","min":0,"max":0.6},{"path":"motion.shrink","type":"range","min":0,"max":0.1},{"path":"motion.dim","type":"range","min":0,"max":0.6},{"path":"motion.offset","type":"range","min":0,"max":200}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
