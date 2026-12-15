// Stacked notes ticker
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "label": "Live from the bakery",
  "heading": "Fresh out of the oven",
  "notes": [
    {
      "name": "Sourdough",
      "line": "Twelve loaves just came out. Still warm."
    },
    {
      "name": "Cardamom buns",
      "line": "Second tray of the morning is ready."
    },
    {
      "name": "Baguettes",
      "line": "Last batch before lunch."
    },
    {
      "name": "Rye",
      "line": "Dark rye is back on the shelf."
    },
    {
      "name": "Croissants",
      "line": "Almond ones are going fast."
    },
    {
      "name": "Focaccia",
      "line": "Rosemary and sea salt, cut to order."
    }
  ],
  "media": [
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20352%20468%2C%20672%20522%2C%20960%20576%20S%201408%20486.00000000000006%2C%201600%20540%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20480%20630%2C%20960%20810%2C%201600%20684%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20800%20900%20C%20832%20828%2C%20927.9999999999999%20774%2C%20992%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    }
  ],
  "style": {
    "shade": "#101114",
    "card": "#f7f6f2",
    "text": "#17181b",
    "light": "#f7f6f2",
    "accent": "#e0573b",
    "line": "#d9d6cf"
  },
  "motion": {
    "every": 2.4,
    "shift": 0.5,
    "show": 3,
    "trail": 0.7
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-stacked-notes-ticker",
  defaults,
  fields: [{"path":"label","maxLength":40},{"path":"heading","maxLength":60},{"path":"notes.0.name","maxLength":32},{"path":"notes.0.line","maxLength":64},{"path":"notes.1.name","maxLength":32},{"path":"notes.1.line","maxLength":64},{"path":"notes.2.name","maxLength":32},{"path":"notes.2.line","maxLength":64},{"path":"notes.3.name","maxLength":32},{"path":"notes.3.line","maxLength":64},{"path":"notes.4.name","maxLength":32},{"path":"notes.4.line","maxLength":64},{"path":"notes.5.name","maxLength":32},{"path":"notes.5.line","maxLength":64}],
  links: [],
  slots: [{"path":"media.0","width":1600,"height":900,"fit":"cover"},{"path":"media.1","width":160,"height":160,"fit":"cover"},{"path":"media.2","width":160,"height":160,"fit":"cover"},{"path":"media.3","width":160,"height":160,"fit":"cover"},{"path":"media.4","width":160,"height":160,"fit":"cover"},{"path":"media.5","width":160,"height":160,"fit":"cover"},{"path":"media.6","width":160,"height":160,"fit":"cover"}],
  motions: [{"path":"motion.every","type":"range","min":1,"max":6},{"path":"motion.shift","type":"range","min":0.2,"max":1.2},{"path":"motion.show","type":"range","min":2,"max":4},{"path":"motion.trail","type":"range","min":0.3,"max":0.9}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
