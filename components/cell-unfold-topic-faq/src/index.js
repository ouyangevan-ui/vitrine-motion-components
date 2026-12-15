// Cell unfold topic FAQ
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Help desk",
  "heading": "Questions, sorted by topic",
  "intro": "Pick a topic to see the answers. If yours isn't here, the workshop phone is answered by whoever is holding the spanner.",
  "countLabel": "questions",
  "countLabelOne": "question",
  "backText": "All topics",
  "topics": [
    {
      "name": "Servicing & repairs",
      "note": "What we fix, and how long it takes.",
      "items": [
        {
          "q": "How long does a service take?",
          "a": "Most standard services are ready in two working days. Bring it in before ten and small fixes are often done the same afternoon."
        },
        {
          "q": "Do you work on e-bikes?",
          "a": "Yes, on the bike side: brakes, gears, wheels and tyres. Motor and battery faults go back to the maker, and we'll help you send them."
        },
        {
          "q": "Can I wait while you fix a puncture?",
          "a": "Usually. A puncture takes about twenty minutes if the bench is free, and the kettle is always on."
        }
      ]
    },
    {
      "name": "Booking a service",
      "note": "Dates, drop-offs and changing plans.",
      "items": [
        {
          "q": "How far ahead should I book?",
          "a": "A week is plenty most of the year. In April and May, give us two."
        },
        {
          "q": "Can I drop off without booking?",
          "a": "Yes, but booked bikes go on the stand first, so it may take a day longer."
        },
        {
          "q": "How do I move my booking?",
          "a": "Reply to your confirmation email or call us. There's no charge for changing the date."
        }
      ]
    },
    {
      "name": "Orders & delivery",
      "note": "Parts, accessories and how they reach you.",
      "items": [
        {
          "q": "How long does delivery take?",
          "a": "Two to four working days for most orders. Bikes ship separately and take about a week."
        },
        {
          "q": "Can I collect an online order?",
          "a": "Yes. Choose collection at checkout and we'll text you when it's on the shelf."
        },
        {
          "q": "Do you ship abroad?",
          "a": "Parts and clothing, yes. Whole bikes we only deliver locally."
        }
      ]
    },
    {
      "name": "Returns & warranty",
      "note": "If something isn't right.",
      "items": [
        {
          "q": "How long do I have to return something?",
          "a": "Thirty days, unused and in the original packaging. Bring it in or post it back."
        },
        {
          "q": "What does the frame warranty cover?",
          "a": "Faults in materials and workmanship for as long as you own the bike. Crash damage isn't covered."
        },
        {
          "q": "Who pays for return postage?",
          "a": "We do if it's faulty or our mistake. Otherwise it's on you, sorry."
        }
      ]
    },
    {
      "name": "Fitting & sizing",
      "note": "Getting a bike that fits you.",
      "items": [
        {
          "q": "Which frame size do I need?",
          "a": "Start with the size chart on each bike page, then come in for a free sit-on. Height alone doesn't tell the whole story."
        },
        {
          "q": "What happens in a bike fit?",
          "a": "An hour on the stand with one of us, adjusting saddle, bars and cleats while you pedal. You leave with a sheet of your numbers."
        },
        {
          "q": "Can I test ride before buying?",
          "a": "Yes, any bike in the shop, for as long as it takes to be sure. Bring some ID."
        }
      ]
    },
    {
      "name": "Visiting the workshop",
      "note": "Where we are and when we're open.",
      "items": [
        {
          "q": "Where can I park?",
          "a": "There's a loading bay outside for drop-offs and a car park two streets away."
        },
        {
          "q": "Is the shop step-free?",
          "a": "Yes, through the side door, which also fits a cargo bike."
        },
        {
          "q": "Can I bring my dog?",
          "a": "Please do. There's a water bowl by the door."
        }
      ]
    }
  ],
  "help": {
    "title": "Still stuck?",
    "text": "Call or write, and one of the mechanics will get back to you the same day.",
    "hours": [
      {
        "days": "Mon – Fri",
        "time": "8am – 6pm"
      },
      {
        "days": "Saturday",
        "time": "9am – 5pm"
      },
      {
        "days": "Sunday",
        "time": "Closed"
      }
    ],
    "phone": {
      "text": "(555) 014-2290",
      "link": "tel:5550142290"
    },
    "email": {
      "text": "workshop@hollowmere.example",
      "link": "mailto:workshop@hollowmere.example"
    },
    "cta": {
      "text": "Book a service",
      "link": "#"
    }
  },
  "a11y": {
    "topics": "Topics",
    "back": "Back",
    "backTop": "Back to topics"
  },
  "style": {
    "paper": "#f6f1e6",
    "ink": "#1e1b17",
    "muted": "#5b554b",
    "line": "#d9cfbd",
    "line2": "#a99d86",
    "panel": "#fcf8f0",
    "wash": "#ece3cf",
    "topic1": "#f0c04f",
    "topic2": "#9fd2c4",
    "topic3": "#f3a79c",
    "topic4": "#bab3e6",
    "topic5": "#c6db78",
    "topic6": "#f1b67e",
    "accent": "#2d55d6",
    "onAccent": "#ffffff",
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
    "radius": 12,
    "index": true,
    "single": true,
    "help": true,
    "unfold": true,
    "showCounts": true,
    "icon0": "wrench",
    "icon1": "calendar",
    "icon2": "parcel",
    "icon3": "return",
    "icon4": "ruler",
    "icon5": "pin"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = { "sampleQuestions": ["How long does a service take?", "Do you work on e-bikes?", "Can I wait while you fix a puncture?", "How far ahead should I book?", "Can I drop off without booking?", "How do I move my booking?", "How long does delivery take?", "Can I collect an online order?", "Do you ship abroad?", "How long do I have to return something?", "What does the frame warranty cover?", "Who pays for return postage?", "Which frame size do I need?", "What happens in a bike fit?", "Can I test ride before buying?", "Where can I park?", "Is the shop step-free?", "Can I bring my dog?", "Will you call before doing extra work?", "Do you fit parts I bought elsewhere?", "What's in a basic service?", "Do you collect bikes from home?", "What if I'm late for my drop-off?", "Do I pay when I book?", "Does my bike arrive built?", "Can I change my order after paying?", "What does delivery cost?", "Can I return a part once it's fitted?", "When will I get my refund?", "Can I swap for a different size?", "Do you fit bikes bought elsewhere?", "Is a fit worth it for short rides?", "Do you sell children's bikes?", "Do you run maintenance classes?", "Can I hire a bike?", "Are you open on public holidays?"] };

export const { tagName, mount } = defineElement({
  tag: "vt-cell-unfold-topic-faq",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":56,"required":true},{"path":"intro","maxLength":180},{"path":"countLabel","maxLength":24},{"path":"countLabelOne","maxLength":24},{"path":"backText","maxLength":20},{"path":"topics.0.name","maxLength":32},{"path":"topics.0.note","maxLength":90},{"path":"topics.0.items.0.q","maxLength":120,"required":true},{"path":"topics.0.items.0.a","maxLength":600,"required":true},{"path":"topics.0.items.1.q","maxLength":120,"required":true},{"path":"topics.0.items.1.a","maxLength":600,"required":true},{"path":"topics.0.items.2.q","maxLength":120,"required":true},{"path":"topics.0.items.2.a","maxLength":600,"required":true},{"path":"topics.1.name","maxLength":32},{"path":"topics.1.note","maxLength":90},{"path":"topics.1.items.0.q","maxLength":120,"required":true},{"path":"topics.1.items.0.a","maxLength":600,"required":true},{"path":"topics.1.items.1.q","maxLength":120,"required":true},{"path":"topics.1.items.1.a","maxLength":600,"required":true},{"path":"topics.1.items.2.q","maxLength":120,"required":true},{"path":"topics.1.items.2.a","maxLength":600,"required":true},{"path":"topics.2.name","maxLength":32},{"path":"topics.2.note","maxLength":90},{"path":"topics.2.items.0.q","maxLength":120,"required":true},{"path":"topics.2.items.0.a","maxLength":600,"required":true},{"path":"topics.2.items.1.q","maxLength":120,"required":true},{"path":"topics.2.items.1.a","maxLength":600,"required":true},{"path":"topics.2.items.2.q","maxLength":120,"required":true},{"path":"topics.2.items.2.a","maxLength":600,"required":true},{"path":"topics.3.name","maxLength":32},{"path":"topics.3.note","maxLength":90},{"path":"topics.3.items.0.q","maxLength":120,"required":true},{"path":"topics.3.items.0.a","maxLength":600,"required":true},{"path":"topics.3.items.1.q","maxLength":120,"required":true},{"path":"topics.3.items.1.a","maxLength":600,"required":true},{"path":"topics.3.items.2.q","maxLength":120,"required":true},{"path":"topics.3.items.2.a","maxLength":600,"required":true},{"path":"topics.4.name","maxLength":32},{"path":"topics.4.note","maxLength":90},{"path":"topics.4.items.0.q","maxLength":120,"required":true},{"path":"topics.4.items.0.a","maxLength":600,"required":true},{"path":"topics.4.items.1.q","maxLength":120,"required":true},{"path":"topics.4.items.1.a","maxLength":600,"required":true},{"path":"topics.4.items.2.q","maxLength":120,"required":true},{"path":"topics.4.items.2.a","maxLength":600,"required":true},{"path":"topics.5.name","maxLength":32},{"path":"topics.5.note","maxLength":90},{"path":"topics.5.items.0.q","maxLength":120,"required":true},{"path":"topics.5.items.0.a","maxLength":600,"required":true},{"path":"topics.5.items.1.q","maxLength":120,"required":true},{"path":"topics.5.items.1.a","maxLength":600,"required":true},{"path":"topics.5.items.2.q","maxLength":120,"required":true},{"path":"topics.5.items.2.a","maxLength":600,"required":true},{"path":"help.title","maxLength":32},{"path":"help.text","maxLength":140},{"path":"help.hours.0.days","maxLength":20},{"path":"help.hours.0.time","maxLength":20},{"path":"help.hours.1.days","maxLength":20},{"path":"help.hours.1.time","maxLength":20},{"path":"help.hours.2.days","maxLength":20},{"path":"help.hours.2.time","maxLength":20},{"path":"help.phone.text","maxLength":28},{"path":"help.email.text","maxLength":40},{"path":"help.cta.text","maxLength":24},{"path":"a11y.topics","maxLength":32},{"path":"a11y.back","maxLength":24},{"path":"a11y.backTop","maxLength":32}],
  links: [{"path":"help.phone.link","maxLength":300},{"path":"help.email.link","maxLength":300},{"path":"help.cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
