function luminance(hex) {
  const channels = [1, 3, 5].map((i) => {
    const n = parseInt(hex.slice(i, i + 2), 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}
function contrast(a, b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
function readable(color, ground, threshold, alternatives) {
  if (contrast(color, ground) >= threshold) return color;
  const choices = [...alternatives, "#171512", "#fffaf1", "#000000", "#ffffff"];
  return choices.find((c) => contrast(c, ground) >= threshold) || choices.reduce((best, c) => contrast(c, ground) > contrast(best, ground) ? c : best);
}
function applyPalette(node, style, theme) {
  const paper = theme ? style.background : style.ground;
  const ink = readable(theme ? style.text : style.light, paper, 7, [style.text, style.background]);
  const secondary = readable(style.muted, paper, 4.5, [ink]);
  const marker = readable(style.accent, paper, 3, [ink]);
  for (const [key, color] of Object.entries({ paper, ink, secondary, marker })) node.style.setProperty("--" + key, color);
}
export {
  applyPalette
};
