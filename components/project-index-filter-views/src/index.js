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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23dfe7ec%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22936%22%20width%3D%221600%22%20height%3D%22264%22%20fill%3D%22%236f93a8%22%20%2F%3E%3Cpath%20d%3D%22M%20160%20936%20V%20504%20L%20288%20360%20L%20416%20504%20V%20936%20Z%22%20fill%3D%22%23e8d9c4%22%20%2F%3E%3Crect%20x%3D%22248%22%20y%3D%22600%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Cpath%20d%3D%22M%20416%20936%20V%20504%20L%20544%20360%20L%20672%20504%20V%20936%20Z%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Crect%20x%3D%22504%22%20y%3D%22600%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Cpath%20d%3D%22M%20672%20936%20V%20504%20L%20800%20360%20L%20928%20504%20V%20936%20Z%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%22760%22%20y%3D%22600%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Cpath%20d%3D%22M%20928%20936%20V%20504%20L%201056%20360%20L%201184%20504%20V%20936%20Z%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%221016%22%20y%3D%22600%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Cpath%20d%3D%22M%201184%20936%20V%20504%20L%201312%20360%20L%201440%20504%20V%20936%20Z%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3Crect%20x%3D%221272%22%20y%3D%22600%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23dfe7ec%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Crect%20x%3D%22240%22%20y%3D%22360%22%20width%3D%221120%22%20height%3D%22600%22%20fill%3D%22%23d8cbb5%22%20%2F%3E%3Crect%20x%3D%22320%22%20y%3D%22456%22%20width%3D%2296%22%20height%3D%22384%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22480%22%20y%3D%22456%22%20width%3D%2296%22%20height%3D%22384%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22456%22%20width%3D%2296%22%20height%3D%22384%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22800%22%20y%3D%22456%22%20width%3D%2296%22%20height%3D%22384%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22456%22%20width%3D%2296%22%20height%3D%22384%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%221120%22%20y%3D%22456%22%20width%3D%2296%22%20height%3D%22384%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22312%22%20width%3D%221216%22%20height%3D%2260%22%20fill%3D%22%23a89a82%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23dfe7ec%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Crect%20x%3D%22480%22%20y%3D%22144%22%20width%3D%22640%22%20height%3D%22816%22%20fill%3D%22%239fb3c4%22%20%2F%3E%3Crect%20x%3D%22528%22%20y%3D%22192%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22528%22%20y%3D%22282%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22528%22%20y%3D%22372%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22528%22%20y%3D%22462%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22528%22%20y%3D%22552%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22528%22%20y%3D%22642%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22528%22%20y%3D%22732%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22528%22%20y%3D%22822%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22192%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22282%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22372%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22462%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22552%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22642%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22732%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22822%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22752%22%20y%3D%22192%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22752%22%20y%3D%22282%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22752%22%20y%3D%22372%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22752%22%20y%3D%22462%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22752%22%20y%3D%22552%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22752%22%20y%3D%22642%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22752%22%20y%3D%22732%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22752%22%20y%3D%22822%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22192%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22282%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22372%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22462%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22552%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22642%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22732%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22822%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22976%22%20y%3D%22192%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22976%22%20y%3D%22282%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22976%22%20y%3D%22372%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22976%22%20y%3D%22462%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22976%22%20y%3D%22552%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22976%22%20y%3D%22642%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22976%22%20y%3D%22732%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3Crect%20x%3D%22976%22%20y%3D%22822%22%20width%3D%2280%22%20height%3D%2260%22%20fill%3D%22%23e8f0f5%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23dfe7ec%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Cpath%20d%3D%22M%20320%20600%20L%20800%20300%20L%201280%20600%20V%20960%20H%20320%20Z%22%20fill%3D%22%233a3d42%22%20%2F%3E%3Crect%20x%3D%22704%22%20y%3D%22696%22%20width%3D%22192%22%20height%3D%22264%22%20fill%3D%22%23c79a62%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23dfe7ec%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Crect%20x%3D%22352%22%20y%3D%22240%22%20width%3D%22896%22%20height%3D%22720%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%22416%22%20y%3D%22312%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22416%22%20y%3D%22420%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22416%22%20y%3D%22528%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22416%22%20y%3D%22636%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22416%22%20y%3D%22744%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22416%22%20y%3D%22852%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22312%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22420%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22528%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22636%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22744%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22576%22%20y%3D%22852%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22736%22%20y%3D%22312%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22736%22%20y%3D%22420%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22736%22%20y%3D%22528%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22736%22%20y%3D%22636%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22736%22%20y%3D%22744%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22736%22%20y%3D%22852%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22896%22%20y%3D%22312%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22896%22%20y%3D%22420%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22896%22%20y%3D%22528%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22896%22%20y%3D%22636%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22896%22%20y%3D%22744%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22896%22%20y%3D%22852%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%221056%22%20y%3D%22312%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%221056%22%20y%3D%22420%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%221056%22%20y%3D%22528%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%221056%22%20y%3D%22636%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%221056%22%20y%3D%22744%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%221056%22%20y%3D%22852%22%20width%3D%2296%22%20height%3D%2260%22%20fill%3D%22%233a4a5a%22%20%2F%3E%3Crect%20x%3D%22384%22%20y%3D%22372%22%20width%3D%22832%22%20height%3D%229.6%22%20fill%3D%22%238b8278%22%20%2F%3E%3Crect%20x%3D%22384%22%20y%3D%22480%22%20width%3D%22832%22%20height%3D%229.6%22%20fill%3D%22%238b8278%22%20%2F%3E%3Crect%20x%3D%22384%22%20y%3D%22588%22%20width%3D%22832%22%20height%3D%229.6%22%20fill%3D%22%238b8278%22%20%2F%3E%3Crect%20x%3D%22384%22%20y%3D%22696%22%20width%3D%22832%22%20height%3D%229.6%22%20fill%3D%22%238b8278%22%20%2F%3E%3Crect%20x%3D%22384%22%20y%3D%22804%22%20width%3D%22832%22%20height%3D%229.6%22%20fill%3D%22%238b8278%22%20%2F%3E%3Crect%20x%3D%22384%22%20y%3D%22912%22%20width%3D%22832%22%20height%3D%229.6%22%20fill%3D%22%238b8278%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23dfe7ec%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22420%22%20width%3D%22320%22%20height%3D%22540%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3Crect%20x%3D%221088%22%20y%3D%22420%22%20width%3D%22320%22%20height%3D%22540%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22420%22%20width%3D%221216%22%20height%3D%22180%22%20fill%3D%22%23d0a576%22%20%2F%3E%3Ccircle%20cx%3D%22800%22%20cy%3D%22744%22%20r%3D%22120%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%22792%22%20y%3D%22816%22%20width%3D%2216%22%20height%3D%22144%22%20fill%3D%22%236b4a32%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23dfe7ec%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%235d7fa3%22%20%2F%3E%3Cpath%20d%3D%22M%20192%20504%20L%20448%20384%20V%20960%20H%20192%20Z%22%20fill%3D%22%23a8553d%22%20%2F%3E%3Cpath%20d%3D%22M%20448%20504%20L%20704%20384%20V%20960%20H%20448%20Z%22%20fill%3D%22%23a8553d%22%20%2F%3E%3Cpath%20d%3D%22M%20704%20504%20L%20960%20384%20V%20960%20H%20704%20Z%22%20fill%3D%22%23a8553d%22%20%2F%3E%3Cpath%20d%3D%22M%20960%20504%20L%201216%20384%20V%20960%20H%20960%20Z%22%20fill%3D%22%23a8553d%22%20%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22504%22%20width%3D%221024%22%20height%3D%22456%22%20fill%3D%22%23b5603f%22%20%2F%3E%3Crect%20x%3D%221280%22%20y%3D%22216%22%20width%3D%2280%22%20height%3D%22744%22%20fill%3D%22%237c2a20%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23dfe7ec%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Crect%20x%3D%22192%22%20y%3D%22432%22%20width%3D%221216%22%20height%3D%22528%22%20fill%3D%22%23f3efe6%22%20%2F%3E%3Cpath%20d%3D%22M%20288%20864%20V%20600%20a%2064%2064%200%200%201%20128%200%20V%20864%20Z%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Cpath%20d%3D%22M%20512%20864%20V%20600%20a%2064%2064%200%200%201%20128%200%20V%20864%20Z%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Cpath%20d%3D%22M%20736%20864%20V%20600%20a%2064%2064%200%200%201%20128%200%20V%20864%20Z%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Cpath%20d%3D%22M%20960%20864%20V%20600%20a%2064%2064%200%200%201%20128%200%20V%20864%20Z%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Cpath%20d%3D%22M%201184%20864%20V%20600%20a%2064%2064%200%200%201%20128%200%20V%20864%20Z%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%237fb7c9%22%20%2F%3E%3C%2Fsvg%3E",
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
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22%23dfe7ec%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22960%22%20width%3D%221600%22%20height%3D%22240%22%20fill%3D%22%23b9b4aa%22%20%2F%3E%3Cpath%20d%3D%22M%20128%20720%20L%20320%20504%20H%201280%20L%201472%20720%20V%20960%20H%20128%20Z%22%20fill%3D%22%233f5a37%22%20%2F%3E%3Crect%20x%3D%22320%22%20y%3D%22768%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22480%22%20y%3D%22768%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22768%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22800%22%20y%3D%22768%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22768%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3Crect%20x%3D%221120%22%20y%3D%22768%22%20width%3D%2280%22%20height%3D%2296%22%20fill%3D%22%23f2c14e%22%20%2F%3E%3C%2Fsvg%3E",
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
