// Gumball crank hello close
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Say hello",
  "heading": "Hi there. Want to make something *together*?",
  "lede": "I'm always up for a good brief, a weird side project or just a chat about type.",
  "email": "hello@pinwheel-studio.example",
  "emailLink": "mailto:hello@pinwheel-studio.example",
  "stickers": [
    {
      "text": "Open to new projects"
    },
    {
      "text": "Illustration & UI"
    },
    {
      "text": "Based wherever the Wi-Fi is"
    }
  ],
  "links": [
    {
      "text": "Instagram",
      "link": "#"
    },
    {
      "text": "Dribbble",
      "link": "#"
    },
    {
      "text": "LinkedIn",
      "link": "#"
    }
  ],
  "machine": {
    "tag": "1 hello = 1 gumball"
  },
  "crankHint": "turn me!",
  "surprises": [
    {
      "text": "Fun fact: I sketch every logo on paper first."
    },
    {
      "text": "Current obsession: drawing tiny chairs."
    },
    {
      "text": "You found the last one. Go on, write to me!"
    }
  ],
  "a11y": {
    "crank": "Turn the crank for a surprise",
    "step": "Surprise {n} of {total}",
    "again": "Turn again for the next one"
  },
  "style": {
    "ground": "#fff3e4",
    "ink": "#2d2a6e",
    "accent": "#e8533a",
    "body": "#f7a5b8",
    "chip1": "#ffd75e",
    "chip2": "#9ee6c9",
    "chip3": "#bfd9ff",
    "bead1": "#e8533a",
    "bead2": "#4fc9a0",
    "bead3": "#ffc93c",
    "bead4": "#6faef5",
    "text": "#3b3870",
    "muted": "#6e6a92",
    "glass": "#eef6ff",
    "highlight": "#ffffff",
    "paper": "#fffdf6",
    "focus": "#2d2a6e",
    "base": "#fff3e4",
    "themeAccent": "#e8533a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "mirror": false,
    "radius": 20,
    "beads": 16,
    "showNumber": false
  },
  "font": {
    "display": "",
    "body": "",
    "mono": "",
    "hand": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-gumball-crank-hello-close",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":72,"required":true},{"path":"lede","maxLength":140},{"path":"email","maxLength":48},{"path":"stickers.0.text","maxLength":28},{"path":"stickers.1.text","maxLength":28},{"path":"stickers.2.text","maxLength":28},{"path":"links.0.text","maxLength":20},{"path":"links.1.text","maxLength":20},{"path":"links.2.text","maxLength":20},{"path":"machine.tag","maxLength":24},{"path":"crankHint","maxLength":20},{"path":"surprises.0.text","maxLength":90},{"path":"surprises.1.text","maxLength":90},{"path":"surprises.2.text","maxLength":90},{"path":"a11y.crank","maxLength":48},{"path":"a11y.step","maxLength":40},{"path":"a11y.again","maxLength":40}],
  links: [{"path":"emailLink","maxLength":300},{"path":"links.0.link","maxLength":300},{"path":"links.1.link","maxLength":300},{"path":"links.2.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40},{"path":"motion.beads","type":"range","min":10,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
