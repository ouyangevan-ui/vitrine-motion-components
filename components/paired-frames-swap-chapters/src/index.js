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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22983.9999999999999%22%20cy%3D%22240%22%20r%3D%22144%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20216%201500%20C%20240%201050%2C%20480%20900%2C%20744%20900%20C%201008%20900%2C%201248%201050%2C%201272%201500%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20x%3D%22663.36%22%20y%3D%22750%22%20width%3D%22161.28%22%20height%3D%22180%22%20rx%3D%2257.599999999999994%22%20fill%3D%22%231c2312%22%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22630%22%20r%3D%22192%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22983.9999999999999%22%20cy%3D%22240%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2024%201500%20C%2048%201050%2C%20288%20900%2C%20552%20900%20C%20816%20900%2C%201056%201050%2C%201080%201500%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20x%3D%22471.36%22%20y%3D%22750%22%20width%3D%22161.28%22%20height%3D%22180%22%20rx%3D%2257.599999999999994%22%20fill%3D%22%232a2e36%22%2F%3E%3Ccircle%20cx%3D%22552%22%20cy%3D%22630%22%20r%3D%22192%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22983.9999999999999%22%20cy%3D%22240%22%20r%3D%22144%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20120%201500%20C%20144%201050%2C%20384%20900%2C%20648%20900%20C%20912%20900%2C%201152%201050%2C%201176%201500%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22567.36%22%20y%3D%22750%22%20width%3D%22161.28%22%20height%3D%22180%22%20rx%3D%2257.599999999999994%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22648%22%20cy%3D%22630%22%20r%3D%22192%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
