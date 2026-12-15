const ICONS = ["seed", "hands", "link", "basket", "megaphone", "home"];
const ICON_LABELS = {
  seed: ["Seed in hand", "Seed in hand"],
  hands: ["Raised hands", "Raised hands"],
  link: ["Linked rings", "Linked rings"],
  basket: ["Basket", "Basket"],
  megaphone: ["Megaphone", "Megaphone"],
  home: ["Home", "Home"]
};
const st = (d, extra = "") => `<path class="st${extra}" pathLength="1" d="${d}"/>`;
const HAND = "M14 58L13 38C13 34 12 30 10 26C9 24 11 22 13 24L16 29L15 14C15 11 19 11 19 14L20 26L21 11C21 8 25 8 25 11L25 26L27 14C27 11 31 11 31 14L29 38L28 58";
const ICON_SVG = {
  seed: st("M8 34C9 47 19 54 32 54C42 54 50 50 54 44L60 36C61 34 59 32 57 33L50 39") + st("M8 34L6 26") + '<ellipse class="st lfi" pathLength="1" cx="31" cy="44" rx="7" ry="5"/>' + st("M31 39V27") + st("M31 31C25 31 21 27 21 22C26 22 31 25 31 31Z", " lfi") + st("M31 28C31 22 35 18 41 18C41 24 37 28 31 28Z", " lfi") + '<g transform="translate(31 27)"><path class="hx-leaf lfi" d="M0 0C-2 -5 -1 -10 2 -13C4 -9 3 -4 0 0Z"/></g>',
  hands: `<g class="hx-up">${st(HAND)}<g transform="translate(64 0) scale(-1 1)">${st(HAND)}</g></g>`,
  link: `<g class="hx-turn"><circle class="st" pathLength="1" cx="24" cy="32" r="13"/><circle class="st" pathLength="1" cx="40" cy="32" r="13"/></g>`,
  basket: `<g class="hx-wob">${st("M18 30C20 14 44 14 46 30")}<circle class="st lfi" pathLength="1" cx="25" cy="27" r="5"/><circle class="st lfi" pathLength="1" cx="37" cy="26" r="5"/>${st("M10 30H54L49 54H15Z")}${st("M23 37V48M32 37V48M41 37V48")}</g>`,
  megaphone: st("M10 27V39H20L40 50V16L20 27Z") + st("M20 39L24 52H30L27 42") + ["M46 26C48 30 48 36 46 40", "M51 21C55 28 55 38 51 45", "M56 16C62 26 62 40 56 50"].map((d, i) => `<path class="hx-wave" pathLength="1" style="--w:${i}" d="${d}"/>`).join(""),
  home: st("M12 54V31L32 13L52 31V54Z") + st("M27 54V41H37V54") + st("M43 24V12H49V29") + '<path class="hx-smoke" pathLength="1" d="M46 9C42 7 47 4 44 0C42 -3 45 -6 43 -8"/>'
};
const iconSvg = (name) => `<svg class="icon ic-${name}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ICON_SVG[name] || ICON_SVG.seed}</svg>`;
const LEAF_DOT = '<svg viewBox="0 0 8 8" aria-hidden="true" focusable="false"><path d="M1 7C1 3 3 1 7 1C7 5 5 7 1 7Z"/></svg>';
const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function rand(seed) {
  let a = seed * 2654435761 >>> 0 || 1;
  return () => {
    a ^= a << 13;
    a >>>= 0;
    a ^= a >> 17;
    a ^= a << 5;
    a >>>= 0;
    return a % 1e5 / 1e5;
  };
}
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const stageOf = (i, n) => n <= 1 ? 6 : 1 + Math.round(i * 5 / (n - 1));
const RATIO = [0, 0.12, 0.26, 0.4, 0.58, 0.8, 1];
const G_KEYS = [0, 0.06, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1];
const H_KEYS = [0, 0, 0.12, 0.26, 0.4, 0.58, 0.8, 1];
const W_KEYS = [2, 2, 2, 2.5, 3.5, 6, 10, 15];
const lerpKeys = (keys, vals, g) => {
  if (g <= keys[0]) return vals[0];
  for (let i = 1; i < keys.length; i++) if (g <= keys[i]) return vals[i - 1] + (vals[i] - vals[i - 1]) * (g - keys[i - 1]) / (keys[i] - keys[i - 1]);
  return vals[vals.length - 1];
};
const heightAt = (g) => lerpKeys(G_KEYS, H_KEYS, g);
const widthAt = (g) => lerpKeys(G_KEYS, W_KEYS, g);
const leafD = (l, w = 0.32) => `M0 0C${f1(l * 0.28)} ${f1(-l * w)} ${f1(l * 0.72)} ${f1(-l * w)} ${f1(l)} 0C${f1(l * 0.72)} ${f1(l * w)} ${f1(l * 0.28)} ${f1(l * w)} 0 0Z`;
const roundD = (l) => `M0 0C${f1(l * 0.05)} ${f1(-l * 0.55)} ${f1(l * 0.95)} ${f1(-l * 0.6)} ${f1(l)} 0C${f1(l * 0.95)} ${f1(l * 0.6)} ${f1(l * 0.05)} ${f1(l * 0.55)} 0 0Z`;
function plantParts({ U, CW, colW, rz, s, seed = 1, seedDepth = 22 }) {
  const R = rand(seed + 7), jit = () => R() - 0.5;
  const parts = [], A = [], B = [];
  const add = (part) => {
    parts.push(part);
    return parts.length - 1;
  };
  const top = RATIO[s] * U, last = s / 6;
  const sway = jit() * 0.04 * U;
  const xAt = (yf) => 3 * yf * (1 - yf) * sway * (1 - 2 * yf);
  const P = (yf) => [xAt(yf), -yf * U];
  const ang = (deg) => deg + jit() * 12;
  const leaf = (x, y, a, l, w, win, back = null, round = false) => {
    const i = add({ k: "scale", a: win[0], b: win[1], ...back ? { r0: back[0], r1: back[1] } : {} });
    A.push(`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><path class="lf" data-i="${i}" transform="scale(0)" d="${round ? roundD(l) : leafD(l, w)}"/></g>`);
  };
  const ell = (ox, oy, cx, cy, rx, ry, win, back = null) => {
    const t = add({ k: "twin" });
    const i = add({ k: "scale", a: win[0], b: win[1], twin: t, ...back ? { r0: back[0], r1: back[1] } : {} });
    const at = `transform="translate(${f1(ox)} ${f1(oy)})"`, e = `cx="${f1(cx - ox)}" cy="${f1(cy - oy)}" rx="${f1(rx)}" ry="${f1(ry)}"`;
    return { line: `<g ${at}><ellipse class="cro" data-i="${t}" transform="scale(0)" ${e}/></g>`, fill: `<g ${at}><ellipse class="cr" data-i="${i}" transform="scale(0)" ${e}/></g>` };
  };
  const sheen = (ox, oy, cx, cy, rx, ry, win) => {
    const i = add({ k: "scale", a: win[0] + 0.01, b: win[1] });
    return `<g transform="translate(${f1(ox)} ${f1(oy)})"><ellipse class="crh" data-i="${i}" transform="scale(0)" cx="${f1(cx - ox)}" cy="${f1(cy - oy)}" rx="${f1(rx)}" ry="${f1(ry)}"/></g>`;
  };
  const crowns = [];
  const kr = () => 1 + jit() * 0.16;
  const wood = [];
  const stemI = add({ k: "stem", crown: s >= 5 });
  wood.push(`<path class="stem" data-i="${stemI}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" d="M0 0C${f1(sway)} ${f1(-U / 3)} ${f1(-sway)} ${f1(-2 * U / 3)} 0 ${f1(-U)}"/>`);
  const branches = [];
  if (s >= 4) {
    [[0.22, -1, 0.2, [0.52, 0.58]], [0.3, 1, 0.18, [0.54, 0.6]], [0.38, -1, 0.16, [0.56, 0.62]]].forEach(([yf, side, len, win]) => {
      const [x0, y0] = P(yf), th = (50 + jit() * 10) * (Math.PI / 180), L = len * U;
      const tx = x0 + side * L * Math.sin(th), ty = y0 - L * Math.cos(th);
      const mx = x0 + side * L * 0.35 * Math.sin(th), my = y0 - L * 0.6 * Math.cos(th);
      const i = add({ k: "draw", a: win[0], b: win[1] });
      wood.push(`<path class="br" data-i="${i}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" d="M${f1(x0)} ${f1(y0)}Q${f1(mx)} ${f1(my)} ${f1(tx)} ${f1(ty)}"/>`);
      branches.push({ x: tx, y: ty, dir: side < 0 ? -90 - th * 180 / Math.PI : -90 + th * 180 / Math.PI });
    });
  }
  const lowB = 0.44 * U, Hc = 0.36 * U, Wc = 0.8 * CW;
  const upB = 0.7 * U, Hu = 0.3 * U, Wu = 0.6 * CW;
  const [stx, sty] = P(0.8);
  if (s >= 6) {
    const kE = kr(), kF = kr(), kG = kr();
    const up = [
      ell(stx, sty, -0.24 * Wu, -(upB + 0.42 * Hu), 0.28 * Wu * kE, 0.42 * Hu * kE, [0.88, 0.93]),
      ell(stx, sty, 0.24 * Wu, -(upB + 0.4 * Hu), 0.28 * Wu * kF, 0.4 * Hu * kF, [0.9, 0.95]),
      ell(stx, sty, 0, -(upB + 0.64 * Hu), 0.36 * Wu * kG, Math.min(0.36 * Hu * kG, 0.36 * Hu), [0.91, 0.96])
    ];
    crowns.push(up.map((x) => x.line).join("") + up.map((x) => x.fill).join("") + sheen(stx, sty, -0.1 * Wu, -(upB + 0.74 * Hu), 0.16 * Wu, 0.14 * Hu, [0.91, 0.96]));
  }
  A.unshift(`<g class="wood">${wood.join("")}</g>`);
  const [cx0, cy0] = P(0.115);
  const cotL = Math.max(10, 0.065 * U);
  for (const side of [-1, 1]) {
    const i = add({ k: "cot", a: 0.1, b: 0.16, r0: 0.5, r1: 0.56, side, base: -90 + side * 50 });
    A.push(`<g transform="translate(${f1(cx0)} ${f1(cy0)})"><path class="lf" data-i="${i}" transform="scale(0)" d="${roundD(cotL)}"/></g>`);
  }
  if (s >= 2) {
    const [x, y] = P(0.235);
    leaf(x, y, ang(-150), 0.1 * U, 0.3, [0.28, 1 / 3], s >= 5 ? [0.7, 0.76] : null);
    leaf(x, y, ang(-30), 0.1 * U, 0.3, [0.29, 1 / 3], s >= 5 ? [0.7, 0.76] : null);
  }
  if (s >= 3) {
    const [x, y] = P(0.33);
    leaf(x, y, ang(-155), 0.095 * U, 0.3, [0.43, 0.48], s >= 5 ? [0.71, 0.77] : null);
    leaf(x, y, ang(-25), 0.095 * U, 0.3, [0.44, 0.49], s >= 5 ? [0.71, 0.77] : null);
  }
  let budI = -1;
  if (s >= 3) {
    const [x, y] = P(0.39), bl = Math.max(9, 0.045 * U);
    budI = add({ k: "scale", a: 0.47, b: 0.5, ...s >= 4 ? { r0: 0.54, r1: 0.6 } : {} });
    A.push(`<g transform="translate(${f1(x)} ${f1(y)})"><path class="bud" data-i="${budI}" transform="scale(0)" d="M0 0C${f1(-bl * 0.42)} ${f1(-bl * 0.3)} ${f1(-bl * 0.4)} ${f1(-bl * 0.8)} 0 ${f1(-bl)}C${f1(bl * 0.4)} ${f1(-bl * 0.8)} ${f1(bl * 0.42)} ${f1(-bl * 0.3)} 0 0Z"/></g>`);
  }
  if (s >= 4) {
    branches.forEach((br, j) => [-36, 0, 36].forEach((d, m) => leaf(br.x, br.y, ang(br.dir + d), 0.078 * U, 0.34, [0.58 + j * 0.02 + m * 0.01, 0.63 + j * 0.02 + m * 0.01], s >= 5 ? [0.78, 0.82] : null)));
    const [x, y] = P(0.575);
    leaf(x, y, ang(-125), 0.07 * U, 0.34, [0.62, 2 / 3 - 4e-3], s >= 5 ? [0.78, 0.82] : null);
    leaf(x, y, ang(-55), 0.07 * U, 0.34, [0.625, 2 / 3 - 2e-3], s >= 5 ? [0.78, 0.82] : null);
  }
  let wideI = -1, crownB = null;
  if (s >= 5) {
    const origin = [branches[0], branches[1], branches[2], { x: P(0.58)[0], y: P(0.58)[1] }];
    const spec = [[-0.24, 0.4, 0.26, 0.4], [0.24, 0.36, 0.27, 0.38], [-0.04, 0.62, 0.31, 0.38], [0.14, 0.6, 0.24, 0.34]];
    const wins = [[0.7, 0.76], [0.715, 0.775], [0.73, 0.79], [0.74, 0.8]];
    const list = spec.map(([nx, ny, kx, ky], j) => {
      const k = j === 2 ? Math.min(1, kr()) : kr();
      const cx = nx * Wc, cy = -(lowB + ny * Hc), rx = kx * Wc * k, ry = ky * Hc * k;
      if (j === 1) crownB = { cx, cy, rx, ry };
      return ell(origin[j].x, origin[j].y, cx, cy, rx, ry, wins[j]);
    });
    const sh = sheen(origin[2].x, origin[2].y, -0.16 * Wc, -(lowB + 0.78 * Hc), 0.14 * Wc, 0.1 * Hc, wins[2]);
    wideI = add({ k: "wide", a: 0.84, b: 0.94, to: s >= 6 ? 1.25 : 1 });
    crowns.push(`<g data-i="${wideI}">${list.map((x) => x.line).join("")}${list.map((x) => x.fill).join("")}${sh}</g>`);
  }
  const blooms = [];
  const flower = (x, y, size) => {
    const k = size / 20, petals = [];
    for (let m = 0; m < 5; m++) {
      const i = add({ k: "petal" });
      petals.push(i);
    }
    const c = add({ k: "petal" });
    blooms.push([...petals, c]);
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(3)})">${petals.map((i, m) => `<g transform="rotate(${m * 72})"><ellipse class="pt" data-i="${i}" transform="scale(0)" cx="0" cy="-5.6" rx="3.7" ry="5.4"/></g>`).join("")}<circle class="fc" data-i="${c}" transform="scale(0)" r="2.7"/></g>`;
  };
  const F = [];
  if (s === 1) {
    const [x, y] = P(0.12);
    F.push(flower(x, y - 3, 16));
  }
  if (s === 2) {
    const [x, y] = P(0.26);
    F.push(flower(x, y - 4, 20));
  }
  if (s === 3) {
    const [x, y] = P(0.39);
    F.push(flower(x, y - Math.max(9, 0.045 * U) * 0.6, 26));
  }
  if (s === 4) branches.forEach((br) => F.push(flower(br.x + (br.x < 0 ? -4 : 4), br.y - 4, 20)));
  if (s >= 5) {
    const pts = [[-0.3, 0.55], [0.3, 0.5], [-0.1, 0.85], [0.18, 0.78], [0.02, 0.3]];
    const w = s >= 6 ? 1.25 : 1;
    pts.slice(0, s >= 6 ? 4 : 5).forEach(([nx, ny]) => F.push(flower(nx * Wc * w, -(lowB + ny * Hc), 16)));
    if (s >= 6) [[-0.22, 0.5], [0.22, 0.45], [0, 0.82]].forEach(([nx, ny]) => F.push(flower(stx + nx * Wu, -(upB + ny * Hu), 16)));
  }
  A.push(crowns.join(""), F.join(""));
  let hang;
  if (s === 4) hang = { x: branches[1].x, y: branches[1].y, kind: "branch" };
  else if (s >= 5 && crownB) {
    const w = s >= 6 ? 1.25 : 1, dx = 0.35 * crownB.rx;
    hang = { x: (crownB.cx + dx) * w, y: crownB.cy + crownB.ry * Math.sqrt(1 - 0.35 * 0.35) - 12, kind: "crown" };
  } else hang = { x: 18, y: -(top + 0), kind: "stake" };
  const sd = seedDepth;
  const reach = Math.max(sd + 8, rz - 6);
  const root = (d, win, w = 1.5) => {
    const i = add({ k: "draw", a: win[0], b: win[1] });
    B.push(`<path class="rt" data-i="${i}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" style="stroke-width:${w}px" d="${d}"/>`);
  };
  const hypo = add({ k: "draw", a: 0.03, b: 0.07 });
  B.push(`<path class="rt" data-i="${hypo}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" style="stroke-width:2px" d="M0 ${f1(sd - 2)}V0"/>`);
  const j0 = jit() * 6;
  root(`M0 ${f1(sd + 4)}C${f1(j0)} ${f1(sd + (reach - sd) * 0.4)} ${f1(-j0)} ${f1(sd + (reach - sd) * 0.7)} ${f1(j0 * 0.5)} ${f1(reach)}`, [0, 0.07], 2.5);
  const lat = (depthF, spread, endD, win) => {
    const y0 = sd + 4 + (reach - sd - 4) * depthF;
    for (const side of [-1, 1]) {
      const x1 = side * spread, y1 = Math.min(reach, endD);
      root(`M0 ${f1(y0)}Q${f1(x1 * 0.5)} ${f1(y0 + 2)} ${f1(x1)} ${f1(y1)}`, win);
    }
  };
  lat(0.25, Math.min(0.2 * colW, 46), sd + (reach - sd) * 0.8, [0.06, 0.16]);
  if (s >= 3) lat(0.55, Math.min(0.3 * colW, 80), reach - 2, [0.4, 0.55]);
  if (s >= 6) lat(0.1, 0.4 * colW, sd + (reach - sd) * 0.6, [0.86, 1]);
  const seedI = add({ k: "seed" });
  const halfL = add({ k: "half", side: -1 }), halfR = add({ k: "half", side: 1 });
  B.push(`<g transform="translate(0 ${f1(sd)})"><g data-i="${seedI}"><path class="sd" data-i="${halfL}" d="M0 -4.5A7 4.5 0 0 0 0 4.5Z"/><path class="sd" data-i="${halfR}" d="M0 -4.5A7 4.5 0 0 1 0 4.5Z"/></g></g>`);
  return { above: A.join(""), below: B.join(""), parts, hang, blooms, stemI, budI, wideI, top };
}
function hedgePath(w, h = 64, seed = 3) {
  const R = rand(seed), segs = [];
  let x = -20;
  while (x < w + 20) {
    const span = 260 + R() * 280, rise = h * (0.55 + R() * 0.45);
    segs.push(`Q${f1(x + span / 2)} ${f1(h - rise * 2 + h * 0.15)} ${f1(x + span)} ${f1(h - R() * h * 0.25)}`);
    x += span;
  }
  return `M-20 ${h}L-20 ${f1(h * 0.7)}${segs.join("")}L${f1(x)} ${h}Z`;
}
function grassPath(w, y, seed = 5) {
  const R = rand(seed), out = [];
  for (let x = 10 + R() * 40; x < w; x += 70 + R() * 40) {
    const n = 3 + (R() > 0.5 ? 1 : 0);
    for (let m = 0; m < n; m++) {
      const bx = x + (m - n / 2) * 4, h = 10 + R() * 8, lean = (m - (n - 1) / 2) * 3 + (R() - 0.5) * 3;
      out.push(`M${f1(bx - 1.6)} ${f1(y + 1)}Q${f1(bx + lean * 0.4)} ${f1(y - h * 0.6)} ${f1(bx + lean)} ${f1(y - h)}Q${f1(bx + lean * 0.3 + 0.6)} ${f1(y - h * 0.5)} ${f1(bx + 1.6)} ${f1(y + 1)}Z`);
    }
  }
  return out.join("");
}
function crumbPath(w, y, seed = 9) {
  const R = rand(seed), out = [];
  for (let x = 20 + R() * 60; x < w; x += 46 + R() * 90) {
    const r = 3 + R() * 5;
    out.push(`M${f1(x - r)} ${f1(y + 1)}Q${f1(x)} ${f1(y - r * 1.1)} ${f1(x + r)} ${f1(y + 1)}Z`);
  }
  return out.join("");
}
function strataPath(w, y0, depth, bottom, seed = 11) {
  const R = rand(seed), pts = [];
  let x = -40;
  pts.push(`M${x} ${f1(y0 + depth)}`);
  while (x < w + 40) {
    const span = 120 + R() * 140;
    pts.push(`Q${f1(x + span / 2)} ${f1(y0 + depth + (R() - 0.5) * 16)} ${f1(x + span)} ${f1(y0 + depth + (R() - 0.5) * 6)}`);
    x += span;
  }
  return `${pts.join("")}L${f1(x)} ${f1(bottom)}L-40 ${f1(bottom)}Z`;
}
function pebbles(w, y0, rzH, soilH, seed = 13) {
  const R = rand(seed), out = [], count = Math.max(8, Math.round(w / 90));
  for (let m = 0; m < count; m++) {
    const x = R() * w, low = R() > 0.55;
    const y = low ? y0 + soilH - 6 - R() * Math.min(10, soilH * 0.06) : y0 + rzH * (0.35 + R() * 0.55);
    out.push(`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(2.5 + R() * 3)}" ry="${f1(1.6 + R() * 1.6)}"/>`);
  }
  return out.join("");
}
function roundedPoly(points, r) {
  const n = points.length, out = [];
  for (let i = 0; i < n; i++) {
    const [px, py] = points[(i - 1 + n) % n], [x, y] = points[i], [nx, ny] = points[(i + 1) % n];
    const d1 = Math.hypot(x - px, y - py), d2 = Math.hypot(nx - x, ny - y), k = Math.min(r, d1 / 2, d2 / 2);
    const ax = x + (px - x) * k / d1, ay = y + (py - y) * k / d1, bx = x + (nx - x) * k / d2, by = y + (ny - y) * k / d2;
    out.push(`${i ? "L" : "M"}${f1(ax)} ${f1(ay)}Q${f1(x)} ${f1(y)} ${f1(bx)} ${f1(by)}`);
  }
  return out.join("") + "Z";
}
function wavy(x0, y0, x1, y1, amp = 2, seed = 17) {
  const R = rand(seed), steps = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 60)), out = [`M${f1(x0)} ${f1(y0)}`];
  for (let m = 1; m <= steps; m++) {
    const t = m / steps, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, tp = (m - 0.5) / steps;
    out.push(`Q${f1(x0 + (x1 - x0) * tp)} ${f1(y0 + (y1 - y0) * tp + (R() - 0.5) * amp * 2)} ${f1(x)} ${f1(y)}`);
  }
  return out.join("");
}
export {
  ARROW,
  ICONS,
  ICON_LABELS,
  LEAF_DOT,
  RATIO,
  crumbPath,
  grassPath,
  hedgePath,
  heightAt,
  iconSvg,
  pebbles,
  plantParts,
  rand,
  roundedPoly,
  stageOf,
  strataPath,
  wavy,
  widthAt
};
