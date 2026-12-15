// Hairline crossing words heading
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "upper": "Slow",
  "lower": "MADE",
  "text": "Furniture built one piece at a time, from timber we can trace back to the forest.",
  "items": [
    {
      "title": "Oak",
      "text": "Dense, honest and darker with age."
    },
    {
      "title": "Ash",
      "text": "Pale, springy and light on its feet."
    },
    {
      "title": "Walnut",
      "text": "Rich grain for the pieces you keep longest."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%221200%22%20viewBox%3D%220%200%20960%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22%23c79a62%22%20%2F%3E%3Cpath%20d%3D%22M%200%200%20C%2048%20360%2C%20-38.4%20720%2C%2019.2%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%2073.8%200%20C%20121.8%20360%2C%2035.4%20720%2C%2093%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20147.7%200%20C%20195.7%20360%2C%20109.3%20720%2C%20166.9%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20221.5%200%20C%20269.5%20360%2C%20183.1%20720%2C%20240.7%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20295.4%200%20C%20343.4%20360%2C%20257%20720%2C%20314.6%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20369.2%200%20C%20417.2%20360%2C%20330.8%20720%2C%20388.4%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20443.1%200%20C%20491.1%20360%2C%20404.7%20720%2C%20462.3%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20516.9%200%20C%20564.9%20360%2C%20478.5%20720%2C%20536.1%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20590.8%200%20C%20638.8%20360%2C%20552.4%20720%2C%20610%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20664.6%200%20C%20712.6%20360%2C%20626.2%20720%2C%20683.8%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20738.5%200%20C%20786.5%20360%2C%20700.1%20720%2C%20757.7%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20812.3%200%20C%20860.3%20360%2C%20773.9%20720%2C%20831.5%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20886.2%200%20C%20934.2%20360%2C%20847.8%20720%2C%20905.4%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20960%200%20C%201008%20360%2C%20921.6%20720%2C%20979.2%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22576%22%20cy%3D%22540%22%20rx%3D%2248%22%20ry%3D%2296%22%20fill%3D%22none%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%229.6%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%221200%22%20viewBox%3D%220%200%20960%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22%23e6d3b0%22%20%2F%3E%3Cpath%20d%3D%22M%200%200%20C%2048%20360%2C%20-38.4%20720%2C%2019.2%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%2073.8%200%20C%20121.8%20360%2C%2035.4%20720%2C%2093%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20147.7%200%20C%20195.7%20360%2C%20109.3%20720%2C%20166.9%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20221.5%200%20C%20269.5%20360%2C%20183.1%20720%2C%20240.7%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20295.4%200%20C%20343.4%20360%2C%20257%20720%2C%20314.6%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20369.2%200%20C%20417.2%20360%2C%20330.8%20720%2C%20388.4%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20443.1%200%20C%20491.1%20360%2C%20404.7%20720%2C%20462.3%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20516.9%200%20C%20564.9%20360%2C%20478.5%20720%2C%20536.1%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20590.8%200%20C%20638.8%20360%2C%20552.4%20720%2C%20610%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20664.6%200%20C%20712.6%20360%2C%20626.2%20720%2C%20683.8%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20738.5%200%20C%20786.5%20360%2C%20700.1%20720%2C%20757.7%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20812.3%200%20C%20860.3%20360%2C%20773.9%20720%2C%20831.5%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20886.2%200%20C%20934.2%20360%2C%20847.8%20720%2C%20905.4%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20960%200%20C%201008%20360%2C%20921.6%20720%2C%20979.2%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22576%22%20cy%3D%22540%22%20rx%3D%2248%22%20ry%3D%2296%22%20fill%3D%22none%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%229.6%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%221200%22%20viewBox%3D%220%200%20960%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22%236b4430%22%20%2F%3E%3Cpath%20d%3D%22M%200%200%20C%2048%20360%2C%20-38.4%20720%2C%2019.2%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%2073.8%200%20C%20121.8%20360%2C%2035.4%20720%2C%2093%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20147.7%200%20C%20195.7%20360%2C%20109.3%20720%2C%20166.9%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20221.5%200%20C%20269.5%20360%2C%20183.1%20720%2C%20240.7%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20295.4%200%20C%20343.4%20360%2C%20257%20720%2C%20314.6%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20369.2%200%20C%20417.2%20360%2C%20330.8%20720%2C%20388.4%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20443.1%200%20C%20491.1%20360%2C%20404.7%20720%2C%20462.3%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20516.9%200%20C%20564.9%20360%2C%20478.5%20720%2C%20536.1%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20590.8%200%20C%20638.8%20360%2C%20552.4%20720%2C%20610%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20664.6%200%20C%20712.6%20360%2C%20626.2%20720%2C%20683.8%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20738.5%200%20C%20786.5%20360%2C%20700.1%20720%2C%20757.7%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20812.3%200%20C%20860.3%20360%2C%20773.9%20720%2C%20831.5%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20886.2%200%20C%20934.2%20360%2C%20847.8%20720%2C%20905.4%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20960%200%20C%201008%20360%2C%20921.6%20720%2C%20979.2%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22576%22%20cy%3D%22540%22%20rx%3D%2248%22%20ry%3D%2296%22%20fill%3D%22none%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%229.6%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "ground": "#f4f3ef",
    "ink": "#141414",
    "upper": "#3a3833",
    "line": "#9c9a92"
  },
  "motion": {
    "rise": 0.75,
    "lag": 0.15,
    "line": 0.9,
    "count": 3
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-hairline-crossing-words-heading",
  defaults,
  fields: [{"path":"upper","maxLength":40},{"path":"lower","maxLength":40,"required":true},{"path":"text","maxLength":160},{"path":"items.0.title","maxLength":40},{"path":"items.0.text","maxLength":100},{"path":"items.1.title","maxLength":40},{"path":"items.1.text","maxLength":100},{"path":"items.2.title","maxLength":40},{"path":"items.2.text","maxLength":100}],
  links: [],
  slots: [{"path":"media.0","width":960,"height":1200,"fit":"cover","resize":true},{"path":"media.1","width":960,"height":1200,"fit":"cover","resize":true},{"path":"media.2","width":960,"height":1200,"fit":"cover","resize":true}],
  motions: [{"path":"motion.rise","type":"range","min":0.3,"max":2.5},{"path":"motion.lag","type":"range","min":0,"max":0.8},{"path":"motion.line","type":"range","min":0.2,"max":3},{"path":"motion.count","type":"range","min":1,"max":3}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
