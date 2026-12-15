// Inverted row peek list
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "heading": "Selected clients",
  "items": [
    {
      "name": "Larkspur",
      "type": "Start-up",
      "year": "2026",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Hollow Pine",
      "type": "Product",
      "year": "2026",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Northwind",
      "type": "Start-up",
      "year": "2026",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Pebble & Co",
      "type": "Brand",
      "year": "2025",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Arcadia Run",
      "type": "Product",
      "year": "2025",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Fernway",
      "type": "Start-up",
      "year": "2025",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Quietmark",
      "type": "Brand",
      "year": "2024",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Saltbox",
      "type": "Product",
      "year": "2024",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    }
  ],
  "style": {
    "ground": "#1236c4",
    "light": "#f7f7f2"
  },
  "motion": {
    "peekMs": 400,
    "rise": true,
    "count": false
  },
  "font": {
    "serif": "",
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-inverted-row-peek-list",
  defaults,
  fields: [{"path":"heading","maxLength":32},{"path":"items.0.name","maxLength":20},{"path":"items.0.type","maxLength":16},{"path":"items.0.year","maxLength":8},{"path":"items.1.name","maxLength":20},{"path":"items.1.type","maxLength":16},{"path":"items.1.year","maxLength":8},{"path":"items.2.name","maxLength":20},{"path":"items.2.type","maxLength":16},{"path":"items.2.year","maxLength":8},{"path":"items.3.name","maxLength":20},{"path":"items.3.type","maxLength":16},{"path":"items.3.year","maxLength":8},{"path":"items.4.name","maxLength":20},{"path":"items.4.type","maxLength":16},{"path":"items.4.year","maxLength":8},{"path":"items.5.name","maxLength":20},{"path":"items.5.type","maxLength":16},{"path":"items.5.year","maxLength":8},{"path":"items.6.name","maxLength":20},{"path":"items.6.type","maxLength":16},{"path":"items.6.year","maxLength":8},{"path":"items.7.name","maxLength":20},{"path":"items.7.type","maxLength":16},{"path":"items.7.year","maxLength":8}],
  links: [{"path":"items.0.link","maxLength":300},{"path":"items.1.link","maxLength":300},{"path":"items.2.link","maxLength":300},{"path":"items.3.link","maxLength":300},{"path":"items.4.link","maxLength":300},{"path":"items.5.link","maxLength":300},{"path":"items.6.link","maxLength":300},{"path":"items.7.link","maxLength":300}],
  slots: [{"path":"items.0.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.1.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.2.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.3.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.4.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.5.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.6.media","width":1200,"height":900,"fit":"cover","resize":false},{"path":"items.7.media","width":1200,"height":900,"fit":"cover","resize":false}],
  motions: [{"path":"motion.peekMs","type":"range","min":200,"max":800}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
