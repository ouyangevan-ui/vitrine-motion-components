// Steam stamp cafe menu
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Saltbrook Kettle · Menu",
  "heading": "Fresh from the kettle and the oven",
  "intro": "Baked here every morning, with plenty for plant-based and gluten-free eaters.",
  "hours": "Kitchen 8–3 daily · Coffee from 7",
  "filterLabel": "Show",
  "allLabel": "All",
  "countNoun": "items",
  "noMatchText": "Nothing here fits this filter — the rest of the menu is below.",
  "diets": [
    {
      "code": "V",
      "label": "Vegetarian"
    },
    {
      "code": "VG",
      "label": "Vegan"
    },
    {
      "code": "GF",
      "label": "Gluten-free"
    },
    {
      "code": "DF",
      "label": "Dairy-free"
    }
  ],
  "sections": [
    {
      "title": "Breakfast",
      "note": "Until 11:30, or until the hotcake batter runs out.",
      "sizes": "",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22500%22%20viewBox%3D%220%200%20400%20500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22328%22%20cy%3D%2280%22%20r%3D%2248%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2040%20500%20C%2048%20350%2C%20128%20300%2C%20216%20300%20C%20304%20300%2C%20384%20350%2C%20392%20500%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20x%3D%22189.12%22%20y%3D%22250%22%20width%3D%2253.76%22%20height%3D%2260%22%20rx%3D%2219.2%22%20fill%3D%22%232b1c17%22%2F%3E%3Ccircle%20cx%3D%22216%22%20cy%3D%22210%22%20r%3D%2264%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 60,
        "alt": ""
      },
      "items": [
        {
          "name": "Ricotta hotcakes",
          "desc": "Blueberry compote, lemon butter, maple",
          "price": "14",
          "tags": "V",
          "badge": "House favourite"
        },
        {
          "name": "Kettle eggs",
          "desc": "Two poached eggs, garlicky greens, seeded toast",
          "price": "13",
          "tags": "V",
          "badge": ""
        },
        {
          "name": "Smoked salmon bagel",
          "desc": "Cream cheese, capers, red onion, dill",
          "price": "15",
          "tags": "",
          "badge": ""
        },
        {
          "name": "Coconut chia pot",
          "desc": "Mango, lime, toasted coconut, oat milk",
          "price": "9",
          "tags": "VG GF DF",
          "badge": ""
        },
        {
          "name": "Brekkie roll",
          "desc": "Fried egg, bacon, hash brown, smoky ketchup",
          "price": "12",
          "tags": "",
          "badge": ""
        }
      ]
    },
    {
      "title": "Pastries",
      "note": "Out of the oven at 7. Small batches, so favourites go fast.",
      "sizes": "",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22500%22%20viewBox%3D%220%200%20400%20500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22328%22%20cy%3D%2280%22%20r%3D%2248%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2072%20500%20C%2080%20350%2C%20160%20300%2C%20248%20300%20C%20336%20300%2C%20416%20350%2C%20424%20500%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20x%3D%22221.12%22%20y%3D%22250%22%20width%3D%2253.76%22%20height%3D%2260%22%20rx%3D%2219.2%22%20fill%3D%22%231c2312%22%2F%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22210%22%20r%3D%2264%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 60,
        "alt": ""
      },
      "items": [
        {
          "name": "Butter croissant",
          "desc": "Laminated over three days",
          "price": "4.50",
          "tags": "V",
          "badge": ""
        },
        {
          "name": "Pistachio morning bun",
          "desc": "Pistachio cream, orange sugar",
          "price": "5.75",
          "tags": "V N",
          "badge": "New"
        },
        {
          "name": "Cardamom knot",
          "desc": "Brown butter, cardamom, pearl sugar",
          "price": "5.25",
          "tags": "V",
          "badge": ""
        },
        {
          "name": "Banana walnut loaf",
          "desc": "Made without eggs or dairy, demerara crust",
          "price": "4.75",
          "tags": "VG DF N",
          "badge": ""
        },
        {
          "name": "Flourless chocolate cake",
          "desc": "Dark chocolate, sea salt, a spoon of cream",
          "price": "6.50",
          "tags": "V GF",
          "badge": ""
        }
      ]
    },
    {
      "title": "Lunch",
      "note": "From 11:30. Sandwiches on bread baked this morning.",
      "sizes": "",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22500%22%20viewBox%3D%220%200%20400%20500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22328%22%20cy%3D%2280%22%20r%3D%2248%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%208%20500%20C%2016%20350%2C%2096%20300%2C%20184%20300%20C%20272%20300%2C%20352%20350%2C%20360%20500%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20x%3D%22157.12%22%20y%3D%22250%22%20width%3D%2253.76%22%20height%3D%2260%22%20rx%3D%2219.2%22%20fill%3D%22%232a2e36%22%2F%3E%3Ccircle%20cx%3D%22184%22%20cy%3D%22210%22%20r%3D%2264%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 60,
        "alt": ""
      },
      "items": [
        {
          "name": "Roast squash salad",
          "desc": "Farro, labneh, dukkah, soft herbs",
          "price": "15",
          "tags": "V N",
          "badge": ""
        },
        {
          "name": "Chicken & tarragon sandwich",
          "desc": "Celery, lemon mayo, soft white loaf",
          "price": "14",
          "tags": "",
          "badge": ""
        },
        {
          "name": "Miso grain bowl",
          "desc": "Brown rice, roast carrots, greens, sesame",
          "price": "15",
          "tags": "VG DF",
          "badge": "New"
        },
        {
          "name": "Soup of the day",
          "desc": "With buttered sourdough",
          "price": "10",
          "tags": "V",
          "badge": ""
        }
      ]
    },
    {
      "title": "Drinks",
      "note": "Oat and almond milk at no extra cost.",
      "sizes": "Reg · Lg",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22500%22%20viewBox%3D%220%200%20400%20500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22328%22%20cy%3D%2280%22%20r%3D%2248%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2040%20500%20C%2048%20350%2C%20128%20300%2C%20216%20300%20C%20304%20300%2C%20384%20350%2C%20392%20500%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22189.12%22%20y%3D%22250%22%20width%3D%2253.76%22%20height%3D%2260%22%20rx%3D%2219.2%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22216%22%20cy%3D%22210%22%20r%3D%2264%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 60,
        "alt": ""
      },
      "items": [
        {
          "name": "Espresso",
          "desc": "Single origin, changes every month",
          "price": "3.50",
          "tags": "VG GF DF",
          "badge": ""
        },
        {
          "name": "Flat white",
          "desc": "Whole, oat or almond milk",
          "price": "4.75 / 5.50",
          "tags": "V GF",
          "badge": ""
        },
        {
          "name": "House chai",
          "desc": "Spiced in the kitchen, steamed milk",
          "price": "5 / 6",
          "tags": "V GF",
          "badge": ""
        },
        {
          "name": "Iced matcha",
          "desc": "Ceremonial grade, oat milk, a little honey",
          "price": "6",
          "tags": "V GF",
          "badge": "House favourite"
        },
        {
          "name": "Fresh orange juice",
          "desc": "Squeezed to order",
          "price": "6",
          "tags": "VG GF DF",
          "badge": ""
        }
      ]
    }
  ],
  "footnote": "N means it contains nuts. Our kitchen handles nuts, gluten and dairy, so we can’t promise anything is allergen-free — please tell us about allergies when you order.",
  "cta": {
    "text": "Order for pickup",
    "link": "#"
  },
  "cta2": {
    "text": "Find us",
    "link": "#"
  },
  "a11y": {
    "filter": "Filter by diet"
  },
  "style": {
    "paper": "#fbf7ef",
    "ink": "#1d2742",
    "muted": "#4f5a73",
    "faded": "#686e82",
    "accent": "#2c5aa0",
    "card": "#ffffff",
    "table": "#2b4f8e",
    "line": "#e4ddcd",
    "line2": "#b9c3d6",
    "tint": "#fde3e6",
    "sun": "#f6d35b",
    "diet1": "#4d7a28",
    "diet2": "#276650",
    "diet3": "#9a5716",
    "diet4": "#2b689a",
    "onDiet": "#ffffff",
    "base": "#f6f3ee",
    "text": "#1d1f24",
    "subtle": "#5b5f69",
    "rule": "#dedad2",
    "highlight": "#b04a2f",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 20,
    "filter": true,
    "steam": true,
    "mirror": false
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
  tag: "vt-steam-stamp-cafe-menu",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":48,"required":true},{"path":"intro","maxLength":160},{"path":"hours","maxLength":48},{"path":"filterLabel","maxLength":16},{"path":"allLabel","maxLength":14},{"path":"countNoun","maxLength":16},{"path":"noMatchText","maxLength":90},{"path":"diets.0.code","maxLength":3},{"path":"diets.0.label","maxLength":18},{"path":"diets.1.code","maxLength":3},{"path":"diets.1.label","maxLength":18},{"path":"diets.2.code","maxLength":3},{"path":"diets.2.label","maxLength":18},{"path":"diets.3.code","maxLength":3},{"path":"diets.3.label","maxLength":18},{"path":"sections.0.title","maxLength":28},{"path":"sections.0.note","maxLength":110},{"path":"sections.0.sizes","maxLength":20},{"path":"sections.0.items.0.name","maxLength":40,"required":true},{"path":"sections.0.items.0.desc","maxLength":110},{"path":"sections.0.items.0.price","maxLength":14},{"path":"sections.0.items.0.tags","maxLength":14},{"path":"sections.0.items.0.badge","maxLength":18},{"path":"sections.0.items.1.name","maxLength":40,"required":true},{"path":"sections.0.items.1.desc","maxLength":110},{"path":"sections.0.items.1.price","maxLength":14},{"path":"sections.0.items.1.tags","maxLength":14},{"path":"sections.0.items.1.badge","maxLength":18},{"path":"sections.0.items.2.name","maxLength":40,"required":true},{"path":"sections.0.items.2.desc","maxLength":110},{"path":"sections.0.items.2.price","maxLength":14},{"path":"sections.0.items.2.tags","maxLength":14},{"path":"sections.0.items.2.badge","maxLength":18},{"path":"sections.0.items.3.name","maxLength":40,"required":true},{"path":"sections.0.items.3.desc","maxLength":110},{"path":"sections.0.items.3.price","maxLength":14},{"path":"sections.0.items.3.tags","maxLength":14},{"path":"sections.0.items.3.badge","maxLength":18},{"path":"sections.0.items.4.name","maxLength":40,"required":true},{"path":"sections.0.items.4.desc","maxLength":110},{"path":"sections.0.items.4.price","maxLength":14},{"path":"sections.0.items.4.tags","maxLength":14},{"path":"sections.0.items.4.badge","maxLength":18},{"path":"sections.1.title","maxLength":28},{"path":"sections.1.note","maxLength":110},{"path":"sections.1.sizes","maxLength":20},{"path":"sections.1.items.0.name","maxLength":40,"required":true},{"path":"sections.1.items.0.desc","maxLength":110},{"path":"sections.1.items.0.price","maxLength":14},{"path":"sections.1.items.0.tags","maxLength":14},{"path":"sections.1.items.0.badge","maxLength":18},{"path":"sections.1.items.1.name","maxLength":40,"required":true},{"path":"sections.1.items.1.desc","maxLength":110},{"path":"sections.1.items.1.price","maxLength":14},{"path":"sections.1.items.1.tags","maxLength":14},{"path":"sections.1.items.1.badge","maxLength":18},{"path":"sections.1.items.2.name","maxLength":40,"required":true},{"path":"sections.1.items.2.desc","maxLength":110},{"path":"sections.1.items.2.price","maxLength":14},{"path":"sections.1.items.2.tags","maxLength":14},{"path":"sections.1.items.2.badge","maxLength":18},{"path":"sections.1.items.3.name","maxLength":40,"required":true},{"path":"sections.1.items.3.desc","maxLength":110},{"path":"sections.1.items.3.price","maxLength":14},{"path":"sections.1.items.3.tags","maxLength":14},{"path":"sections.1.items.3.badge","maxLength":18},{"path":"sections.1.items.4.name","maxLength":40,"required":true},{"path":"sections.1.items.4.desc","maxLength":110},{"path":"sections.1.items.4.price","maxLength":14},{"path":"sections.1.items.4.tags","maxLength":14},{"path":"sections.1.items.4.badge","maxLength":18},{"path":"sections.2.title","maxLength":28},{"path":"sections.2.note","maxLength":110},{"path":"sections.2.sizes","maxLength":20},{"path":"sections.2.items.0.name","maxLength":40,"required":true},{"path":"sections.2.items.0.desc","maxLength":110},{"path":"sections.2.items.0.price","maxLength":14},{"path":"sections.2.items.0.tags","maxLength":14},{"path":"sections.2.items.0.badge","maxLength":18},{"path":"sections.2.items.1.name","maxLength":40,"required":true},{"path":"sections.2.items.1.desc","maxLength":110},{"path":"sections.2.items.1.price","maxLength":14},{"path":"sections.2.items.1.tags","maxLength":14},{"path":"sections.2.items.1.badge","maxLength":18},{"path":"sections.2.items.2.name","maxLength":40,"required":true},{"path":"sections.2.items.2.desc","maxLength":110},{"path":"sections.2.items.2.price","maxLength":14},{"path":"sections.2.items.2.tags","maxLength":14},{"path":"sections.2.items.2.badge","maxLength":18},{"path":"sections.2.items.3.name","maxLength":40,"required":true},{"path":"sections.2.items.3.desc","maxLength":110},{"path":"sections.2.items.3.price","maxLength":14},{"path":"sections.2.items.3.tags","maxLength":14},{"path":"sections.2.items.3.badge","maxLength":18},{"path":"sections.3.title","maxLength":28},{"path":"sections.3.note","maxLength":110},{"path":"sections.3.sizes","maxLength":20},{"path":"sections.3.items.0.name","maxLength":40,"required":true},{"path":"sections.3.items.0.desc","maxLength":110},{"path":"sections.3.items.0.price","maxLength":14},{"path":"sections.3.items.0.tags","maxLength":14},{"path":"sections.3.items.0.badge","maxLength":18},{"path":"sections.3.items.1.name","maxLength":40,"required":true},{"path":"sections.3.items.1.desc","maxLength":110},{"path":"sections.3.items.1.price","maxLength":14},{"path":"sections.3.items.1.tags","maxLength":14},{"path":"sections.3.items.1.badge","maxLength":18},{"path":"sections.3.items.2.name","maxLength":40,"required":true},{"path":"sections.3.items.2.desc","maxLength":110},{"path":"sections.3.items.2.price","maxLength":14},{"path":"sections.3.items.2.tags","maxLength":14},{"path":"sections.3.items.2.badge","maxLength":18},{"path":"sections.3.items.3.name","maxLength":40,"required":true},{"path":"sections.3.items.3.desc","maxLength":110},{"path":"sections.3.items.3.price","maxLength":14},{"path":"sections.3.items.3.tags","maxLength":14},{"path":"sections.3.items.3.badge","maxLength":18},{"path":"sections.3.items.4.name","maxLength":40,"required":true},{"path":"sections.3.items.4.desc","maxLength":110},{"path":"sections.3.items.4.price","maxLength":14},{"path":"sections.3.items.4.tags","maxLength":14},{"path":"sections.3.items.4.badge","maxLength":18},{"path":"footnote","maxLength":220},{"path":"cta.text","maxLength":24},{"path":"cta2.text","maxLength":24},{"path":"a11y.filter","maxLength":32}],
  links: [{"path":"cta.link","maxLength":300},{"path":"cta2.link","maxLength":300}],
  slots: [{"path":"sections.0.media","width":400,"height":500,"fit":"cover","resize":false},{"path":"sections.1.media","width":400,"height":500,"fit":"cover","resize":false},{"path":"sections.2.media","width":400,"height":500,"fit":"cover","resize":false},{"path":"sections.3.media","width":400,"height":500,"fit":"cover","resize":false}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":28}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
