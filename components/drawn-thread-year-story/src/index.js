// Drawn thread year story
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Our story",
  "heading": "Twelve years at the wheel on Mossgate Lane",
  "note": "We started Mossgate Pottery because we wanted plates that felt good to hold and didn't chip in the dishwasher. We still make every piece in the back room, a few steps from the counter where you buy it.\n\nThis page is the long version: the kilns, the orders, the mistakes, and the people who stayed.",
  "signName": "Founder names",
  "signRole": "Founders",
  "founder": {
    "type": "image",
    "src": "",
    "alt": "",
    "fitMode": "cover",
    "focalX": 50,
    "focalY": 50
  },
  "timelineLabel": "Timeline",
  "years": [
    {
      "year": "2014",
      "title": "A shared kiln and forty mugs",
      "story": "We rented two shelves in a community kiln and spent the winter throwing mugs in a spare bedroom. Forty survived the first firing. We sold them at the Saturday market and spent the money on more clay.",
      "caption": "",
      "photo": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "2016",
      "title": "Our first café order",
      "story": "A café on the high street asked for two hundred cups in one glaze. It took four months and three test batches before the colour matched from cup to cup. Most of those cups are still on their shelves.",
      "caption": "",
      "photo": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "2018",
      "title": "A shopfront on Mossgate Lane",
      "story": "We took over an old bike shop with a workshop at the back. The front became the shop and the back became the studio. You can still see tyre marks on the floorboards if you look.",
      "caption": "",
      "photo": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "2019",
      "title": "Tuesday evening classes",
      "story": "Neighbours kept stopping to watch through the window, so we put a long table in the studio and started a six-week course. It has been full ever since, and we are slowly working through the waiting list.",
      "caption": "",
      "photo": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "2022",
      "title": "A bigger kiln, and less waste",
      "story": "We replaced our first kiln with a larger, more efficient one and started reclaiming trimmings into fresh clay. Very little of what we cut away ends up in the bin now.",
      "caption": "",
      "photo": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "year": "2025",
      "title": "Two apprentices",
      "story": "Maya and Theo joined as our first apprentices. Between the four of us we make around three hundred pieces a month, and every one still passes through someone's hands at the glazing table.",
      "caption": "",
      "photo": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "quote": "We would rather make fewer things and know each one of them.",
  "quoteBy": "Founder name",
  "todayLabel": "Today",
  "closing": "Come and see the studio. The kiln is usually on.",
  "cta": {
    "text": "Visit the shop",
    "link": "#"
  },
  "cta2": {
    "text": "Book a class",
    "link": "#"
  },
  "style": {
    "paper": "#dcd8cd",
    "ink": "#23221e",
    "muted": "#57564e",
    "line": "#b8b3a6",
    "line2": "#8e897d",
    "accent": "#9a3d20",
    "surface": "#cfcabe",
    "base": "#faf8f4",
    "text": "#1c1b18",
    "subtle": "#5f5c55",
    "rule": "#dedad1",
    "highlight": "#b4472a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 3,
    "photoRatio": "4:3",
    "photoSide": "right",
    "quoteAt": "middle",
    "counter": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-drawn-thread-year-story",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":80,"required":true},{"path":"note","maxLength":600,"required":true},{"path":"signName","maxLength":60},{"path":"signRole","maxLength":60},{"path":"timelineLabel","maxLength":24},{"path":"years.0.year","maxLength":12,"required":true},{"path":"years.0.title","maxLength":60,"required":true},{"path":"years.0.story","maxLength":420,"required":true},{"path":"years.0.caption","maxLength":80},{"path":"years.1.year","maxLength":12,"required":true},{"path":"years.1.title","maxLength":60,"required":true},{"path":"years.1.story","maxLength":420,"required":true},{"path":"years.1.caption","maxLength":80},{"path":"years.2.year","maxLength":12,"required":true},{"path":"years.2.title","maxLength":60,"required":true},{"path":"years.2.story","maxLength":420,"required":true},{"path":"years.2.caption","maxLength":80},{"path":"years.3.year","maxLength":12,"required":true},{"path":"years.3.title","maxLength":60,"required":true},{"path":"years.3.story","maxLength":420,"required":true},{"path":"years.3.caption","maxLength":80},{"path":"years.4.year","maxLength":12,"required":true},{"path":"years.4.title","maxLength":60,"required":true},{"path":"years.4.story","maxLength":420,"required":true},{"path":"years.4.caption","maxLength":80},{"path":"years.5.year","maxLength":12,"required":true},{"path":"years.5.title","maxLength":60,"required":true},{"path":"years.5.story","maxLength":420,"required":true},{"path":"years.5.caption","maxLength":80},{"path":"quote","maxLength":200},{"path":"quoteBy","maxLength":48},{"path":"todayLabel","maxLength":16},{"path":"closing","maxLength":90},{"path":"cta.text","maxLength":24},{"path":"cta2.text","maxLength":24}],
  links: [{"path":"cta.link","maxLength":600},{"path":"cta2.link","maxLength":600}],
  slots: [{"path":"founder","width":400,"height":400,"fit":"cover"},{"path":"years.0.photo","width":1200,"height":900,"fit":"cover"},{"path":"years.1.photo","width":1200,"height":900,"fit":"cover"},{"path":"years.2.photo","width":1200,"height":900,"fit":"cover"},{"path":"years.3.photo","width":1200,"height":900,"fit":"cover"},{"path":"years.4.photo","width":1200,"height":900,"fit":"cover"},{"path":"years.5.photo","width":1200,"height":900,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":16}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
