// Unfolding week visit rows
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Visit",
  "heading": "Find the table",
  "intro": "A neighborhood kitchen on Marlow Street. Walk-ins welcome at the bar; the dining room is by reservation.",
  "labels": {
    "hours": "Hours"
  },
  "hoursSummary": "Lunch & dinner, Tuesday to Sunday",
  "todayText": "Today",
  "closedText": "Closed",
  "toggleOpen": "See the week",
  "toggleClose": "Hide the week",
  "hoursNote": "The kitchen closes thirty minutes before the doors. Holiday hours are posted a week ahead.",
  "footNote": "Step-free entrance on Marlow Street.",
  "cta1": {
    "text": "Book a table",
    "link": "#"
  },
  "cta2": {
    "text": "Get directions",
    "link": "#"
  },
  "items": [
    {
      "label": "Address",
      "value": "212 Marlow Street\nFennick Yard, Seattle, WA 98121",
      "sub": "Two blocks from Fennick Station",
      "kind": "map",
      "link": "#"
    },
    {
      "label": "Phone",
      "value": "(206) 555-0193",
      "sub": "",
      "kind": "phone",
      "link": ""
    },
    {
      "label": "Email",
      "value": "tables@marlowstreetkitchen.example",
      "sub": "",
      "kind": "email",
      "link": ""
    },
    {
      "label": "Private dining",
      "value": "The back room seats eighteen",
      "sub": "Write to events@marlowstreetkitchen.example",
      "kind": "link",
      "link": "#"
    }
  ],
  "services": [
    {
      "name": "Lunch",
      "hours": {
        "mon": "closed",
        "tue": "11:30-14:30",
        "wed": "11:30-14:30",
        "thu": "11:30-14:30",
        "fri": "11:30-14:30",
        "sat": "11:00-15:00",
        "sun": "11:00-15:00"
      }
    },
    {
      "name": "Dinner",
      "hours": {
        "mon": "closed",
        "tue": "17:30-22:00",
        "wed": "17:30-22:00",
        "thu": "17:30-22:00",
        "fri": "17:30-23:00",
        "sat": "17:30-23:00",
        "sun": "17:00-21:00"
      }
    }
  ],
  "style": {
    "paper": "#23211f",
    "ink": "#f1ebe0",
    "muted": "#b4ab9c",
    "line": "#4a4540",
    "line2": "#6c655c",
    "accent": "#d9a35b",
    "tint": "#3a3127",
    "base": "#faf8f4",
    "text": "#1a1c21",
    "subtle": "#5d616b",
    "rule": "#dcd8d0",
    "highlight": "#a4572a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 2,
    "labelSide": "left",
    "hours": true,
    "hoursAt": "second",
    "hoursOpen": false,
    "clock": "12h",
    "weekStart": "mon",
    "today": "auto",
    "scale": 1
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-unfolding-week-visit-rows",
  defaults,
  fields: [{"path":"eyebrow","maxLength":24},{"path":"heading","maxLength":40,"required":true},{"path":"intro","maxLength":200},{"path":"labels.hours","maxLength":16},{"path":"hoursSummary","maxLength":48,"required":true},{"path":"todayText","maxLength":10},{"path":"closedText","maxLength":16},{"path":"toggleOpen","maxLength":20},{"path":"toggleClose","maxLength":20},{"path":"hoursNote","maxLength":160},{"path":"footNote","maxLength":140},{"path":"cta1.text","maxLength":24},{"path":"cta2.text","maxLength":24},{"path":"items.0.label","maxLength":16,"required":true},{"path":"items.0.value","maxLength":120,"required":true},{"path":"items.0.sub","maxLength":80},{"path":"items.0.kind","maxLength":8},{"path":"items.1.label","maxLength":16,"required":true},{"path":"items.1.value","maxLength":120,"required":true},{"path":"items.1.sub","maxLength":80},{"path":"items.1.kind","maxLength":8},{"path":"items.2.label","maxLength":16,"required":true},{"path":"items.2.value","maxLength":120,"required":true},{"path":"items.2.sub","maxLength":80},{"path":"items.2.kind","maxLength":8},{"path":"items.3.label","maxLength":16,"required":true},{"path":"items.3.value","maxLength":120,"required":true},{"path":"items.3.sub","maxLength":80},{"path":"items.3.kind","maxLength":8},{"path":"services.0.name","maxLength":14},{"path":"services.0.hours.mon","maxLength":24},{"path":"services.0.hours.tue","maxLength":24},{"path":"services.0.hours.wed","maxLength":24},{"path":"services.0.hours.thu","maxLength":24},{"path":"services.0.hours.fri","maxLength":24},{"path":"services.0.hours.sat","maxLength":24},{"path":"services.0.hours.sun","maxLength":24},{"path":"services.1.name","maxLength":14},{"path":"services.1.hours.mon","maxLength":24},{"path":"services.1.hours.tue","maxLength":24},{"path":"services.1.hours.wed","maxLength":24},{"path":"services.1.hours.thu","maxLength":24},{"path":"services.1.hours.fri","maxLength":24},{"path":"services.1.hours.sat","maxLength":24},{"path":"services.1.hours.sun","maxLength":24}],
  links: [{"path":"items.0.link","maxLength":600},{"path":"items.1.link","maxLength":600},{"path":"items.2.link","maxLength":600},{"path":"items.3.link","maxLength":600},{"path":"cta1.link","maxLength":600},{"path":"cta2.link","maxLength":600}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24},{"path":"motion.scale","type":"range","min":0.8,"max":1.2}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
