// Phase meter case story
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "eyebrow": "Case study",
  "title": "Hartwell Cider: a label that looks like the orchard",
  "summary": "A small family cidery wanted a brand that felt as hand-made as the drink. We spent fourteen weeks on it, from the first walk through the trees to the sign on the barn.",
  "meta": [
    {
      "label": "Year",
      "value": "2025"
    },
    {
      "label": "Client",
      "value": "Hartwell Cider Co."
    }
  ],
  "tags": [
    {
      "text": "Brand identity"
    },
    {
      "text": "Packaging"
    },
    {
      "text": "Print"
    },
    {
      "text": "Guidelines"
    }
  ],
  "phaseWord": "Phase",
  "phases": [
    {
      "name": "Understand",
      "heading": "Two weeks in the orchard",
      "text": "We started with the people, not the logo. We walked the rows with the growers, sat in on a pressing day and asked regulars what they would miss if the cidery closed. One answer kept coming back: the old hand-painted crates.",
      "note": "Weeks 1–2 · Interviews, visits, audit",
      "caption": "Notes from the pressing day",
      "photo1": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221500%22%20height%3D%221000%22%20viewBox%3D%220%200%201500%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221500%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22600%22%20cy%3D%22360%22%20r%3D%22160%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20660%20C%20330%20520%2C%20630%20580%2C%20900%20640%20S%201320%20540%2C%201500%20600%20L%201500%201000%20L%200%201000%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20800%20C%20450%20700%2C%20900%20900%2C%201500%20760%20L%201500%201000%20L%200%201000%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20750%201000%20C%20780%20920%2C%20869.9999999999999%20860%2C%20930%20820%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221500%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo2": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20144%201000%20C%20160%20700%2C%20320%20600%2C%20496%20600%20C%20672%20600%2C%20832%20700%2C%20848%201000%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22442.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22496%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo3": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2016%201000%20C%2032%20700%2C%20192%20600%2C%20368%20600%20C%20544%20600%2C%20704%20700%2C%20720%201000%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20x%3D%22314.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%23111317%22%2F%3E%3Ccircle%20cx%3D%22368%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Design",
      "heading": "Drawing from the crates",
      "text": "The new mark is built from the stencil shapes on those crates. We tried it on labels, aprons and the delivery van at full size before picking colours, then cut the palette to three: bark, blossom and a bright windfall green.",
      "note": "Weeks 3–8 · Identity, labels, colour",
      "caption": "Label sketches, round two",
      "photo1": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2080%201000%20C%2096%20700%2C%20256%20600%2C%20432%20600%20C%20608%20600%2C%20768%20700%2C%20784%201000%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20x%3D%22378.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%232b1c17%22%2F%3E%3Ccircle%20cx%3D%22432%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo2": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20144%201000%20C%20160%20700%2C%20320%20600%2C%20496%20600%20C%20672%20600%2C%20832%20700%2C%20848%201000%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20x%3D%22442.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%231c2312%22%2F%3E%3Ccircle%20cx%3D%22496%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo3": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20352%20468%2C%20672%20522%2C%20960%20576%20S%201408%20486.00000000000006%2C%201600%20540%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20480%20630%2C%20960%20810%2C%201600%20684%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20800%20900%20C%20832%20828%2C%20927.9999999999999%20774%2C%20992%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    {
      "name": "Deliver",
      "heading": "Out into the village",
      "text": "Labels went to the printer in time for the spring release. We painted the barn sign with a local sign writer and left the team a short guide, so they can add new bottles without calling us.",
      "note": "Weeks 9–14 · Print, signage, guide",
      "caption": "Spring release, first run",
      "photo1": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2080%201000%20C%2096%20700%2C%20256%20600%2C%20432%20600%20C%20608%20600%2C%20768%20700%2C%20784%201000%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22378.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22432%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo2": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22900%22%20viewBox%3D%220%200%20900%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22630%22%20width%3D%22900%22%20height%3D%22270%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20306%20270%20L%20450%20270%20C%20468%20360%2C%20576%20414%2C%20558%20540%20C%20540%20630%2C%20468%20666%2C%20378%20666%20C%20288%20666%2C%20216%20630%2C%20198%20540%20C%20180%20414%2C%20288%20360%2C%20306%20270%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20540%20576%20L%20756%20576%20C%20747%20648%2C%20702%20675%2C%20648%20675%20C%20594%20675%2C%20549%20648%2C%20540%20576%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%229%22%2F%3E%3Ccircle%20cx%3D%22702%22%20cy%3D%22216%22%20r%3D%2290%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo3": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22900%22%20viewBox%3D%220%200%20900%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22630%22%20width%3D%22900%22%20height%3D%22270%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20306%20270%20L%20450%20270%20C%20468%20360%2C%20576%20414%2C%20558%20540%20C%20540%20630%2C%20468%20666%2C%20378%20666%20C%20288%20666%2C%20216%20630%2C%20198%20540%20C%20180%20414%2C%20288%20360%2C%20306%20270%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20540%20576%20L%20756%20576%20C%20747%20648%2C%20702%20675%2C%20648%20675%20C%20594%20675%2C%20549%20648%2C%20540%20576%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%229%22%2F%3E%3Ccircle%20cx%3D%22702%22%20cy%3D%22216%22%20r%3D%2290%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    }
  ],
  "result": {
    "quote": "They listened before they drew anything. The new labels look like us on a good day, and people at the market now ask about the crates.",
    "by": "Maya Hartwell, co-owner, Hartwell Cider Co."
  },
  "prev": {
    "label": "Previous project",
    "name": "Saltmarsh Bakery",
    "link": "#"
  },
  "next": {
    "label": "Next project",
    "name": "Kiln & Co. Ceramics",
    "link": "#"
  },
  "contact": {
    "lead": "Have a project in mind?",
    "text": "Start a conversation",
    "link": "#"
  },
  "all": {
    "text": "All projects",
    "link": "#"
  },
  "a11y": {
    "phases": "Project phases",
    "goTo": "Go to phase {n} of {total}",
    "photo": "{name}, {n} of {total}",
    "pager": "More projects"
  },
  "style": {
    "paper": "#f5f4ee",
    "ink": "#1c1e19",
    "muted": "#575b50",
    "line": "#d8d7cb",
    "line2": "#a9ab9c",
    "accent": "#c2d63a",
    "accentInk": "#46530f",
    "panel": "#dbe87a",
    "onPanel": "#1c1e19",
    "ph": "#e9e7dc",
    "phLine": "#8d907f",
    "base": "#fbfaf7",
    "text": "#1b1c1a",
    "subtle": "#5d5f58",
    "rule": "#dddcd5",
    "highlight": "#5a7d1e",
    "surface": "#efeee8"
  },
  "motion": {
    "palette": "brand",
    "density": 1,
    "radius": 4,
    "mirror": false,
    "sticky": true,
    "drift": true,
    "pager": true,
    "headingLevel": "h1"
  },
  "font": {
    "display": "",
    "body": "",
    "mono": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-phase-meter-case-story",
  defaults,
  fields: [{"path":"eyebrow","maxLength":32},{"path":"title","maxLength":70,"required":true},{"path":"summary","maxLength":220},{"path":"meta.0.label","maxLength":14},{"path":"meta.0.value","maxLength":48},{"path":"meta.1.label","maxLength":14},{"path":"meta.1.value","maxLength":48},{"path":"tags.0.text","maxLength":24,"required":true},{"path":"tags.1.text","maxLength":24,"required":true},{"path":"tags.2.text","maxLength":24,"required":true},{"path":"tags.3.text","maxLength":24,"required":true},{"path":"phaseWord","maxLength":12},{"path":"phases.0.name","maxLength":16,"required":true},{"path":"phases.0.heading","maxLength":60,"required":true},{"path":"phases.0.text","maxLength":460,"required":true},{"path":"phases.0.note","maxLength":60},{"path":"phases.0.caption","maxLength":70},{"path":"phases.1.name","maxLength":16,"required":true},{"path":"phases.1.heading","maxLength":60,"required":true},{"path":"phases.1.text","maxLength":460,"required":true},{"path":"phases.1.note","maxLength":60},{"path":"phases.1.caption","maxLength":70},{"path":"phases.2.name","maxLength":16,"required":true},{"path":"phases.2.heading","maxLength":60,"required":true},{"path":"phases.2.text","maxLength":460,"required":true},{"path":"phases.2.note","maxLength":60},{"path":"phases.2.caption","maxLength":70},{"path":"result.quote","maxLength":280},{"path":"result.by","maxLength":60},{"path":"prev.label","maxLength":24},{"path":"prev.name","maxLength":48},{"path":"next.label","maxLength":24},{"path":"next.name","maxLength":48},{"path":"contact.lead","maxLength":80},{"path":"contact.text","maxLength":24},{"path":"all.text","maxLength":22},{"path":"a11y.phases","maxLength":32},{"path":"a11y.goTo","maxLength":48},{"path":"a11y.photo","maxLength":48},{"path":"a11y.pager","maxLength":32}],
  links: [{"path":"prev.link","maxLength":600},{"path":"next.link","maxLength":600},{"path":"contact.link","maxLength":600},{"path":"all.link","maxLength":600}],
  slots: [{"path":"phases.0.photo1","width":1500,"height":1000,"fit":"cover","resize":true},{"path":"phases.0.photo2","width":800,"height":1000,"fit":"cover","resize":true},{"path":"phases.0.photo3","width":800,"height":1000,"fit":"cover","resize":true},{"path":"phases.1.photo1","width":800,"height":1000,"fit":"cover","resize":true},{"path":"phases.1.photo2","width":800,"height":1000,"fit":"cover","resize":true},{"path":"phases.1.photo3","width":1600,"height":900,"fit":"cover","resize":true},{"path":"phases.2.photo1","width":800,"height":1000,"fit":"cover","resize":true},{"path":"phases.2.photo2","width":900,"height":900,"fit":"cover","resize":true},{"path":"phases.2.photo3","width":900,"height":900,"fit":"cover","resize":true}],
  motions: [{"path":"motion.density","type":"range","min":0.6,"max":1.4},{"path":"motion.radius","type":"range","min":0,"max":24}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
