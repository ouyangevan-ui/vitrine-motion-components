// Tear leaf event schedule
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Workshops & events",
  "heading": "What's on at the studio",
  "intro": "One-off workshops, short courses, suppers and talks, listed month by month. Pick a type below to see just those, then book straight from the ticket.",
  "filterLabel": "Show",
  "allLabel": "All",
  "types": [
    {
      "name": "Workshops"
    },
    {
      "name": "Courses"
    },
    {
      "name": "Talks"
    },
    {
      "name": "Supper club"
    },
    {
      "name": ""
    }
  ],
  "countNoun": "{n} events",
  "countOne": "{n} event",
  "countOf": "{n} of {count}",
  "spotsLabel": "spots left",
  "fewLabel": "Few left",
  "waitlistLabel": "Waitlist",
  "soldLabel": "Sold out",
  "freeLabel": "Free",
  "pastLabel": "Past",
  "events": [
    {
      "date": "Sample: Sat 14 Nov 2026",
      "dateEnd": "",
      "time": "10:00–13:00",
      "title": "Wheel Throwing Taster",
      "type": "1",
      "place": "Studio 1",
      "host": "with Tom Avery",
      "text": "Three hours on the wheel. Keep your two best pots and we'll fire and glaze them for you.",
      "price": "£65",
      "left": "2",
      "total": "8",
      "status": "Few left",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Tue 17 Nov 2026",
      "dateEnd": "Sample: Tue 22 Dec 2026",
      "time": "18:30–21:00",
      "title": "Six-Week Handbuilding Course",
      "type": "2",
      "place": "Studio 2",
      "host": "with Ana Reyes",
      "text": "Pinch, coil and slab over six evenings, ending with a finished set of bowls.",
      "price": "£290",
      "left": "0",
      "total": "10",
      "status": "Waitlist",
      "link": "#",
      "cta": {
        "text": "Join waitlist",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Wed 25 Nov 2026",
      "dateEnd": "",
      "time": "19:00–20:30",
      "title": "In Conversation: Living with Handmade Things",
      "type": "3",
      "place": "The Long Room",
      "host": "with Clara Moss and Daniel Hart",
      "text": "A maker and a writer on why the objects we use every day are worth slowing down for.",
      "price": "Free",
      "left": "26",
      "total": "40",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Reserve a seat",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Sat 28 Nov 2026",
      "dateEnd": "",
      "time": "11:00–15:00",
      "title": "Wreath Making with Foraged Greens",
      "type": "1",
      "place": "Garden Room",
      "host": "with Lena Shaw",
      "text": "Build a full winter wreath on a moss base. Mulled apple juice and offcuts to take home.",
      "price": "£58",
      "left": "6",
      "total": "12",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Fri 4 Dec 2026",
      "dateEnd": "",
      "time": "19:00–22:30",
      "title": "Winter Supper: Fire & Clay",
      "type": "4",
      "place": "The Long Room",
      "host": "",
      "text": "Four courses cooked over the open fire, served on plates made in the studio.",
      "price": "£72",
      "left": "0",
      "total": "24",
      "status": "Sold out",
      "link": "#",
      "cta": {
        "text": "Notify me",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Sat 12 Dec 2026",
      "dateEnd": "",
      "time": "10:00–16:00",
      "title": "Make Your Own Dinner Plates",
      "type": "1",
      "place": "Studio 1",
      "host": "with Tom Avery",
      "text": "A full day throwing and trimming a pair of plates, ready to collect in January.",
      "price": "£120",
      "left": "5",
      "total": "8",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Thu 17 Dec 2026",
      "dateEnd": "",
      "time": "18:30–20:30",
      "title": "Sourdough Basics Evening",
      "type": "1",
      "place": "The Kitchen",
      "host": "with Priya Nair",
      "text": "Mix, shape and bake your first loaf, and leave with a jar of our starter.",
      "price": "£55",
      "left": "3",
      "total": "10",
      "status": "Few left",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Sat 9 Jan 2027",
      "dateEnd": "",
      "time": "10:00–13:00",
      "title": "New Year Taster: Wheel & Handbuilding",
      "type": "1",
      "place": "Studio 1",
      "host": "",
      "text": "Try both ways of working in one morning, then decide which course suits you.",
      "price": "£65",
      "left": "8",
      "total": "8",
      "status": "New",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Tue 12 Jan 2027",
      "dateEnd": "Sample: Tue 26 Jan 2027",
      "time": "18:30–21:00",
      "title": "Three-Week Glazing Course",
      "type": "2",
      "place": "Studio 2",
      "host": "with Ana Reyes",
      "text": "Dipping, layering and wax resist on pots you bring or pots from our shelf.",
      "price": "£180",
      "left": "7",
      "total": "10",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Thu 21 Jan 2027",
      "dateEnd": "",
      "time": "19:00–20:15",
      "title": "Talk: The Potter's Year",
      "type": "3",
      "place": "The Long Room",
      "host": "with Clara Moss",
      "text": "A slideshow and chat about how a small studio plans its making around the seasons.",
      "price": "£8",
      "left": "18",
      "total": "40",
      "status": "",
      "link": "#",
      "cta": {
        "text": "Book tickets",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Sat 7 Nov 2026",
      "dateEnd": "",
      "time": "10:00–13:00",
      "title": "Open Studio Morning",
      "type": "1",
      "place": "Whole studio",
      "host": "",
      "text": "Wheels, kilns and the kitchen were open for anyone to wander through.",
      "price": "Free",
      "left": "",
      "total": "",
      "status": "Past",
      "link": "#",
      "cta": {
        "text": "See photos",
        "link": "#"
      },
      "dateIso": ""
    },
    {
      "date": "Sample: Wed 4 Nov 2026",
      "dateEnd": "",
      "time": "19:00–20:30",
      "title": "In Conversation: Clay & Climate",
      "type": "3",
      "place": "The Long Room",
      "host": "with Daniel Hart",
      "text": "How studios can cut kiln energy without giving up on the work.",
      "price": "£8",
      "left": "",
      "total": "",
      "status": "Past",
      "link": "#",
      "cta": {
        "text": "Listen back",
        "link": "#"
      },
      "dateIso": ""
    }
  ],
  "tbaHeading": "Dates to be confirmed",
  "pastHeading": "Past events",
  "restText": "Nothing on the calendar right now.",
  "noMatchText": "Nothing of this kind coming up. Try another type.",
  "emptyCta": {
    "text": "Ask about private sessions",
    "link": "#"
  },
  "footnote": "",
  "cta": {
    "text": "Plan a private event",
    "link": "#"
  },
  "style": {
    "paper": "#f3eee5",
    "ink": "#2a211c",
    "muted": "#6a5c51",
    "card": "#fbf8f2",
    "pad": "#fffdf8",
    "tint": "#ece3d6",
    "accentSoft": "#f3dccd",
    "line": "#e1d7c9",
    "line2": "#b2a493",
    "accent": "#a5502b",
    "onAccent": "#fffdf8",
    "type1": "#c4703f",
    "type2": "#2f5a48",
    "type3": "#3e5878",
    "type4": "#c79a35",
    "type5": "#7d4f6e",
    "typeSoft2": "#dbe7df",
    "base": "#f6f2ec",
    "text": "#221c18",
    "subtle": "#62574e",
    "rule": "#ddd3c6",
    "highlight": "#8f4a2a",
    "surface": "#fffdf9"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 10,
    "filter": true,
    "dots": true,
    "lang": "en",
    "dateOrder": "dmy",
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "sampleTitles": ["Wheel Throwing Taster", "Six-Week Handbuilding Course", "In Conversation: Living with Handmade Things", "Wreath Making with Foraged Greens", "Winter Supper: Fire & Clay", "Make Your Own Dinner Plates", "Sourdough Basics Evening", "New Year Taster: Wheel & Handbuilding", "Three-Week Glazing Course", "Talk: The Potter's Year", "Open Studio Morning", "In Conversation: Clay & Climate", "Kids' Clay Club", "Date Night on the Wheel", "Talk: Glazes from the Garden", "Christmas Ornament Workshop", "Winter Supper: Roots & Smoke", "Pasta by Hand", "Table Centrepiece Workshop", "Four-Week Surface Decoration Course", "In Conversation: Making a Living from Craft", "One-Day Throwing Intensive", "Burns Night Supper", "Wheel Throwing Taster"] };

export const { tagName, mount } = defineElement({
  tag: "vt-tear-leaf-event-schedule",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":200},{"path":"filterLabel","maxLength":16},{"path":"allLabel","maxLength":14},{"path":"types.0.name","maxLength":20},{"path":"types.1.name","maxLength":20},{"path":"types.2.name","maxLength":20},{"path":"types.3.name","maxLength":20},{"path":"types.4.name","maxLength":20},{"path":"countNoun","maxLength":24},{"path":"countOne","maxLength":24},{"path":"spotsLabel","maxLength":20},{"path":"fewLabel","maxLength":16},{"path":"waitlistLabel","maxLength":16},{"path":"soldLabel","maxLength":16},{"path":"freeLabel","maxLength":12},{"path":"pastLabel","maxLength":12},{"path":"events.0.date","maxLength":24},{"path":"events.0.dateEnd","maxLength":24},{"path":"events.0.time","maxLength":24},{"path":"events.0.title","maxLength":64,"required":true},{"path":"events.0.type","maxLength":24},{"path":"events.0.place","maxLength":40},{"path":"events.0.host","maxLength":48},{"path":"events.0.text","maxLength":160},{"path":"events.0.price","maxLength":20},{"path":"events.0.left","maxLength":6},{"path":"events.0.total","maxLength":6},{"path":"events.0.status","maxLength":20},{"path":"events.0.cta.text","maxLength":20},{"path":"events.0.dateIso","maxLength":10},{"path":"events.1.date","maxLength":24},{"path":"events.1.dateEnd","maxLength":24},{"path":"events.1.time","maxLength":24},{"path":"events.1.title","maxLength":64,"required":true},{"path":"events.1.type","maxLength":24},{"path":"events.1.place","maxLength":40},{"path":"events.1.host","maxLength":48},{"path":"events.1.text","maxLength":160},{"path":"events.1.price","maxLength":20},{"path":"events.1.left","maxLength":6},{"path":"events.1.total","maxLength":6},{"path":"events.1.status","maxLength":20},{"path":"events.1.cta.text","maxLength":20},{"path":"events.1.dateIso","maxLength":10},{"path":"events.2.date","maxLength":24},{"path":"events.2.dateEnd","maxLength":24},{"path":"events.2.time","maxLength":24},{"path":"events.2.title","maxLength":64,"required":true},{"path":"events.2.type","maxLength":24},{"path":"events.2.place","maxLength":40},{"path":"events.2.host","maxLength":48},{"path":"events.2.text","maxLength":160},{"path":"events.2.price","maxLength":20},{"path":"events.2.left","maxLength":6},{"path":"events.2.total","maxLength":6},{"path":"events.2.status","maxLength":20},{"path":"events.2.cta.text","maxLength":20},{"path":"events.2.dateIso","maxLength":10},{"path":"events.3.date","maxLength":24},{"path":"events.3.dateEnd","maxLength":24},{"path":"events.3.time","maxLength":24},{"path":"events.3.title","maxLength":64,"required":true},{"path":"events.3.type","maxLength":24},{"path":"events.3.place","maxLength":40},{"path":"events.3.host","maxLength":48},{"path":"events.3.text","maxLength":160},{"path":"events.3.price","maxLength":20},{"path":"events.3.left","maxLength":6},{"path":"events.3.total","maxLength":6},{"path":"events.3.status","maxLength":20},{"path":"events.3.cta.text","maxLength":20},{"path":"events.3.dateIso","maxLength":10},{"path":"events.4.date","maxLength":24},{"path":"events.4.dateEnd","maxLength":24},{"path":"events.4.time","maxLength":24},{"path":"events.4.title","maxLength":64,"required":true},{"path":"events.4.type","maxLength":24},{"path":"events.4.place","maxLength":40},{"path":"events.4.host","maxLength":48},{"path":"events.4.text","maxLength":160},{"path":"events.4.price","maxLength":20},{"path":"events.4.left","maxLength":6},{"path":"events.4.total","maxLength":6},{"path":"events.4.status","maxLength":20},{"path":"events.4.cta.text","maxLength":20},{"path":"events.4.dateIso","maxLength":10},{"path":"events.5.date","maxLength":24},{"path":"events.5.dateEnd","maxLength":24},{"path":"events.5.time","maxLength":24},{"path":"events.5.title","maxLength":64,"required":true},{"path":"events.5.type","maxLength":24},{"path":"events.5.place","maxLength":40},{"path":"events.5.host","maxLength":48},{"path":"events.5.text","maxLength":160},{"path":"events.5.price","maxLength":20},{"path":"events.5.left","maxLength":6},{"path":"events.5.total","maxLength":6},{"path":"events.5.status","maxLength":20},{"path":"events.5.cta.text","maxLength":20},{"path":"events.5.dateIso","maxLength":10},{"path":"events.6.date","maxLength":24},{"path":"events.6.dateEnd","maxLength":24},{"path":"events.6.time","maxLength":24},{"path":"events.6.title","maxLength":64,"required":true},{"path":"events.6.type","maxLength":24},{"path":"events.6.place","maxLength":40},{"path":"events.6.host","maxLength":48},{"path":"events.6.text","maxLength":160},{"path":"events.6.price","maxLength":20},{"path":"events.6.left","maxLength":6},{"path":"events.6.total","maxLength":6},{"path":"events.6.status","maxLength":20},{"path":"events.6.cta.text","maxLength":20},{"path":"events.6.dateIso","maxLength":10},{"path":"events.7.date","maxLength":24},{"path":"events.7.dateEnd","maxLength":24},{"path":"events.7.time","maxLength":24},{"path":"events.7.title","maxLength":64,"required":true},{"path":"events.7.type","maxLength":24},{"path":"events.7.place","maxLength":40},{"path":"events.7.host","maxLength":48},{"path":"events.7.text","maxLength":160},{"path":"events.7.price","maxLength":20},{"path":"events.7.left","maxLength":6},{"path":"events.7.total","maxLength":6},{"path":"events.7.status","maxLength":20},{"path":"events.7.cta.text","maxLength":20},{"path":"events.7.dateIso","maxLength":10},{"path":"events.8.date","maxLength":24},{"path":"events.8.dateEnd","maxLength":24},{"path":"events.8.time","maxLength":24},{"path":"events.8.title","maxLength":64,"required":true},{"path":"events.8.type","maxLength":24},{"path":"events.8.place","maxLength":40},{"path":"events.8.host","maxLength":48},{"path":"events.8.text","maxLength":160},{"path":"events.8.price","maxLength":20},{"path":"events.8.left","maxLength":6},{"path":"events.8.total","maxLength":6},{"path":"events.8.status","maxLength":20},{"path":"events.8.cta.text","maxLength":20},{"path":"events.8.dateIso","maxLength":10},{"path":"events.9.date","maxLength":24},{"path":"events.9.dateEnd","maxLength":24},{"path":"events.9.time","maxLength":24},{"path":"events.9.title","maxLength":64,"required":true},{"path":"events.9.type","maxLength":24},{"path":"events.9.place","maxLength":40},{"path":"events.9.host","maxLength":48},{"path":"events.9.text","maxLength":160},{"path":"events.9.price","maxLength":20},{"path":"events.9.left","maxLength":6},{"path":"events.9.total","maxLength":6},{"path":"events.9.status","maxLength":20},{"path":"events.9.cta.text","maxLength":20},{"path":"events.9.dateIso","maxLength":10},{"path":"events.10.date","maxLength":24},{"path":"events.10.dateEnd","maxLength":24},{"path":"events.10.time","maxLength":24},{"path":"events.10.title","maxLength":64,"required":true},{"path":"events.10.type","maxLength":24},{"path":"events.10.place","maxLength":40},{"path":"events.10.host","maxLength":48},{"path":"events.10.text","maxLength":160},{"path":"events.10.price","maxLength":20},{"path":"events.10.left","maxLength":6},{"path":"events.10.total","maxLength":6},{"path":"events.10.status","maxLength":20},{"path":"events.10.cta.text","maxLength":20},{"path":"events.10.dateIso","maxLength":10},{"path":"events.11.date","maxLength":24},{"path":"events.11.dateEnd","maxLength":24},{"path":"events.11.time","maxLength":24},{"path":"events.11.title","maxLength":64,"required":true},{"path":"events.11.type","maxLength":24},{"path":"events.11.place","maxLength":40},{"path":"events.11.host","maxLength":48},{"path":"events.11.text","maxLength":160},{"path":"events.11.price","maxLength":20},{"path":"events.11.left","maxLength":6},{"path":"events.11.total","maxLength":6},{"path":"events.11.status","maxLength":20},{"path":"events.11.cta.text","maxLength":20},{"path":"events.11.dateIso","maxLength":10},{"path":"tbaHeading","maxLength":40},{"path":"pastHeading","maxLength":40},{"path":"restText","maxLength":90},{"path":"noMatchText","maxLength":80},{"path":"emptyCta.text","maxLength":32},{"path":"footnote","maxLength":180},{"path":"cta.text","maxLength":28},{"path":"countOf","maxLength":32}],
  links: [{"path":"events.0.link","maxLength":300},{"path":"events.0.cta.link","maxLength":300},{"path":"events.1.link","maxLength":300},{"path":"events.1.cta.link","maxLength":300},{"path":"events.2.link","maxLength":300},{"path":"events.2.cta.link","maxLength":300},{"path":"events.3.link","maxLength":300},{"path":"events.3.cta.link","maxLength":300},{"path":"events.4.link","maxLength":300},{"path":"events.4.cta.link","maxLength":300},{"path":"events.5.link","maxLength":300},{"path":"events.5.cta.link","maxLength":300},{"path":"events.6.link","maxLength":300},{"path":"events.6.cta.link","maxLength":300},{"path":"events.7.link","maxLength":300},{"path":"events.7.cta.link","maxLength":300},{"path":"events.8.link","maxLength":300},{"path":"events.8.cta.link","maxLength":300},{"path":"events.9.link","maxLength":300},{"path":"events.9.cta.link","maxLength":300},{"path":"events.10.link","maxLength":300},{"path":"events.10.cta.link","maxLength":300},{"path":"events.11.link","maxLength":300},{"path":"events.11.cta.link","maxLength":300},{"path":"emptyCta.link","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
