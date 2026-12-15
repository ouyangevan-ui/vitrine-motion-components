const linear = Array.from({ length: 256 }, (_, i) => {
  const v = i / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
});
const lum = ([r, g, b]) => 0.2126 * linear[Math.round(r)] + 0.7152 * linear[Math.round(g)] + 0.0722 * linear[Math.round(b)];
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (hex, fallback) => {
  const value = /^#[0-9a-f]{6}$/i.test(hex) ? hex : fallback;
  return [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));
};
function pushAway(colour, target, condition) {
  for (let step = 0; step < 100; step++) {
    const candidate = mix(colour, target, step / 100);
    if (condition(lum(candidate))) return candidate;
  }
  return target;
}
function palette(style, theme) {
  const ink = rgb(style.ink, "#1b201a"), paper = rgb(style.paper, "#efe6d3");
  const darker = lum(ink) < lum(paper) ? ink : paper;
  const brighter = darker === ink ? paper : ink;
  const light = pushAway(
    theme ? brighter : rgb(style.light, "#efe6d3"),
    [255, 255, 255],
    (l) => l >= (theme ? 0.7 : 0.45)
  );
  const ground = pushAway(
    theme ? darker : rgb(style.ground, "#1b201a"),
    [0, 0, 0],
    (l) => (lum(light) + 0.05) / (l + 0.05) >= (theme ? 15 : 7)
  );
  return { light, ground };
}
async function photoBrightness(photo) {
  const img = photo.image;
  if (!img.getAttribute("src")) return lum([98, 94, 85]);
  try {
    await img.decode();
  } catch {
    img.dataset.failed = "";
    photo.background = "none";
    return lum([98, 94, 85]);
  }
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 48;
    canvas.height = 64;
    const g = canvas.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#5e5a52";
    g.fillRect(0, 0, 48, 64);
    const scale = (img.style.objectFit === "contain" ? Math.min : Math.max)(48 / img.naturalWidth, 64 / img.naturalHeight);
    const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    const [fx, fy] = img.style.objectPosition.split(/\s+/).map((p) => parseFloat(p) / 100);
    g.drawImage(img, (48 - w) * fx, (64 - h) * fy, w, h);
    const pixels = g.getImageData(0, 0, 48, 64).data;
    const samples = new Float32Array(pixels.length / 4);
    for (let i = 0; i < samples.length; i++) samples[i] = lum(pixels.subarray(i * 4, i * 4 + 3));
    return samples.sort()[Math.floor(samples.length * 0.85)];
  } catch {
    return null;
  }
}
function setShade(stage, motion, colours, brightest, zones, width, height) {
  const tint = motion.tint / 100, strength = motion.imageShade / 100;
  const ink = lum(colours.ground), text = lum(colours.light);
  const narrow = width < 720;
  const depth = (s2) => ({ corner: Math.min(0.92, 0.55 + 0.32 * s2), foot: Math.min(0.92, 0.7 + 0.18 * s2), even: Math.min(0.9, 0.55 * s2) });
  function readable(s2) {
    const { corner: corner2, foot: foot2, even: even2 } = depth(s2);
    return zones.every(({ x, y, bottom, ratio, plate }) => {
      const edge = narrow ? foot2 * Math.max(0, (y / height - 0.55) / 0.45) : corner2 * (x / width + y / height) / 2;
      const header = narrow ? 0.62 * Math.max(0, 1 - bottom / height / 0.4) : 0.45 * Math.max(0, 1 - bottom / 120);
      const visible = (1 - tint) * (1 - even2) * (1 - edge) * (1 - header) * (1 - plate);
      return (text + 0.05) / (ink + visible * (brightest - ink) + 0.05) >= ratio;
    });
  }
  let low = 0, high = 1.68;
  if (brightest !== null && readable(0)) high = 0;
  else if (brightest !== null) {
    for (let i = 0; i < 12; i++) {
      const mid = (high + low) / 2;
      if (readable(mid)) high = mid;
      else low = mid;
    }
  }
  const s = brightest === null ? 1.4 * strength : Math.min(1.4 * strength, high * (0.55 + 0.5 * strength));
  const { even, corner, foot } = depth(s);
  stage.style.setProperty("--uniform", 1 - (1 - tint) * (1 - even));
  stage.style.setProperty("--corner", corner);
  stage.style.setProperty("--foot", foot);
}
export {
  palette,
  photoBrightness,
  setShade
};
