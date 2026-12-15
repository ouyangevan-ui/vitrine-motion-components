// Stacked notes ticker
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "Live from the bakery",
  "heading": "Fresh out of the oven",
  "notes": [
    {
      "name": "Sourdough",
      "line": "Twelve loaves just came out. Still warm."
    },
    {
      "name": "Cardamom buns",
      "line": "Second tray of the morning is ready."
    },
    {
      "name": "Baguettes",
      "line": "Last batch before lunch."
    },
    {
      "name": "Rye",
      "line": "Dark rye is back on the shelf."
    },
    {
      "name": "Croissants",
      "line": "Almond ones are going fast."
    },
    {
      "name": "Focaccia",
      "line": "Rosemary and sea salt, cut to order."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22%23e9c79b%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22720%22%20width%3D%221600%22%20height%3D%22180%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Crect%20x%3D%22128%22%20y%3D%22216%22%20width%3D%221344%22%20height%3D%2213.5%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Cellipse%20cx%3D%22256%22%20cy%3D%22180%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23c98a45%22%20%2F%3E%3Cellipse%20cx%3D%22480%22%20cy%3D%22180%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23a8692f%22%20%2F%3E%3Cellipse%20cx%3D%22704%22%20cy%3D%22180%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23e0a75e%22%20%2F%3E%3Cellipse%20cx%3D%22928%22%20cy%3D%22180%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23c98a45%22%20%2F%3E%3Cellipse%20cx%3D%221152%22%20cy%3D%22180%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23a8692f%22%20%2F%3E%3Cellipse%20cx%3D%221376%22%20cy%3D%22180%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23e0a75e%22%20%2F%3E%3Crect%20x%3D%22128%22%20y%3D%22396%22%20width%3D%221344%22%20height%3D%2213.5%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Cellipse%20cx%3D%22256%22%20cy%3D%22360%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23a8692f%22%20%2F%3E%3Cellipse%20cx%3D%22480%22%20cy%3D%22360%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23e0a75e%22%20%2F%3E%3Cellipse%20cx%3D%22704%22%20cy%3D%22360%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23c98a45%22%20%2F%3E%3Cellipse%20cx%3D%22928%22%20cy%3D%22360%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23a8692f%22%20%2F%3E%3Cellipse%20cx%3D%221152%22%20cy%3D%22360%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23e0a75e%22%20%2F%3E%3Cellipse%20cx%3D%221376%22%20cy%3D%22360%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23c98a45%22%20%2F%3E%3Crect%20x%3D%22128%22%20y%3D%22576%22%20width%3D%221344%22%20height%3D%2213.5%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Cellipse%20cx%3D%22256%22%20cy%3D%22540%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23e0a75e%22%20%2F%3E%3Cellipse%20cx%3D%22480%22%20cy%3D%22540%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23c98a45%22%20%2F%3E%3Cellipse%20cx%3D%22704%22%20cy%3D%22540%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23a8692f%22%20%2F%3E%3Cellipse%20cx%3D%22928%22%20cy%3D%22540%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23e0a75e%22%20%2F%3E%3Cellipse%20cx%3D%221152%22%20cy%3D%22540%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23c98a45%22%20%2F%3E%3Cellipse%20cx%3D%221376%22%20cy%3D%22540%22%20rx%3D%2249.5%22%20ry%3D%2231.5%22%20fill%3D%22%23a8692f%22%20%2F%3E%3Crect%20x%3D%2296%22%20y%3D%22666%22%20width%3D%221408%22%20height%3D%2272%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Ccircle%20cx%3D%221344%22%20cy%3D%22108%22%20r%3D%2254%22%20fill%3D%22%23fff8ee%22%20opacity%3D%22.6%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Cellipse%20cx%3D%2280%22%20cy%3D%2289.6%22%20rx%3D%2257.6%22%20ry%3D%2241.6%22%20fill%3D%22%23c98a45%22%20%2F%3E%3Cpath%20d%3D%22M%2054.4%2080%20q%2025.6%20-16%2051.2%200%22%20stroke%3D%22%23f3d9a9%22%20stroke-width%3D%224.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Ccircle%20cx%3D%2280%22%20cy%3D%2288%22%20r%3D%2254.4%22%20fill%3D%22%23d9984f%22%20%2F%3E%3Cpath%20d%3D%22M%2080%2088%20m%20-32%200%20a%2032%2032%200%201%201%2064%200%20a%2020.8%2020.8%200%201%201%20-41.6%200%20a%209.6%209.6%200%201%201%2019.2%200%22%20stroke%3D%22%23f1cf96%22%20stroke-width%3D%226.4%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%2212.8%22%20y%3D%2267.2%22%20width%3D%22134.4%22%20height%3D%2232%22%20rx%3D%2216%22%20fill%3D%22%23cf9550%22%20transform%3D%22rotate(-20%2080%2083.2)%22%2F%3E%3Cline%20x1%3D%2243.2%22%20y1%3D%2296%22%20x2%3D%2259.2%22%20y2%3D%2283.2%22%20stroke%3D%22%23f3d9a9%22%20stroke-width%3D%224.8%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%2270.4%22%20y1%3D%2284.8%22%20x2%3D%2286.4%22%20y2%3D%2272%22%20stroke%3D%22%23f3d9a9%22%20stroke-width%3D%224.8%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%2297.6%22%20y1%3D%2273.6%22%20x2%3D%22113.6%22%20y2%3D%2260.8%22%20stroke%3D%22%23f3d9a9%22%20stroke-width%3D%224.8%22%20stroke-linecap%3D%22round%22%20%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%2232%22%20y%3D%2260.8%22%20width%3D%2296%22%20height%3D%2251.2%22%20rx%3D%2212.8%22%20fill%3D%22%235a3825%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2273.6%22%20r%3D%222.4%22%20fill%3D%22%23c7a27a%22%20%2F%3E%3Ccircle%20cx%3D%2268.8%22%20cy%3D%2273.6%22%20r%3D%222.4%22%20fill%3D%22%23c7a27a%22%20%2F%3E%3Ccircle%20cx%3D%2289.6%22%20cy%3D%2273.6%22%20r%3D%222.4%22%20fill%3D%22%23c7a27a%22%20%2F%3E%3Ccircle%20cx%3D%22110.4%22%20cy%3D%2273.6%22%20r%3D%222.4%22%20fill%3D%22%23c7a27a%22%20%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%2216%22%20y%3D%22105.6%22%20width%3D%22128%22%20height%3D%2212.8%22%20fill%3D%22%23e0b98a%22%20rx%3D%223.2%22%2F%3E%3Cellipse%20cx%3D%2245.4%22%20cy%3D%2296.6%22%20rx%3D%2211.4%22%20ry%3D%2215%22%20fill%3D%22%23e8a752%22%20transform%3D%22rotate(-28.799999999999997%2045.4%2083.2)%22%2F%3E%3Cellipse%20cx%3D%2262.7%22%20cy%3D%2289.9%22%20rx%3D%2213.7%22%20ry%3D%2217.9%22%20fill%3D%22%23d58a3c%22%20transform%3D%22rotate(-14.399999999999999%2062.7%2083.2)%22%2F%3E%3Cellipse%20cx%3D%2280%22%20cy%3D%2283.2%22%20rx%3D%2216%22%20ry%3D%2220.8%22%20fill%3D%22%23e8a752%22%20transform%3D%22rotate(0%2080%2083.2)%22%2F%3E%3Cellipse%20cx%3D%2297.3%22%20cy%3D%2289.9%22%20rx%3D%2213.7%22%20ry%3D%2217.9%22%20fill%3D%22%23d58a3c%22%20transform%3D%22rotate(14.399999999999999%2097.3%2083.2)%22%2F%3E%3Cellipse%20cx%3D%22114.6%22%20cy%3D%2296.6%22%20rx%3D%2211.4%22%20ry%3D%2215%22%20fill%3D%22%23e8a752%22%20transform%3D%22rotate(28.799999999999997%20114.6%2083.2)%22%2F%3E%3Ccircle%20cx%3D%22124.8%22%20cy%3D%2235.2%22%20r%3D%2211.2%22%20fill%3D%22%23c8553d%22%20opacity%3D%22.5%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%2225.6%22%20y%3D%2254.4%22%20width%3D%22108.8%22%20height%3D%2254.4%22%20rx%3D%228%22%20fill%3D%22%23e3b468%22%2F%3E%3Ccircle%20cx%3D%2241.6%22%20cy%3D%2267.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2272%22%20r%3D%221.9%22%20fill%3D%22%235f8a4a%22%20%2F%3E%3Ccircle%20cx%3D%2241.6%22%20cy%3D%2283.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%2241.6%22%20cy%3D%2299.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%22104%22%20r%3D%221.9%22%20fill%3D%22%235f8a4a%22%20%2F%3E%3Ccircle%20cx%3D%2267.2%22%20cy%3D%2267.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%2267.2%22%20cy%3D%2283.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%2273.6%22%20cy%3D%2288%22%20r%3D%221.9%22%20fill%3D%22%235f8a4a%22%20%2F%3E%3Ccircle%20cx%3D%2267.2%22%20cy%3D%2299.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%2292.8%22%20cy%3D%2267.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%2299.2%22%20cy%3D%2272%22%20r%3D%221.9%22%20fill%3D%22%235f8a4a%22%20%2F%3E%3Ccircle%20cx%3D%2292.8%22%20cy%3D%2283.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%2292.8%22%20cy%3D%2299.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%2299.2%22%20cy%3D%22104%22%20r%3D%221.9%22%20fill%3D%22%235f8a4a%22%20%2F%3E%3Ccircle%20cx%3D%22118.4%22%20cy%3D%2267.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%22118.4%22%20cy%3D%2283.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3Ccircle%20cx%3D%22124.8%22%20cy%3D%2288%22%20r%3D%221.9%22%20fill%3D%22%235f8a4a%22%20%2F%3E%3Ccircle%20cx%3D%22118.4%22%20cy%3D%2299.2%22%20r%3D%223.2%22%20fill%3D%22%23b7792f%22%20%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "shade": "#101114",
    "card": "#f7f6f2",
    "text": "#17181b",
    "light": "#f7f6f2",
    "accent": "#e0573b",
    "line": "#d9d6cf"
  },
  "motion": {
    "every": 2.4,
    "shift": 0.5,
    "show": 3,
    "trail": 0.7
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-stacked-notes-ticker",
  defaults,
  fields: [{"path":"label","maxLength":40},{"path":"heading","maxLength":60},{"path":"notes.0.name","maxLength":32},{"path":"notes.0.line","maxLength":64},{"path":"notes.1.name","maxLength":32},{"path":"notes.1.line","maxLength":64},{"path":"notes.2.name","maxLength":32},{"path":"notes.2.line","maxLength":64},{"path":"notes.3.name","maxLength":32},{"path":"notes.3.line","maxLength":64},{"path":"notes.4.name","maxLength":32},{"path":"notes.4.line","maxLength":64},{"path":"notes.5.name","maxLength":32},{"path":"notes.5.line","maxLength":64}],
  links: [],
  slots: [{"path":"media.0","width":1600,"height":900,"fit":"cover"},{"path":"media.1","width":160,"height":160,"fit":"cover"},{"path":"media.2","width":160,"height":160,"fit":"cover"},{"path":"media.3","width":160,"height":160,"fit":"cover"},{"path":"media.4","width":160,"height":160,"fit":"cover"},{"path":"media.5","width":160,"height":160,"fit":"cover"},{"path":"media.6","width":160,"height":160,"fit":"cover"}],
  motions: [{"path":"motion.every","type":"range","min":1,"max":6},{"path":"motion.shift","type":"range","min":0.2,"max":1.2},{"path":"motion.show","type":"range","min":2,"max":4},{"path":"motion.trail","type":"range","min":0.3,"max":0.9}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
