// Twin image product cards
// Entry point: default content and settings. Layout and motion live in effect.js.
import { defineElement } from './runtime/element.js';
import { css, setup } from './effect.js';

export const defaults = {
  "labels": {
    "view": "View"
  },
  "cards": [
    {
      "name": "Off-hours Tee",
      "price": "$36",
      "type": "Apparel",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Field Cap",
      "price": "$25",
      "type": "Accessories",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Heavy Crew",
      "price": "$58",
      "type": "Apparel",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Roll-top Pack",
      "price": "$84",
      "type": "Bags",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Market Tote",
      "price": "$22",
      "type": "Bags",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Knit Beanie",
      "price": "$20",
      "type": "Accessories",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Silver Weekender",
      "price": "$96",
      "type": "Bags",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    },
    {
      "name": "Work Jacket",
      "price": "$120",
      "type": "Apparel",
      "link": "#",
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      },
      "alt": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": ""
      }
    }
  ],
  "style": {
    "ground": "#efe7df",
    "ink": "#1b1b1b",
    "accent": "#c8141c"
  },
  "motion": {
    "lag": 0.18,
    "wipeMs": 450
  },
  "font": {
    "body": ""
  }
};

const extras = {  };

export const { tagName, mount } = defineElement({
  tag: "vt-twin-image-product-cards",
  defaults,
  fields: [{"path":"labels.view","maxLength":10},{"path":"cards.0.name","maxLength":28},{"path":"cards.0.price","maxLength":12},{"path":"cards.0.type","maxLength":16},{"path":"cards.1.name","maxLength":28},{"path":"cards.1.price","maxLength":12},{"path":"cards.1.type","maxLength":16},{"path":"cards.2.name","maxLength":28},{"path":"cards.2.price","maxLength":12},{"path":"cards.2.type","maxLength":16},{"path":"cards.3.name","maxLength":28},{"path":"cards.3.price","maxLength":12},{"path":"cards.3.type","maxLength":16},{"path":"cards.4.name","maxLength":28},{"path":"cards.4.price","maxLength":12},{"path":"cards.4.type","maxLength":16},{"path":"cards.5.name","maxLength":28},{"path":"cards.5.price","maxLength":12},{"path":"cards.5.type","maxLength":16},{"path":"cards.6.name","maxLength":28},{"path":"cards.6.price","maxLength":12},{"path":"cards.6.type","maxLength":16},{"path":"cards.7.name","maxLength":28},{"path":"cards.7.price","maxLength":12},{"path":"cards.7.type","maxLength":16}],
  links: [{"path":"cards.0.link","maxLength":300},{"path":"cards.1.link","maxLength":300},{"path":"cards.2.link","maxLength":300},{"path":"cards.3.link","maxLength":300},{"path":"cards.4.link","maxLength":300},{"path":"cards.5.link","maxLength":300},{"path":"cards.6.link","maxLength":300},{"path":"cards.7.link","maxLength":300}],
  slots: [{"path":"cards.0.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.0.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.1.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.1.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.2.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.2.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.3.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.3.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.4.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.4.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.5.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.5.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.6.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.6.alt","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.7.media","width":1200,"height":1500,"fit":"cover","resize":false},{"path":"cards.7.alt","width":1200,"height":1500,"fit":"cover","resize":false}],
  motions: [{"path":"motion.lag","type":"range","min":0.06,"max":0.4},{"path":"motion.wipeMs","type":"range","min":200,"max":800}],
  ranges: {},
  css,
  setup: (ctx) => setup({ ...ctx, ...extras })
});
