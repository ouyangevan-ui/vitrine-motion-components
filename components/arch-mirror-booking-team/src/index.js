// Arch mirror booking team
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "The team",
  "heading": "Find the right chair",
  "intro": "Everyone here is good at something in particular. Read who does what, then book the person, not just the slot.",
  "allLabel": "All",
  "groups": [
    {
      "name": "Cutting"
    },
    {
      "name": "Colour"
    },
    {
      "name": "Nails"
    },
    {
      "name": ""
    }
  ],
  "othersLabel": "Also at Larkwell",
  "people": [
    {
      "name": "Mara Quint",
      "role": "Cutting director",
      "level": "Owner",
      "group": "1",
      "skills": "Short crops, Curly cuts, Fringes",
      "line": "Twenty years behind the chair and still happiest with a pair of scissors and a bold idea.",
      "days": "Tue – Sat",
      "from": "From $85",
      "link": "#",
      "cta": {
        "text": "Book with Mara",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Theo Banfield",
      "role": "Stylist",
      "level": "Senior",
      "group": "1",
      "skills": "Men's cuts, Skin fades, Beards",
      "line": "Quick, precise and good at talking you out of a bad decision.",
      "days": "Mon – Fri",
      "from": "From $45",
      "link": "#",
      "cta": {
        "text": "Book with Theo",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Ines Okafor",
      "role": "Stylist",
      "level": "Junior",
      "group": "1",
      "skills": "Blow-dries, Long layers, Updos",
      "line": "Trained here from day one. Ask her for wedding hair.",
      "days": "Wed – Sun",
      "from": "From $40",
      "link": "#",
      "cta": {
        "text": "Book with Ines",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Ruth Calder",
      "role": "Colourist",
      "level": "Senior",
      "group": "2",
      "skills": "Balayage, Grey blending, Toning",
      "line": "Soft, lived-in colour that grows out without a hard line.",
      "days": "Tue – Fri",
      "from": "From $120",
      "link": "#",
      "cta": {
        "text": "Book with Ruth",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Sami Vos",
      "role": "Colourist",
      "level": "Lead",
      "group": "2",
      "skills": "Vivid colour, Bleach, Colour correction",
      "line": "If it's pink, blue or a rescue job, Sami is your person.",
      "days": "Thu – Sun",
      "from": "",
      "link": "#",
      "cta": {
        "text": "Book with Sami",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Juno Park",
      "role": "Nail artist",
      "level": "Senior",
      "group": "3",
      "skills": "Gel extensions, Hand-painted art, Chrome",
      "line": "Tiny paintings on every nail. Bring a picture and she'll match it.",
      "days": "Mon – Thu",
      "from": "From $55",
      "link": "#",
      "cta": {
        "text": "Book with Juno",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    {
      "name": "Edie Marsh",
      "role": "Nail technician",
      "level": "",
      "group": "3",
      "skills": "Gel manicures, Pedicures, Nail repair",
      "line": "Calm, careful and very good at making a lunch break feel like a holiday.",
      "days": "Fri – Sun",
      "from": "",
      "link": "#",
      "cta": {
        "text": "Book with Edie",
        "link": "#"
      },
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    }
  ],
  "footnote": "Not sure who to book? Tell us what you're after and we'll match you.",
  "cta": {
    "text": "Book a visit",
    "link": "#"
  },
  "style": {
    "paper": "#eceae5",
    "ink": "#161616",
    "muted": "#5b5853",
    "line": "#d6d2ca",
    "line2": "#a9a39a",
    "card": "#f8f7f4",
    "chip": "#e9e4da",
    "stub": "#f1ede5",
    "tone1": "#c9b39a",
    "tone2": "#d79c86",
    "tone3": "#a9b8a4",
    "tone4": "#cfc7b9",
    "onTone": "#161616",
    "shine": "#ffffff",
    "accent": "#161616",
    "onAccent": "#f8f7f4",
    "base": "#f5f3ee",
    "text": "#1d1c1a",
    "subtle": "#5f5b55",
    "rule": "#dad5cc",
    "highlight": "#a2573c",
    "surface": "#fffdf9"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 18,
    "groups": true,
    "groupHeads": true,
    "shine": true,
    "columns": "auto",
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  },
  "a11y": {
    "book": "Book with {name}",
    "showing": "Showing {n} of {total}: {name}"
  },
  "counts": {
    "other": "{n} people",
    "one": "{n} person"
  }
};

const extras = { "sampleNames": ["Mara Quint", "Theo Banfield", "Ines Okafor", "Ruth Calder", "Sami Vos", "Juno Park", "Edie Marsh", "Callum Reyes", "Priya Shah", "Lena Ford", "Noor Haddad", "Felix Grant", "Ada Lin", "Rosa Diaz", "Kit Morgan", "Bea Holm"] };

export const { tagName, mount } = defineElement({
  tag: "vt-arch-mirror-booking-team",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":200},{"path":"allLabel","maxLength":12},{"path":"groups.0.name","maxLength":18},{"path":"groups.1.name","maxLength":18},{"path":"groups.2.name","maxLength":18},{"path":"groups.3.name","maxLength":18},{"path":"othersLabel","maxLength":32},{"path":"people.0.name","maxLength":32,"required":true},{"path":"people.0.role","maxLength":36},{"path":"people.0.level","maxLength":16},{"path":"people.0.group","maxLength":24},{"path":"people.0.skills","maxLength":80},{"path":"people.0.line","maxLength":140},{"path":"people.0.days","maxLength":24},{"path":"people.0.from","maxLength":16},{"path":"people.0.cta.text","maxLength":28},{"path":"people.1.name","maxLength":32,"required":true},{"path":"people.1.role","maxLength":36},{"path":"people.1.level","maxLength":16},{"path":"people.1.group","maxLength":24},{"path":"people.1.skills","maxLength":80},{"path":"people.1.line","maxLength":140},{"path":"people.1.days","maxLength":24},{"path":"people.1.from","maxLength":16},{"path":"people.1.cta.text","maxLength":28},{"path":"people.2.name","maxLength":32,"required":true},{"path":"people.2.role","maxLength":36},{"path":"people.2.level","maxLength":16},{"path":"people.2.group","maxLength":24},{"path":"people.2.skills","maxLength":80},{"path":"people.2.line","maxLength":140},{"path":"people.2.days","maxLength":24},{"path":"people.2.from","maxLength":16},{"path":"people.2.cta.text","maxLength":28},{"path":"people.3.name","maxLength":32,"required":true},{"path":"people.3.role","maxLength":36},{"path":"people.3.level","maxLength":16},{"path":"people.3.group","maxLength":24},{"path":"people.3.skills","maxLength":80},{"path":"people.3.line","maxLength":140},{"path":"people.3.days","maxLength":24},{"path":"people.3.from","maxLength":16},{"path":"people.3.cta.text","maxLength":28},{"path":"people.4.name","maxLength":32,"required":true},{"path":"people.4.role","maxLength":36},{"path":"people.4.level","maxLength":16},{"path":"people.4.group","maxLength":24},{"path":"people.4.skills","maxLength":80},{"path":"people.4.line","maxLength":140},{"path":"people.4.days","maxLength":24},{"path":"people.4.from","maxLength":16},{"path":"people.4.cta.text","maxLength":28},{"path":"people.5.name","maxLength":32,"required":true},{"path":"people.5.role","maxLength":36},{"path":"people.5.level","maxLength":16},{"path":"people.5.group","maxLength":24},{"path":"people.5.skills","maxLength":80},{"path":"people.5.line","maxLength":140},{"path":"people.5.days","maxLength":24},{"path":"people.5.from","maxLength":16},{"path":"people.5.cta.text","maxLength":28},{"path":"people.6.name","maxLength":32,"required":true},{"path":"people.6.role","maxLength":36},{"path":"people.6.level","maxLength":16},{"path":"people.6.group","maxLength":24},{"path":"people.6.skills","maxLength":80},{"path":"people.6.line","maxLength":140},{"path":"people.6.days","maxLength":24},{"path":"people.6.from","maxLength":16},{"path":"people.6.cta.text","maxLength":28},{"path":"footnote","maxLength":140},{"path":"cta.text","maxLength":26},{"path":"a11y.book","maxLength":40},{"path":"a11y.showing","maxLength":60},{"path":"counts.other","maxLength":24},{"path":"counts.one","maxLength":24}],
  links: [{"path":"people.0.link","maxLength":300},{"path":"people.0.cta.link","maxLength":300},{"path":"people.1.link","maxLength":300},{"path":"people.1.cta.link","maxLength":300},{"path":"people.2.link","maxLength":300},{"path":"people.2.cta.link","maxLength":300},{"path":"people.3.link","maxLength":300},{"path":"people.3.cta.link","maxLength":300},{"path":"people.4.link","maxLength":300},{"path":"people.4.cta.link","maxLength":300},{"path":"people.5.link","maxLength":300},{"path":"people.5.cta.link","maxLength":300},{"path":"people.6.link","maxLength":300},{"path":"people.6.cta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [{"path":"people.0.media","width":800,"height":1000,"fit":"cover"},{"path":"people.1.media","width":800,"height":1000,"fit":"cover"},{"path":"people.2.media","width":800,"height":1000,"fit":"cover"},{"path":"people.3.media","width":800,"height":1000,"fit":"cover"},{"path":"people.4.media","width":800,"height":1000,"fit":"cover"},{"path":"people.5.media","width":800,"height":1000,"fit":"cover"},{"path":"people.6.media","width":800,"height":1000,"fit":"cover"}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":28}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
