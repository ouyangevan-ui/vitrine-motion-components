// Title wipe course menu
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "All day · 7am – 3pm",
  "heading": "What we’re baking",
  "intro": "Everything is made here each morning. Ask at the counter if you’d like something changed.",
  "sections": [
    {
      "title": "Breakfast",
      "kicker": "Until 11:30 on weekdays",
      "note": "Swap in gluten-free toast for 2.",
      "items": [
        {
          "name": "Soft scrambled eggs",
          "desc": "Chives, crème fraîche, toasted sourdough",
          "price": "13",
          "tags": "V"
        },
        {
          "name": "Buckwheat pancakes",
          "desc": "Roasted pear, whipped ricotta, maple",
          "price": "14",
          "tags": "V"
        },
        {
          "name": "Bacon & egg bun",
          "desc": "Fried egg, smoked bacon, cheddar, tomato jam",
          "price": "12",
          "tags": ""
        },
        {
          "name": "Green shakshuka",
          "desc": "Spinach, leeks, two eggs, feta, flatbread",
          "price": "15",
          "tags": "V"
        },
        {
          "name": "Overnight oats",
          "desc": "Oat milk, chia, berries, toasted coconut",
          "price": "9",
          "tags": "VG GF"
        },
        {
          "name": "Smoked trout toast",
          "desc": "Rye, cucumber, dill, pickled shallot",
          "price": "16",
          "tags": ""
        }
      ]
    },
    {
      "title": "Pastries",
      "kicker": "Out of the oven at 7",
      "note": "Baked in small batches, so favourites go fast.",
      "items": [
        {
          "name": "Butter croissant",
          "desc": "Laminated over three days",
          "price": "4.50",
          "tags": "V"
        },
        {
          "name": "Almond croissant",
          "desc": "Frangipane, flaked almonds, icing sugar",
          "price": "5.75",
          "tags": "V N"
        },
        {
          "name": "Pain au chocolat",
          "desc": "Two batons of dark chocolate",
          "price": "5",
          "tags": "V"
        },
        {
          "name": "Cardamom bun",
          "desc": "Brown sugar, orange zest, pearl sugar",
          "price": "5.25",
          "tags": "V"
        },
        {
          "name": "Morning bun",
          "desc": "Cinnamon, orange, sugar crust",
          "price": "5",
          "tags": "V"
        },
        {
          "name": "Fruit galette",
          "desc": "Fruit of the week, almond cream, rough puff",
          "price": "6.50",
          "tags": "V N"
        }
      ]
    },
    {
      "title": "Savoury",
      "kicker": "From 11:30",
      "note": "Pies and tarts come out fresh at lunchtime.",
      "items": [
        {
          "name": "Chicken & leek pie",
          "desc": "Thyme, flaky pastry, side salad",
          "price": "16",
          "tags": ""
        },
        {
          "name": "Roast squash salad",
          "desc": "Farro, labneh, dukkah, soft herbs",
          "price": "14",
          "tags": "V N"
        },
        {
          "name": "Cheddar & onion scone",
          "desc": "Whipped butter, apple chutney",
          "price": "6",
          "tags": "V"
        },
        {
          "name": "Tomato & ricotta tart",
          "desc": "Basil, olive oil, rough puff",
          "price": "13",
          "tags": "V"
        },
        {
          "name": "Turkey club",
          "desc": "Bacon, gem lettuce, aioli, toasted rye",
          "price": "15",
          "tags": ""
        }
      ]
    },
    {
      "title": "Drinks",
      "kicker": "All day",
      "note": "Oat and almond milk at no extra cost.",
      "items": [
        {
          "name": "Espresso",
          "desc": "Single origin, changes monthly",
          "price": "3.50",
          "tags": "VG"
        },
        {
          "name": "Flat white",
          "desc": "Whole, oat or almond milk",
          "price": "5",
          "tags": "V"
        },
        {
          "name": "Chai",
          "desc": "Spiced in-house, steamed milk",
          "price": "5.50",
          "tags": "V"
        },
        {
          "name": "Hot chocolate",
          "desc": "70% dark chocolate, whipped cream",
          "price": "5.50",
          "tags": "V"
        },
        {
          "name": "Fresh orange juice",
          "desc": "Squeezed to order",
          "price": "6",
          "tags": "VG GF"
        },
        {
          "name": "Loose-leaf tea",
          "desc": "Breakfast, Earl Grey, mint or green",
          "price": "4",
          "tags": "VG GF"
        }
      ]
    }
  ],
  "legend": "V vegetarian · VG vegan · GF gluten-free · N contains nuts",
  "footnote": "Our kitchen handles nuts, gluten and dairy. Please tell us about any allergy when you order.",
  "cta": {
    "text": "Order for pickup",
    "link": "#"
  },
  "cta2": {
    "text": "Find us",
    "link": "#"
  },
  "a11y": {
    "sections": "Menu sections"
  },
  "style": {
    "paper": "#eef0e8",
    "ink": "#23271f",
    "muted": "#5b6152",
    "line": "#c8ccbc",
    "line2": "#9aa08a",
    "accent": "#5c6a2e",
    "base": "#f7f6f2",
    "text": "#1c1d1b",
    "subtle": "#5d605a",
    "rule": "#dcdad3",
    "highlight": "#8a5a2b"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 32,
    "layout": "two",
    "index": true,
    "sticky": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-title-wipe-course-menu",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":40,"required":true},{"path":"intro","maxLength":160},{"path":"sections.0.kicker","maxLength":32},{"path":"sections.0.title","maxLength":24},{"path":"sections.0.note","maxLength":100},{"path":"sections.0.items.0.name","maxLength":40,"required":true},{"path":"sections.0.items.0.tags","maxLength":14},{"path":"sections.0.items.0.price","maxLength":14},{"path":"sections.0.items.0.desc","maxLength":120},{"path":"sections.0.items.1.name","maxLength":40,"required":true},{"path":"sections.0.items.1.tags","maxLength":14},{"path":"sections.0.items.1.price","maxLength":14},{"path":"sections.0.items.1.desc","maxLength":120},{"path":"sections.0.items.2.name","maxLength":40,"required":true},{"path":"sections.0.items.2.tags","maxLength":14},{"path":"sections.0.items.2.price","maxLength":14},{"path":"sections.0.items.2.desc","maxLength":120},{"path":"sections.0.items.3.name","maxLength":40,"required":true},{"path":"sections.0.items.3.tags","maxLength":14},{"path":"sections.0.items.3.price","maxLength":14},{"path":"sections.0.items.3.desc","maxLength":120},{"path":"sections.0.items.4.name","maxLength":40,"required":true},{"path":"sections.0.items.4.tags","maxLength":14},{"path":"sections.0.items.4.price","maxLength":14},{"path":"sections.0.items.4.desc","maxLength":120},{"path":"sections.0.items.5.name","maxLength":40,"required":true},{"path":"sections.0.items.5.tags","maxLength":14},{"path":"sections.0.items.5.price","maxLength":14},{"path":"sections.0.items.5.desc","maxLength":120},{"path":"sections.1.kicker","maxLength":32},{"path":"sections.1.title","maxLength":24},{"path":"sections.1.note","maxLength":100},{"path":"sections.1.items.0.name","maxLength":40,"required":true},{"path":"sections.1.items.0.tags","maxLength":14},{"path":"sections.1.items.0.price","maxLength":14},{"path":"sections.1.items.0.desc","maxLength":120},{"path":"sections.1.items.1.name","maxLength":40,"required":true},{"path":"sections.1.items.1.tags","maxLength":14},{"path":"sections.1.items.1.price","maxLength":14},{"path":"sections.1.items.1.desc","maxLength":120},{"path":"sections.1.items.2.name","maxLength":40,"required":true},{"path":"sections.1.items.2.tags","maxLength":14},{"path":"sections.1.items.2.price","maxLength":14},{"path":"sections.1.items.2.desc","maxLength":120},{"path":"sections.1.items.3.name","maxLength":40,"required":true},{"path":"sections.1.items.3.tags","maxLength":14},{"path":"sections.1.items.3.price","maxLength":14},{"path":"sections.1.items.3.desc","maxLength":120},{"path":"sections.1.items.4.name","maxLength":40,"required":true},{"path":"sections.1.items.4.tags","maxLength":14},{"path":"sections.1.items.4.price","maxLength":14},{"path":"sections.1.items.4.desc","maxLength":120},{"path":"sections.1.items.5.name","maxLength":40,"required":true},{"path":"sections.1.items.5.tags","maxLength":14},{"path":"sections.1.items.5.price","maxLength":14},{"path":"sections.1.items.5.desc","maxLength":120},{"path":"sections.2.kicker","maxLength":32},{"path":"sections.2.title","maxLength":24},{"path":"sections.2.note","maxLength":100},{"path":"sections.2.items.0.name","maxLength":40,"required":true},{"path":"sections.2.items.0.tags","maxLength":14},{"path":"sections.2.items.0.price","maxLength":14},{"path":"sections.2.items.0.desc","maxLength":120},{"path":"sections.2.items.1.name","maxLength":40,"required":true},{"path":"sections.2.items.1.tags","maxLength":14},{"path":"sections.2.items.1.price","maxLength":14},{"path":"sections.2.items.1.desc","maxLength":120},{"path":"sections.2.items.2.name","maxLength":40,"required":true},{"path":"sections.2.items.2.tags","maxLength":14},{"path":"sections.2.items.2.price","maxLength":14},{"path":"sections.2.items.2.desc","maxLength":120},{"path":"sections.2.items.3.name","maxLength":40,"required":true},{"path":"sections.2.items.3.tags","maxLength":14},{"path":"sections.2.items.3.price","maxLength":14},{"path":"sections.2.items.3.desc","maxLength":120},{"path":"sections.2.items.4.name","maxLength":40,"required":true},{"path":"sections.2.items.4.tags","maxLength":14},{"path":"sections.2.items.4.price","maxLength":14},{"path":"sections.2.items.4.desc","maxLength":120},{"path":"sections.3.kicker","maxLength":32},{"path":"sections.3.title","maxLength":24},{"path":"sections.3.note","maxLength":100},{"path":"sections.3.items.0.name","maxLength":40,"required":true},{"path":"sections.3.items.0.tags","maxLength":14},{"path":"sections.3.items.0.price","maxLength":14},{"path":"sections.3.items.0.desc","maxLength":120},{"path":"sections.3.items.1.name","maxLength":40,"required":true},{"path":"sections.3.items.1.tags","maxLength":14},{"path":"sections.3.items.1.price","maxLength":14},{"path":"sections.3.items.1.desc","maxLength":120},{"path":"sections.3.items.2.name","maxLength":40,"required":true},{"path":"sections.3.items.2.tags","maxLength":14},{"path":"sections.3.items.2.price","maxLength":14},{"path":"sections.3.items.2.desc","maxLength":120},{"path":"sections.3.items.3.name","maxLength":40,"required":true},{"path":"sections.3.items.3.tags","maxLength":14},{"path":"sections.3.items.3.price","maxLength":14},{"path":"sections.3.items.3.desc","maxLength":120},{"path":"sections.3.items.4.name","maxLength":40,"required":true},{"path":"sections.3.items.4.tags","maxLength":14},{"path":"sections.3.items.4.price","maxLength":14},{"path":"sections.3.items.4.desc","maxLength":120},{"path":"sections.3.items.5.name","maxLength":40,"required":true},{"path":"sections.3.items.5.tags","maxLength":14},{"path":"sections.3.items.5.price","maxLength":14},{"path":"sections.3.items.5.desc","maxLength":120},{"path":"legend","maxLength":120},{"path":"footnote","maxLength":160},{"path":"cta.text","maxLength":24},{"path":"cta2.text","maxLength":24},{"path":"a11y.sections","maxLength":32}],
  links: [{"path":"cta.link","maxLength":300},{"path":"cta2.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":32}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
