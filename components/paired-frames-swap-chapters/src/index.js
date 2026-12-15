// Paired frames swap chapters
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "kicker": "How we work",
  "heading": "Three stages, one team that stays with you",
  "chapters": [
    {
      "title": "Research",
      "intro": "We start by watching how people actually use what you have, before anyone draws a screen.",
      "p1": "Interviews",
      "t1": "Short sessions with the people who use the product every day.",
      "p2": "Analytics review",
      "t2": "Where people get stuck, measured over weeks, not guessed.",
      "p3": "Opportunity map",
      "t3": "One page that ranks what to fix first.",
      "caption": "Field visit, week two",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22%23eae6de%22%20%2F%3E%3Crect%20x%3D%22168%22%20y%3D%22180%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f2c14e%22%20transform%3D%22rotate(-4%20288%20300)%22%2F%3E%3Crect%20x%3D%22168%22%20y%3D%22480%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f0a6a0%22%20transform%3D%22rotate(1%20288%20600)%22%2F%3E%3Crect%20x%3D%22168%22%20y%3D%22780%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23a9d2b0%22%20transform%3D%22rotate(-3%20288%20900)%22%2F%3E%3Crect%20x%3D%22168%22%20y%3D%221080%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%239fc3e6%22%20transform%3D%22rotate(2%20288%201200)%22%2F%3E%3Crect%20x%3D%22468%22%20y%3D%22180%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f0a6a0%22%20transform%3D%22rotate(3%20588%20300)%22%2F%3E%3Crect%20x%3D%22468%22%20y%3D%22480%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23a9d2b0%22%20transform%3D%22rotate(-1%20588%20600)%22%2F%3E%3Crect%20x%3D%22468%22%20y%3D%22780%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%239fc3e6%22%20transform%3D%22rotate(4%20588%20900)%22%2F%3E%3Crect%20x%3D%22468%22%20y%3D%221080%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f2c14e%22%20transform%3D%22rotate(0%20588%201200)%22%2F%3E%3Crect%20x%3D%22768%22%20y%3D%22180%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23a9d2b0%22%20transform%3D%22rotate(1%20888%20300)%22%2F%3E%3Crect%20x%3D%22768%22%20y%3D%22480%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%239fc3e6%22%20transform%3D%22rotate(-3%20888%20600)%22%2F%3E%3Crect%20x%3D%22768%22%20y%3D%22780%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f2c14e%22%20transform%3D%22rotate(2%20888%20900)%22%2F%3E%3Crect%20x%3D%22768%22%20y%3D%221080%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f0a6a0%22%20transform%3D%22rotate(-2%20888%201200)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "title": "Design",
      "intro": "We sketch fast, test early and only polish what survives a real user.",
      "p1": "Prototypes",
      "t1": "Clickable drafts in days, tested with five people at a time.",
      "p2": "Design system",
      "t2": "Shared parts so every new screen starts consistent.",
      "p3": "Content",
      "t3": "Words written alongside the layout, not poured in at the end.",
      "caption": "Usability test, round three",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Crect%20x%3D%22168%22%20y%3D%22270%22%20width%3D%22864%22%20height%3D%22960%22%20fill%3D%22%23fffdf6%22%20rx%3D%2224%22%2F%3E%3Cline%20x1%3D%22600%22%20y1%3D%22270%22%20x2%3D%22600%22%20y2%3D%221230%22%20stroke%3D%22%238fb0c9%22%20stroke-width%3D%227.2%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Ccircle%20cx%3D%22384%22%20cy%3D%22600%22%20r%3D%22120%22%20fill%3D%22none%22%20stroke%3D%22%23223142%22%20stroke-width%3D%229.6%22%2F%3E%3Crect%20x%3D%22264%22%20y%3D%22870%22%20width%3D%22240%22%20height%3D%22180%22%20fill%3D%22none%22%20stroke%3D%22%23223142%22%20stroke-width%3D%229.6%22%2F%3E%3Cpath%20d%3D%22M%20696%20930%20L%20840%20540%20L%20960%20930%20Z%22%20fill%3D%22none%22%20stroke%3D%22%23e2703a%22%20stroke-width%3D%2212%22%2F%3E%3Cline%20x1%3D%22744%22%20y1%3D%221290%22%20x2%3D%221080%22%20y2%3D%22840%22%20stroke%3D%22%23e0b13a%22%20stroke-width%3D%2236%22%20stroke-linecap%3D%22round%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "title": "Delivery",
      "intro": "We stay through launch and the months after, working inside your team.",
      "p1": "Build support",
      "t1": "Designers pairing with developers until the details match.",
      "p2": "Launch",
      "t2": "Staged releases with a way back if something breaks.",
      "p3": "Measure",
      "t3": "Checking the numbers we promised at the start.",
      "caption": "Launch day",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Crect%20x%3D%22240%22%20y%3D%22450%22%20width%3D%22720%22%20height%3D%22570%22%20fill%3D%22%23223142%22%20rx%3D%2224%22%2F%3E%3Crect%20x%3D%22276%22%20y%3D%22495%22%20width%3D%22648%22%20height%3D%22480%22%20fill%3D%22%23f6f9fc%22%20%2F%3E%3Crect%20x%3D%22168%22%20y%3D%221020%22%20width%3D%22864%22%20height%3D%2260%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%22360%22%20y%3D%22600%22%20width%3D%2248%22%20height%3D%2260%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%22444%22%20y%3D%22615%22%20width%3D%22360%22%20height%3D%2230%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%22360%22%20y%3D%22705%22%20width%3D%2248%22%20height%3D%2260%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%22444%22%20y%3D%22720%22%20width%3D%22360%22%20height%3D%2230%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%22360%22%20y%3D%22810%22%20width%3D%2248%22%20height%3D%2260%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%22444%22%20y%3D%22825%22%20width%3D%22360%22%20height%3D%2230%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "style": {
    "paper": "#f1f0ec",
    "ink": "#151517",
    "frame": "#dcdad3",
    "accent": "#3b5bdb",
    "brand": "#f1f0ec"
  },
  "motion": {
    "glideMs": 80,
    "swap": 0.35,
    "palette": "theme"
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-paired-frames-swap-chapters",
  defaults,
  fields: [{"path":"kicker","maxLength":24},{"path":"heading","maxLength":60},{"path":"chapters.0.title","maxLength":30,"required":true},{"path":"chapters.0.intro","maxLength":220},{"path":"chapters.0.p1","maxLength":28},{"path":"chapters.0.t1","maxLength":120},{"path":"chapters.0.p2","maxLength":28},{"path":"chapters.0.t2","maxLength":120},{"path":"chapters.0.p3","maxLength":28},{"path":"chapters.0.t3","maxLength":120},{"path":"chapters.0.caption","maxLength":48},{"path":"chapters.1.title","maxLength":30,"required":true},{"path":"chapters.1.intro","maxLength":220},{"path":"chapters.1.p1","maxLength":28},{"path":"chapters.1.t1","maxLength":120},{"path":"chapters.1.p2","maxLength":28},{"path":"chapters.1.t2","maxLength":120},{"path":"chapters.1.p3","maxLength":28},{"path":"chapters.1.t3","maxLength":120},{"path":"chapters.1.caption","maxLength":48},{"path":"chapters.2.title","maxLength":30,"required":true},{"path":"chapters.2.intro","maxLength":220},{"path":"chapters.2.p1","maxLength":28},{"path":"chapters.2.t1","maxLength":120},{"path":"chapters.2.p2","maxLength":28},{"path":"chapters.2.t2","maxLength":120},{"path":"chapters.2.p3","maxLength":28},{"path":"chapters.2.t3","maxLength":120},{"path":"chapters.2.caption","maxLength":48}],
  links: [],
  slots: [{"path":"chapters.0.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"chapters.1.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"chapters.2.media","width":1200,"height":1500,"fit":"cover","resize":false}],
  motions: [{"path":"motion.glideMs","type":"range","min":0,"max":200},{"path":"motion.swap","type":"range","min":0.2,"max":0.6}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
