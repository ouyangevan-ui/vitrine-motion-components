const rgbOf = (value) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(value ?? "").trim());
  if (!m) return [128, 128, 128];
  return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
};
const hexOf = (rgb) => "#" + rgb.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, p) => {
  const x = rgbOf(a), y = rgbOf(b);
  return hexOf(x.map((v, i) => v * p + y[i] * (1 - p)));
};
function pen(outline, ink) {
  const out = [];
  const paint = (fill, o = {}) => {
    if (outline) return o.ol === false ? null : `fill="none" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"`;
    let s = `fill="${fill}"`;
    if (o.stroke) s += ` stroke="${o.stroke}" stroke-width="${o.sw ?? 2}" stroke-linejoin="round"`;
    if (o.op !== void 0) s += ` opacity="${o.op}"`;
    return s;
  };
  const stroke = (color, width, o = {}) => outline ? o.ol === false ? null : `fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"` : `fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}`;
  const tf = (o) => o.t ? ` transform="${o.t}"` : "";
  const add = (tag, attrs, a) => {
    if (a) out.push(`<${tag} ${attrs} ${a}/>`);
  };
  return {
    rect(x, y, w, h, fill, o = {}) {
      add("rect", `x="${x}" y="${y}" width="${w}" height="${h}"${o.r ? ` rx="${o.r}"` : ""}${tf(o)}`, paint(fill, o));
    },
    poly(pts, fill, o = {}) {
      add("polygon", `points="${pts}"${tf(o)}`, paint(fill, o));
    },
    path(d, fill, o = {}) {
      add("path", `d="${d}"${tf(o)}`, paint(fill, o));
    },
    circle(cx, cy, r, fill, o = {}) {
      add("circle", `cx="${cx}" cy="${cy}" r="${r}"${tf(o)}`, paint(fill, o));
    },
    ellipse(cx, cy, rx, ry, fill, o = {}) {
      add("ellipse", `cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${tf(o)}`, paint(fill, o));
    },
    line(x1, y1, x2, y2, color, width = 2, o = {}) {
      add("line", `x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${tf(o)}`, stroke(color, width, o));
    },
    pline(pts, color, width = 2, o = {}) {
      add("polyline", `points="${pts}"${tf(o)}`, stroke(color, width, o));
    },
    curve(d, color, width = 2, o = {}) {
      add("path", `d="${d}"${tf(o)}`, stroke(color, width, o));
    },
    raw(text) {
      if (!outline) out.push(text);
    },
    open(t) {
      out.push(`<g transform="${t}">`);
    },
    close() {
      out.push("</g>");
    },
    done() {
      return out.join("");
    }
  };
}
function livingRoom(d, before, c) {
  const wall = before ? c.a1 : c.a3;
  const floor = before ? mix(c.a2, c.a1, 0.55) : mix(c.a2, c.accent, 0.78);
  d.rect(0, 0, 600, 400, wall);
  d.rect(0, 400, 600, 100, floor);
  d.rect(0, 392, 600, 8, before ? mix(c.ink, c.a2, 0.22) : c.paper);
  const frame = before ? mix(c.ink, c.a2, 0.18) : c.paper;
  if (!before) d.line(286, 80, 544, 80, c.ink, 3);
  if (!before) {
    d.rect(298, 82, 28, 236, mix(c.a5, c.paper, 0.5));
    d.rect(504, 82, 28, 236, mix(c.a5, c.paper, 0.5));
  }
  d.rect(330, 90, 170, 210, frame);
  d.rect(340, 100, 150, 190, before ? mix(c.a2, c.paper, 0.6) : c.a4);
  d.rect(410, 100, 10, 190, frame);
  d.rect(340, 190, 150, 10, frame);
  if (before) {
    const stain = mix(c.ink, wall, 0.1);
    d.path("M452 300c18-14 44-10 52 6 8 18-6 34-24 30-10 18-40 14-44-4-12-8-6-26 16-32z", stain);
    d.path("M96 262c20-10 46-2 48 18 2 16-16 22-28 18-12 12-36 6-36-10-6-12 4-22 16-26z", stain);
    d.path("M236 46c22-6 40 8 34 24-4 12-20 14-30 10-14 8-32-2-28-16 0-10 10-16 24-18z", stain);
    d.poly("60,40 180,40 168,96 156,88 146,132 134,120 124,176 112,168 104,214 90,200 72,212 58,194 40,200", c.a2);
    d.pline("360,120 385,150 372,170 420,205", c.ink, 2);
    d.line(210, 0, 210, 108, c.ink, 2);
    d.circle(210, 120, 11, c.paper, { stroke: c.ink, sw: 2 });
    const rung = mix(c.ink, wall, 0.4);
    d.line(70, 398, 122, 178, rung, 5);
    d.line(112, 398, 162, 182, rung, 5);
    for (let i = 1; i <= 5; i++) {
      const t = i / 6;
      d.line(70 + 52 * t, 398 - 220 * t, 112 + 50 * t, 398 - 216 * t, rung, 4);
    }
    const seam = mix(c.ink, floor, 0.28);
    d.line(0, 432, 600, 424, seam, 1.5);
    d.line(0, 456, 600, 467, seam, 1.5);
    d.line(0, 484, 600, 477, seam, 1.5);
    d.line(180, 400, 168, 432, seam, 1.5);
    d.line(430, 425, 446, 460, seam, 1.5);
    d.rect(476, 418, 52, 54, mix(c.paper, c.a1, 0.5), { stroke: c.ink, sw: 2 });
    d.ellipse(502, 418, 26, 6, mix(c.paper, c.a1, 0.3), { stroke: c.ink, sw: 2 });
    d.curve("M480 422 Q502 392 524 422", c.ink, 2);
    d.path("M490 424c0 10 6 12 6 22s-6 8-6 0z", c.a2);
  } else {
    d.rect(90, 120, 140, 100, c.paper, { stroke: c.ink, sw: 3 });
    d.poly("102,210 148,150 188,210", c.a5);
    d.poly("146,210 186,166 220,210", c.a6);
    d.circle(198, 142, 10, c.accent);
    d.ellipse(285, 238, 74, 58, mix(c.accent, c.paper, 0.22), { ol: false });
    d.ellipse(300, 466, 196, 26, mix(c.accent, c.paper, 0.3));
    d.rect(40, 330, 210, 110, mix(c.a6, c.paper, 0.65), { r: 20 });
    d.rect(58, 304, 84, 58, mix(c.a6, c.paper, 0.5), { r: 16 });
    d.rect(150, 304, 84, 58, mix(c.a6, c.paper, 0.5), { r: 16 });
    d.rect(52, 372, 186, 40, mix(c.a6, c.paper, 0.75), { r: 12 });
    d.rect(52, 440, 10, 16, c.ink);
    d.rect(228, 440, 10, 16, c.ink);
    d.ellipse(285, 470, 30, 7, c.ink);
    d.line(285, 470, 285, 252, c.ink, 3);
    d.poly("265,220 305,220 316,255 254,255", c.paper, { stroke: c.ink, sw: 2 });
    d.poly("424,342 468,342 460,392 432,392", mix(c.a2, c.accent, 0.6));
    for (const [cx, cy, a] of [[446, 300, 0], [426, 312, -38], [466, 312, 38], [414, 330, -62], [478, 330, 62]]) d.ellipse(cx, cy, 10, 30, c.a5, { t: `rotate(${a} ${cx} ${cy})` });
    const seam = mix(c.ink, floor, 0.16);
    d.line(0, 428, 600, 428, seam, 1.5);
    d.line(0, 456, 600, 456, seam, 1.5);
    d.line(0, 484, 600, 484, seam, 1.5);
    for (const [x, y] of [[120, 400], [340, 428], [80, 456], [470, 456], [260, 484]]) d.line(x, y, x, y + 28, seam, 1.5);
  }
}
function porch(d, before, c) {
  const wall = before ? c.a1 : c.a3;
  d.rect(0, 0, 600, 450, wall);
  const lap = mix(c.ink, wall, 0.14);
  for (let y = 24; y < 450; y += 24) d.line(0, y, 600, y, lap, 1.5);
  d.rect(0, 450, 600, 50, before ? mix(c.a2, c.ink, 0.88) : mix(c.a5, c.a1, 0.55));
  d.rect(56, 146, 118, 138, before ? mix(c.ink, c.a2, 0.2) : c.paper);
  d.rect(66, 156, 98, 118, before ? mix(c.a2, c.paper, 0.6) : c.a4);
  d.rect(218, 108, 164, 312, before ? mix(c.ink, c.a2, 0.25) : c.paper);
  d.rect(230, 120, 140, 300, before ? c.a2 : c.a6);
  d.rect(200, 420, 200, 30, before ? mix(c.a1, c.ink, 0.85) : mix(c.paper, c.a1, 0.5));
  if (before) {
    const peel = mix(c.paper, wall, 0.12);
    d.poly("84,40 140,32 150,70 120,90 96,76", peel, { stroke: c.a2, sw: 1.5 });
    d.poly("440,300 500,292 512,330 470,352 446,336", peel, { stroke: c.a2, sw: 1.5 });
    d.poly("470,60 540,52 548,96 500,108", peel, { stroke: c.a2, sw: 1.5 });
    d.line(250, 170, 300, 210, mix(c.ink, c.a2, 0.35), 2);
    d.line(320, 300, 356, 330, mix(c.ink, c.a2, 0.35), 2);
    d.rect(344, 262, 8, 30, c.ink, { t: "rotate(15 348 277)" });
    d.pline("230,428 262,436 250,444 290,448", c.ink, 2);
    d.poly("376,420 400,420 400,440 386,432", mix(c.a2, c.ink, 0.88));
    d.line(410, 170, 430, 156, c.ink, 3);
    d.circle(434, 166, 9, c.paper, { stroke: c.ink, sw: 2 });
    const weed = mix(c.a5, c.ink, 0.7);
    for (const x of [150, 420, 548]) d.pline(`${x},452 ${x + 6},430 ${x + 10},450 ${x + 18},424 ${x + 22},452 ${x + 30},434 ${x + 34},452`, weed, 2.5);
    const slat = mix(c.ink, c.a2, 0.5);
    for (const [y, a] of [[176, 0], [196, 8], [216, -6], [236, 0], [256, 12]]) d.line(72, y, 158, y, slat, 2, { t: `rotate(${a} 115 ${y})` });
  } else {
    const panel = mix(c.paper, c.a6, 0.08);
    d.rect(246, 140, 48, 110, panel, { r: 3 });
    d.rect(306, 140, 48, 110, panel, { r: 3 });
    d.rect(246, 270, 48, 116, panel, { r: 3 });
    d.rect(306, 270, 48, 116, panel, { r: 3 });
    d.circle(352, 266, 7, c.accent);
    d.rect(230, 396, 140, 24, mix(c.accent, c.paper, 0.6));
    d.rect(250, 418, 100, 8, mix(c.accent, c.paper, 0.4), { r: 3 });
    d.ellipse(424, 176, 34, 34, mix(c.accent, c.paper, 0.2), { ol: false });
    d.line(406, 150, 424, 150, c.ink, 3);
    d.poly("412,154 436,154 432,196 416,196", c.paper, { stroke: c.ink, sw: 2 });
    for (const x0 of [140, 392]) {
      d.rect(x0, 384, 66, 36, mix(c.a2, c.accent, 0.75), { r: 4 });
      d.circle(x0 + 16, 376, 18, c.a5);
      d.circle(x0 + 36, 366, 21, mix(c.a5, c.a6, 0.7));
      d.circle(x0 + 54, 378, 16, c.a5);
    }
    d.rect(56, 286, 118, 22, mix(c.a2, c.accent, 0.7), { r: 3 });
    for (const x of [82, 114, 146]) {
      d.line(x, 286, x, 266, c.a5, 3);
      d.circle(x, 262, 8, c.accent);
    }
    d.line(116, 156, 116, 274, c.paper, 6);
    d.line(66, 214, 164, 214, c.paper, 6);
  }
}
function frontBed(d, before, c) {
  d.rect(0, 0, 600, 220, before ? mix(c.a4, c.a1, 0.6) : c.a4);
  if (!before) d.circle(500, 70, 34, mix(c.paper, c.accent, 0.82));
  const picket = before ? c.a2 : c.a3;
  const rail = before ? mix(c.a2, c.ink, 0.8) : mix(c.a3, c.ink, 0.86);
  d.rect(0, 236, 600, 12, rail);
  d.rect(0, 296, 600, 12, rail);
  const lift = [0, 12, -4, 20, 0, 8, 0, 16, -6, 0, 10, 4, 18, 0];
  for (let i = 0; i < 14; i++) {
    const x = 6 + i * 42;
    if (before && (i === 4 || i === 9)) continue;
    const top = 200 + (before ? lift[i] : 0);
    const o = before && i === 6 ? { t: `rotate(8 ${x + 17} 330)` } : {};
    d.poly(`${x},${top + 12} ${x + 17},${top} ${x + 34},${top + 12} ${x + 34},330 ${x},330`, picket, o);
  }
  d.rect(0, 330, 600, 90, before ? mix(c.a2, c.ink, 0.85) : mix(c.a2, c.accent, 0.8));
  d.rect(0, 420, 600, 80, before ? mix(c.a5, c.a1, 0.6) : c.a5);
  if (before) {
    const clod = mix(c.a2, c.ink, 0.7);
    for (const [x, y, r] of [[60, 360, 10], [150, 384, 8], [260, 350, 12], [340, 396, 9], [430, 366, 11], [530, 390, 8]]) d.ellipse(x, y, r * 1.4, r, clod);
    const weed = mix(c.a5, c.ink, 0.7);
    for (const x of [30, 190, 300, 400, 500]) d.pline(`${x},352 ${x + 8},322 ${x + 12},350 ${x + 22},314 ${x + 26},352 ${x + 34},330 ${x + 38},352`, weed, 2.5);
    const bald = mix(c.a2, c.a1, 0.6);
    d.path("M70 440c30-8 70-2 80 10 8 14-30 22-60 18-30-2-44-20-20-28z", bald);
    d.path("M330 460c40-10 90-2 96 12 4 14-44 18-74 14-30-4-44-18-22-26z", bald);
    d.poly("470,470 520,470 528,436 462,436", mix(c.a1, c.ink, 0.8), { t: "rotate(-14 495 453)" });
    d.ellipse(495, 437, 34, 6, mix(c.a1, c.ink, 0.7), { t: "rotate(-14 495 453)" });
  } else {
    d.rect(40, 342, 380, 62, mix(c.a2, c.accent, 0.8), { r: 4 });
    for (const y of [356, 372, 388]) d.line(40, y, 420, y, mix(c.ink, c.a2, 0.3), 1.5);
    for (const [x, r, k] of [[70, 20, 0], [108, 26, 1], [150, 18, 0], [190, 28, 1], [236, 22, 0], [276, 26, 1], [318, 18, 0], [360, 24, 1], [396, 18, 0]]) d.circle(x, 338 - r * 0.4, r, k ? c.a6 : c.a5);
    for (const x of [128, 254, 340]) {
      d.line(x, 330, x, 268, c.a6, 3);
      d.circle(x, 262, 11, c.accent);
    }
    for (const [x, y] of [[96, 486], [176, 470], [260, 458], [346, 450], [432, 444]]) d.ellipse(x, y, 30, 9, mix(c.paper, c.a1, 0.5));
    d.rect(498, 250, 14, 110, mix(c.a2, c.ink, 0.7));
    d.circle(505, 232, 42, c.a5);
    d.circle(478, 262, 30, c.a6);
    d.circle(534, 262, 32, mix(c.a5, c.a6, 0.6));
  }
}
function backPath(d, before, c) {
  d.rect(0, 0, 600, 200, before ? mix(c.a4, c.a1, 0.6) : c.a4);
  d.path("M0 200c80-26 160-30 240-12 90 20 180 6 260-14 40-10 70-8 100-2V200z", before ? mix(c.a6, c.a1, 0.6) : c.a6);
  d.rect(0, 200, 600, 300, before ? mix(c.a5, c.a1, 0.5) : c.a5);
  const benchCol = mix(c.a2, c.ink, 0.75);
  if (before) {
    const grass = mix(c.a5, c.ink, 0.75);
    for (const [y, a] of [[240, 0], [290, 12], [340, -8], [400, 6], [450, -4]]) d.curve(`M0 ${y} q30 -${14 + a} 60 0 t60 ${a} t60 -6 t60 8 t60 -10 t60 4 t60 -8 t60 10 t60 -4 t60 6`, grass, 2);
    d.path("M120 400c40-30 120-36 170-14 30 14 20 46-30 56-60 12-150 8-160-14-6-12 6-20 20-28z", c.a2);
    d.ellipse(220, 420, 60, 14, mix(c.a4, c.ink, 0.9));
    d.line(452, 268, 452, 298, benchCol, 5);
    d.line(552, 268, 552, 298, benchCol, 5);
    d.rect(440, 256, 124, 10, benchCol);
    d.rect(440, 236, 124, 10, benchCol, { t: "rotate(12 440 241)" });
  } else {
    const stripe = mix(c.a5, c.ink, 0.88);
    for (let i = -2; i < 8; i += 2) d.poly(`${i * 90},500 ${i * 90 + 90},500 ${i * 90 + 300},200 ${i * 90 + 210},200`, stripe);
    d.path("M0 500C80 430 160 400 230 360S330 260 380 210L420 210C380 270 330 340 270 390S150 470 150 500z", mix(c.paper, c.a1, 0.5));
    const pebble = mix(c.a1, c.ink, 0.8);
    for (const [x, y] of [[60, 476], [100, 450], [150, 430], [196, 400], [240, 376], [280, 330], [320, 292], [356, 252], [390, 224], [120, 470], [230, 396], [300, 320]]) d.circle(x, y, 2.5, pebble);
    d.line(452, 268, 452, 298, benchCol, 5);
    d.line(552, 268, 552, 298, benchCol, 5);
    d.rect(440, 256, 124, 10, benchCol);
    d.rect(440, 236, 124, 10, benchCol);
    for (const x of [430, 574]) {
      d.rect(x - 16, 280, 32, 26, mix(c.a2, c.accent, 0.7), { r: 3 });
      d.circle(x, 266, 20, c.a6);
    }
    d.curve("M0 40Q300 130 600 40", c.ink, 1.5);
    for (let i = 1; i <= 7; i++) {
      const t = i / 8, x = 600 * t, y = 40 + 2 * (1 - t) * t * 90;
      d.circle(x, y + 7, 6, mix(c.accent, c.paper, 0.7));
    }
  }
}
function tiles(d, before, c) {
  d.rect(0, 0, 600, 500, before ? mix(c.ink, c.a1, 0.45) : c.paper);
  for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) {
    if (before && r === 2 && k === 4) {
      d.rect(k * 100 + 2, r * 100 + 2, 96, 96, mix(c.ink, c.a1, 0.3));
      d.line(k * 100 + 6, r * 100 + 8, k * 100 + 94, r * 100 + 8, mix(c.ink, c.a1, 0.6), 3);
      continue;
    }
    const tile = before ? c.a1 : (r + k) % 2 ? mix(c.a3, c.paper, 0.7) : c.a3;
    d.rect(k * 100 + 2, r * 100 + 2, 96, 96, tile, { r: 2 });
  }
  if (before) {
    const stain = mix(c.ink, c.a1, 0.14);
    for (const [x, y, s] of [[60, 60, 1], [250, 140, 1.3], [130, 330, 0.9], [360, 380, 1.2], [520, 90, 0.8], [480, 440, 1]]) d.path(`M${x} ${y}c${18 * s} ${-10 * s} ${38 * s} ${-2 * s} ${36 * s} ${12 * s}s${-14 * s} ${22 * s} ${-30 * s} ${16 * s}s${-22 * s} ${-18 * s} ${-6 * s} ${-28 * s}z`, stain);
    d.pline("110,210 132,236 124,252 160,284", c.ink, 2);
    d.pline("320,20 336,44 330,60 352,92", c.ink, 2);
    d.path("M286 220c4 30 2 70 6 110 2 20-8 22-10 0-4-40-2-80 4-110z", mix(c.ink, c.a1, 0.22));
  } else {
    for (const [x, y] of [[200, 100], [400, 300], [100, 400], [500, 200]]) d.path(`M${x} ${y - 12}L${x + 3} ${y - 3}L${x + 12} ${y}L${x + 3} ${y + 3}L${x} ${y + 12}L${x - 3} ${y + 3}L${x - 12} ${y}L${x - 3} ${y - 3}z`, c.paper, { stroke: mix(c.paper, c.a3, 0.5), sw: 1 });
  }
}
function floorboards(d, before, c) {
  d.rect(0, 0, 600, 500, before ? mix(c.ink, c.a2, 0.4) : mix(c.ink, c.a3, 0.16));
  const rowH = 500 / 6, offsets = [0, 140, 60, 210, 100, 30];
  const gaps = before ? [3, 6, 2, 5, 3, 7] : [2, 2, 2, 2, 2, 2];
  for (let r = 0; r < 6; r++) {
    const y = r * rowH, g = gaps[r];
    let x = -offsets[r], n = 0;
    while (x < 600) {
      const w = 260 + (r * 3 + n) % 3 * 40;
      const board = before ? (r + n) % 2 ? c.a2 : c.a1 : (r + n) % 2 ? mix(c.a3, c.accent, 0.82) : c.a3;
      d.rect(x + g / 2, y + g / 2, w - g, rowH - g, board);
      if (!before) {
        const grain = mix(c.ink, board, 0.08);
        d.curve(`M${x + 20} ${y + rowH * 0.42}q${w * 0.3} -10 ${w * 0.6} 0`, grain, 1.5);
        d.curve(`M${x + 40} ${y + rowH * 0.66}q${w * 0.25} 8 ${w * 0.5} 0`, grain, 1.5);
      } else {
        d.circle(x + 10, y + rowH / 2, 2.5, c.ink);
        d.circle(x + w - 10, y + rowH / 2, 2.5, c.ink);
      }
      x += w;
      n++;
    }
  }
  if (before) {
    const scratch = mix(c.ink, c.a1, 0.2);
    for (const [x, y, dx, dy] of [[60, 40, 40, 8], [200, 70, 30, -6], [330, 30, 50, 10], [480, 120, 36, 6], [90, 190, 44, -8], [260, 230, 30, 4], [400, 200, 48, 9], [530, 260, 30, -5], [120, 330, 40, 6], [300, 360, 34, -7], [460, 400, 46, 8], [200, 450, 30, 5]]) d.line(x, y, x + dx, y + dy, scratch, 1.5);
    const ring = mix(c.a2, c.ink, 0.85);
    d.circle(170, 290, 30, "none", { stroke: ring, sw: 3 });
    d.circle(420, 140, 24, "none", { stroke: ring, sw: 3 });
  } else {
    d.raw(`<polygon points="120,0 260,0 60,500 -80,500" fill="${c.paper}" opacity=".25"/>`);
    d.rect(430, 380, 170, 120, mix(c.accent, c.paper, 0.5));
    d.rect(446, 396, 154, 104, "none", { stroke: mix(c.paper, c.accent, 0.6), sw: 2 });
    for (let x = 436; x <= 594; x += 9) d.line(x, 380, x, 368, mix(c.accent, c.paper, 0.5), 2);
  }
}
const SCENES = { home: [livingRoom, porch], garden: [frontBed, backPath], surface: [tiles, floorboards] };
function drawArt(scene, index, phase, outline, colours) {
  const draw = (SCENES[scene] || SCENES.home)[index % 2];
  const shift = index >= 2;
  const c = { ...colours };
  if (shift) for (const key of ["a1", "a2", "a3", "a4", "a5"]) c[key] = mix(c.a6, c[key], 0.16);
  const d = pen(outline, c.ink);
  if (outline) d.raw("");
  if (shift) d.open("matrix(-1 0 0 1 600 0)");
  draw(d, phase === "before", c);
  if (shift) d.close();
  const body = d.done();
  const ground = outline ? `<rect width="600" height="500" fill="${c.paper}"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 500" width="600" height="500" preserveAspectRatio="xMidYMid slice">${ground}${body}</svg>`;
}
const artUrl = (svg) => "data:image/svg+xml," + encodeURIComponent(svg);
export {
  artUrl,
  drawArt,
  mix
};
