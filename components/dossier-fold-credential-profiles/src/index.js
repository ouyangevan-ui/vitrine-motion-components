// Dossier fold credential profiles
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Our lawyers",
  "heading": "The people you'll work with",
  "intro": "Every matter is led by a named lawyer. Read their background, the areas they focus on and the languages they work in.",
  "groups": [
    {
      "name": "Partners"
    },
    {
      "name": "Associates"
    },
    {
      "name": "Paralegals & staff"
    }
  ],
  "focusLabel": "Practice areas",
  "languagesLabel": "Languages",
  "contactLabel": "Contact",
  "readLabel": "Read more",
  "closeLabel": "Show less",
  "othersLabel": "Others",
  "countOne": "{n} person",
  "countMany": "{n} people",
  "people": [
    {
      "name": "Margaret Osei-Lindgren",
      "role": "Managing Partner",
      "credentials": "JD, Columbia Law School · Admitted in New York, 2004",
      "focus": "Employment law, Workplace investigations, Severance negotiation, Executive contracts",
      "languages": "English, Swedish",
      "bio": "Margaret has advised employers and senior employees for twenty years, mostly on the moments nobody plans for: a dismissal, a complaint, a contract that suddenly matters. She is known for settling disputes early and in writing. Before founding the firm she spent eight years at a large Manhattan practice. Outside work she chairs the board of a local literacy charity.",
      "email": "m.osei@wrenfieldpell.example",
      "phone": "(555) 014-2200",
      "page": {
        "text": "Profile page",
        "link": "#"
      },
      "group": "1",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Daniel Ferreira",
      "role": "Partner",
      "credentials": "JD, Georgetown Law · Admitted in New York and New Jersey, 2008",
      "focus": "Immigration, Employer visas, Green cards, Naturalization",
      "languages": "English, Portuguese, Spanish",
      "bio": "Daniel leads the firm's immigration practice and has guided several hundred families and employers through the visa process. He explains each step in plain language and in three languages. He teaches a clinic on immigration law one evening a week.",
      "email": "d.ferreira@wrenfieldpell.example",
      "phone": "(555) 014-2214",
      "page": {
        "text": "Profile page",
        "link": "#"
      },
      "group": "1",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Aiko Brennan",
      "role": "Associate",
      "credentials": "JD, Fordham Law · Admitted in New York, 2017",
      "focus": "Family law, Mediation, Prenuptial agreements",
      "languages": "English, Japanese",
      "bio": "Aiko works on separation, custody and prenuptial agreements, and is a trained mediator. She tries to keep families out of court when she can, and prepares thoroughly when she can't. Clients often mention how calm she is.",
      "email": "a.brennan@wrenfieldpell.example",
      "phone": "(555) 014-2231",
      "page": {
        "text": "Profile page",
        "link": "#"
      },
      "group": "2",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Tobias Klein",
      "role": "Senior Paralegal",
      "credentials": "BA, Hunter College · Certified Paralegal, 2015",
      "focus": "Case preparation, Client intake, Court filings",
      "languages": "English, German",
      "bio": "Tobias is usually the first person new clients speak to. He gathers documents, keeps deadlines and makes sure nothing is filed late. If you have a question about where your matter stands, he is the quickest way to an answer.",
      "email": "t.klein@wrenfieldpell.example",
      "phone": "(555) 014-2240",
      "page": {
        "text": "Profile page",
        "link": "#"
      },
      "group": "3",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "footnote": "Not sure who to speak to? Tell us a little about your situation and we'll point you to the right person.",
  "cta": {
    "text": "Book a consultation",
    "link": "#"
  },
  "style": {
    "paper": "#efe9dc",
    "ink": "#1d2433",
    "muted": "#565d6b",
    "line": "#d8d0bf",
    "line2": "#a8987a",
    "card": "#fffcf5",
    "folder": "#d6bb8b",
    "sheet": "#f6eedc",
    "chip": "#ece5d3",
    "clip": "#7d8594",
    "seal": "#2a4a7c",
    "accent": "#2e5a4b",
    "onAccent": "#ffffff",
    "base": "#f6f3ec",
    "text": "#1f2430",
    "subtle": "#5c6270",
    "rule": "#d9d3c6",
    "highlight": "#3d5a80",
    "surface": "#fffdf8"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 10,
    "groups": false,
    "columns": "auto",
    "folder": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-dossier-fold-credential-profiles",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":220},{"path":"groups.0.name","maxLength":20},{"path":"groups.1.name","maxLength":20},{"path":"groups.2.name","maxLength":20},{"path":"focusLabel","maxLength":20},{"path":"languagesLabel","maxLength":20},{"path":"contactLabel","maxLength":20},{"path":"readLabel","maxLength":24,"required":true},{"path":"closeLabel","maxLength":24,"required":true},{"path":"othersLabel","maxLength":24},{"path":"countOne","maxLength":20},{"path":"countMany","maxLength":20},{"path":"people.0.name","maxLength":40},{"path":"people.0.role","maxLength":40},{"path":"people.0.credentials","maxLength":100},{"path":"people.0.focus","maxLength":120},{"path":"people.0.languages","maxLength":60},{"path":"people.0.bio","maxLength":700},{"path":"people.0.email","maxLength":60},{"path":"people.0.phone","maxLength":24},{"path":"people.0.page.text","maxLength":24},{"path":"people.0.group","maxLength":24},{"path":"people.1.name","maxLength":40},{"path":"people.1.role","maxLength":40},{"path":"people.1.credentials","maxLength":100},{"path":"people.1.focus","maxLength":120},{"path":"people.1.languages","maxLength":60},{"path":"people.1.bio","maxLength":700},{"path":"people.1.email","maxLength":60},{"path":"people.1.phone","maxLength":24},{"path":"people.1.page.text","maxLength":24},{"path":"people.1.group","maxLength":24},{"path":"people.2.name","maxLength":40},{"path":"people.2.role","maxLength":40},{"path":"people.2.credentials","maxLength":100},{"path":"people.2.focus","maxLength":120},{"path":"people.2.languages","maxLength":60},{"path":"people.2.bio","maxLength":700},{"path":"people.2.email","maxLength":60},{"path":"people.2.phone","maxLength":24},{"path":"people.2.page.text","maxLength":24},{"path":"people.2.group","maxLength":24},{"path":"people.3.name","maxLength":40},{"path":"people.3.role","maxLength":40},{"path":"people.3.credentials","maxLength":100},{"path":"people.3.focus","maxLength":120},{"path":"people.3.languages","maxLength":60},{"path":"people.3.bio","maxLength":700},{"path":"people.3.email","maxLength":60},{"path":"people.3.phone","maxLength":24},{"path":"people.3.page.text","maxLength":24},{"path":"people.3.group","maxLength":24},{"path":"footnote","maxLength":160},{"path":"cta.text","maxLength":26}],
  links: [{"path":"people.0.page.link","maxLength":300},{"path":"people.1.page.link","maxLength":300},{"path":"people.2.page.link","maxLength":300},{"path":"people.3.page.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [{"path":"people.0.media","width":800,"height":1000,"fit":"cover"},{"path":"people.1.media","width":800,"height":1000,"fit":"cover"},{"path":"people.2.media","width":800,"height":1000,"fit":"cover"},{"path":"people.3.media","width":800,"height":1000,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":20}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
