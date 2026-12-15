// Mark sweep grouped FAQ
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Help centre",
  "heading": "Questions, answered",
  "intro": "Everything guests ask before their first visit, sorted by topic. Search for a word or pick a group.",
  "search": {
    "label": "Search the FAQ",
    "placeholder": "Search questions, e.g. cancel",
    "empty": "We couldn’t find that one.",
    "emptyNote": "Try a shorter word, or ask us — we reply within a day.",
    "cta": {
      "text": "Ask us directly",
      "link": "#"
    },
    "clear": "Clear search"
  },
  "counts": {
    "other": "{n} questions",
    "one": "{n} question",
    "of": "{h} of {n}"
  },
  "a11y": {
    "groups": "FAQ groups",
    "found": "{n} answers in {g} groups",
    "foundOne": "{n} answer in {g} group",
    "foundOneGroup": "{n} answers in {g} group",
    "none": "No answers found",
    "all": "Showing all {n} answers"
  },
  "groups": [
    {
      "title": "Massage",
      "items": [
        {
          "q": "Which massage should I book for my first visit?",
          "a": "Most first-time guests choose our 60-minute Signature, which adjusts pressure to you. If you have a specific area of tension, mention it when you book and your therapist will focus there."
        },
        {
          "q": "Can I choose the pressure?",
          "a": "Yes. Your therapist will ask before you start and check in during the session. You can ask for lighter or firmer pressure at any time."
        },
        {
          "q": "Do you offer prenatal massage?",
          "a": "We offer prenatal massage from the second trimester with therapists trained in pregnancy care. We use a side-lying position with extra cushions."
        },
        {
          "q": "What should I wear?",
          "a": "Wear whatever is comfortable. You undress to your level of comfort and stay covered with a sheet the whole time, except for the area being worked on."
        }
      ]
    },
    {
      "title": "Membership",
      "items": [
        {
          "q": "How does membership work?",
          "a": "Members pay a monthly fee and receive one 60-minute massage credit each month, plus a lower rate on any extra sessions."
        },
        {
          "q": "Do unused credits expire?",
          "a": "Credits stay valid for 12 months while your membership is active. If you cancel, you have 60 days to use any credits you still have."
        },
        {
          "q": "Can I pause my membership?",
          "a": "You can pause once a year for up to three months. Let us know before your next billing date and we will hold your rate."
        },
        {
          "q": "How do I cancel?",
          "a": "Email us or tell the front desk at least 30 days before your next billing date. There is no cancellation fee."
        }
      ]
    },
    {
      "title": "Visiting",
      "items": [
        {
          "q": "When should I arrive?",
          "a": "Please arrive 10 minutes early so you can settle in and fill out a short health form. Late arrivals may have a shorter session so the next guest is not kept waiting."
        },
        {
          "q": "What is your cancellation policy?",
          "a": "You can reschedule or cancel for free up to 24 hours before your booking. Later changes and missed appointments are charged at half the service price."
        },
        {
          "q": "Is there parking?",
          "a": "There is street parking on Linden Avenue and a public lot one block east. The studio is a five-minute walk from the Harbour Street stop."
        }
      ]
    },
    {
      "title": "Other",
      "items": [
        {
          "q": "Do you sell gift cards?",
          "a": "Yes, in any amount, online or at the front desk. Gift cards are valid for 24 months and can be used for any service."
        },
        {
          "q": "Can I bring my teenager?",
          "a": "Guests aged 16 and 17 are welcome with a parent or guardian present at check-in who signs the consent form."
        },
        {
          "q": "Is tipping expected?",
          "a": "Tipping is never required. If you would like to thank your therapist, you can add a tip when you pay."
        }
      ]
    }
  ],
  "contact": {
    "text": "Still not sure?",
    "note": "Call or write and a real person will answer.",
    "cta": {
      "text": "Contact the studio",
      "link": "#"
    }
  },
  "style": {
    "paper": "#f3f1ea",
    "ink": "#1e2a2b",
    "muted": "#586466",
    "line": "#dcd8cd",
    "line2": "#b8b4a8",
    "field": "#fbfaf6",
    "mark": "#dfe9d3",
    "accent": "#3c6a5c",
    "surface": "#e8e5da",
    "base": "#f8f7f3",
    "text": "#1b1f22",
    "subtle": "#5a6066",
    "rule": "#dddad2",
    "highlight": "#2f6a8a"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 28,
    "openFirst": true,
    "sticky": true,
    "nav": true,
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = { "sampleQuestions": ["Which massage should I book for my first visit?", "Can I choose the pressure?", "Do you offer prenatal massage?", "What should I wear?", "How does membership work?", "Do unused credits expire?", "Can I pause my membership?", "How do I cancel?", "When should I arrive?", "What is your cancellation policy?", "Is there parking?", "Do you sell gift cards?", "Can I bring my teenager?", "Is tipping expected?", "How long are your sessions?", "Do you use scented oils?", "Can I book a couples massage?", "What if I feel sore afterwards?", "Can I share my credits?", "Is there a sign-up fee?", "Can I upgrade to a 90-minute session?", "Do members get priority booking?", "Is the studio accessible?", "Can I shower after my massage?", "What are your opening hours?", "Can I book by phone?", "Should I avoid eating before I come?", "Do you offer corporate packages?", "Can I buy the oils you use?", "Do you accept health insurance?", "Are your therapists registered?", "How do I leave feedback?", "Can I bring a friend?", "Do you sell gift cards?", "Is there a dress code?"] };

export const { tagName, mount } = defineElement({
  tag: "vt-mark-sweep-grouped-faq",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":60,"required":true},{"path":"intro","maxLength":180},{"path":"search.label","maxLength":40,"required":true},{"path":"search.placeholder","maxLength":40,"required":true},{"path":"groups.0.title","maxLength":28},{"path":"groups.0.items.0.q","maxLength":120,"required":true},{"path":"groups.0.items.0.a","maxLength":520,"required":true},{"path":"groups.0.items.1.q","maxLength":120,"required":true},{"path":"groups.0.items.1.a","maxLength":520,"required":true},{"path":"groups.0.items.2.q","maxLength":120,"required":true},{"path":"groups.0.items.2.a","maxLength":520,"required":true},{"path":"groups.0.items.3.q","maxLength":120,"required":true},{"path":"groups.0.items.3.a","maxLength":520,"required":true},{"path":"groups.1.title","maxLength":28},{"path":"groups.1.items.0.q","maxLength":120,"required":true},{"path":"groups.1.items.0.a","maxLength":520,"required":true},{"path":"groups.1.items.1.q","maxLength":120,"required":true},{"path":"groups.1.items.1.a","maxLength":520,"required":true},{"path":"groups.1.items.2.q","maxLength":120,"required":true},{"path":"groups.1.items.2.a","maxLength":520,"required":true},{"path":"groups.1.items.3.q","maxLength":120,"required":true},{"path":"groups.1.items.3.a","maxLength":520,"required":true},{"path":"groups.2.title","maxLength":28},{"path":"groups.2.items.0.q","maxLength":120,"required":true},{"path":"groups.2.items.0.a","maxLength":520,"required":true},{"path":"groups.2.items.1.q","maxLength":120,"required":true},{"path":"groups.2.items.1.a","maxLength":520,"required":true},{"path":"groups.2.items.2.q","maxLength":120,"required":true},{"path":"groups.2.items.2.a","maxLength":520,"required":true},{"path":"groups.3.title","maxLength":28},{"path":"groups.3.items.0.q","maxLength":120,"required":true},{"path":"groups.3.items.0.a","maxLength":520,"required":true},{"path":"groups.3.items.1.q","maxLength":120,"required":true},{"path":"groups.3.items.1.a","maxLength":520,"required":true},{"path":"groups.3.items.2.q","maxLength":120,"required":true},{"path":"groups.3.items.2.a","maxLength":520,"required":true},{"path":"search.empty","maxLength":60,"required":true},{"path":"search.emptyNote","maxLength":120},{"path":"search.cta.text","maxLength":26},{"path":"contact.text","maxLength":48},{"path":"contact.note","maxLength":110},{"path":"contact.cta.text","maxLength":26},{"path":"search.clear","maxLength":24},{"path":"counts.other","maxLength":24},{"path":"counts.one","maxLength":24},{"path":"counts.of","maxLength":24},{"path":"a11y.groups","maxLength":32},{"path":"a11y.found","maxLength":48},{"path":"a11y.foundOne","maxLength":48},{"path":"a11y.foundOneGroup","maxLength":48},{"path":"a11y.none","maxLength":40},{"path":"a11y.all","maxLength":40}],
  links: [{"path":"search.cta.link","maxLength":300},{"path":"contact.cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":32}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
