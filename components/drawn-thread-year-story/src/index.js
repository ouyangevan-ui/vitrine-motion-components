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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%22144%22%20y%3D%22270%22%20width%3D%22432%22%20height%3D%22450%22%20fill%3D%22%238b8278%22%20rx%3D%2227%22%2F%3E%3Crect%20x%3D%22240%22%20y%3D%22378%22%20width%3D%22240%22%20height%3D%22216%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Ccircle%20cx%3D%22360%22%20cy%3D%22504%22%20r%3D%2245%22%20fill%3D%22%23f2a33a%22%20%2F%3E%3Crect%20x%3D%22312%22%20y%3D%22126%22%20width%3D%2272%22%20height%3D%22144%22%20fill%3D%22%238b8278%22%20%2F%3E%3Crect%20x%3D%22696%22%20y%3D%22504%22%20width%3D%2281%22%20height%3D%2290%22%20fill%3D%22%23c8553d%22%20rx%3D%229%22%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22504%22%20width%3D%2281%22%20height%3D%2290%22%20fill%3D%22%237a9a6b%22%20rx%3D%229%22%2F%3E%3Crect%20x%3D%22696%22%20y%3D%22360%22%20width%3D%2281%22%20height%3D%2290%22%20fill%3D%22%23e0b98a%22%20rx%3D%229%22%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22360%22%20width%3D%2281%22%20height%3D%2290%22%20fill%3D%22%235d7fa3%22%20rx%3D%229%22%2F%3E%3Crect%20x%3D%22648%22%20y%3D%22612%22%20width%3D%22408%22%20height%3D%2218%22%20fill%3D%22%233a2a20%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Cellipse%20cx%3D%22600%22%20cy%3D%22666%22%20rx%3D%22306%22%20ry%3D%2272%22%20fill%3D%22%23fff8ee%22%20%2F%3E%3Cpath%20d%3D%22M%20360%20378%20L%20840%20378%20L%20792%20648%20L%20408%20648%20Z%22%20fill%3D%22%23fff%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2210.8%22%2F%3E%3Cpath%20d%3D%22M%20828%20432%20q%20108%2018%2027%20126%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2218%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22600%22%20cy%3D%22387%22%20rx%3D%22228%22%20ry%3D%2227%22%20fill%3D%22%236b3e22%22%20%2F%3E%3Cpath%20d%3D%22M%20555%20324%20q%2027%20-45%200%20-90%20q%20-27%20-45%200%20-90%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2210.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M%20600%20324%20q%2027%20-45%200%20-90%20q%20-27%20-45%200%20-90%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2210.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M%20645%20324%20q%2027%20-45%200%20-90%20q%20-27%20-45%200%20-90%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2210.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%23d9e2e8%22%20%2F%3E%3Crect%20x%3D%22180%22%20y%3D%22180%22%20width%3D%22840%22%20height%3D%22585%22%20fill%3D%22%232f4a3a%22%20%2F%3E%3Crect%20x%3D%22240%22%20y%3D%22270%22%20width%3D%22720%22%20height%3D%2272%22%20fill%3D%22%23fff8ee%22%20%2F%3E%3Crect%20x%3D%22264%22%20y%3D%22396%22%20width%3D%22360%22%20height%3D%22288%22%20fill%3D%22%23f6e7c8%22%20%2F%3E%3Crect%20x%3D%22696%22%20y%3D%22396%22%20width%3D%22204%22%20height%3D%22369%22%20fill%3D%22%231f3328%22%20%2F%3E%3Crect%20x%3D%22312%22%20y%3D%22558%22%20width%3D%2245%22%20height%3D%2254%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Crect%20x%3D%22408%22%20y%3D%22558%22%20width%3D%2245%22%20height%3D%2254%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%22504%22%20y%3D%22558%22%20width%3D%2245%22%20height%3D%2254%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22765%22%20width%3D%221200%22%20height%3D%22135%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Cellipse%20cx%3D%22600%22%20cy%3D%22594%22%20rx%3D%22270%22%20ry%3D%2263%22%20fill%3D%22%238b8278%22%20%2F%3E%3Crect%20x%3D%22564%22%20y%3D%22594%22%20width%3D%2272%22%20height%3D%22180%22%20fill%3D%22%236b6259%22%20%2F%3E%3Cpath%20d%3D%22M%20504%20576%20C%20480%20450%2C%20552%20378%2C%20564%20324%20H%20636%20C%20648%20378%2C%20720%20450%2C%20696%20576%20Z%22%20fill%3D%22%23c98a62%22%20%2F%3E%3Ccircle%20cx%3D%22360%22%20cy%3D%22432%22%20r%3D%2245%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3Ccircle%20cx%3D%22840%22%20cy%3D%22432%22%20r%3D%2245%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%2272%22%20y%3D%22405%22%20width%3D%22285.6%22%20height%3D%22315%22%20fill%3D%22%238b8278%22%20rx%3D%2227%22%2F%3E%3Crect%20x%3D%22139.2%22%20y%3D%22480.6%22%20width%3D%22151.2%22%20height%3D%22151.2%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Ccircle%20cx%3D%22214.8%22%20cy%3D%22556.2%22%20r%3D%2231.5%22%20fill%3D%22%23f2a33a%22%20%2F%3E%3Crect%20x%3D%22172.8%22%20y%3D%22304.2%22%20width%3D%2250.4%22%20height%3D%22100.8%22%20fill%3D%22%238b8278%22%20%2F%3E%3Crect%20x%3D%22480%22%20y%3D%22247.5%22%20width%3D%22428.4%22%20height%3D%22472.5%22%20fill%3D%22%238b8278%22%20rx%3D%2227%22%2F%3E%3Crect%20x%3D%22580.8%22%20y%3D%22360.9%22%20width%3D%22226.8%22%20height%3D%22226.8%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Ccircle%20cx%3D%22694.2%22%20cy%3D%22474.3%22%20r%3D%2247.3%22%20fill%3D%22%23f2a33a%22%20%2F%3E%3Crect%20x%3D%22631.2%22%20y%3D%2296.3%22%20width%3D%2275.6%22%20height%3D%22151.2%22%20fill%3D%22%238b8278%22%20%2F%3E%3Crect%20x%3D%2248%22%20y%3D%22720%22%20width%3D%221104%22%20height%3D%2218%22%20fill%3D%22%233a2a20%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Ccircle%20cx%3D%22408%22%20cy%3D%22306%22%20r%3D%2272%22%20fill%3D%22%23d9a98a%22%20%2F%3E%3Cpath%20d%3D%22M%20264%20720%20Q%20408%20342%20552%20720%20Z%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Cpath%20d%3D%22M%20327%20270%20q%2081%20-108%20162%200%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Ccircle%20cx%3D%22792%22%20cy%3D%22306%22%20r%3D%2272%22%20fill%3D%22%23d9a98a%22%20%2F%3E%3Cpath%20d%3D%22M%20648%20720%20Q%20792%20342%20936%20720%20Z%22%20fill%3D%22%235d7fa3%22%20%2F%3E%3Cpath%20d%3D%22M%20711%20270%20q%2081%20-108%20162%200%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Crect%20x%3D%22120%22%20y%3D%22720%22%20width%3D%22960%22%20height%3D%2236%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3C%2Fsvg%3E",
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
