// Taped slips review wall
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Kind words from the counter",
  "heading": "What the neighbours say",
  "intro": "We read every review, usually with flour on our hands. Here are a few that made our week.",
  "score": "",
  "scoreNote": "",
  "filterAll": "All",
  "replyLabel": "Reply from the bakehouse",
  "moreLabel": "Show more reviews",
  "reviews": [
    {
      "stars": "5",
      "title": "Worth the early alarm",
      "quote": "The cardamom buns sell out by nine and now I understand why. Soft, sticky, not too sweet. I've been back three Saturdays in a row.",
      "name": "Priya N.",
      "date": "October 2026",
      "source": "via Google",
      "topic": "Pastries",
      "reply": ""
    },
    {
      "stars": "5",
      "title": "",
      "quote": "Best flat white on this side of the river, and they remember how you take it after the second visit.",
      "name": "Tom A.",
      "date": "September 2026",
      "source": "via Google",
      "topic": "Coffee",
      "reply": ""
    },
    {
      "stars": "5",
      "title": "Saved my sister's birthday",
      "quote": "I called at 4pm in a panic and they still had a lemon tart for me by six, with a little handwritten card. Lovely people.",
      "name": "Marisol G.",
      "date": "September 2026",
      "source": "via Google",
      "topic": "Service",
      "reply": "Happy birthday to your sister! Thank you for letting us be part of it."
    },
    {
      "stars": "5",
      "title": "Proper sourdough",
      "quote": "Crackly crust, open crumb, keeps for days. I buy the seeded loaf every Friday and slice half for the freezer.",
      "name": "Dev K.",
      "date": "August 2026",
      "source": "via Google",
      "topic": "Bread",
      "reply": ""
    },
    {
      "stars": "4",
      "title": "",
      "quote": "Queue can be long on weekends, but it moves fast and the staff are cheerful about it. Get the almond croissant.",
      "name": "Hannah L.",
      "date": "August 2026",
      "source": "via Google",
      "topic": "Pastries",
      "reply": ""
    },
    {
      "stars": "5",
      "title": "A corner I'd miss",
      "quote": "Dog-friendly bench outside, water bowl, and they always save a broken biscuit for him. We walk past on purpose.",
      "name": "Owen & Biscuit",
      "date": "July 2026",
      "source": "via Google",
      "topic": "Service",
      "reply": ""
    },
    {
      "stars": "5",
      "title": "The oat latte",
      "quote": "Not watery, not too foamy. Somehow better than the place by my office that charges two dollars more.",
      "name": "Jun W.",
      "date": "July 2026",
      "source": "via Google",
      "topic": "Coffee",
      "reply": ""
    }
  ],
  "footnote": "Had something good here? A line or two on Google helps a small bakery more than you'd think.",
  "writeCta": {
    "text": "Write a review",
    "link": "#"
  },
  "allCta": {
    "text": "More reviews",
    "link": "#"
  },
  "a11y": {
    "rated": "Rated {n} out of 5",
    "filter": "Filter reviews by topic",
    "countOne": "{n} review",
    "count": "{n} reviews",
    "showing": "Showing {n} of {total} reviews"
  },
  "style": {
    "wall": "#1f4434",
    "onWall": "#f7efdc",
    "onWallMuted": "#c9d3c2",
    "slip1": "#fbf5e6",
    "slip2": "#f6dfa6",
    "slip3": "#f3cdbd",
    "ink": "#2a2620",
    "muted": "#5e564a",
    "line": "#d9cdb4",
    "replyBg": "#efe6d0",
    "tape1": "#e9b949",
    "tape2": "#9cc9b4",
    "star": "#d4552b",
    "starOff": "#d8ccb4",
    "accent": "#f08a3c",
    "onAccent": "#2a2620",
    "base": "#f7f4ee",
    "text": "#1d1b17",
    "subtle": "#6b665c",
    "rule": "#d9d3c7",
    "highlight": "#c2410c",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 4,
    "tilt": true,
    "filter": true,
    "initial": 9,
    "columns": "auto",
    "starsNumber": true,
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "sampleQuotes": ["The cardamom buns sell out by nine and now I understand why. Soft, sticky, not too sweet. I've been back three Saturdays in a row.", "Best flat white on this side of the river, and they remember how you take it after the second visit.", "I called at 4pm in a panic and they still had a lemon tart for me by six, with a little handwritten card. Lovely people.", "Crackly crust, open crumb, keeps for days. I buy the seeded loaf every Friday and slice half for the freezer.", "Queue can be long on weekends, but it moves fast and the staff are cheerful about it. Get the almond croissant.", "Dog-friendly bench outside, water bowl, and they always save a broken biscuit for him. We walk past on purpose.", "Not watery, not too foamy. Somehow better than the place by my office that charges two dollars more.", "Ordered a carrot cake for a work leaving do. Gone in ten minutes, two people asked where it was from.", "Lovely rye, a bit dense for my kids but I'm happy to finish it myself.", "Cortado and a morning bun on the bench outside. Small things, done well.", "They let my toddler watch the dough being shaped through the window. Ten minutes of total silence. Thank you.", "The pastries are worth it but it adds up fast for a family of five. Still my Sunday treat.", "Chocolate and raspberry, tall as a hat, and they wrote the name exactly right on the first try.", "Decaf that actually tastes like coffee. Rare, and much appreciated after four pm.", "The country loaf cracks when you cut it. My neighbour heard it through the wall, I swear.", "Forgot my wallet and they said pay next time. I came back the same afternoon with a thank-you card.", "Two batons of chocolate, layers that shatter, and still warm at half seven.", "Lovely little wedding cake for twenty. Took a couple of emails to settle the design but it was spot on.", "Twenty minutes each way for the cinnamon knots. I call it exercise.", "They grind beans for my home machine and ask how I brew so they get it right. Small detail, big difference.", "Their almond and orange cake is the first one my daughter has asked for twice.", "Seeded rye, thin slices, butter. That's the whole review.", "New to the area and after a week they knew my name and my order. Made the move feel easier.", "Hot cross buns in March and I will not apologise for buying a dozen."] };

