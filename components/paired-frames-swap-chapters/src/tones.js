const parseHex = (value) => {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const lin = (v) => {
  v /= 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const contrast = (a, b) => {
  const x = lum(a), y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const mix = (a, b, t) => a.map((v, i) => Math.round(v * t + b[i] * (1 - t)));
const hex = (c) => "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
const MUTED = { from: 0.62, min: 4.6 };
const SOFT = { from: 0.8, min: 7 };
const ACCENT_MIN = 4.5;
const shade = (T, S, { from, min }) => {
  for (let t = from; t < 1; t += 0.02) {
    const c = mix(T, S, t);
    if (contrast(c, S) >= min) return c;
  }
  return T;
};
const paletteOf = (motion) => motion?.palette === "brand" ? "brand" : "theme";
function resolveColors(style = {}, palette = "theme") {
  const brand = palette === "brand";
  const P = parseHex(style.paper), I = parseHex(style.ink), B = parseHex(style.brand), A = parseHex(style.accent);
  const S = brand ? B : P;
  const stageVar = brand ? "var(--brand,#f1f0ec)" : "var(--paper,#f1f0ec)";
  if (!S || !I || brand && !P) {
    const tc2 = "var(--ink,#151517)";
    const cm = (n) => `color-mix(in srgb,${tc2} ${n}%,${stageVar})`;
    return { st: stageVar, tc: tc2, mu: cm(62), so: cm(80), ln: cm(14), dt: cm(24), ac: "var(--accent,#3b5bdb)", from: { text: "ink", accent: "raw" } };
  }
  let T = I, text = "ink";
  if (brand) {
    const options = [["ink", I], ["paper", P]].sort((x, y) => contrast(y[1], S) - contrast(x[1], S));
    [text, T] = options[0];
    if (contrast(T, S) < 4.5) {
      const ends = [["black", [0, 0, 0]], ["white", [255, 255, 255]]].sort((x, y) => contrast(y[1], S) - contrast(x[1], S));
      if (contrast(ends[0][1], S) > contrast(T, S)) [text, T] = ends[0];
    }
  }
  let ac = "var(--accent,#3b5bdb)", accent = "raw";
  if (A && contrast(A, S) < ACCENT_MIN) {
    let c = T;
    for (let t = 0.1; t <= 1.0001; t += 0.05) {
      const m = mix(T, A, t);
      if (contrast(m, S) >= ACCENT_MIN) {
        c = m;
        break;
      }
    }
    ac = hex(c);
    accent = "mixed";
  }
  const tc = text === "ink" ? "var(--ink,#151517)" : text === "paper" ? "var(--paper,#f1f0ec)" : hex(T);
  return {
    st: stageVar,
    tc,
    mu: hex(shade(T, S, MUTED)),
    so: hex(shade(T, S, SOFT)),
    ln: hex(mix(T, S, 0.14)),
    dt: hex(mix(T, S, 0.24)),
    ac,
    from: { text, accent }
  };
}
export {
  ACCENT_MIN,
  MUTED,
  SOFT,
  contrast,
  hex,
  lum,
  mix,
  paletteOf,
  parseHex,
  resolveColors
};
