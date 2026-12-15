// Span bar term course list
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Winter & spring term 2027",
  "heading": "Courses at Tollowen",
  "intro": "From a single Saturday morning to a twelve-week certificate, every course is on one shared calendar. Pick a level to see just those.",
  "filterLabel": "Level",
  "allLabel": "All",
  "levels": [
    {
      "name": "Beginner"
    },
    {
      "name": "Improver"
    },
    {
      "name": "Advanced"
    },
    {
      "name": "Open to all"
    }
  ],
  "countNoun": "courses",
  "countOne": "course",
  "tutorPrefix": "with",
  "fewLabel": "Few places",
  "fullLabel": "Full",
  "preLabel": "Pre-register",
  "startedLabel": "Started",
  "endedLabel": "Ended",
  "waitlistButton": "Join waitlist",
  "preButton": "Register interest",
  "closedButton": "See next dates",
  "groups": [
    {
      "name": "Term courses",
      "blurb": "Weekly evenings or full weeks, from four weeks to a whole term."
    },
    {
      "name": "Short courses",
      "blurb": "One to five days, with lunch from the garden."
    },
    {
      "name": "Half days & demonstrations",
      "blurb": ""
    },
    {
      "name": "",
      "blurb": ""
    },
    {
      "name": "",
      "blurb": ""
    }
  ],
  "groupFallback": "More courses",
  "courses": [
    {
      "name": "12-Week Certificate in Cookery",
      "detail": "",
      "group": "1",
      "level": "4",
      "start": "Mon 11 Jan 2027",
      "end": "Fri 2 Apr 2027",
      "when": "Mon–Fri · 9am–5pm",
      "sessions": "60 days",
      "tutor": "Orla Keaney & team",
      "price": "£13,800",
      "places": "2 places left",
      "status": "Few places",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Bread & Fermentation",
      "detail": "",
      "group": "1",
      "level": "2",
      "start": "Tue 19 Jan 2027",
      "end": "Tue 23 Feb 2027",
      "when": "Tuesdays · 6–9pm",
      "sessions": "6 sessions",
      "tutor": "Kit Morrow",
      "price": "£420",
      "places": "",
      "status": "Full",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Pastry Foundations",
      "detail": "",
      "group": "1",
      "level": "1",
      "start": "Thu 4 Feb 2027",
      "end": "Thu 25 Mar 2027",
      "when": "Thursdays · 6–9pm",
      "sessions": "8 sessions",
      "tutor": "Ines Valcourt",
      "price": "£520",
      "places": "5 places left",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Butchery & Charcuterie",
      "detail": "",
      "group": "1",
      "level": "3",
      "start": "Sat 6 Mar 2027",
      "end": "Sat 24 Apr 2027",
      "when": "Saturdays · 10am–3pm",
      "sessions": "8 sessions",
      "tutor": "Rafe Dunnell",
      "price": "£880",
      "places": "4 places left",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Cooking for the Family Table",
      "detail": "",
      "group": "1",
      "level": "1",
      "start": "Wed 14 Apr 2027",
      "end": "Wed 12 May 2027",
      "when": "Wednesdays · 6–8.30pm",
      "sessions": "5 sessions",
      "tutor": "Orla Keaney",
      "price": "£340",
      "places": "",
      "status": "Pre-register",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Five-Day Foundation Week",
      "detail": "",
      "group": "2",
      "level": "1",
      "start": "Mon 25 Jan 2027",
      "end": "Fri 29 Jan 2027",
      "when": "Mon–Fri · 9.30am–4pm",
      "sessions": "5 days",
      "tutor": "Ines Valcourt",
      "price": "£1,150",
      "places": "1 place left",
      "status": "Few places",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Knife Skills Intensive",
      "detail": "",
      "group": "2",
      "level": "2",
      "start": "Sat 13 Feb 2027",
      "end": "Sun 14 Feb 2027",
      "when": "Weekend · 10am–4pm",
      "sessions": "2 days",
      "tutor": "Rafe Dunnell",
      "price": "£290",
      "places": "",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Spring Preserving",
      "detail": "",
      "group": "2",
      "level": "4",
      "start": "Fri 9 Apr 2027",
      "end": "Sat 10 Apr 2027",
      "when": "Fri–Sat · 10am–4pm",
      "sessions": "2 days",
      "tutor": "Kit Morrow",
      "price": "£260",
      "places": "",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Advanced Patisserie Week",
      "detail": "",
      "group": "2",
      "level": "3",
      "start": "Mon 17 May 2027",
      "end": "Fri 21 May 2027",
      "when": "Mon–Fri · 9am–5pm",
      "sessions": "5 days",
      "tutor": "Ines Valcourt",
      "price": "£1,320",
      "places": "",
      "status": "Full",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Soups & Breads for Winter",
      "detail": "",
      "group": "3",
      "level": "4",
      "start": "Sat 16 Jan 2027",
      "end": "",
      "when": "Saturday · 10am–1.30pm",
      "sessions": "Half day",
      "tutor": "Kit Morrow",
      "price": "£95",
      "places": "6 places left",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Sushi at Home",
      "detail": "",
      "group": "3",
      "level": "2",
      "start": "Thu 4 Mar 2027",
      "end": "",
      "when": "Thursday · 6–9pm",
      "sessions": "One evening",
      "tutor": "Mei Ashdown",
      "price": "£110",
      "places": "",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "name": "Sunday Roast Demonstration",
      "detail": "",
      "group": "3",
      "level": "4",
      "start": "Sun 21 Mar 2027",
      "end": "",
      "when": "Sunday · 2–4pm",
      "sessions": "Demonstration",
      "tutor": "Orla Keaney",
      "price": "£45",
      "places": "",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    }
  ],
  "noMatchText": "Nothing at this level this term — ask us about the next one.",
  "noMatchCta": {
    "text": "Ask about private lessons",
    "link": "#"
  },
  "footnote": "Each course page has the full dates, the weekly times and what to bring.",
  "cta": {
    "text": "Download the term brochure",
    "link": "#"
  },
  "style": {
    "paper": "#18191a",
    "ink": "#f2eee6",
    "muted": "#aaa59a",
    "line": "#2e3133",
    "line2": "#575b5a",
    "card": "#222527",
    "accent": "#c5d95b",
    "onAccent": "#18191a",
    "accent2": "#d9b45c",
    "level1": "#8fc28a",
    "level2": "#e6a64f",
    "level3": "#e0705a",
    "level4": "#a99ee6",
    "base": "#f6f3ec",
    "text": "#1f1d1a",
    "subtle": "#625d55",
    "rule": "#ddd7cc",
    "highlight": "#4d6b2f",
    "surface": "#fffdf8"
  },
  "motion": {
    "palette": "brand",
    "filter": true,
    "openLevel": true,
    "density": 1,
    "radius": 20,
    "dateOrder": "dmy",
    "lang": "en",
    "speed": 1,
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "sampleCourses": ["12-Week Certificate in Cookery", "Bread & Fermentation", "Pastry Foundations", "Butchery & Charcuterie", "Cooking for the Family Table", "Five-Day Foundation Week", "Knife Skills Intensive", "Spring Preserving", "Advanced Patisserie Week", "Soups & Breads for Winter", "Sushi at Home", "Sunday Roast Demonstration", "Fish & Shellfish", "Vegetables from the Garden", "Chocolate & Confectionery", "Wild Food Walk & Lunch", "Professional Plating", "Cooking with Kids", "Italian Kitchen", "Summer Certificate Taster"] };

