// Flap turn week timetable
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Weekly timetable",
  "heading": "Find your class this week",
  "intro": "New here? Start with any class marked Beginner. Arrive ten minutes early and we'll set you up with a mat.",
  "days": [
    {
      "label": "",
      "short": ""
    },
    {
      "label": "",
      "short": ""
    },
    {
      "label": "",
      "short": ""
    },
    {
      "label": "",
      "short": ""
    },
    {
      "label": "",
      "short": ""
    },
    {
      "label": "",
      "short": ""
    },
    {
      "label": "",
      "short": ""
    }
  ],
  "dayNumber": "Day {n}",
  "filterLabel": "Type",
  "allLabel": "All",
  "types": [
    {
      "name": "Yoga"
    },
    {
      "name": "Pilates"
    },
    {
      "name": "Breathwork"
    },
    {
      "name": "Barre"
    },
    {
      "name": ""
    }
  ],
  "countNoun": "classes",
  "countOne": "class",
  "thisWeek": "this week",
  "ofCount": "{m} of {total}",
  "a11y": {
    "filtered": "{type} on {day}: {count}"
  },
  "fullLabel": "Full",
  "pausedLabel": "Paused",
  "classes": [
    {
      "day": "1",
      "start": "07:00",
      "end": "08:00",
      "name": "Morning Flow",
      "type": "1",
      "teacher": "Maya",
      "room": "Studio A",
      "level": "All levels",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "1",
      "start": "12:15",
      "end": "13:00",
      "name": "Lunchtime Mat Pilates",
      "type": "2",
      "teacher": "Jonah",
      "room": "Studio B",
      "level": "Beginner",
      "status": "New",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "1",
      "start": "18:30",
      "end": "19:45",
      "name": "Vinyasa Strong",
      "type": "1",
      "teacher": "Priya",
      "room": "Studio A",
      "level": "Intermediate",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "2",
      "start": "06:45",
      "end": "07:30",
      "name": "Barre Basics",
      "type": "4",
      "teacher": "Elena",
      "room": "Studio B",
      "level": "Beginner",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "2",
      "start": "17:30",
      "end": "18:20",
      "name": "Reformer Foundations",
      "type": "2",
      "teacher": "Jonah",
      "room": "Reformer room",
      "level": "Beginner",
      "status": "Full",
      "link": "#",
      "cta": {
        "text": "Join waitlist",
        "link": "#"
      }
    },
    {
      "day": "2",
      "start": "19:30",
      "end": "20:15",
      "name": "Breath & Stillness",
      "type": "3",
      "teacher": "Sam",
      "room": "Online",
      "level": "All levels",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "3",
      "start": "07:00",
      "end": "08:00",
      "name": "Morning Flow",
      "type": "1",
      "teacher": "Maya",
      "room": "Studio A",
      "level": "All levels",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "3",
      "start": "09:30",
      "end": "10:30",
      "name": "Gentle Yoga for Back Care",
      "type": "1",
      "teacher": "Theo",
      "room": "Studio A",
      "level": "Beginner",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "3",
      "start": "12:15",
      "end": "13:00",
      "name": "Barre Burn",
      "type": "4",
      "teacher": "Elena",
      "room": "Studio B",
      "level": "Intermediate",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "3",
      "start": "18:00",
      "end": "19:00",
      "name": "Pilates Flow",
      "type": "2",
      "teacher": "Jonah",
      "room": "Studio B",
      "level": "Intermediate",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "4",
      "start": "06:45",
      "end": "07:30",
      "name": "Barre Basics",
      "type": "4",
      "teacher": "Elena",
      "room": "Studio B",
      "level": "Beginner",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "4",
      "start": "18:30",
      "end": "19:30",
      "name": "Yin & Restore",
      "type": "1",
      "teacher": "Theo",
      "room": "Studio A",
      "level": "All levels",
      "status": "Paused",
      "link": "#",
      "cta": {
        "text": "Details",
        "link": "#"
      }
    },
    {
      "day": "4",
      "start": "20:00",
      "end": "20:30",
      "name": "Evening Breathwork",
      "type": "3",
      "teacher": "Sam",
      "room": "Online",
      "level": "All levels",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "5",
      "start": "07:00",
      "end": "08:00",
      "name": "Morning Flow",
      "type": "1",
      "teacher": "Priya",
      "room": "Studio A",
      "level": "All levels",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "5",
      "start": "17:30",
      "end": "18:30",
      "name": "Reformer Flow",
      "type": "2",
      "teacher": "Jonah",
      "room": "Reformer room",
      "level": "Intermediate",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "6",
      "start": "09:00",
      "end": "10:15",
      "name": "Long Slow Flow",
      "type": "1",
      "teacher": "Maya",
      "room": "Studio A",
      "level": "All levels",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "6",
      "start": "10:45",
      "end": "11:45",
      "name": "Pilates for Beginners",
      "type": "2",
      "teacher": "Jonah",
      "room": "Studio B",
      "level": "Beginner",
      "status": "New",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    },
    {
      "day": "7",
      "start": "10:00",
      "end": "11:00",
      "name": "Sound & Breath",
      "type": "3",
      "teacher": "Sam",
      "room": "Studio A",
      "level": "All levels",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      }
    }
  ],
  "restText": "No classes today. The studio is resting.",
  "noMatchText": "Nothing of this type today. Try another day or type.",
  "emptyCta": {
    "text": "See private sessions",
    "link": "#"
  },
  "footnote": "Classes open for booking seven days ahead. Cancel up to 12 hours before to keep your credit.",
  "cta": {
    "text": "View class passes",
    "link": "#"
  },
  "style": {
    "paper": "#f2efe9",
    "ink": "#262230",
    "muted": "#635c69",
    "card": "#fbfaf7",
    "cardHover": "#f7f4ef",
    "tint": "#e7e1ea",
    "line": "#dcd5cd",
    "line2": "#a79fa8",
    "accent": "#5f4b86",
    "onAccent": "#fbfaf7",
    "board": "#2e1f2c",
    "onBoard": "#fbf3e6",
    "type1": "#8a78b8",
    "type2": "#cf8462",
    "type3": "#6f9a84",
    "type4": "#d9b54e",
    "type5": "#5f88b0",
    "type1Soft": "#ebe5f3",
    "type2Soft": "#f5e4da",
    "type3Soft": "#e0ebe4",
    "type4Soft": "#f5edd2",
    "type5Soft": "#dfe8f1",
    "base": "#f7f5f0",
    "text": "#1d1b20",
    "subtle": "#5e5a63",
    "rule": "#ddd8cf",
    "highlight": "#5f4b86",
    "surface": "#fffdf9"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 10,
    "filter": true,
    "timeline": true,
    "spine": true,
    "counts": false
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-flap-turn-week-timetable",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":180},{"path":"days.0.label","maxLength":14},{"path":"days.0.short","maxLength":5},{"path":"days.1.label","maxLength":14},{"path":"days.1.short","maxLength":5},{"path":"days.2.label","maxLength":14},{"path":"days.2.short","maxLength":5},{"path":"days.3.label","maxLength":14},{"path":"days.3.short","maxLength":5},{"path":"days.4.label","maxLength":14},{"path":"days.4.short","maxLength":5},{"path":"days.5.label","maxLength":14},{"path":"days.5.short","maxLength":5},{"path":"days.6.label","maxLength":14},{"path":"days.6.short","maxLength":5},{"path":"dayNumber","maxLength":14},{"path":"filterLabel","maxLength":16},{"path":"allLabel","maxLength":14},{"path":"types.0.name","maxLength":20},{"path":"types.1.name","maxLength":20},{"path":"types.2.name","maxLength":20},{"path":"types.3.name","maxLength":20},{"path":"types.4.name","maxLength":20},{"path":"countNoun","maxLength":16},{"path":"countOne","maxLength":16},{"path":"fullLabel","maxLength":14},{"path":"pausedLabel","maxLength":14},{"path":"classes.0.day","maxLength":12},{"path":"classes.0.start","maxLength":10,"required":true},{"path":"classes.0.end","maxLength":10},{"path":"classes.0.name","maxLength":48,"required":true},{"path":"classes.0.type","maxLength":24},{"path":"classes.0.teacher","maxLength":32},{"path":"classes.0.room","maxLength":32},{"path":"classes.0.level","maxLength":16},{"path":"classes.0.status","maxLength":14},{"path":"classes.0.cta.text","maxLength":16},{"path":"classes.1.day","maxLength":12},{"path":"classes.1.start","maxLength":10,"required":true},{"path":"classes.1.end","maxLength":10},{"path":"classes.1.name","maxLength":48,"required":true},{"path":"classes.1.type","maxLength":24},{"path":"classes.1.teacher","maxLength":32},{"path":"classes.1.room","maxLength":32},{"path":"classes.1.level","maxLength":16},{"path":"classes.1.status","maxLength":14},{"path":"classes.1.cta.text","maxLength":16},{"path":"classes.2.day","maxLength":12},{"path":"classes.2.start","maxLength":10,"required":true},{"path":"classes.2.end","maxLength":10},{"path":"classes.2.name","maxLength":48,"required":true},{"path":"classes.2.type","maxLength":24},{"path":"classes.2.teacher","maxLength":32},{"path":"classes.2.room","maxLength":32},{"path":"classes.2.level","maxLength":16},{"path":"classes.2.status","maxLength":14},{"path":"classes.2.cta.text","maxLength":16},{"path":"classes.3.day","maxLength":12},{"path":"classes.3.start","maxLength":10,"required":true},{"path":"classes.3.end","maxLength":10},{"path":"classes.3.name","maxLength":48,"required":true},{"path":"classes.3.type","maxLength":24},{"path":"classes.3.teacher","maxLength":32},{"path":"classes.3.room","maxLength":32},{"path":"classes.3.level","maxLength":16},{"path":"classes.3.status","maxLength":14},{"path":"classes.3.cta.text","maxLength":16},{"path":"classes.4.day","maxLength":12},{"path":"classes.4.start","maxLength":10,"required":true},{"path":"classes.4.end","maxLength":10},{"path":"classes.4.name","maxLength":48,"required":true},{"path":"classes.4.type","maxLength":24},{"path":"classes.4.teacher","maxLength":32},{"path":"classes.4.room","maxLength":32},{"path":"classes.4.level","maxLength":16},{"path":"classes.4.status","maxLength":14},{"path":"classes.4.cta.text","maxLength":16},{"path":"classes.5.day","maxLength":12},{"path":"classes.5.start","maxLength":10,"required":true},{"path":"classes.5.end","maxLength":10},{"path":"classes.5.name","maxLength":48,"required":true},{"path":"classes.5.type","maxLength":24},{"path":"classes.5.teacher","maxLength":32},{"path":"classes.5.room","maxLength":32},{"path":"classes.5.level","maxLength":16},{"path":"classes.5.status","maxLength":14},{"path":"classes.5.cta.text","maxLength":16},{"path":"classes.6.day","maxLength":12},{"path":"classes.6.start","maxLength":10,"required":true},{"path":"classes.6.end","maxLength":10},{"path":"classes.6.name","maxLength":48,"required":true},{"path":"classes.6.type","maxLength":24},{"path":"classes.6.teacher","maxLength":32},{"path":"classes.6.room","maxLength":32},{"path":"classes.6.level","maxLength":16},{"path":"classes.6.status","maxLength":14},{"path":"classes.6.cta.text","maxLength":16},{"path":"classes.7.day","maxLength":12},{"path":"classes.7.start","maxLength":10,"required":true},{"path":"classes.7.end","maxLength":10},{"path":"classes.7.name","maxLength":48,"required":true},{"path":"classes.7.type","maxLength":24},{"path":"classes.7.teacher","maxLength":32},{"path":"classes.7.room","maxLength":32},{"path":"classes.7.level","maxLength":16},{"path":"classes.7.status","maxLength":14},{"path":"classes.7.cta.text","maxLength":16},{"path":"classes.8.day","maxLength":12},{"path":"classes.8.start","maxLength":10,"required":true},{"path":"classes.8.end","maxLength":10},{"path":"classes.8.name","maxLength":48,"required":true},{"path":"classes.8.type","maxLength":24},{"path":"classes.8.teacher","maxLength":32},{"path":"classes.8.room","maxLength":32},{"path":"classes.8.level","maxLength":16},{"path":"classes.8.status","maxLength":14},{"path":"classes.8.cta.text","maxLength":16},{"path":"classes.9.day","maxLength":12},{"path":"classes.9.start","maxLength":10,"required":true},{"path":"classes.9.end","maxLength":10},{"path":"classes.9.name","maxLength":48,"required":true},{"path":"classes.9.type","maxLength":24},{"path":"classes.9.teacher","maxLength":32},{"path":"classes.9.room","maxLength":32},{"path":"classes.9.level","maxLength":16},{"path":"classes.9.status","maxLength":14},{"path":"classes.9.cta.text","maxLength":16},{"path":"classes.10.day","maxLength":12},{"path":"classes.10.start","maxLength":10,"required":true},{"path":"classes.10.end","maxLength":10},{"path":"classes.10.name","maxLength":48,"required":true},{"path":"classes.10.type","maxLength":24},{"path":"classes.10.teacher","maxLength":32},{"path":"classes.10.room","maxLength":32},{"path":"classes.10.level","maxLength":16},{"path":"classes.10.status","maxLength":14},{"path":"classes.10.cta.text","maxLength":16},{"path":"classes.11.day","maxLength":12},{"path":"classes.11.start","maxLength":10,"required":true},{"path":"classes.11.end","maxLength":10},{"path":"classes.11.name","maxLength":48,"required":true},{"path":"classes.11.type","maxLength":24},{"path":"classes.11.teacher","maxLength":32},{"path":"classes.11.room","maxLength":32},{"path":"classes.11.level","maxLength":16},{"path":"classes.11.status","maxLength":14},{"path":"classes.11.cta.text","maxLength":16},{"path":"classes.12.day","maxLength":12},{"path":"classes.12.start","maxLength":10,"required":true},{"path":"classes.12.end","maxLength":10},{"path":"classes.12.name","maxLength":48,"required":true},{"path":"classes.12.type","maxLength":24},{"path":"classes.12.teacher","maxLength":32},{"path":"classes.12.room","maxLength":32},{"path":"classes.12.level","maxLength":16},{"path":"classes.12.status","maxLength":14},{"path":"classes.12.cta.text","maxLength":16},{"path":"classes.13.day","maxLength":12},{"path":"classes.13.start","maxLength":10,"required":true},{"path":"classes.13.end","maxLength":10},{"path":"classes.13.name","maxLength":48,"required":true},{"path":"classes.13.type","maxLength":24},{"path":"classes.13.teacher","maxLength":32},{"path":"classes.13.room","maxLength":32},{"path":"classes.13.level","maxLength":16},{"path":"classes.13.status","maxLength":14},{"path":"classes.13.cta.text","maxLength":16},{"path":"classes.14.day","maxLength":12},{"path":"classes.14.start","maxLength":10,"required":true},{"path":"classes.14.end","maxLength":10},{"path":"classes.14.name","maxLength":48,"required":true},{"path":"classes.14.type","maxLength":24},{"path":"classes.14.teacher","maxLength":32},{"path":"classes.14.room","maxLength":32},{"path":"classes.14.level","maxLength":16},{"path":"classes.14.status","maxLength":14},{"path":"classes.14.cta.text","maxLength":16},{"path":"classes.15.day","maxLength":12},{"path":"classes.15.start","maxLength":10,"required":true},{"path":"classes.15.end","maxLength":10},{"path":"classes.15.name","maxLength":48,"required":true},{"path":"classes.15.type","maxLength":24},{"path":"classes.15.teacher","maxLength":32},{"path":"classes.15.room","maxLength":32},{"path":"classes.15.level","maxLength":16},{"path":"classes.15.status","maxLength":14},{"path":"classes.15.cta.text","maxLength":16},{"path":"classes.16.day","maxLength":12},{"path":"classes.16.start","maxLength":10,"required":true},{"path":"classes.16.end","maxLength":10},{"path":"classes.16.name","maxLength":48,"required":true},{"path":"classes.16.type","maxLength":24},{"path":"classes.16.teacher","maxLength":32},{"path":"classes.16.room","maxLength":32},{"path":"classes.16.level","maxLength":16},{"path":"classes.16.status","maxLength":14},{"path":"classes.16.cta.text","maxLength":16},{"path":"classes.17.day","maxLength":12},{"path":"classes.17.start","maxLength":10,"required":true},{"path":"classes.17.end","maxLength":10},{"path":"classes.17.name","maxLength":48,"required":true},{"path":"classes.17.type","maxLength":24},{"path":"classes.17.teacher","maxLength":32},{"path":"classes.17.room","maxLength":32},{"path":"classes.17.level","maxLength":16},{"path":"classes.17.status","maxLength":14},{"path":"classes.17.cta.text","maxLength":16},{"path":"restText","maxLength":60},{"path":"noMatchText","maxLength":70},{"path":"emptyCta.text","maxLength":28},{"path":"footnote","maxLength":160},{"path":"cta.text","maxLength":26},{"path":"thisWeek","maxLength":24},{"path":"ofCount","maxLength":40},{"path":"a11y.filtered","maxLength":60}],
  links: [{"path":"classes.0.link","maxLength":300},{"path":"classes.0.cta.link","maxLength":300},{"path":"classes.1.link","maxLength":300},{"path":"classes.1.cta.link","maxLength":300},{"path":"classes.2.link","maxLength":300},{"path":"classes.2.cta.link","maxLength":300},{"path":"classes.3.link","maxLength":300},{"path":"classes.3.cta.link","maxLength":300},{"path":"classes.4.link","maxLength":300},{"path":"classes.4.cta.link","maxLength":300},{"path":"classes.5.link","maxLength":300},{"path":"classes.5.cta.link","maxLength":300},{"path":"classes.6.link","maxLength":300},{"path":"classes.6.cta.link","maxLength":300},{"path":"classes.7.link","maxLength":300},{"path":"classes.7.cta.link","maxLength":300},{"path":"classes.8.link","maxLength":300},{"path":"classes.8.cta.link","maxLength":300},{"path":"classes.9.link","maxLength":300},{"path":"classes.9.cta.link","maxLength":300},{"path":"classes.10.link","maxLength":300},{"path":"classes.10.cta.link","maxLength":300},{"path":"classes.11.link","maxLength":300},{"path":"classes.11.cta.link","maxLength":300},{"path":"classes.12.link","maxLength":300},{"path":"classes.12.cta.link","maxLength":300},{"path":"classes.13.link","maxLength":300},{"path":"classes.13.cta.link","maxLength":300},{"path":"classes.14.link","maxLength":300},{"path":"classes.14.cta.link","maxLength":300},{"path":"classes.15.link","maxLength":300},{"path":"classes.15.cta.link","maxLength":300},{"path":"classes.16.link","maxLength":300},{"path":"classes.16.cta.link","maxLength":300},{"path":"classes.17.link","maxLength":300},{"path":"classes.17.cta.link","maxLength":300},{"path":"emptyCta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
