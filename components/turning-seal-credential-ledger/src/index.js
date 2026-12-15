// Turning seal credential ledger
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Why trust us",
  "heading": "Credentials you can look up, not just take our word for.",
  "intro": "Each credential is listed with the body that issued it, so you can check it yourself.",
  "figure": "25",
  "figureLabel": "Years in practice (sample)",
  "sealNote": "Sample note: every item below can be checked with the body that issued it.",
  "verifyText": "Check the public register",
  "promisesLabel": "Our promises",
  "signoff": {
    "name": "A. Sample, Principal",
    "role": "Signed for every client we take on"
  },
  "cta": {
    "text": "Book a consultation",
    "link": "#"
  },
  "footnote": "Sample credentials shown for layout. Replace them with your own before you publish.",
  "a11y": {
    "count": "{n} credentials listed"
  },
  "counts": {
    "other": "{n} credentials",
    "one": "{n} credential"
  },
  "credentials": [
    {
      "kind": "License",
      "mark": "key",
      "year": "2010",
      "name": "Sample: Licensed to practice by the state board",
      "issuer": "Issued by the state licensing board (sample)",
      "number": "No. 000-0000 (sample)",
      "verify": "#"
    },
    {
      "kind": "Insurance",
      "mark": "shield",
      "year": "",
      "name": "Sample: Insured for professional liability",
      "issuer": "Policy details on request (sample)",
      "number": "",
      "verify": ""
    },
    {
      "kind": "Membership",
      "mark": "laurel",
      "year": "2020",
      "name": "Sample: Member of the regional professional association",
      "issuer": "Listed in the member directory (sample)",
      "number": "Member No. 0000 (sample)",
      "verify": ""
    },
    {
      "kind": "Training",
      "mark": "check",
      "year": "",
      "name": "Sample: Completed continuing education every year",
      "issuer": "Course provider named here (sample)",
      "number": "",
      "verify": ""
    },
    {
      "kind": "Partner",
      "mark": "ribbon",
      "year": "",
      "name": "Sample: Approved partner of a named institution",
      "issuer": "For schools, agencies or referral partners (sample)",
      "number": "",
      "verify": ""
    }
  ],
  "promises": [
    {
      "title": "Sample: Fees agreed in writing",
      "text": "Sample: you see the full cost before any work starts, and it does not change without your say."
    },
    {
      "title": "Sample: One advisor for your file",
      "text": "Sample: the person you meet first stays with you until the work is done."
    },
    {
      "title": "Sample: Plain answers",
      "text": "Sample: we explain what we found and what we suggest in words you can act on."
    }
  ],
  "style": {
    "paper": "#f1ece2",
    "ink": "#1d2521",
    "muted": "#5b605a",
    "line": "#cfc7b8",
    "ghost": "#afa797",
    "seal": "#b23a26",
    "tint": "#e7e0d2",
    "accent": "#1f5a4a",
    "base": "#f7f4ee",
    "text": "#1c1f24",
    "subtle": "#5a5f68",
    "rule": "#dcd7cd",
    "highlight": "#9b3d2b",
    "surface": "#ffffff"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 2,
    "mirror": false,
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-turning-seal-credential-ledger",
  defaults,
  fields: [{"path":"eyebrow","maxLength":28},{"path":"heading","maxLength":80,"required":true},{"path":"intro","maxLength":200},{"path":"figure","maxLength":9},{"path":"figureLabel","maxLength":32},{"path":"sealNote","maxLength":120},{"path":"verifyText","maxLength":32},{"path":"promisesLabel","maxLength":28},{"path":"signoff.name","maxLength":40},{"path":"signoff.role","maxLength":48},{"path":"cta.text","maxLength":28},{"path":"footnote","maxLength":140},{"path":"a11y.count","maxLength":40},{"path":"counts.other","maxLength":28},{"path":"counts.one","maxLength":28},{"path":"credentials.0.kind","maxLength":16},{"path":"credentials.0.mark","maxLength":12},{"path":"credentials.0.year","maxLength":9},{"path":"credentials.0.name","maxLength":90,"required":true},{"path":"credentials.0.issuer","maxLength":80},{"path":"credentials.0.number","maxLength":32},{"path":"credentials.1.kind","maxLength":16},{"path":"credentials.1.mark","maxLength":12},{"path":"credentials.1.year","maxLength":9},{"path":"credentials.1.name","maxLength":90,"required":true},{"path":"credentials.1.issuer","maxLength":80},{"path":"credentials.1.number","maxLength":32},{"path":"credentials.2.kind","maxLength":16},{"path":"credentials.2.mark","maxLength":12},{"path":"credentials.2.year","maxLength":9},{"path":"credentials.2.name","maxLength":90,"required":true},{"path":"credentials.2.issuer","maxLength":80},{"path":"credentials.2.number","maxLength":32},{"path":"credentials.3.kind","maxLength":16},{"path":"credentials.3.mark","maxLength":12},{"path":"credentials.3.year","maxLength":9},{"path":"credentials.3.name","maxLength":90,"required":true},{"path":"credentials.3.issuer","maxLength":80},{"path":"credentials.3.number","maxLength":32},{"path":"credentials.4.kind","maxLength":16},{"path":"credentials.4.mark","maxLength":12},{"path":"credentials.4.year","maxLength":9},{"path":"credentials.4.name","maxLength":90,"required":true},{"path":"credentials.4.issuer","maxLength":80},{"path":"credentials.4.number","maxLength":32},{"path":"promises.0.title","maxLength":48},{"path":"promises.0.text","maxLength":220},{"path":"promises.1.title","maxLength":48},{"path":"promises.1.text","maxLength":220},{"path":"promises.2.title","maxLength":48},{"path":"promises.2.text","maxLength":220}],
  links: [{"path":"credentials.0.verify","maxLength":300},{"path":"credentials.1.verify","maxLength":300},{"path":"credentials.2.verify","maxLength":300},{"path":"credentials.3.verify","maxLength":300},{"path":"credentials.4.verify","maxLength":300},{"path":"cta.link","maxLength":300}],
  slots: [],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":40}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
