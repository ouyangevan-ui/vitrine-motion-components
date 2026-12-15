// Heading ink flips under rising panel
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "heading": "Built to be repaired",
  "sub": "Every part can be replaced",
  "text": "Our bikes are made from standard parts, so any local shop can fix them. We publish every drawing and sell every spare, because a bike you can repair is a bike you keep.",
  "note": "Workshop notes",
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221080%22%20viewBox%3D%220%200%201920%201080%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22842.4%22%20width%3D%221920%22%20height%3D%22237.6%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Ccircle%20cx%3D%22614.4%22%20cy%3D%22669.6%22%20r%3D%22172.8%22%20fill%3D%22none%22%20stroke%3D%22%23223142%22%20stroke-width%3D%2219.4%22%2F%3E%3Ccircle%20cx%3D%221305.6%22%20cy%3D%22669.6%22%20r%3D%22172.8%22%20fill%3D%22none%22%20stroke%3D%22%23223142%22%20stroke-width%3D%2219.4%22%2F%3E%3Cpath%20d%3D%22M%20614.4%20669.6%20L%20883.2%20453.6%20L%201190.4%20453.6%20L%201305.6%20669.6%20M%20883.2%20453.6%20L%20960%20669.6%20L%20614.4%20669.6%20M%20960%20669.6%20L%201190.4%20453.6%20M%20844.8%20388.8%20h%2086.4%20M%201190.4%20453.6%20L%201152%20367.2%20h%2064.8%22%20stroke%3D%22%23e2703a%22%20stroke-width%3D%2223.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Ccircle%20cx%3D%22984%22%20cy%3D%22600%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22951.8460969082653%22%20cy%3D%22720%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22864%22%20cy%3D%22807.8460969082653%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22840%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22624%22%20cy%3D%22807.8460969082653%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22536.1539030917347%22%20cy%3D%22720%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22504%22%20cy%3D%22600%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22536.1539030917347%22%20cy%3D%22480%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22623.9999999999999%22%20cy%3D%22392.1539030917348%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22360%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22864%22%20cy%3D%22392.1539030917347%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22951.8460969082653%22%20cy%3D%22479.9999999999999%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22600%22%20r%3D%22240%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22600%22%20r%3D%2284%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Crect%20x%3D%22180%22%20y%3D%22930%22%20width%3D%22720%22%20height%3D%2272%22%20rx%3D%2236%22%20fill%3D%22%23223142%22%20transform%3D%22rotate(-25%20540%20975)%22%2F%3E%3Ccircle%20cx%3D%22264%22%20cy%3D%221110%22%20r%3D%2284%22%20fill%3D%22%23223142%22%20%2F%3E%3Ccircle%20cx%3D%22264%22%20cy%3D%221110%22%20r%3D%2236%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "light": "#ffffff",
    "ink": "#161616",
    "panel": "#f3f1ec",
    "line": "#b8915a",
    "shade": "#000000"
  },
  "motion": {
    "hold": 0.12,
    "shade": 0.45,
    "zoom": 1.06,
    "line": true
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-heading-ink-flips-under-rising-panel",
  defaults,
  fields: [{"path":"heading","maxLength":60},{"path":"sub","maxLength":80},{"path":"text","maxLength":400},{"path":"note","maxLength":60}],
  links: [],
  slots: [{"path":"media.0","width":1920,"height":1080,"fit":"cover"},{"path":"media.1","width":1200,"height":1500,"fit":"cover","resize":true}],
  motions: [{"path":"motion.hold","type":"range","min":0.04,"max":0.3},{"path":"motion.shade","type":"range","min":0,"max":0.8},{"path":"motion.zoom","type":"range","min":1,"max":1.15}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
