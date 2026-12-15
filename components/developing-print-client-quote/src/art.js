const firstGlyph = (word) => {
  try {
    if (typeof Intl.Segmenter === "function") return [...new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(word)][0]?.segment || "";
  } catch {
  }
  return [...word][0] || "";
};
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
const initialsOf = (name) => {
  const words = String(name ?? "").trim().split(/\s+/).filter((w) => /^[\p{L}\p{N}]/u.test(w));
  if (!words.length) return "";
  if (new RegExp("^" + CJK.source, "u").test(words[0])) return firstGlyph(words[0]);
  return words.slice(0, 2).map(firstGlyph).join("").toLocaleUpperCase();
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const n1 = (v) => Math.round(v * 10) / 10;
const glyphEm = (ch) => CJK.test(ch) ? 1 : /[MWÆŒ]/.test(ch) ? 0.92 : /[IJ1]/.test(ch) ? 0.42 : /[&@]/.test(ch) ? 0.82 : 0.72;
function iniSize(ini, two, one, maxW) {
  const chars = [...ini];
  if (!chars.length) return 0;
  const base = chars.length < 2 ? one : two;
  const em = chars.reduce((sum, ch) => sum + glyphEm(ch), 0) + 0.04 * (chars.length - 1);
  return Math.min(base, Math.floor(maxW / em));
}
const iniText = (ini, x, y, size, cls, extra = "") => ini ? `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${size}"${extra}>${esc(ini)}</text>` : "";
const STAR = (x, y, s) => `<path d="M${n1(x)} ${n1(y - s)}L${n1(x + s * 0.27)} ${n1(y - s * 0.27)}L${n1(x + s)} ${n1(y)}L${n1(x + s * 0.27)} ${n1(y + s * 0.27)}L${n1(x)} ${n1(y + s)}L${n1(x - s * 0.27)} ${n1(y + s * 0.27)}L${n1(x - s)} ${n1(y)}L${n1(x - s * 0.27)} ${n1(y - s * 0.27)}Z"`;
function fitLine(text, size, room) {
  const cjk = CJK.test(text);
  const per = size * (cjk ? 1.3 : 0.78);
  let chars = [...cjk ? text : text.toUpperCase()];
  let need = chars.length * per;
  if (need > room / 0.7) {
    const keep = Math.max(1, Math.floor(room / 0.7 / per) - 1);
    chars = chars.slice(0, keep);
    while (chars.length > 1 && /[\s·,.;:\-–—&]/.test(chars[chars.length - 1])) chars.pop();
    chars.push("…");
    need = chars.length * per;
  }
  return { text: chars.join(""), cjk, squeeze: need > room ? room : 0 };
}
function ring(cx, cy, r, text, size, cls, pathId) {
  const gap = size * 2.6;
  const room = 2 * Math.PI * r - gap;
  const { text: t, cjk, squeeze } = fitLine(text, size, room);
  const fit = squeeze ? ` textLength="${n1(squeeze)}" lengthAdjust="spacingAndGlyphs"` : "";
  return `<path id="${pathId}" d="M${cx} ${cy + r}a${r} ${r} 0 1 1 0 ${-2 * r}a${r} ${r} 0 1 1 0 ${2 * r}" fill="none"/><text class="${cls} rt" font-size="${size}" letter-spacing="${cjk ? ".3em" : ".18em"}" text-anchor="middle"><textPath href="#${pathId}" startOffset="50%"${fit}>${esc(t)}</textPath></text>${STAR(cx, cy + r + size * 0.36, size * 0.42)} class="${cls}"/>`;
}
const dots = (cx, cy, r, count, size, cls, from = 0) => Array.from({ length: count }, (_, i) => {
  const a = (from + i * 360 / count) * (Math.PI / 180);
  return `<circle class="${cls}" cx="${n1(cx + r * Math.cos(a))}" cy="${n1(cy + r * Math.sin(a))}" r="${size}"/>`;
}).join("");
const WAX = (() => {
  const pts = [];
  for (let i = 0; i < 144; i++) {
    const a = i / 144 * Math.PI * 2, r = 112 + 5 * Math.cos(18 * a);
    pts.push(`${n1(200 + r * Math.cos(a))} ${n1(318 + r * Math.sin(a))}`);
  }
  return `M${pts.join("L")}Z`;
})();
const DRIP = "M104.6 372.9C95 393 84 417 92 431C101 445 127 436 145 413.3Z";
function speckles(seed, count) {
  let s = (seed * 9301 + 49297) % 233280 || 7;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  let out = "";
  for (let i = 0; i < count; i++) {
    const a = rnd() * Math.PI * 2, r = 50 + rnd() * 54;
    out += `<circle cx="${n1(200 + r * Math.cos(a))}" cy="${n1(300 + r * Math.sin(a))}" r="${n1(0.8 + rnd() * 2.6)}" fill="#000"/>`;
  }
  return out;
}
const SOFT = [[15, 0.032], [12, 0.032], [9, 0.032], [6, 0.032], [3, 0.032], [0, 0.032]];
const softEllipse = (cx, cy, rx, ry) => SOFT.map(([d, o]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx + d}" ry="${ry + d}" fill="rgb(0 0 0 / ${o})"/>`).join("");
const softRect = (x, y, w, h, rx, rot, cx, cy) => `<g transform="rotate(${rot} ${cx} ${cy})">${SOFT.map(([d, o]) => `<rect x="${x - d}" y="${y - d}" width="${w + 2 * d}" height="${h + 2 * d}" rx="${rx + d}" fill="rgb(0 0 0 / ${o})"/>`).join("")}</g>`;
const BACK = [
  '<rect class="a1" width="400" height="500"/><path class="a2" d="M80 500V230a120 120 0 0 1 240 0v270z"/>',
  '<rect class="a2" width="400" height="500"/><circle class="a3" cx="270" cy="160" r="115"/>',
  '<rect class="a3" width="400" height="500"/><rect class="a4" x="50" y="60" width="210" height="250" rx="7"/><rect class="a1" x="67.5" y="77.5" width="80" height="97.5"/><rect class="a1" x="162.5" y="77.5" width="80" height="97.5"/><rect class="a1" x="67.5" y="195" width="80" height="97.5"/><rect class="a1" x="162.5" y="195" width="80" height="97.5"/>',
  '<rect class="a4" width="400" height="500"/><path class="a2" d="M-30 200 150-30h45L-30 255z"/><path class="a2" d="M-30 330 255-30h45L-30 385z"/><path class="a2" d="M40 530 440 30v55L95 530z"/>'
];
const DESK = (i) => `<rect class="t${i + 1}" y="330" width="400" height="170"/><rect class="ap" y="330" width="400" height="2" fill-opacity=".3"/>` + (i === 2 ? '<path class="a1" d="M58 332H262L338 476H96Z" fill-opacity=".32"/>' : "");
const svg = (cls, body) => `<svg class="${cls}" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
function artLayers(k, name = "", ringText = "", uid = "dp") {
  const i = (k % 4 + 4) % 4;
  const ini = initialsOf(name);
  const words = String(ringText ?? "").trim();
  const pid = `${uid}-r${k}`;
  let l2 = "", l3 = "";
  if (i === 0) {
    l2 = softEllipse(214, 336, 114, 108) + `<path class="af" d="${WAX}"/><path class="af" d="${DRIP}"/>`;
    const size = iniSize(ini, 104, 128, 132);
    l3 = '<circle class="ar rs" cx="200" cy="318" r="92" stroke-width="6"/>' + iniText(ini, 200, 318, size, "ai") + dots(200, 318, 83, 12, 2.5, "ai", 15) + '<path class="ah rs" d="M118.2 266.6A98 98 0 0 1 168.7 225.1" stroke-width="5" stroke-linecap="round"/><circle class="ah" cx="112" cy="282" r="2.6" stroke="none"/>';
  } else if (i === 1) {
    l2 = softRect(89, 168, 250, 300, 4, -5, 214, 318) + '<rect class="ap" x="75" y="150" width="250" height="300" rx="3" transform="rotate(-5 200 300)"/>';
    const size = iniSize(ini, 84, 100, 104);
    const ringPart = words ? ring(200, 300, 69, words, 15, "as", pid) : dots(200, 300, 74, 12, 2.6, "as");
    l3 = `<mask id="${pid}m" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="500"><rect width="400" height="500" fill="#fff"/>${speckles(k + 3, 46)}</mask><g transform="rotate(4 200 300)"><g mask="url(#${pid}m)"><circle class="as rs" cx="200" cy="300" r="96" stroke-width="4"/><circle class="as rs" cx="200" cy="300" r="86" stroke-width="1.5"/>${ringPart}</g>${iniText(ini, 200, 300, size, "as")}</g>`;
  } else if (i === 2) {
    l2 = softRect(116, 230, 196, 196, 14, 4, 214, 328) + '<g transform="rotate(4 200 310)"><rect class="ad" x="102" y="212" width="196" height="196" rx="14"/><rect class="al" x="102" y="212" width="188" height="188" rx="12"/><rect class="af" x="110" y="220" width="180" height="180" rx="9"/></g>';
    const size = iniSize(ini, 96, 112, 140);
    const line = words ? fitLine(words, 11, 160) : null;
    l3 = '<g transform="rotate(4 200 310)">' + iniText(ini, 200, 294, size, "ai") + (line ? `<text class="ai rt" x="200" y="364" font-size="11" letter-spacing="${line.cjk ? ".3em" : ".12em"}" text-anchor="middle"${line.squeeze ? ` textLength="${n1(line.squeeze)}" lengthAdjust="spacingAndGlyphs"` : ""}>${esc(line.text)}</text>` : "") + [[-76, -76], [76, -76], [76, 76], [-76, 76]].map(([dx, dy]) => `<circle class="al" cx="${200 + dx}" cy="${310 + dy}" r="3"/>`).join("") + "</g>";
  } else {
    l2 = softRect(74, 208, 280, 220, 5, 3, 214, 318) + '<rect class="ae" x="60" y="190" width="280" height="220" rx="4" transform="rotate(3 200 300)"/>';
    const size = iniSize(ini, 72, 88, 104);
    const emboss = (dx, dy, cls) => `<g transform="translate(${dx} ${dy})"><circle class="${cls} rs" cx="200" cy="300" r="80" stroke-width="3"/>${iniText(ini, 200, 300, size, cls)}</g>`;
    const ringPart = words ? ring(200, 300, 95, words, 14, "ax", pid) : dots(200, 300, 98, 12, 2.2, "ax");
    l3 = `<g transform="rotate(3 200 300)">${emboss(1.5, 1.5, "ax")}${emboss(-1, -1, "aw")}${emboss(0, 0, "ae")}${ringPart}</g>`;
  }
  return { l1: svg("art l1s", BACK[i] + DESK(i)), l2: svg("art l2s", l2), l3: svg("art l3s", l3) };
}
function artMini(k, name = "") {
  const i = (k % 4 + 4) % 4;
  const ini = initialsOf(name);
  const { l2 } = artLayers(k, "", "", "mini");
  const at = [[200, 318, iniSize(ini, 104, 128, 132), "ai"], [200, 300, iniSize(ini, 96, 112, 120), "as"], [200, 300, iniSize(ini, 112, 128, 150), "ai"], [200, 300, iniSize(ini, 96, 110, 130), "ax"]][i];
  const inner = l2.replace(/^<svg[^>]*>|<\/svg>$/g, "");
  const rot = i === 1 ? ' transform="rotate(4 200 300)"' : i === 2 ? ' transform="rotate(4 200 310)"' : i === 3 ? ' transform="rotate(3 200 300)"' : "";
  return svg("art", BACK[i] + DESK(i) + inner + `<g${rot}>${iniText(ini, at[0], at[1], at[2], at[3])}</g>`);
}
export {
  artLayers,
  artMini,
  initialsOf
};