export const { tagName, mount } = defineElement({
  tag: "vt-span-bar-term-course-list",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":72,"required":true},{"path":"intro","maxLength":200},{"path":"filterLabel","maxLength":20},{"path":"allLabel","maxLength":12},{"path":"levels.0.name","maxLength":24},{"path":"levels.1.name","maxLength":24},{"path":"levels.2.name","maxLength":24},{"path":"levels.3.name","maxLength":24},{"path":"countNoun","maxLength":16},{"path":"countOne","maxLength":16},{"path":"tutorPrefix","maxLength":12},{"path":"fewLabel","maxLength":20},{"path":"fullLabel","maxLength":20},{"path":"preLabel","maxLength":20},{"path":"startedLabel","maxLength":20},{"path":"endedLabel","maxLength":20},{"path":"waitlistButton","maxLength":20},{"path":"preButton","maxLength":20},{"path":"closedButton","maxLength":20},{"path":"groups.0.name","maxLength":32},{"path":"groups.0.blurb","maxLength":140},{"path":"groups.1.name","maxLength":32},{"path":"groups.1.blurb","maxLength":140},{"path":"groups.2.name","maxLength":32},{"path":"groups.2.blurb","maxLength":140},{"path":"groups.3.name","maxLength":32},{"path":"groups.3.blurb","maxLength":140},{"path":"groups.4.name","maxLength":32},{"path":"groups.4.blurb","maxLength":140},{"path":"groupFallback","maxLength":24},{"path":"courses.0.name","maxLength":60,"required":true},{"path":"courses.0.detail","maxLength":140},{"path":"courses.0.group","maxLength":24},{"path":"courses.0.level","maxLength":24},{"path":"courses.0.start","maxLength":24,"required":true},{"path":"courses.0.end","maxLength":24},{"path":"courses.0.when","maxLength":40},{"path":"courses.0.sessions","maxLength":20},{"path":"courses.0.tutor","maxLength":40},{"path":"courses.0.price","maxLength":14},{"path":"courses.0.places","maxLength":24},{"path":"courses.0.status","maxLength":20},{"path":"courses.0.cta.text","maxLength":26},{"path":"courses.1.name","maxLength":60,"required":true},{"path":"courses.1.detail","maxLength":140},{"path":"courses.1.group","maxLength":24},{"path":"courses.1.level","maxLength":24},{"path":"courses.1.start","maxLength":24,"required":true},{"path":"courses.1.end","maxLength":24},{"path":"courses.1.when","maxLength":40},{"path":"courses.1.sessions","maxLength":20},{"path":"courses.1.tutor","maxLength":40},{"path":"courses.1.price","maxLength":14},{"path":"courses.1.places","maxLength":24},{"path":"courses.1.status","maxLength":20},{"path":"courses.1.cta.text","maxLength":26},{"path":"courses.2.name","maxLength":60,"required":true},{"path":"courses.2.detail","maxLength":140},{"path":"courses.2.group","maxLength":24},{"path":"courses.2.level","maxLength":24},{"path":"courses.2.start","maxLength":24,"required":true},{"path":"courses.2.end","maxLength":24},{"path":"courses.2.when","maxLength":40},{"path":"courses.2.sessions","maxLength":20},{"path":"courses.2.tutor","maxLength":40},{"path":"courses.2.price","maxLength":14},{"path":"courses.2.places","maxLength":24},{"path":"courses.2.status","maxLength":20},{"path":"courses.2.cta.text","maxLength":26},{"path":"courses.3.name","maxLength":60,"required":true},{"path":"courses.3.detail","maxLength":140},{"path":"courses.3.group","maxLength":24},{"path":"courses.3.level","maxLength":24},{"path":"courses.3.start","maxLength":24,"required":true},{"path":"courses.3.end","maxLength":24},{"path":"courses.3.when","maxLength":40},{"path":"courses.3.sessions","maxLength":20},{"path":"courses.3.tutor","maxLength":40},{"path":"courses.3.price","maxLength":14},{"path":"courses.3.places","maxLength":24},{"path":"courses.3.status","maxLength":20},{"path":"courses.3.cta.text","maxLength":26},{"path":"courses.4.name","maxLength":60,"required":true},{"path":"courses.4.detail","maxLength":140},{"path":"courses.4.group","maxLength":24},{"path":"courses.4.level","maxLength":24},{"path":"courses.4.start","maxLength":24,"required":true},{"path":"courses.4.end","maxLength":24},{"path":"courses.4.when","maxLength":40},{"path":"courses.4.sessions","maxLength":20},{"path":"courses.4.tutor","maxLength":40},{"path":"courses.4.price","maxLength":14},{"path":"courses.4.places","maxLength":24},{"path":"courses.4.status","maxLength":20},{"path":"courses.4.cta.text","maxLength":26},{"path":"courses.5.name","maxLength":60,"required":true},{"path":"courses.5.detail","maxLength":140},{"path":"courses.5.group","maxLength":24},{"path":"courses.5.level","maxLength":24},{"path":"courses.5.start","maxLength":24,"required":true},{"path":"courses.5.end","maxLength":24},{"path":"courses.5.when","maxLength":40},{"path":"courses.5.sessions","maxLength":20},{"path":"courses.5.tutor","maxLength":40},{"path":"courses.5.price","maxLength":14},{"path":"courses.5.places","maxLength":24},{"path":"courses.5.status","maxLength":20},{"path":"courses.5.cta.text","maxLength":26},{"path":"courses.6.name","maxLength":60,"required":true},{"path":"courses.6.detail","maxLength":140},{"path":"courses.6.group","maxLength":24},{"path":"courses.6.level","maxLength":24},{"path":"courses.6.start","maxLength":24,"required":true},{"path":"courses.6.end","maxLength":24},{"path":"courses.6.when","maxLength":40},{"path":"courses.6.sessions","maxLength":20},{"path":"courses.6.tutor","maxLength":40},{"path":"courses.6.price","maxLength":14},{"path":"courses.6.places","maxLength":24},{"path":"courses.6.status","maxLength":20},{"path":"courses.6.cta.text","maxLength":26},{"path":"courses.7.name","maxLength":60,"required":true},{"path":"courses.7.detail","maxLength":140},{"path":"courses.7.group","maxLength":24},{"path":"courses.7.level","maxLength":24},{"path":"courses.7.start","maxLength":24,"required":true},{"path":"courses.7.end","maxLength":24},{"path":"courses.7.when","maxLength":40},{"path":"courses.7.sessions","maxLength":20},{"path":"courses.7.tutor","maxLength":40},{"path":"courses.7.price","maxLength":14},{"path":"courses.7.places","maxLength":24},{"path":"courses.7.status","maxLength":20},{"path":"courses.7.cta.text","maxLength":26},{"path":"courses.8.name","maxLength":60,"required":true},{"path":"courses.8.detail","maxLength":140},{"path":"courses.8.group","maxLength":24},{"path":"courses.8.level","maxLength":24},{"path":"courses.8.start","maxLength":24,"required":true},{"path":"courses.8.end","maxLength":24},{"path":"courses.8.when","maxLength":40},{"path":"courses.8.sessions","maxLength":20},{"path":"courses.8.tutor","maxLength":40},{"path":"courses.8.price","maxLength":14},{"path":"courses.8.places","maxLength":24},{"path":"courses.8.status","maxLength":20},{"path":"courses.8.cta.text","maxLength":26},{"path":"courses.9.name","maxLength":60,"required":true},{"path":"courses.9.detail","maxLength":140},{"path":"courses.9.group","maxLength":24},{"path":"courses.9.level","maxLength":24},{"path":"courses.9.start","maxLength":24,"required":true},{"path":"courses.9.end","maxLength":24},{"path":"courses.9.when","maxLength":40},{"path":"courses.9.sessions","maxLength":20},{"path":"courses.9.tutor","maxLength":40},{"path":"courses.9.price","maxLength":14},{"path":"courses.9.places","maxLength":24},{"path":"courses.9.status","maxLength":20},{"path":"courses.9.cta.text","maxLength":26},{"path":"courses.10.name","maxLength":60,"required":true},{"path":"courses.10.detail","maxLength":140},{"path":"courses.10.group","maxLength":24},{"path":"courses.10.level","maxLength":24},{"path":"courses.10.start","maxLength":24,"required":true},{"path":"courses.10.end","maxLength":24},{"path":"courses.10.when","maxLength":40},{"path":"courses.10.sessions","maxLength":20},{"path":"courses.10.tutor","maxLength":40},{"path":"courses.10.price","maxLength":14},{"path":"courses.10.places","maxLength":24},{"path":"courses.10.status","maxLength":20},{"path":"courses.10.cta.text","maxLength":26},{"path":"courses.11.name","maxLength":60,"required":true},{"path":"courses.11.detail","maxLength":140},{"path":"courses.11.group","maxLength":24},{"path":"courses.11.level","maxLength":24},{"path":"courses.11.start","maxLength":24,"required":true},{"path":"courses.11.end","maxLength":24},{"path":"courses.11.when","maxLength":40},{"path":"courses.11.sessions","maxLength":20},{"path":"courses.11.tutor","maxLength":40},{"path":"courses.11.price","maxLength":14},{"path":"courses.11.places","maxLength":24},{"path":"courses.11.status","maxLength":20},{"path":"courses.11.cta.text","maxLength":26},{"path":"noMatchText","maxLength":120},{"path":"noMatchCta.text","maxLength":26},{"path":"footnote","maxLength":160},{"path":"cta.text","maxLength":26}],
  links: [{"path":"courses.0.link","maxLength":300},{"path":"courses.0.cta.link","maxLength":300},{"path":"courses.1.link","maxLength":300},{"path":"courses.1.cta.link","maxLength":300},{"path":"courses.2.link","maxLength":300},{"path":"courses.2.cta.link","maxLength":300},{"path":"courses.3.link","maxLength":300},{"path":"courses.3.cta.link","maxLength":300},{"path":"courses.4.link","maxLength":300},{"path":"courses.4.cta.link","maxLength":300},{"path":"courses.5.link","maxLength":300},{"path":"courses.5.cta.link","maxLength":300},{"path":"courses.6.link","maxLength":300},{"path":"courses.6.cta.link","maxLength":300},{"path":"courses.7.link","maxLength":300},{"path":"courses.7.cta.link","maxLength":300},{"path":"courses.8.link","maxLength":300},{"path":"courses.8.cta.link","maxLength":300},{"path":"courses.9.link","maxLength":300},{"path":"courses.9.cta.link","maxLength":300},{"path":"courses.10.link","maxLength":300},{"path":"courses.10.cta.link","maxLength":300},{"path":"courses.11.link","maxLength":300},{"path":"courses.11.cta.link","maxLength":300},{"path":"noMatchCta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":20},{"path":"motion.speed","type":"range","min":0.6,"max":1.6}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
