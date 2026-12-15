import { clamp } from "./runtime/ease.js";
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const linear = Array.from({ length: 256 }, (_, i) => {
  const x = i / 255;
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
});
const lum = (c) => 0.2126 * linear[Math.round(c[0])] + 0.7152 * linear[Math.round(c[1])] + 0.0722 * linear[Math.round(c[2])];
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const color = (c) => "rgb(" + c.map(Math.round).join(" ") + ")";
const contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
function colors(style, theme) {
  const read = (v, fallback) => rgb(/^#[0-9a-f]{6}$/i.test(v) ? v : fallback);
  let light = read(style.light, "#f4ede1"), shade = read(style.shade, "#15120e");
  if (theme) {
    const pair = [read(style.paper, "#f4ede1"), read(style.ink, "#15120e")].sort((a, b) => lum(b) - lum(a));
    [light, shade] = pair;
  }
  const black = [0, 0, 0], white = [255, 255, 255];
  while (contrast(lum(light), 0) < 15) light = mix(light, white, 0.1);
  while (contrast(lum(light), lum(shade)) < 15) shade = mix(shade, black, 0.1);
  return { light, secondary: mix(light, shade, 0.105), shade };
}
const W = 64, H = 40;
function pixels(img, w, h, bleed) {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const g = canvas.getContext("2d", { willReadFrequently: true });
    g.setTransform(W / w, 0, 0, H / h, 0, 0);
    g.fillStyle = "#8b867d";
    g.fillRect(0, 0, w, h);
    if (img.hasAttribute("src") && !img.classList.contains("failed")) {
      if (!img.naturalWidth) return null;
      const frame = h + 2 * bleed;
      const factor = (img.style.objectFit === "contain" ? Math.min : Math.max)(w / img.naturalWidth, frame / img.naturalHeight);
      const iw = img.naturalWidth * factor, ih = img.naturalHeight * factor;
      const [fx, fy] = img.style.objectPosition.split(/\s+/).map((x) => parseFloat(x) / 100);
      g.drawImage(img, (w - iw) * fx, (frame - ih) * fy - bleed, iw, ih);
    }
    return g.getImageData(0, 0, W, H).data;
  } catch {
    return null;
  }
}
const smooth = (x) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
const depths = (s, narrow) => {
  const gain = clamp(s, 1, 1.5);
  return {
    wash: Math.min(0.9, 0.55 * s),
    left: Math.min(0.95, 0.62 * gain),
    corner: Math.min(0.95, (narrow ? 0.72 : 0.66) * gain),
    index: Math.min(0.95, (narrow ? 0.45 : 0.5) * gain)
  };
};
function profile(x, y, w, h, nav, narrow) {
  if (narrow) return [0, clamp((y / h - 0.45) / 0.55), clamp(1 - y / h / 0.22)];
  return [
    (1 - smooth(x / (0.58 * w))) * clamp((y / h - 0.16) / 0.12) * clamp((0.92 - y / h) / 0.12),
    clamp(1 - Math.hypot(w - x, h - y) / (0.55 * w)),
    clamp(1 - Math.hypot(x - nav.x, y - nav.y) / 260)
  ];
}
function veilAlpha(d, [left, corner, index]) {
  return 1 - (1 - d.wash) * (1 - d.left * left) * (1 - d.corner * corner) * (1 - d.index * index);
}
function titleGradient(area, d, shade, amount) {
  const bands = Array(12).fill(0);
  const { box, samples, ink } = area;
  for (const { x, pixel, gradient } of samples) {
    const band = clamp(Math.floor((x - box.x) / box.w * bands.length), 0, bands.length - 1);
    const backdrop = mix(pixel, shade, veilAlpha(d, gradient));
    while (bands[band] < 0.75 && contrast(ink, lum(mix(backdrop, shade, bands[band]))) < 5.8) {
      bands[band] += 0.05;
    }
  }
  if (!bands.some(Boolean)) return "none";
  const channels = shade.map(Math.round).join(" ");
  const stops = bands.map((alpha, i) => {
    const x = box.w * (i + 0.5) / bands.length;
    const tint = "rgb(" + channels + " / " + Math.min(amount, alpha).toFixed(2) + ")";
    const center = "calc(5cqw + " + x.toFixed(1) + "px)";
    if (i === 0) return tint + " 5cqw " + center;
    if (i === bands.length - 1) return tint + " " + center + " calc(100% - 5cqw)";
    return tint + " " + center;
  });
  return "linear-gradient(to right, transparent, " + stops.join(", ") + ", transparent)";
}
function shadeSpread({ stage, img, bleed, narrow, boxes, nav, config }) {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h) return;
  const { light, secondary, shade } = colors(config.style, config.motion.palette === "theme");
  const data = pixels(img, w, h, bleed);
  const amount = config.motion.imageShade / 100, cap = 1.4 * amount;
  let strength = cap;
  let titleBand = "none";
  if (data) {
    const areas = boxes.filter((b) => b.w > 0 && b.h > 0).map((b) => {
      const samples = [];
      for (let row = clamp(Math.floor(b.y / h * H), 0, H - 1); row < Math.min(H, Math.ceil((b.y + b.h) / h * H)); row++) {
        for (let col = clamp(Math.floor(b.x / w * W), 0, W - 1); col < Math.min(W, Math.ceil((b.x + b.w) / w * W)); col++) {
          const i = (row * W + col) * 4;
          samples.push({
            x: (col + 0.5) * w / W,
            pixel: [data[i], data[i + 1], data[i + 2]],
            gradient: profile((col + 0.5) * w / W, (row + 0.5) * h / H, w, h, nav, narrow)
          });
        }
      }
      return { box: b, samples, ink: lum(b.secondary ? secondary : light), threshold: b.large ? 3.1 : 4.6 };
    });
    const readable = (s) => {
      const d = depths(s, narrow);
      return areas.every(({ samples, ink, threshold }) => {
        let misses = 0;
        for (const { pixel, gradient } of samples) {
          const alpha = veilAlpha(d, gradient);
          if (contrast(ink, lum(mix(pixel, shade, alpha))) < threshold && ++misses > 0.35 * samples.length) return false;
        }
        return true;
      });
    };
    let low = 0, high = 1.68;
    if (readable(0)) high = 0;
    else for (let i = 0; i < 10; i++) {
      const mid = (low + high) / 2;
      if (readable(mid)) high = mid;
      else low = mid;
    }
    strength = Math.min(cap, (0.55 + 0.5 * amount) * (high ? high + 0.03 : 0));
    const title = areas.find((area) => area.box.large);
    if (!narrow && title && amount > 0) titleBand = titleGradient(title, depths(strength, narrow), shade, amount);
  }
  const vars = {
    ...depths(strength, narrow),
    letter: color(light),
    secondary: color(secondary),
    "veil-ink": color(shade),
    "title-band": titleBand,
    "nav-x": nav.x + "px",
    "nav-y": nav.y + "px"
  };
  for (const [key, value] of Object.entries(vars)) stage.style.setProperty("--" + key, String(value));
  stage.classList.toggle("heavy", strength > 1);
}
export {
  shadeSpread
};
