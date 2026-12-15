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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221500%22%20height%3D%221000%22%20viewBox%3D%220%200%201500%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221500%22%20height%3D%221000%22%20fill%3D%22%23dbe8c9%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22780%22%20width%3D%221500%22%20height%3D%22220%22%20fill%3D%22%239fbf7a%22%20%2F%3E%3Crect%20x%3D%22285%22%20y%3D%22550%22%20width%3D%2230%22%20height%3D%22250%22%20fill%3D%22%236b4a32%22%20%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22480%22%20r%3D%22170%22%20fill%3D%22%236f9a52%22%20%2F%3E%3Ccircle%20cx%3D%22380%22%20cy%3D%22460%22%20r%3D%2225%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%22266.70825307622863%22%20cy%3D%22532.7437941460546%22%20r%3D%2225%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%22247.70851033091105%22%20cy%3D%22399.45580037536575%22%20r%3D%2225%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Crect%20x%3D%22735%22%20y%3D%22550%22%20width%3D%2230%22%20height%3D%22250%22%20fill%3D%22%236b4a32%22%20%2F%3E%3Ccircle%20cx%3D%22750%22%20cy%3D%22480%22%20r%3D%22170%22%20fill%3D%22%236f9a52%22%20%2F%3E%3Ccircle%20cx%3D%22793.2241844694512%22%20cy%3D%22527.3176787846318%22%20r%3D%2225%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%22670.8006002719644%22%20cy%3D%22471.2896006447894%22%20r%3D%2225%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%22772.692974837058%22%20cy%3D%22383.2860580269489%22%20r%3D%2225%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Crect%20x%3D%221185%22%20y%3D%22550%22%20width%3D%2230%22%20height%3D%22250%22%20fill%3D%22%236b4a32%22%20%2F%3E%3Ccircle%20cx%3D%221200%22%20cy%3D%22480%22%20r%3D%22170%22%20fill%3D%22%236f9a52%22%20%2F%3E%3Ccircle%20cx%3D%221166.7082530762286%22%20cy%3D%22532.7437941460546%22%20r%3D%2225%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%221147.708510330911%22%20cy%3D%22399.45580037536575%22%20r%3D%2225%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%221276.8136229320294%22%20cy%3D%22437.64676014408593%22%20r%3D%2225%22%20fill%3D%22%23d4453a%22%20%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo2": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22750%22%20width%3D%22800%22%20height%3D%22250%22%20fill%3D%22%239fbf7a%22%20%2F%3E%3Cpath%20d%3D%22M%20200%20450%20L%20400%20220%20L%20600%20450%20V%20780%20H%20200%20Z%22%20fill%3D%22%23b5402f%22%20%2F%3E%3Crect%20x%3D%22336%22%20y%3D%22550%22%20width%3D%22128%22%20height%3D%22230%22%20fill%3D%22%237c2a20%22%20%2F%3E%3Cline%20x1%3D%22336%22%20y1%3D%22550%22%20x2%3D%22464%22%20y2%3D%22780%22%20stroke%3D%22%23f3e6d3%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%22464%22%20y1%3D%22550%22%20x2%3D%22336%22%20y2%3D%22780%22%20stroke%3D%22%23f3e6d3%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22%20%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo3": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22%23e4ead9%22%20%2F%3E%3Ccircle%20cx%3D%22192%22%20cy%3D%22440%22%20r%3D%2248%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%22192%22%20cy%3D%22520%22%20r%3D%2248%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Ccircle%20cx%3D%22296%22%20cy%3D%22440%22%20r%3D%2248%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%22296%22%20cy%3D%22520%22%20r%3D%2248%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22440%22%20r%3D%2248%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22520%22%20r%3D%2248%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Ccircle%20cx%3D%22504%22%20cy%3D%22440%22%20r%3D%2248%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%22504%22%20cy%3D%22520%22%20r%3D%2248%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Ccircle%20cx%3D%22608%22%20cy%3D%22440%22%20r%3D%2248%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Ccircle%20cx%3D%22608%22%20cy%3D%22520%22%20r%3D%2248%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Crect%20x%3D%22128%22%20y%3D%22500%22%20width%3D%22544%22%20height%3D%22300%22%20fill%3D%22%23b98654%22%20%2F%3E%3Crect%20x%3D%22128%22%20y%3D%22580%22%20width%3D%22544%22%20height%3D%2215%22%20fill%3D%22%238f6238%22%20%2F%3E%3Crect%20x%3D%22128%22%20y%3D%22680%22%20width%3D%22544%22%20height%3D%2215%22%20fill%3D%22%238f6238%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22%23e4ead9%22%20%2F%3E%3Crect%20x%3D%22128%22%20y%3D%22120%22%20width%3D%22544%22%20height%3D%22760%22%20fill%3D%22%23fffdf6%22%20transform%3D%22rotate(-4%20400%20500)%22%2F%3E%3Cellipse%20cx%3D%22240%22%20cy%3D%22320%22%20rx%3D%2296%22%20ry%3D%2272%22%20fill%3D%22none%22%20stroke%3D%22%23d98b3a%22%20stroke-width%3D%228%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22320%22%20r%3D%2224%22%20fill%3D%22%236f9a52%22%20%2F%3E%3Cellipse%20cx%3D%22496%22%20cy%3D%22340%22%20rx%3D%2296%22%20ry%3D%2272%22%20fill%3D%22none%22%20stroke%3D%22%23d98b3a%22%20stroke-width%3D%228%22%2F%3E%3Ccircle%20cx%3D%22496%22%20cy%3D%22340%22%20r%3D%2224%22%20fill%3D%22%236f9a52%22%20%2F%3E%3Cellipse%20cx%3D%22256%22%20cy%3D%22640%22%20rx%3D%2296%22%20ry%3D%2272%22%20fill%3D%22none%22%20stroke%3D%22%23d98b3a%22%20stroke-width%3D%228%22%2F%3E%3Ccircle%20cx%3D%22256%22%20cy%3D%22640%22%20r%3D%2224%22%20fill%3D%22%236f9a52%22%20%2F%3E%3Cellipse%20cx%3D%22512%22%20cy%3D%22660%22%20rx%3D%2296%22%20ry%3D%2272%22%20fill%3D%22none%22%20stroke%3D%22%23d98b3a%22%20stroke-width%3D%228%22%2F%3E%3Ccircle%20cx%3D%22512%22%20cy%3D%22660%22%20r%3D%2224%22%20fill%3D%22%236f9a52%22%20%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo2": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22%23e4ead9%22%20%2F%3E%3Cpath%20d%3D%22M%20352%20100%20h%2096%20v%20180%20q%2080%2060%2080%20160%20v%20460%20h%20-256%20v%20-460%20q%200%20-100%2080%20-160%20Z%22%20fill%3D%22%233f5a37%22%20%2F%3E%3Crect%20x%3D%22288%22%20y%3D%22500%22%20width%3D%22224%22%20height%3D%22200%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22600%22%20r%3D%2248%22%20fill%3D%22%23d98b3a%22%20%2F%3E%3Crect%20x%3D%22352%22%20y%3D%2280%22%20width%3D%2296%22%20height%3D%2240%22%20fill%3D%22%232f3a2a%22%20%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo3": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22%23e4ead9%22%20%2F%3E%3Cg%20transform%3D%22translate(-480%2045)%20scale(1)%22%3E%3Cpath%20d%3D%22M%20704%2090%20h%20192%20v%20162%20q%20160%2054%20160%20144%20v%20414%20h%20-512%20v%20-414%20q%200%20-90%20160%20-144%20Z%22%20fill%3D%22%233f5a37%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22450%22%20width%3D%22448%22%20height%3D%22180%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%22800%22%20cy%3D%22540%22%20r%3D%2254%22%20fill%3D%22%23d98b3a%22%20%2F%3E%3Crect%20x%3D%22704%22%20y%3D%2272%22%20width%3D%22192%22%20height%3D%2236%22%20fill%3D%22%232f3a2a%22%20%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(0%2045)%20scale(1)%22%3E%3Cpath%20d%3D%22M%20704%2090%20h%20192%20v%20162%20q%20160%2054%20160%20144%20v%20414%20h%20-512%20v%20-414%20q%200%20-90%20160%20-144%20Z%22%20fill%3D%22%233f5a37%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22450%22%20width%3D%22448%22%20height%3D%22180%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%22800%22%20cy%3D%22540%22%20r%3D%2254%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Crect%20x%3D%22704%22%20y%3D%2272%22%20width%3D%22192%22%20height%3D%2236%22%20fill%3D%22%232f3a2a%22%20%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(480%2045)%20scale(1)%22%3E%3Cpath%20d%3D%22M%20704%2090%20h%20192%20v%20162%20q%20160%2054%20160%20144%20v%20414%20h%20-512%20v%20-414%20q%200%20-90%20160%20-144%20Z%22%20fill%3D%22%233f5a37%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22450%22%20width%3D%22448%22%20height%3D%22180%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%22800%22%20cy%3D%22540%22%20r%3D%2254%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%22704%22%20y%3D%2272%22%20width%3D%22192%22%20height%3D%2236%22%20fill%3D%22%232f3a2a%22%20%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22%23e4ead9%22%20%2F%3E%3Cg%20transform%3D%22translate(-240%2050)%20scale(1)%22%3E%3Cpath%20d%3D%22M%20352%20100%20h%2096%20v%20180%20q%2080%2060%2080%20160%20v%20460%20h%20-256%20v%20-460%20q%200%20-100%2080%20-160%20Z%22%20fill%3D%22%233f5a37%22%20%2F%3E%3Crect%20x%3D%22288%22%20y%3D%22500%22%20width%3D%22224%22%20height%3D%22200%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22600%22%20r%3D%2248%22%20fill%3D%22%23d98b3a%22%20%2F%3E%3Crect%20x%3D%22352%22%20y%3D%2280%22%20width%3D%2296%22%20height%3D%2240%22%20fill%3D%22%232f3a2a%22%20%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(0%2050)%20scale(1)%22%3E%3Cpath%20d%3D%22M%20352%20100%20h%2096%20v%20180%20q%2080%2060%2080%20160%20v%20460%20h%20-256%20v%20-460%20q%200%20-100%2080%20-160%20Z%22%20fill%3D%22%233f5a37%22%20%2F%3E%3Crect%20x%3D%22288%22%20y%3D%22500%22%20width%3D%22224%22%20height%3D%22200%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22600%22%20r%3D%2248%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Crect%20x%3D%22352%22%20y%3D%2280%22%20width%3D%2296%22%20height%3D%2240%22%20fill%3D%22%232f3a2a%22%20%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(240%2050)%20scale(1)%22%3E%3Cpath%20d%3D%22M%20352%20100%20h%2096%20v%20180%20q%2080%2060%2080%20160%20v%20460%20h%20-256%20v%20-460%20q%200%20-100%2080%20-160%20Z%22%20fill%3D%22%233f5a37%22%20%2F%3E%3Crect%20x%3D%22288%22%20y%3D%22500%22%20width%3D%22224%22%20height%3D%22200%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22600%22%20r%3D%2248%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%22352%22%20y%3D%2280%22%20width%3D%2296%22%20height%3D%2240%22%20fill%3D%22%232f3a2a%22%20%2F%3E%3C%2Fg%3E%3Crect%20x%3D%2240%22%20y%3D%22820%22%20width%3D%22720%22%20height%3D%2230%22%20fill%3D%22%232f3a2a%22%20%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo2": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22900%22%20viewBox%3D%220%200%20900%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23e4ead9%22%20%2F%3E%3Cpath%20d%3D%22M%20342%20198%20h%20216%20l%20-27%20504%20h%20-162%20Z%22%20fill%3D%22%23f0c36a%22%20opacity%3D%22.85%22%2F%3E%3Cpath%20d%3D%22M%20342%20198%20h%20216%20l%20-9%2090%20h%20-198%20Z%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%22648%22%20cy%3D%22630%22%20r%3D%2272%22%20fill%3D%22%23d4453a%22%20%2F%3E%3Crect%20x%3D%22639%22%20y%3D%22540%22%20width%3D%229%22%20height%3D%2236%22%20fill%3D%22%236b4a32%22%20%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      "photo3": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22900%22%20viewBox%3D%220%200%20900%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%231d2333%22%20%2F%3E%3Cpath%20d%3D%22M%20396%2090%20h%20108%20v%20162%20q%2090%2054%2090%20144%20v%20414%20h%20-288%20v%20-414%20q%200%20-90%2090%20-144%20Z%22%20fill%3D%22%233f5a37%22%20%2F%3E%3Crect%20x%3D%22324%22%20y%3D%22450%22%20width%3D%22252%22%20height%3D%22180%22%20fill%3D%22%23fffdf6%22%20%2F%3E%3Ccircle%20cx%3D%22450%22%20cy%3D%22540%22%20r%3D%2254%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22396%22%20y%3D%2272%22%20width%3D%22108%22%20height%3D%2236%22%20fill%3D%22%230d1018%22%20%2F%3E%3C%2Fsvg%3E",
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
