// Only keep link targets that are safe to put in href: #anchors, /paths, ./relative, http(s), mailto: and tel:.
const SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
const CONTROL = /[\u0000-\u001f\u007f]/;

export function safeHref(value, maxLength = 2048) {
  if (typeof value !== 'string') return '';
  const text = value.trim();
  if (!text || text.length > maxLength || CONTROL.test(text)) return '';
  return SAFE_START.test(text) ? text : '';
}
