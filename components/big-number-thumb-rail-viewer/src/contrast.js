const rgb = (hex2) => [1, 3, 5].map((i) => parseInt(hex2.slice(i, i + 2), 16));
const hex = (values) => "#" + values.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const linear = Array.from({ length: 256 }, (_, v) => {
  const n = v / 255;
  return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
});
const luminance = (c) => 0.2126 * linear[Math.round(c[0])] + 0.7152 * linear[Math.round(c[1])] + 0.0722 * linear[Math.round(c[2])];
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
function readable(fg, bg, min) {
  const ink = rgb(fg), ground = luminance(rgb(bg));
  if (ratio(luminance(ink), ground) >= min) return fg;
  const end = ratio(0, ground) > ratio(1, ground) ? [0, 0, 0] : [255, 255, 255];
  for (let i = 1; i <= 32; i++) {
    const candidate = mix(ink, end, i / 32);
    if (ratio(luminance(candidate), ground) >= min) return hex(candidate);
  }
  return hex(end);
}
function colours(style, theme) {
  const ground = theme ? style.base : style.paper;
  const veil = theme ? hex(mix(rgb(style.text), [0, 0, 0], 0.88)) : style.shade;
  const inverse = readable(style.paper, veil, 7);
  return {
    ground,
    type: readable(theme ? style.text : style.ink, ground, 7),
    sub: readable(theme ? style.subtle : style.muted, ground, 4.5),
    veil,
    inverse
  };
}
function densityFor(img, area, box, bleed, narrow, palette, strength) {
  if (!img.hasAttribute("src") || !strength) return 0;
  const cap = Math.min(0.85, 1.4 * strength / 100);
  if (!img.complete || !img.naturalWidth) return cap;
  const { width: w, height: h } = area;
  const left = Math.max(0, box.left - area.left), top = Math.max(0, box.top - area.top);
  const width = Math.min(w, box.right - area.left) - left, height = Math.min(h, box.bottom - area.top) - top;
  if (width <= 0 || height <= 0) return 0;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 36;
    canvas.height = 32;
    const g = canvas.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#c9c1b4";
    g.fillRect(0, 0, 36, 32);
    const fit = img.style.objectFit === "contain" ? Math.min : Math.max;
    const scale = fit(w / img.naturalWidth, (h + 2 * bleed) / img.naturalHeight);
    const iw = img.naturalWidth * scale, ih = img.naturalHeight * scale;
    const [fx, fy] = img.style.objectPosition.split(/\s+/).map((n) => parseFloat(n) / 100);
    g.setTransform(36 / width, 0, 0, 32 / height, 0, 0);
    g.drawImage(img, (w - iw) * fx - left, (h + 2 * bleed - ih) * fy - bleed - top, iw, ih);
    const pixels = g.getImageData(0, 0, 36, 32).data, points = [];
    for (let y = 0; y < 32; y++) for (let x = 0; x < 36; x++) {
      const i = (y * 36 + x) * 4;
      const u = (left + (x + 0.5) * width / 36) / w, v = (top + (y + 0.5) * height / 32) / h;
      const edge = narrow ? v : u;
      const fade = narrow ? (0.65 - u) / 0.25 : Math.min((v - 0.25) / 0.12, (0.75 - v) / 0.12);
      const profile = Math.max(0, Math.min(1, (edge - 0.78) / (0.22 * 0.78))) * Math.max(0, Math.min(1, fade));
      points.push([pixels.subarray(i, i + 3), profile]);
    }
    const text = luminance(rgb(palette.inverse)), shade = rgb(palette.veil);
    const passes = (alpha) => {
      let missed = 0;
      for (const [p, profile] of points) {
        const a = alpha * profile;
        const l = 0.2126 * linear[Math.round(p[0] + (shade[0] - p[0]) * a)] + 0.7152 * linear[Math.round(p[1] + (shade[1] - p[1]) * a)] + 0.0722 * linear[Math.round(p[2] + (shade[2] - p[2]) * a)];
        if (ratio(text, l) < 3.1 && ++missed > points.length * 0.35) return false;
      }
      return true;
    };
    let low = 0, high = 0.85;
    for (let i = 0; i < 8; i++) {
      const middle = (low + high) / 2;
      if (passes(middle)) high = middle;
      else low = middle;
    }
    const gain = 0.55 + 0.5 * strength / 100;
    return Math.min(cap, Math.max(0.42 * strength / 80, high * gain / 0.95));
  } catch {
    return cap;
  }
}
export {
  colours,
  densityFor
};
