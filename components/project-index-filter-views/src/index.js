// Project index filter views
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "heading": "All work",
  "labels": {
    "filters": "Filters",
    "all": "All",
    "open": "Open",
    "grid": "Grid view",
    "list": "List view",
    "cols": "Project / Category / Use / Location / Year"
  },
  "projects": [
    {
      "name": "The Quay Houses",
      "type": "Residential",
      "use": "Multi-residential",
      "place": "Leith, Edinburgh",
      "year": "2026",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22880.0000000000001%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "The Quay Houses"
      }
    },
    {
      "name": "Fernhill Library",
      "type": "Civic",
      "use": "Library, Community",
      "place": "Bristol",
      "year": "2025",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "Fernhill Library"
      }
    },
    {
      "name": "Marrow Street Offices",
      "type": "Commercial",
      "use": "Offices, Retail",
      "place": "Manchester",
      "year": "2025",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "Marrow Street Offices"
      }
    },
    {
      "name": "Low Barn",
      "type": "Residential",
      "use": "House",
      "place": "Cumbria",
      "year": "2024",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22880.0000000000001%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "Low Barn"
      }
    },
    {
      "name": "Saltings Hotel",
      "type": "Hospitality",
      "use": "Hotel",
      "place": "Whitstable",
      "year": "2024",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "Saltings Hotel"
      }
    },
    {
      "name": "Orchard Court",
      "type": "Residential",
      "use": "Senior living",
      "place": "York",
      "year": "2023",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "Orchard Court"
      }
    },
    {
      "name": "Canal Works",
      "type": "Commercial",
      "use": "Workshops",
      "place": "Birmingham",
      "year": "2023",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22880.0000000000001%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "Canal Works"
      }
    },
    {
      "name": "Tidewater Baths",
      "type": "Civic",
      "use": "Leisure",
      "place": "Plymouth",
      "year": "2022",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "Tidewater Baths"
      }
    },
    {
      "name": "The Long House",
      "type": "Hospitality",
      "use": "Restaurant",
      "place": "Ludlow",
      "year": "2021",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "The Long House"
      }
    }
  ],
  "a11y": {
    "view": "View"
  },
  "counts": {
    "other": "{n} projects",
    "one": "{n} project"
  },
  "style": {
    "ground": "#ffffff",
    "ink": "#141414",
    "dim": "#9a9a96",
    "accent": "#b5452a",
    "line": "#e3e3df"
  },
  "motion": {
    "view": "grid",
    "filtersOpen": false,
    "stagger": 25,
    "showCounts": true
  },
  "font": {
    "display": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-project-index-filter-views",
  defaults,
  fields: [{"path":"heading","maxLength":32},{"path":"labels.filters","maxLength":14},{"path":"labels.all","maxLength":14},{"path":"labels.open","maxLength":14},{"path":"labels.grid","maxLength":14,"required":true},{"path":"labels.list","maxLength":14,"required":true},{"path":"labels.cols","maxLength":80},{"path":"projects.0.name","maxLength":32},{"path":"projects.0.type","maxLength":20},{"path":"projects.0.use","maxLength":28},{"path":"projects.0.place","maxLength":28},{"path":"projects.0.year","maxLength":12},{"path":"projects.1.name","maxLength":32},{"path":"projects.1.type","maxLength":20},{"path":"projects.1.use","maxLength":28},{"path":"projects.1.place","maxLength":28},{"path":"projects.1.year","maxLength":12},{"path":"projects.2.name","maxLength":32},{"path":"projects.2.type","maxLength":20},{"path":"projects.2.use","maxLength":28},{"path":"projects.2.place","maxLength":28},{"path":"projects.2.year","maxLength":12},{"path":"projects.3.name","maxLength":32},{"path":"projects.3.type","maxLength":20},{"path":"projects.3.use","maxLength":28},{"path":"projects.3.place","maxLength":28},{"path":"projects.3.year","maxLength":12},{"path":"projects.4.name","maxLength":32},{"path":"projects.4.type","maxLength":20},{"path":"projects.4.use","maxLength":28},{"path":"projects.4.place","maxLength":28},{"path":"projects.4.year","maxLength":12},{"path":"projects.5.name","maxLength":32},{"path":"projects.5.type","maxLength":20},{"path":"projects.5.use","maxLength":28},{"path":"projects.5.place","maxLength":28},{"path":"projects.5.year","maxLength":12},{"path":"projects.6.name","maxLength":32},{"path":"projects.6.type","maxLength":20},{"path":"projects.6.use","maxLength":28},{"path":"projects.6.place","maxLength":28},{"path":"projects.6.year","maxLength":12},{"path":"projects.7.name","maxLength":32},{"path":"projects.7.type","maxLength":20},{"path":"projects.7.use","maxLength":28},{"path":"projects.7.place","maxLength":28},{"path":"projects.7.year","maxLength":12},{"path":"projects.8.name","maxLength":32},{"path":"projects.8.type","maxLength":20},{"path":"projects.8.use","maxLength":28},{"path":"projects.8.place","maxLength":28},{"path":"projects.8.year","maxLength":12},{"path":"a11y.view","maxLength":32},{"path":"counts.other","maxLength":24},{"path":"counts.one","maxLength":24}],
  links: [{"path":"projects.0.link","maxLength":300},{"path":"projects.1.link","maxLength":300},{"path":"projects.2.link","maxLength":300},{"path":"projects.3.link","maxLength":300},{"path":"projects.4.link","maxLength":300},{"path":"projects.5.link","maxLength":300},{"path":"projects.6.link","maxLength":300},{"path":"projects.7.link","maxLength":300},{"path":"projects.8.link","maxLength":300}],
  slots: [{"path":"projects.0.media","width":1600,"height":1200,"fit":"cover","resize":false},{"path":"projects.1.media","width":1600,"height":1200,"fit":"cover","resize":false},{"path":"projects.2.media","width":1600,"height":1200,"fit":"cover","resize":false},{"path":"projects.3.media","width":1600,"height":1200,"fit":"cover","resize":false},{"path":"projects.4.media","width":1600,"height":1200,"fit":"cover","resize":false},{"path":"projects.5.media","width":1600,"height":1200,"fit":"cover","resize":false},{"path":"projects.6.media","width":1600,"height":1200,"fit":"cover","resize":false},{"path":"projects.7.media","width":1600,"height":1200,"fit":"cover","resize":false},{"path":"projects.8.media","width":1600,"height":1200,"fit":"cover","resize":false}],
  motions: [{"path":"motion.stagger","type":"range","min":0,"max":80}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
