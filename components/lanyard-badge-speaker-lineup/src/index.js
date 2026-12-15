// Lanyard badge speaker lineup
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Speakers",
  "heading": "Who's on stage this year",
  "intro": "Two days, three rooms and a lineup of people who make things for a living. Pick a room to see who's in it.",
  "allLabel": "All speakers",
  "tracks": [
    {
      "name": "Main Stage"
    },
    {
      "name": "Studio"
    },
    {
      "name": "Workshops"
    },
    {
      "name": ""
    }
  ],
  "keynoteLabel": "Keynote",
  "bioLabel": "Read bio",
  "speakers": [
    {
      "name": "Odile Marchetti",
      "role": "Design Director",
      "org": "Fernway Studio",
      "talk": "Slow interfaces for a fast world",
      "when": "Day 1 · 09:30",
      "track": "1",
      "bio": "Odile leads a small studio that designs tools for archivists, librarians and anyone who works with a lot of old paper. Before that she spent a decade on public transport signage. She is happiest when a design gets out of the way.",
      "more": {
        "text": "Website",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Kwame Asante-Reid",
      "role": "Head of Research",
      "org": "Tallyport",
      "talk": "What we learned by deleting half our product",
      "when": "Day 2 · 09:30",
      "track": "1",
      "bio": "Kwame runs research for a payroll company used by thousands of small businesses. Last year his team argued for removing features instead of adding them, and kept the data to prove it. He will show what happened next.",
      "more": {
        "text": "Website",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Hana Lindqvist",
      "role": "Product Designer",
      "org": "Moorgate Health",
      "talk": "Designing forms people actually finish",
      "when": "Day 1 · 11:00",
      "track": "1",
      "bio": "Hana designs patient-facing forms for a hospital group. Her favorite metric is the number of phone calls a form makes unnecessary.",
      "more": {
        "text": "Talk details",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Rafael Ibarra",
      "role": "Creative Technologist",
      "org": "Independent",
      "talk": "Building with cardboard, tape and a browser",
      "when": "Day 1 · 14:00",
      "track": "2",
      "bio": "Rafael builds quick, physical mock-ups for museums and theaters. He will bring a box of cardboard and show how much you can learn before writing a line of production code.",
      "more": {
        "text": "Website",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Mei Tanaka-Hall",
      "role": "Content Designer",
      "org": "Brightwater Council",
      "talk": "Plain words for difficult letters",
      "when": "Day 1 · 15:30",
      "track": "2",
      "bio": "Mei rewrites the letters that local government sends when something has gone wrong: unpaid bills, missed appointments, appeals. She collects before-and-after examples.",
      "more": {
        "text": "Talk details",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Sean O'Fallon",
      "role": "Accessibility Lead",
      "org": "Lantern Books",
      "talk": "Hands-on: testing with a screen reader",
      "when": "Day 2 · 10:30",
      "track": "3",
      "bio": "Sean has tested reading apps with blind and low-vision readers for eight years. Bring a laptop: this workshop is mostly doing, with very little talking.",
      "more": {
        "text": "Workshop page",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Priya Venkataraman",
      "role": "Design Systems Lead",
      "org": "Quillfeather",
      "talk": "A design system for a team of three",
      "when": "Day 2 · 13:30",
      "track": "1",
      "bio": "Priya looks after the design system at a small software company where everyone has two jobs. Her talk is about doing just enough, and writing it down.",
      "more": {
        "text": "Website",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Tomasz Wierzba",
      "role": "Illustrator",
      "org": "Kestrel & Co.",
      "talk": "Hands-on: drawing icons that say one thing",
      "when": "Day 2 · 15:00",
      "track": "3",
      "bio": "Tomasz has drawn icon sets for transit maps, banks and a very popular weather app. In this workshop you will draw, swap and redraw until every icon says one thing clearly.",
      "more": {
        "text": "Workshop page",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "footnote": "Tickets include every talk, both days. Workshops have limited seats.",
  "cta": {
    "text": "Get tickets",
    "link": "#"
  },
  "cta2": {
    "text": "See the programme",
    "link": "#"
  },
  "a11y": {
    "rooms": "{heading} rooms",
    "bio": "{name} bio",
    "close": "Close bio",
    "all": "All {total} speakers",
    "count": "{n} of {total} speakers: {room}"
  },
  "style": {
    "paper": "#eef0f7",
    "ink": "#14143a",
    "muted": "#4c4f6b",
    "line": "#d3d6e6",
    "card": "#ffffff",
    "dim": "#dcdde6",
    "sheet": "#fdf7e6",
    "stage": "#1b1f5e",
    "rail": "#2a2d55",
    "light": "#ffe9a8",
    "tone1": "#ff6b4a",
    "tone2": "#46c2b3",
    "tone3": "#b49cff",
    "tone4": "#ffc93c",
    "onTone": "#14143a",
    "accent": "#d23a20",
    "onAccent": "#ffffff",
    "base": "#f6f5f1",
    "text": "#1c1b22",
    "subtle": "#5c5a66",
    "rule": "#d9d7de",
    "highlight": "#3b5bdb",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 16,
    "keynotes": "2",
    "tracks": true,
    "lights": true,
    "swing": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-lanyard-badge-speaker-lineup",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":200},{"path":"allLabel","maxLength":18},{"path":"tracks.0.name","maxLength":20},{"path":"tracks.1.name","maxLength":20},{"path":"tracks.2.name","maxLength":20},{"path":"tracks.3.name","maxLength":20},{"path":"keynoteLabel","maxLength":16},{"path":"bioLabel","maxLength":16,"required":true},{"path":"speakers.0.name","maxLength":32},{"path":"speakers.0.role","maxLength":40},{"path":"speakers.0.org","maxLength":40},{"path":"speakers.0.talk","maxLength":90},{"path":"speakers.0.when","maxLength":28},{"path":"speakers.0.track","maxLength":24},{"path":"speakers.0.bio","maxLength":600},{"path":"speakers.0.more.text","maxLength":24},{"path":"speakers.1.name","maxLength":32},{"path":"speakers.1.role","maxLength":40},{"path":"speakers.1.org","maxLength":40},{"path":"speakers.1.talk","maxLength":90},{"path":"speakers.1.when","maxLength":28},{"path":"speakers.1.track","maxLength":24},{"path":"speakers.1.bio","maxLength":600},{"path":"speakers.1.more.text","maxLength":24},{"path":"speakers.2.name","maxLength":32},{"path":"speakers.2.role","maxLength":40},{"path":"speakers.2.org","maxLength":40},{"path":"speakers.2.talk","maxLength":90},{"path":"speakers.2.when","maxLength":28},{"path":"speakers.2.track","maxLength":24},{"path":"speakers.2.bio","maxLength":600},{"path":"speakers.2.more.text","maxLength":24},{"path":"speakers.3.name","maxLength":32},{"path":"speakers.3.role","maxLength":40},{"path":"speakers.3.org","maxLength":40},{"path":"speakers.3.talk","maxLength":90},{"path":"speakers.3.when","maxLength":28},{"path":"speakers.3.track","maxLength":24},{"path":"speakers.3.bio","maxLength":600},{"path":"speakers.3.more.text","maxLength":24},{"path":"speakers.4.name","maxLength":32},{"path":"speakers.4.role","maxLength":40},{"path":"speakers.4.org","maxLength":40},{"path":"speakers.4.talk","maxLength":90},{"path":"speakers.4.when","maxLength":28},{"path":"speakers.4.track","maxLength":24},{"path":"speakers.4.bio","maxLength":600},{"path":"speakers.4.more.text","maxLength":24},{"path":"speakers.5.name","maxLength":32},{"path":"speakers.5.role","maxLength":40},{"path":"speakers.5.org","maxLength":40},{"path":"speakers.5.talk","maxLength":90},{"path":"speakers.5.when","maxLength":28},{"path":"speakers.5.track","maxLength":24},{"path":"speakers.5.bio","maxLength":600},{"path":"speakers.5.more.text","maxLength":24},{"path":"speakers.6.name","maxLength":32},{"path":"speakers.6.role","maxLength":40},{"path":"speakers.6.org","maxLength":40},{"path":"speakers.6.talk","maxLength":90},{"path":"speakers.6.when","maxLength":28},{"path":"speakers.6.track","maxLength":24},{"path":"speakers.6.bio","maxLength":600},{"path":"speakers.6.more.text","maxLength":24},{"path":"speakers.7.name","maxLength":32},{"path":"speakers.7.role","maxLength":40},{"path":"speakers.7.org","maxLength":40},{"path":"speakers.7.talk","maxLength":90},{"path":"speakers.7.when","maxLength":28},{"path":"speakers.7.track","maxLength":24},{"path":"speakers.7.bio","maxLength":600},{"path":"speakers.7.more.text","maxLength":24},{"path":"footnote","maxLength":140},{"path":"cta.text","maxLength":24},{"path":"cta2.text","maxLength":24},{"path":"a11y.rooms","maxLength":40},{"path":"a11y.bio","maxLength":40},{"path":"a11y.close","maxLength":24},{"path":"a11y.all","maxLength":40},{"path":"a11y.count","maxLength":48}],
  links: [{"path":"speakers.0.more.link","maxLength":300},{"path":"speakers.1.more.link","maxLength":300},{"path":"speakers.2.more.link","maxLength":300},{"path":"speakers.3.more.link","maxLength":300},{"path":"speakers.4.more.link","maxLength":300},{"path":"speakers.5.more.link","maxLength":300},{"path":"speakers.6.more.link","maxLength":300},{"path":"speakers.7.more.link","maxLength":300},{"path":"cta.link","maxLength":300},{"path":"cta2.link","maxLength":300}],
  slots: [{"path":"speakers.0.media","width":800,"height":1000,"fit":"cover"},{"path":"speakers.1.media","width":800,"height":1000,"fit":"cover"},{"path":"speakers.2.media","width":800,"height":1000,"fit":"cover"},{"path":"speakers.3.media","width":800,"height":1000,"fit":"cover"},{"path":"speakers.4.media","width":800,"height":1000,"fit":"cover"},{"path":"speakers.5.media","width":800,"height":1000,"fit":"cover"},{"path":"speakers.6.media","width":800,"height":1000,"fit":"cover"},{"path":"speakers.7.media","width":800,"height":1000,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
