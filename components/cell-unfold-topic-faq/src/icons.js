const ICON_KEYS = ["wrench", "calendar", "parcel", "return", "ruler", "pin", "card", "chat", "leaf", "gift", "clock", "question"];
const ICON_LABELS = {
  wrench: ["Wrench", "Wrench"],
  calendar: ["Calendar", "Calendar"],
  parcel: ["Box", "Box"],
  return: ["Return arrow", "Return arrow"],
  ruler: ["Ruler", "Ruler"],
  pin: ["Map pin", "Map pin"],
  card: ["Card", "Card"],
  chat: ["Chat bubble", "Chat bubble"],
  leaf: ["Leaf", "Leaf"],
  gift: ["Gift box", "Gift box"],
  clock: ["Clock", "Clock"],
  question: ["Question mark", "Question mark"]
};
const PATHS = {
  wrench: '<path d="M14.6 3.6a5 5 0 0 0-4.3 6.7L3.8 16.8a2 2 0 0 0 2.9 2.9l6.5-6.5a5 5 0 0 0 6.7-4.3l-3 3-2.6-.6-.6-2.6z"/>',
  calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M3.5 10.5h17M8 3v5M16 3v5"/>',
  parcel: '<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M12 5v15M3.5 12.5h17"/>',
  return: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  ruler: '<g transform="rotate(-35 12 12)"><rect x="2" y="8.5" width="20" height="7" rx="1"/><path d="M6 8.5v3M9.5 8.5v2M13 8.5v3M16.5 8.5v2"/></g>',
  pin: '<path d="M12 21s-6.5-6.2-6.5-11.5a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M6.5 15h4"/>',
  chat: '<path d="M4 5.5h16v10.5H10l-5 4v-4H4z"/>',
  leaf: '<path d="M5 19C5 10.5 10 5.2 20 4.5 19.6 14 14.5 19 5 19z"/><path d="M5 19l8.5-8.5"/>',
  gift: '<rect x="4" y="10" width="16" height="10" rx="1"/><path d="M3 10h18M12 10v10"/><path d="M12 10C10.5 6.5 6.5 5.8 7 8.2 7.4 9.8 10.4 10 12 10c1.6 0 4.6-.2 5-1.8.5-2.4-3.5-1.7-5 1.8z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  question: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6"/><path d="M12 16.6v.4"/>'
};
const iconSvg = (key, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${PATHS[key] || PATHS.question}</svg>`;
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const BACK = '<svg class="bk" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
const PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 3.5h4l1.5 4.5-2.5 1.5a11 11 0 0 0 6.5 6.5l1.5-2.5 4.5 1.5v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5.5a2 2 0 0 1 2-2z"/></svg>';
const MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 7 8.5-7"/></svg>';
export {
  ARROW,
  BACK,
  ICON_KEYS,
  ICON_LABELS,
  MAIL,
  PHONE,
  iconSvg
};
