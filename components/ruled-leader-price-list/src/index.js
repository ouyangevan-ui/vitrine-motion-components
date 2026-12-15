// Ruled leader price list
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Treatments & prices",
  "heading": "Treatments, priced plainly",
  "intro": "Facials, massage and small add-ons, each with its time and price.",
  "categories": [
    {
      "name": "Facials",
      "note": "Tailored to your skin on the day.",
      "cta": {
        "text": "Book a facial",
        "link": "#"
      },
      "items": {
        "0": {
          "name": "Signature facial",
          "price": "$135",
          "meta": "60 min",
          "tag": "",
          "desc": "Cleanse, gentle exfoliation, extractions and a mask chosen for you."
        },
        "1": {
          "name": "Calm facial",
          "price": "$120",
          "meta": "50 min",
          "tag": "",
          "desc": "For sensitive or reactive skin, with a cooling finish."
        },
        "2": {
          "name": "Express facial",
          "price": "$75",
          "meta": "30 min",
          "tag": "",
          "desc": "A quick reset between meetings."
        },
        "3": {
          "name": "Enzyme peel",
          "price": "From $150",
          "meta": "45 min",
          "tag": "New",
          "desc": "A light peel, paced to how your skin responds."
        },
        "4": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "5": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "6": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "7": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "8": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "9": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "10": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "11": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        }
      }
    },
    {
      "name": "Massage",
      "note": "Warm room, slow hands, no rush.",
      "cta": {
        "text": "Book a massage",
        "link": "#"
      },
      "items": {
        "0": {
          "name": "Deep tissue",
          "price": "$110 / $150",
          "meta": "60 / 90 min",
          "tag": "",
          "desc": "Firm pressure for tight shoulders and backs."
        },
        "1": {
          "name": "Hot stone",
          "price": "$140",
          "meta": "75 min",
          "tag": "",
          "desc": "Smooth warm stones and long, slow strokes."
        },
        "2": {
          "name": "Lymphatic",
          "price": "$125",
          "meta": "60 min",
          "tag": "",
          "desc": "Light and rhythmic, good after travel."
        },
        "3": {
          "name": "Prenatal",
          "price": "$120",
          "meta": "60 min",
          "tag": "",
          "desc": "Side-lying, with extra pillows, from the second trimester."
        },
        "4": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "5": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "6": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "7": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "8": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "9": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "10": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "11": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        }
      }
    },
    {
      "name": "Add-ons",
      "note": "Add any of these to a facial or massage.",
      "cta": {
        "text": "",
        "link": ""
      },
      "items": {
        "0": {
          "name": "LED light",
          "price": "$30",
          "meta": "15 min",
          "tag": "",
          "desc": ""
        },
        "1": {
          "name": "Brow tidy",
          "price": "$25",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "2": {
          "name": "Scalp massage",
          "price": "$20",
          "meta": "10 min",
          "tag": "",
          "desc": ""
        },
        "3": {
          "name": "Cooling eye mask",
          "price": "$15",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "4": {
          "name": "Hand treatment",
          "price": "$18",
          "meta": "",
          "tag": "V",
          "desc": ""
        },
        "5": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "6": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "7": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "8": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "9": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "10": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        },
        "11": {
          "name": "",
          "price": "",
          "meta": "",
          "tag": "",
          "desc": ""
        }
      }
    }
  ],
  "footnote": "Not sure which treatment suits you? Ask us when you book.",
  "cta": {
    "text": "Book an appointment",
    "link": "#"
  },
  "style": {
    "paper": "#f7f2e9",
    "ink": "#1f2b45",
    "muted": "#56607a",
    "line": "#cdd3df",
    "line2": "#9aa4b8",
    "accent": "#2c6e8a",
    "tint": "#e4ebf2",
    "base": "#faf8f4",
    "surface": "#ffffff",
    "text": "#1a1c21",
    "subtle": "#5d616b",
    "rule": "#dcd8d0",
    "highlight": "#a4572a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 40,
    "mirror": false,
    "layout": "stacked",
    "leaders": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-ruled-leader-price-list",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":56,"required":true},{"path":"intro","maxLength":160},{"path":"categories.0.name","maxLength":28,"required":true},{"path":"categories.0.note","maxLength":110},{"path":"categories.0.cta.text","maxLength":22},{"path":"categories.0.items.0.name","maxLength":40},{"path":"categories.0.items.0.price","maxLength":18},{"path":"categories.0.items.0.meta","maxLength":16},{"path":"categories.0.items.0.tag","maxLength":10},{"path":"categories.0.items.0.desc","maxLength":120},{"path":"categories.0.items.1.name","maxLength":40},{"path":"categories.0.items.1.price","maxLength":18},{"path":"categories.0.items.1.meta","maxLength":16},{"path":"categories.0.items.1.tag","maxLength":10},{"path":"categories.0.items.1.desc","maxLength":120},{"path":"categories.0.items.2.name","maxLength":40},{"path":"categories.0.items.2.price","maxLength":18},{"path":"categories.0.items.2.meta","maxLength":16},{"path":"categories.0.items.2.tag","maxLength":10},{"path":"categories.0.items.2.desc","maxLength":120},{"path":"categories.0.items.3.name","maxLength":40},{"path":"categories.0.items.3.price","maxLength":18},{"path":"categories.0.items.3.meta","maxLength":16},{"path":"categories.0.items.3.tag","maxLength":10},{"path":"categories.0.items.3.desc","maxLength":120},{"path":"categories.0.items.4.name","maxLength":40},{"path":"categories.0.items.4.price","maxLength":18},{"path":"categories.0.items.4.meta","maxLength":16},{"path":"categories.0.items.4.tag","maxLength":10},{"path":"categories.0.items.4.desc","maxLength":120},{"path":"categories.0.items.5.name","maxLength":40},{"path":"categories.0.items.5.price","maxLength":18},{"path":"categories.0.items.5.meta","maxLength":16},{"path":"categories.0.items.5.tag","maxLength":10},{"path":"categories.0.items.5.desc","maxLength":120},{"path":"categories.0.items.6.name","maxLength":40},{"path":"categories.0.items.6.price","maxLength":18},{"path":"categories.0.items.6.meta","maxLength":16},{"path":"categories.0.items.6.tag","maxLength":10},{"path":"categories.0.items.6.desc","maxLength":120},{"path":"categories.0.items.7.name","maxLength":40},{"path":"categories.0.items.7.price","maxLength":18},{"path":"categories.0.items.7.meta","maxLength":16},{"path":"categories.0.items.7.tag","maxLength":10},{"path":"categories.0.items.7.desc","maxLength":120},{"path":"categories.0.items.8.name","maxLength":40},{"path":"categories.0.items.8.price","maxLength":18},{"path":"categories.0.items.8.meta","maxLength":16},{"path":"categories.0.items.8.tag","maxLength":10},{"path":"categories.0.items.8.desc","maxLength":120},{"path":"categories.0.items.9.name","maxLength":40},{"path":"categories.0.items.9.price","maxLength":18},{"path":"categories.0.items.9.meta","maxLength":16},{"path":"categories.0.items.9.tag","maxLength":10},{"path":"categories.0.items.9.desc","maxLength":120},{"path":"categories.0.items.10.name","maxLength":40},{"path":"categories.0.items.10.price","maxLength":18},{"path":"categories.0.items.10.meta","maxLength":16},{"path":"categories.0.items.10.tag","maxLength":10},{"path":"categories.0.items.10.desc","maxLength":120},{"path":"categories.0.items.11.name","maxLength":40},{"path":"categories.0.items.11.price","maxLength":18},{"path":"categories.0.items.11.meta","maxLength":16},{"path":"categories.0.items.11.tag","maxLength":10},{"path":"categories.0.items.11.desc","maxLength":120},{"path":"categories.1.name","maxLength":28,"required":true},{"path":"categories.1.note","maxLength":110},{"path":"categories.1.cta.text","maxLength":22},{"path":"categories.1.items.0.name","maxLength":40},{"path":"categories.1.items.0.price","maxLength":18},{"path":"categories.1.items.0.meta","maxLength":16},{"path":"categories.1.items.0.tag","maxLength":10},{"path":"categories.1.items.0.desc","maxLength":120},{"path":"categories.1.items.1.name","maxLength":40},{"path":"categories.1.items.1.price","maxLength":18},{"path":"categories.1.items.1.meta","maxLength":16},{"path":"categories.1.items.1.tag","maxLength":10},{"path":"categories.1.items.1.desc","maxLength":120},{"path":"categories.1.items.2.name","maxLength":40},{"path":"categories.1.items.2.price","maxLength":18},{"path":"categories.1.items.2.meta","maxLength":16},{"path":"categories.1.items.2.tag","maxLength":10},{"path":"categories.1.items.2.desc","maxLength":120},{"path":"categories.1.items.3.name","maxLength":40},{"path":"categories.1.items.3.price","maxLength":18},{"path":"categories.1.items.3.meta","maxLength":16},{"path":"categories.1.items.3.tag","maxLength":10},{"path":"categories.1.items.3.desc","maxLength":120},{"path":"categories.1.items.4.name","maxLength":40},{"path":"categories.1.items.4.price","maxLength":18},{"path":"categories.1.items.4.meta","maxLength":16},{"path":"categories.1.items.4.tag","maxLength":10},{"path":"categories.1.items.4.desc","maxLength":120},{"path":"categories.1.items.5.name","maxLength":40},{"path":"categories.1.items.5.price","maxLength":18},{"path":"categories.1.items.5.meta","maxLength":16},{"path":"categories.1.items.5.tag","maxLength":10},{"path":"categories.1.items.5.desc","maxLength":120},{"path":"categories.1.items.6.name","maxLength":40},{"path":"categories.1.items.6.price","maxLength":18},{"path":"categories.1.items.6.meta","maxLength":16},{"path":"categories.1.items.6.tag","maxLength":10},{"path":"categories.1.items.6.desc","maxLength":120},{"path":"categories.1.items.7.name","maxLength":40},{"path":"categories.1.items.7.price","maxLength":18},{"path":"categories.1.items.7.meta","maxLength":16},{"path":"categories.1.items.7.tag","maxLength":10},{"path":"categories.1.items.7.desc","maxLength":120},{"path":"categories.1.items.8.name","maxLength":40},{"path":"categories.1.items.8.price","maxLength":18},{"path":"categories.1.items.8.meta","maxLength":16},{"path":"categories.1.items.8.tag","maxLength":10},{"path":"categories.1.items.8.desc","maxLength":120},{"path":"categories.1.items.9.name","maxLength":40},{"path":"categories.1.items.9.price","maxLength":18},{"path":"categories.1.items.9.meta","maxLength":16},{"path":"categories.1.items.9.tag","maxLength":10},{"path":"categories.1.items.9.desc","maxLength":120},{"path":"categories.1.items.10.name","maxLength":40},{"path":"categories.1.items.10.price","maxLength":18},{"path":"categories.1.items.10.meta","maxLength":16},{"path":"categories.1.items.10.tag","maxLength":10},{"path":"categories.1.items.10.desc","maxLength":120},{"path":"categories.1.items.11.name","maxLength":40},{"path":"categories.1.items.11.price","maxLength":18},{"path":"categories.1.items.11.meta","maxLength":16},{"path":"categories.1.items.11.tag","maxLength":10},{"path":"categories.1.items.11.desc","maxLength":120},{"path":"categories.2.name","maxLength":28,"required":true},{"path":"categories.2.note","maxLength":110},{"path":"categories.2.cta.text","maxLength":22},{"path":"categories.2.items.0.name","maxLength":40},{"path":"categories.2.items.0.price","maxLength":18},{"path":"categories.2.items.0.meta","maxLength":16},{"path":"categories.2.items.0.tag","maxLength":10},{"path":"categories.2.items.0.desc","maxLength":120},{"path":"categories.2.items.1.name","maxLength":40},{"path":"categories.2.items.1.price","maxLength":18},{"path":"categories.2.items.1.meta","maxLength":16},{"path":"categories.2.items.1.tag","maxLength":10},{"path":"categories.2.items.1.desc","maxLength":120},{"path":"categories.2.items.2.name","maxLength":40},{"path":"categories.2.items.2.price","maxLength":18},{"path":"categories.2.items.2.meta","maxLength":16},{"path":"categories.2.items.2.tag","maxLength":10},{"path":"categories.2.items.2.desc","maxLength":120},{"path":"categories.2.items.3.name","maxLength":40},{"path":"categories.2.items.3.price","maxLength":18},{"path":"categories.2.items.3.meta","maxLength":16},{"path":"categories.2.items.3.tag","maxLength":10},{"path":"categories.2.items.3.desc","maxLength":120},{"path":"categories.2.items.4.name","maxLength":40},{"path":"categories.2.items.4.price","maxLength":18},{"path":"categories.2.items.4.meta","maxLength":16},{"path":"categories.2.items.4.tag","maxLength":10},{"path":"categories.2.items.4.desc","maxLength":120},{"path":"categories.2.items.5.name","maxLength":40},{"path":"categories.2.items.5.price","maxLength":18},{"path":"categories.2.items.5.meta","maxLength":16},{"path":"categories.2.items.5.tag","maxLength":10},{"path":"categories.2.items.5.desc","maxLength":120},{"path":"categories.2.items.6.name","maxLength":40},{"path":"categories.2.items.6.price","maxLength":18},{"path":"categories.2.items.6.meta","maxLength":16},{"path":"categories.2.items.6.tag","maxLength":10},{"path":"categories.2.items.6.desc","maxLength":120},{"path":"categories.2.items.7.name","maxLength":40},{"path":"categories.2.items.7.price","maxLength":18},{"path":"categories.2.items.7.meta","maxLength":16},{"path":"categories.2.items.7.tag","maxLength":10},{"path":"categories.2.items.7.desc","maxLength":120},{"path":"categories.2.items.8.name","maxLength":40},{"path":"categories.2.items.8.price","maxLength":18},{"path":"categories.2.items.8.meta","maxLength":16},{"path":"categories.2.items.8.tag","maxLength":10},{"path":"categories.2.items.8.desc","maxLength":120},{"path":"categories.2.items.9.name","maxLength":40},{"path":"categories.2.items.9.price","maxLength":18},{"path":"categories.2.items.9.meta","maxLength":16},{"path":"categories.2.items.9.tag","maxLength":10},{"path":"categories.2.items.9.desc","maxLength":120},{"path":"categories.2.items.10.name","maxLength":40},{"path":"categories.2.items.10.price","maxLength":18},{"path":"categories.2.items.10.meta","maxLength":16},{"path":"categories.2.items.10.tag","maxLength":10},{"path":"categories.2.items.10.desc","maxLength":120},{"path":"categories.2.items.11.name","maxLength":40},{"path":"categories.2.items.11.price","maxLength":18},{"path":"categories.2.items.11.meta","maxLength":16},{"path":"categories.2.items.11.tag","maxLength":10},{"path":"categories.2.items.11.desc","maxLength":120},{"path":"footnote","maxLength":120},{"path":"cta.text","maxLength":26}],
  links: [{"path":"categories.0.cta.link","maxLength":300},{"path":"categories.1.cta.link","maxLength":300},{"path":"categories.2.cta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
