// Segment bars giant line chapters
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "How we work",
  "chapters": [
    {
      "name": "Listen",
      "line": "We start by listening",
      "text": "A long first conversation about what you sell, who buys it and what has to change."
    },
    {
      "name": "Sketch",
      "line": "Then we sketch, fast",
      "text": "Rough directions you can react to in the first week, not the fifth."
    },
    {
      "name": "Build",
      "line": "We build it properly",
      "text": "Copy, pictures, motion and the small details, all made to last."
    },
    {
      "name": "Launch",
      "line": "And we stay for launch",
      "text": "We ship, test on real phones and stay around for the first few weeks."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221200%22%20viewBox%3D%220%200%201920%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221056%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20422.4%20624%2C%20806.4%20696%2C%201152%20768%20S%201689.6%20648%2C%201920%20720%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20576%20840%2C%201152%201080%2C%201920%20912%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20960%201200%20C%20998.4000000000001%201104%2C%201113.6%201032%2C%201190.4%20983.9999999999999%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221200%22%20viewBox%3D%220%200%201920%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20422.4%20624%2C%20806.4%20696%2C%201152%20768%20S%201689.6%20648%2C%201920%20720%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20576%20840%2C%201152%201080%2C%201920%20912%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20960%201200%20C%20998.4000000000001%201104%2C%201113.6%201032%2C%201190.4%20983.9999999999999%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221200%22%20viewBox%3D%220%200%201920%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22768%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20422.4%20624%2C%20806.4%20696%2C%201152%20768%20S%201689.6%20648%2C%201920%20720%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20576%20840%2C%201152%201080%2C%201920%20912%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20960%201200%20C%20998.4000000000001%201104%2C%201113.6%201032%2C%201190.4%20983.9999999999999%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221200%22%20viewBox%3D%220%200%201920%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221056%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20422.4%20624%2C%20806.4%20696%2C%201152%20768%20S%201689.6%20648%2C%201920%20720%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20576%20840%2C%201152%201080%2C%201920%20912%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20960%201200%20C%20998.4000000000001%201104%2C%201113.6%201032%2C%201190.4%20983.9999999999999%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#121417",
    "text": "#f3f1ea",
    "accent": "#f0a95b",
    "line": "#4a4f58"
  },
  "motion": {
    "length": 1.3,
    "shift": 0.6
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-segment-bars-giant-line-chapters",
  defaults,
  fields: [{"path":"label","maxLength":40},{"path":"chapters.0.name","maxLength":20},{"path":"chapters.0.line","maxLength":60},{"path":"chapters.0.text","maxLength":100},{"path":"chapters.1.name","maxLength":20},{"path":"chapters.1.line","maxLength":60},{"path":"chapters.1.text","maxLength":100},{"path":"chapters.2.name","maxLength":20},{"path":"chapters.2.line","maxLength":60},{"path":"chapters.2.text","maxLength":100},{"path":"chapters.3.name","maxLength":20},{"path":"chapters.3.line","maxLength":60},{"path":"chapters.3.text","maxLength":100}],
  links: [],
  slots: [{"path":"media.0","width":1920,"height":1200,"fit":"cover"},{"path":"media.1","width":1920,"height":1200,"fit":"cover"},{"path":"media.2","width":1920,"height":1200,"fit":"cover"},{"path":"media.3","width":1920,"height":1200,"fit":"cover"}],
  motions: [{"path":"motion.length","type":"range","min":0.7,"max":3},{"path":"motion.shift","type":"range","min":0,"max":0.9}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