export const { tagName, mount } = defineElement({
  tag: "vt-taped-slips-review-wall",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"heading","maxLength":64,"required":true},{"path":"intro","maxLength":180},{"path":"score","maxLength":8},{"path":"scoreNote","maxLength":60},{"path":"filterAll","maxLength":14,"required":true},{"path":"replyLabel","maxLength":36,"required":true},{"path":"moreLabel","maxLength":28,"required":true},{"path":"reviews.0.stars","maxLength":3},{"path":"reviews.0.title","maxLength":48},{"path":"reviews.0.quote","maxLength":420,"required":true},{"path":"reviews.0.name","maxLength":32,"required":true},{"path":"reviews.0.date","maxLength":24},{"path":"reviews.0.source","maxLength":24},{"path":"reviews.0.topic","maxLength":18},{"path":"reviews.0.reply","maxLength":240},{"path":"reviews.1.stars","maxLength":3},{"path":"reviews.1.title","maxLength":48},{"path":"reviews.1.quote","maxLength":420,"required":true},{"path":"reviews.1.name","maxLength":32,"required":true},{"path":"reviews.1.date","maxLength":24},{"path":"reviews.1.source","maxLength":24},{"path":"reviews.1.topic","maxLength":18},{"path":"reviews.1.reply","maxLength":240},{"path":"reviews.2.stars","maxLength":3},{"path":"reviews.2.title","maxLength":48},{"path":"reviews.2.quote","maxLength":420,"required":true},{"path":"reviews.2.name","maxLength":32,"required":true},{"path":"reviews.2.date","maxLength":24},{"path":"reviews.2.source","maxLength":24},{"path":"reviews.2.topic","maxLength":18},{"path":"reviews.2.reply","maxLength":240},{"path":"reviews.3.stars","maxLength":3},{"path":"reviews.3.title","maxLength":48},{"path":"reviews.3.quote","maxLength":420,"required":true},{"path":"reviews.3.name","maxLength":32,"required":true},{"path":"reviews.3.date","maxLength":24},{"path":"reviews.3.source","maxLength":24},{"path":"reviews.3.topic","maxLength":18},{"path":"reviews.3.reply","maxLength":240},{"path":"reviews.4.stars","maxLength":3},{"path":"reviews.4.title","maxLength":48},{"path":"reviews.4.quote","maxLength":420,"required":true},{"path":"reviews.4.name","maxLength":32,"required":true},{"path":"reviews.4.date","maxLength":24},{"path":"reviews.4.source","maxLength":24},{"path":"reviews.4.topic","maxLength":18},{"path":"reviews.4.reply","maxLength":240},{"path":"reviews.5.stars","maxLength":3},{"path":"reviews.5.title","maxLength":48},{"path":"reviews.5.quote","maxLength":420,"required":true},{"path":"reviews.5.name","maxLength":32,"required":true},{"path":"reviews.5.date","maxLength":24},{"path":"reviews.5.source","maxLength":24},{"path":"reviews.5.topic","maxLength":18},{"path":"reviews.5.reply","maxLength":240},{"path":"reviews.6.stars","maxLength":3},{"path":"reviews.6.title","maxLength":48},{"path":"reviews.6.quote","maxLength":420,"required":true},{"path":"reviews.6.name","maxLength":32,"required":true},{"path":"reviews.6.date","maxLength":24},{"path":"reviews.6.source","maxLength":24},{"path":"reviews.6.topic","maxLength":18},{"path":"reviews.6.reply","maxLength":240},{"path":"footnote","maxLength":120},{"path":"writeCta.text","maxLength":26},{"path":"allCta.text","maxLength":26},{"path":"a11y.rated","maxLength":40},{"path":"a11y.filter","maxLength":40},{"path":"a11y.countOne","maxLength":28},{"path":"a11y.count","maxLength":28},{"path":"a11y.showing","maxLength":60}],
  links: [{"path":"writeCta.link","maxLength":300},{"path":"allCta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":16},{"path":"motion.initial","type":"range","min":6,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
