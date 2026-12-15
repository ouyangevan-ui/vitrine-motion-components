const f = (n) => Number(n.toFixed(2));
const RAD = Math.PI / 180;
const S = 1.08;
const BASE = 114;
const SH_X = 4, SH_Y = -1.6;
let seq = 0;
const P = (cls, d, extra = "") => `<path class="${cls}" d="${d}"${extra}/>`;
const C = (cls, cx, cy, r) => `<circle class="${cls}" cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/>`;
const E = (cls, cx, cy, rx, ry, extra = "") => `<ellipse class="${cls}" cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}"${extra}/>`;
const H = (d) => `<path class="h" d="${d}"/>`;
const c = (n) => `c${n}`, k = (n) => `k${n}`;
const mk = (g) => [1, 2, 4].includes(g) ? "c5" : k(g);
const sinc = (a, th, kk) => {
  const p = (a - kk * th) * RAD;
  return [Math.sin(p), Math.cos(p)];
};
function xfOf(d, th) {
  switch (d.t) {
    case "m": {
      const [s, co] = sinc(d.a, th, d.k);
      return co > 0.02 ? `translate(${f(d.x + d.r * s)} 0) scale(${f(co)} 1)` : "scale(0 1)";
    }
    case "hf":
    case "hd":
    case "hb": {
      const [s, co] = sinc(d.a, th, d.k);
      const front = d.t !== "hb";
      if (front ? co <= 0 : co > 0) return "scale(0 1)";
      const sx = front ? Math.sign(s || 1) * Math.max(Math.abs(s), 0.18) : s;
      return `translate(${f(d.x + (d.r + d.w / 2) * s)} 0) scale(${f(sx)} 1)`;
    }
    case "g":
      return `rotate(${f(d.k * th)} ${f(d.x)} ${f(d.y)})`;
    case "s":
      return `rotate(${f(d.amp * Math.sin(th * RAD))} ${f(d.x)} ${f(d.y)})`;
    default:
      return "";
  }
}
function waveOf(d, th) {
  let out = `M${f(d.x - d.r)} ${f(d.y0)}H${f(d.x + d.r)}`;
  for (let i = 0; i <= 24; i++) {
    const phi = 90 - i * 7.5;
    const y = d.yb + d.amp * Math.sin((d.n * (phi + d.k * th) + d.ph) * RAD);
    out += `L${f(d.x + d.r * Math.sin(phi * RAD))} ${f(y)}`;
  }
  return out + "Z";
}
const attrsOf = (d) => Object.entries(d).filter(([key]) => key !== "body" && key !== "cls").map(([key, v]) => ` data-${key}="${v}"`).join("");
const shadeOf = (d, th) => f(Math.min(1, Math.max(0, (sinc(d.a, th, d.k)[1] - 0.12) / 0.35)));
function dyn(d, th) {
  if (d.t === "w") return `<path class="${d.cls}"${attrsOf(d)} d="${waveOf(d, th)}"/>`;
  if (d.t === "hd") return `<g${attrsOf(d)} transform="${xfOf(d, th)}" opacity="${shadeOf(d, th)}">${d.body}</g>`;
  return `<g${attrsOf(d)} transform="${xfOf(d, th)}">${d.body}</g>`;
}
function bezProfile(cx, p0, p1, p2, p3) {
  const pts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20, u = 1 - t;
    const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
    const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
    pts.push([y, x - cx]);
  }
  pts.sort((a, b) => a[0] - b[0]);
  return (y) => {
    if (y <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (y <= pts[i][0]) {
      const [y0, r0] = pts[i - 1], [y1, r1] = pts[i];
      return r0 + (r1 - r0) * (y - y0) / (y1 - y0 || 1);
    }
    return pts[pts.length - 1][1];
  };
}
const lin = (y0, r0, y1, r1) => (y) => r0 + (r1 - r0) * (Math.min(Math.max(y, y0), y1) - y0) / (y1 - y0);
const flat = (r) => () => r;
function sidePart({ cx = 50, sil, prof, top, bot, fill, under = "", over = "", marks = [], waves = [], handle = null, kk = 1, hi = null }) {
  const id = `sa${++seq}`;
  const list = [];
  for (const m of marks) list.push({ t: "m", a: m.a, x: cx, r: f(prof(m.y)), k: m.k ?? kk, body: m.body });
  for (const w of waves) list.push({ t: "w", cls: w.cls, x: cx, r: f(w.r ?? prof(w.yb)), y0: w.y0, yb: w.yb, amp: w.amp, n: w.n, ph: w.ph ?? 0, k: kk });
  let dk = "";
  {
    const ys = [];
    for (let i = 0; i <= 8; i++) ys.push(top + (bot - top) * i / 8);
    dk = `M${ys.map((y) => `${f(cx + prof(y) + 1)} ${f(y)}`).join("L")}L${[...ys].reverse().map((y) => `${f(cx + prof(y) * 0.8)} ${f(y)}`).join("L")}Z`;
  }
  let hl = hi;
  if (hl === null) {
    const ys = [];
    for (let i = 0; i <= 6; i++) ys.push(top + (bot - top) * (0.18 + 0.44 * i / 6));
    hl = `M${ys.map((y) => `${f(cx - prof(y) * 0.72)} ${f(y)}`).join("L")}`;
  }
  const h = handle ? { a: 90, x: cx, r: f(prof((handle.y0 + handle.y1) / 2)), w: handle.w, k: kk, body: handle.body } : null;
  return {
    sh: P("sh", sil),
    clip: `<clipPath id="${id}"><path d="${sil}"/></clipPath>`,
    list,
    h,
    id,
    fill,
    under,
    over,
    dk,
    hl,
    sil
  };
}
function renderSide(part, th) {
  const marks = part.list.map((d) => dyn(d, th)).join("");
  const hc = part.hcls || [part.fill, part.fill];
  const back = part.h ? dyn({ t: "hb", ...part.h, body: part.h.body.replace('class="X"', `class="${hc[1]}"`) }, th) : "";
  const front = part.h ? dyn({ t: "hf", ...part.h, body: part.h.body.replace('class="X"', `class="${hc[0]}"`) }, th) + dyn({ t: "hd", ...part.h, body: part.h.body.replace('class="X"', `class="${hc[1]}"`) }, th) : "";
  return back + P(part.fill, part.sil) + `<g clip-path="url(#${part.id})">${part.under}${marks}${P("dk", part.dk)}</g>` + part.over + (part.hl ? H(part.hl) : "") + front;
}
function handlePath(y0, y1, w, t, rr) {
  const l = -w / 2 - 1.5, r = w / 2;
  const outer = `M${f(l)} ${f(y0)}H${f(r - rr)}A${rr} ${rr} 0 0 1 ${f(r)} ${f(y0 + rr)}V${f(y1 - rr)}A${rr} ${rr} 0 0 1 ${f(r - rr)} ${f(y1)}H${f(l)}Z`;
  const ir = rr - t;
  const inner = `M${f(l)} ${f(y0 + t)}H${f(r - rr)}A${f(ir)} ${f(ir)} 0 0 1 ${f(r - t)} ${f(y0 + rr)}V${f(y1 - rr)}A${f(ir)} ${f(ir)} 0 0 1 ${f(r - rr)} ${f(y1 - t)}H${f(l)}Z`;
  return `<path class="X" fill-rule="evenodd" d="${outer}${inner}"/>`;
}
const dot = (y, r, cls) => `<circle class="${cls}" cx="0" cy="${f(y)}" r="${f(r)}"/>`;
const blob = (y, rx, ry, cls) => `<ellipse class="${cls}" cx="0" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"/>`;
const drip = (y, len, w, cls) => `<rect class="${cls}" x="${f(-w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(len)}" rx="${f(w / 2)}"/>`;
const stamp = (y, s = 1) => `<circle class="st" cx="0" cy="${f(y)}" r="${f(2.5 * s)}"/><circle class="cb" cx="0" cy="${f(y)}" r="${f(1.1 * s)}"/>`;
function piece(parts, top) {
  return { parts, top };
}
const cupSil = (cx, R, top, bot, rr) => `M${f(cx - R)} ${f(top)}H${f(cx + R)}V${f(bot - rr)}a${rr} ${rr} 0 0 1-${rr} ${rr}H${f(cx - R + rr)}a${rr} ${rr} 0 0 1-${rr}-${rr}Z`;
function mug(g, { cx = 50, R = 20, top = 42, bot = 83, hw = 13, s = 1 } = {}) {
  const at = (fr) => top + fr * (bot - top);
  const m = mk(g), hy0 = at(8 / 41), hy1 = at(32 / 41);
  const part = sidePart({
    cx,
    prof: flat(R),
    top,
    bot,
    fill: c(g),
    sil: cupSil(cx, R, top, bot, f(5 * s)),
    under: `<rect class="cb" x="${f(cx - R)}" y="${f(top)}" width="${f(2 * R)}" height="${f(4.5 * s)}"/>`,
    marks: [
      ...[[25, 9], [120, 5], [205, 12], [300, 7]].map(([a, len]) => ({ a, y: top + 3 * s, body: drip(top + 3 * s, len * s, 3 * s, "cb") })),
      ...[[70, 0.54], [160, 0.68], [250, 0.49], [340, 0.66], [10, 0.78], [215, 0.8]].map(([a, fr]) => ({ a, y: at(fr), body: dot(at(fr), 1.4 * s, m) })),
      { a: 180, y: bot - 5.5 * s, body: stamp(bot - 5.5 * s, s) }
    ],
    handle: { y0: hy0, y1: hy1, w: hw, body: handlePath(hy0, hy1, hw, 4.5 * s, Math.min(8 * s, hw - 1)) },
    hi: s === 1 ? null : ""
  });
  part.hcls = [c(g), k(g)];
  return part;
}
function tumbler(g) {
  const cx = 50, R = 20, top = 52, bot = 83, yb = 66, amp = 2.2, n = 5;
  const edge = (a) => yb + amp * Math.sin(n * a * RAD) - 1;
  const part = sidePart({
    cx,
    prof: flat(R),
    top,
    bot,
    fill: "cb",
    sil: cupSil(cx, R, top, bot, 5),
    waves: [{ cls: c(g), y0: top, yb, amp, n }],
    marks: [
      ...[[30, 5], [105, 7], [190, 4], [260, 8], [330, 6]].map(([a, len]) => ({ a, y: edge(a), body: drip(edge(a), len, 3.2, c(g)) })),
      ...[0, 60, 120, 180, 240, 300].map((a) => ({ a: a + 25, y: 58, body: dot(57.5 + (a % 120 ? 0 : 1.5), 1, k(g)) })),
      { a: 180, y: 78, body: stamp(78) }
    ],
    hi: "M36 56v8"
  });
  return part;
}
const CUP_SIL = "M22 50H78C78 66 70 78 60 78H40C30 78 22 66 22 50Z";
function cup(g) {
  const prof = bezProfile(50, [78, 50], [78, 66], [70, 78], [60, 78]);
  const foot = sidePart({ cx: 50, prof: flat(10), top: 76, bot: 83, fill: "cb", sil: "M40 76h20v7H40Z", hi: "" });
  const body = sidePart({
    cx: 50,
    prof,
    top: 50,
    bot: 78,
    fill: c(g),
    sil: CUP_SIL,
    over: E(k(g), 50, 50, 28, 5),
    marks: [
      ...[15, 55, 95, 135, 175, 215, 255, 295, 335].map((a, i) => {
        const y = [57, 63, 69][i % 3];
        return { a, y, body: dot(y, 1.1, mk(g)) };
      }),
      { a: 180, y: 73, body: stamp(73) }
    ],
    handle: { y0: 53, y1: 66, w: 10, body: handlePath(53, 66, 10, 3.6, 6) },
    hi: "M28 57Q30 67 38 72"
  });
  body.hcls = [c(g), k(g)];
  return [foot, body];
}
function sideBowl(g) {
  const prof = lin(46, 30, 78, 18);
  const foot = sidePart({ cx: 50, prof: flat(12), top: 77, bot: 83, fill: "cb", sil: "M38 77h24v6H38Z", hi: "" });
  const body = sidePart({
    cx: 50,
    prof,
    top: 46,
    bot: 78,
    fill: c(g),
    sil: "M20 46H80L68 78H32Z",
    waves: [{ cls: "cb", y0: 46, yb: 49.4, amp: 1.1, n: 7, r: 30 }],
    marks: [
      ...[20, 65, 110, 155, 200, 245, 290, 335].map((a, i) => {
        const y = [56, 63, 69][i % 3];
        return { a, y, body: blob(y, 2.6, 1.7, mk(g)) };
      }),
      { a: 180, y: 73.5, body: stamp(73.5) }
    ],
    hi: "M27 55L32 70"
  });
  return [foot, body];
}
function topPlate({ r, cy, full = "", inner, ir, speck = "", n = 0, ring = "", ticks = "", nt = 0, cx = 50 }) {
  let specks = "";
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996, rr = Math.sqrt((i + 0.5) / n) * ir * 0.82;
    specks += C(speck, cx + rr * Math.cos(a), cy + rr * Math.sin(a), 1.25);
  }
  for (let i = 0; i < nt; i++) {
    const a = i / nt * Math.PI * 2, rr = (ir + r) / 2;
    specks += E(ticks, cx + rr * Math.cos(a), cy + rr * Math.sin(a), 1.6, 1, ` transform="rotate(${f(a * 180 / Math.PI)} ${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))})"`);
  }
  const grp = { t: "g", x: f(cx), y: f(cy), k: 0.5, body: specks };
  return {
    flatPart: true,
    sh: C("sh", cx, cy + 2.6, r),
    clip: "",
    render: (th) => C("kb", cx, cy + 2.6, r) + C("cb", cx, cy, r) + (full ? C(full, cx, cy, r) : "") + C(inner, cx, cy, ir) + (ring ? C(ring, cx, cy, ir - 1.6) : "") + dyn(grp, th) + H(`M${f(cx - r * 0.8)} ${f(cy - r * 0.22)}A${f(r * 0.82)} ${f(r * 0.82)} 0 0 1 ${f(cx - r * 0.26)} ${f(cy - r * 0.78)}`)
  };
}
function platter(g) {
  const id = `sa${++seq}`, sy = 8.8 / 25;
  let marks = "";
  for (let i = 0; i < 10; i++) {
    const a = i * 36 * RAD, rr = i % 2 ? 17 : 11;
    marks += C(i % 2 ? "c5" : k(g), rr * Math.cos(a), rr * Math.sin(a), i % 2 ? 1.6 : 2.2);
  }
  marks += P("c5", "M-4 -1.2Q0 -3.4 4 -1.2Q0 1 -4 -1.2Z");
  const grp = { t: "g", x: 0, y: 0, k: 0.5, body: marks };
  return {
    flatPart: true,
    sh: E("sh", 50, 71, 30, 12),
    clip: `<clipPath id="${id}"><ellipse cx="50" cy="68.5" rx="25" ry="8.8"/></clipPath>`,
    render: (th) => E("kb", 50, 71, 30, 12) + E("cb", 50, 68.5, 30, 12) + E(c(g), 50, 68.5, 25, 8.8) + `<g clip-path="url(#${id})"><g transform="translate(50 68.5) scale(1 ${f(sy)})">${dyn(grp, th)}</g></g>` + H("M30 66Q36 61 46 60")
  };
}
const VASE_SIL = "M35 68a15 15 0 1 0 30 0a15 15 0 1 0-30 0ZM46 44h8v14h-8ZM43.5 41h13v4h-13Z";
function budVase(g, stem = true) {
  const prof = (y) => y < 54 ? y < 45 ? 6.5 : 4 : Math.sqrt(Math.max(0, 225 - (y - 68) ** 2));
  const body = sidePart({
    cx: 50,
    prof,
    top: 41,
    bot: 83,
    fill: c(g),
    sil: VASE_SIL,
    marks: [
      ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => ({ a: a + 20, y: 68, body: blob(68, 1.3, 11, k(g)) })),
      { a: 180, y: 79, body: stamp(79) }
    ],
    hi: "M40 64A11 11 0 0 1 45 57.5"
  });
  if (!stem) return [body];
  const sway = { t: "s", x: 50, y: 42, amp: 5, body: P("s3", "M50 42C50 33 47 27 49 17") + E("c3", 44, 30, 5.2, 2.2, ' transform="rotate(-35 44 30)"') + E("c3", 54.5, 24, 5, 2.1, ' transform="rotate(32 54.5 24)"') };
  return [{ flatPart: true, sh: "", clip: "", render: (th) => dyn(sway, th) }, body];
}
const BOTTLE = "M40 83C34 83 33 74 33 66C33 54 42 50 45 44V25H55V44C58 50 67 54 67 66C67 74 66 83 60 83Z";
function bottle(g) {
  const prof = (y) => y < 44 ? 5 : y < 54 ? 5 + (y - 44) / 10 * 10 : 17 - Math.max(0, y - 74) * 0.35;
  const lip = sidePart({ cx: 50, prof: flat(7), top: 21, bot: 25, fill: c(g), sil: "M43 21h14v4H43Z", hi: "" });
  const body = sidePart({
    cx: 50,
    prof,
    top: 25,
    bot: 83,
    fill: c(g),
    sil: BOTTLE,
    marks: [
      ...[[-25, 14], [10, 22], [45, 9], [150, 12], [230, 18], [300, 7]].map(([a, len]) => ({ a, y: 30, body: drip(25, len, 3, "c5") })),
      ...[[20, 64], [95, 70], [170, 66], [245, 71], [320, 65]].map(([a, y]) => ({ a, y, body: dot(y, 1.3, "c5") })),
      { a: 180, y: 79, body: stamp(79) }
    ],
    hi: "M38.5 62Q38.5 72 42 78"
  });
  return [lip, body];
}
const bowlPath = (cx, top, w, h) => {
  const l = cx - w / 2, r = cx + w / 2;
  return `M${f(l)} ${f(top)}H${f(r)}C${f(r)} ${f(top + h * 0.75)} ${f(cx + w * 0.28)} ${f(top + h)} ${f(cx + w * 0.18)} ${f(top + h)}H${f(cx - w * 0.18)}C${f(cx - w * 0.28)} ${f(top + h)} ${f(l)} ${f(top + h * 0.75)} ${f(l)} ${f(top)}Z`;
};
function stack(a, b, s) {
  const bowls = [[44, 32, 15, s, 0.6], [54, 44, 17, b, -0.8], [64, 56, 19, a, 1]];
  return bowls.map(([top, w, h, g, kk], j) => {
    const prof = bezProfile(50, [50 + w / 2, top], [50 + w / 2, top + h * 0.75], [50 + w * 0.28, top + h], [50 + w * 0.18, top + h]);
    const marks = [0, 72, 144, 216, 288].map((al, i) => {
      const y = top + h * (i % 2 ? 0.42 : 0.6);
      return { a: al + j * 23, y, body: dot(y, 1.3, mk(g)) };
    });
    if (j === 2) marks.push({ a: 180, y: top + h * 0.82, body: stamp(top + h * 0.82) });
    return sidePart({ cx: 50, prof, top, bot: top + h, fill: c(g), sil: bowlPath(50, top, w, h), kk, marks, hi: `M${f(50 - w / 2 + 4)} ${f(top + 1.6)}H${f(50 + w / 2 - 4)}` });
  });
}
function tableForTwo() {
  const plate = topPlate({ r: 19, cy: 61.4, inner: "ko", ir: 13, speck: "c2", n: 7 });
  const bowl = sidePart({
    cx: 27,
    prof: lin(66, 14, 80, 9),
    top: 66,
    bot: 80,
    fill: "c2",
    sil: "M13 66H41L36 80H18Z",
    under: '<rect class="cb" x="13" y="66" width="28" height="2.5"/>',
    marks: [30, 120, 210, 300].map((a) => ({ a, y: 73, body: dot(73, 1.1, "c5") }))
  });
  const bfoot = sidePart({ cx: 27, prof: flat(5), top: 79, bot: 83, fill: "cb", sil: "M22 79h10v4H22Z", hi: "" });
  const m = mug(1, { cx: 70, R: 8, top: 61, bot: 83, hw: 6, s: 0.45 });
  return [plate, bfoot, bowl, m];
}
function jar(g) {
  const body = sidePart({
    cx: 50,
    prof: flat(19),
    top: 50,
    bot: 83,
    fill: c(g),
    sil: cupSil(50, 19, 50, 83, 5),
    marks: [...[0, 60, 120, 180, 240, 300].map((a, i) => ({ a: a + 15, y: i % 2 ? 62 : 70, body: dot(i % 2 ? 62 : 70, 1.5, mk(g)) })), { a: 180, y: 78, body: stamp(78) }]
  });
  const lid = sidePart({
    cx: 50,
    prof: flat(22),
    top: 44,
    bot: 50,
    fill: c(g),
    sil: "M28 44h44v6H28Z",
    hi: "",
    marks: [0, 72, 144, 216, 288].map((a) => ({ a, y: 47, body: dot(47, 1.1, mk(g)) }))
  });
  const knob = sidePart({
    cx: 50,
    prof: flat(5),
    top: 38,
    bot: 44,
    fill: k(g),
    sil: "M45 38h10v6H45Z",
    hi: "",
    marks: [0, 120, 240].map((a) => ({ a, y: 41, body: drip(38.6, 4.8, 1.4, "c5") }))
  });
  return [body, lid, knob];
}
const DEFAULT_ART = [
  () => piece([mug(1)], 42),
  () => piece([tumbler(3)], 52),
  () => piece(cup(4), 45),
  () => piece(sideBowl(2), 46),
  () => piece([topPlate({ r: 26, cy: 54.4, inner: "ko", ir: 19, speck: "c4", n: 9 })], 28.4),
  () => piece(stack(1, 5, 2), 44),
  () => piece([topPlate({ r: 28, cy: 52.4, inner: "ko", ir: 20, speck: "c1", n: 12 })], 24.4),
  () => piece([topPlate({ r: 22, cy: 58.4, full: "c3", inner: "k3", ir: 14, ring: "c3", ticks: "k3", nt: 10 })], 36.4),
  () => piece([platter(4)], 56.5),
  () => piece(budVase(6), 15),
  () => piece(bottle(1), 21),
  () => piece(tableForTwo(), 42.4)
];
const byCat = (n, g) => {
  const next = (x) => x % 6 + 1;
  switch (n) {
    case 0:
      return piece([mug(g)], 42);
    case 1:
      return piece(sideBowl(g), 46);
    case 2:
      return piece([topPlate({ r: 26, cy: 54.4, full: c(g), inner: k(g), ir: 17, ring: c(g), speck: mk(g), n: 8 })], 28.4);
    case 3:
      return piece(budVase(g, false), 41);
    case 4:
      return piece(stack(g, next(g), next(next(g))), 44);
    default:
      return piece(jar(g), 38);
  }
};
function artOf(index, cat) {
  return index < DEFAULT_ART.length ? DEFAULT_ART[index]() : byCat(cat, index % 6 + 1);
}
const THETA0 = 0;
const VB = 'viewBox="0 0 100 115" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"';
const riseUnits = (shape) => 115 - (BASE - (83 - shape.top) * S) - SH_Y;
function artHtml(shape, theta = THETA0) {
  const parts = shape.parts;
  const clips = parts.map((p) => p.clip).join("");
  const sh = parts.map((p) => p.sh).join("");
  const body = parts.map((p) => p.flatPart ? p.render(theta) : renderSide(p, theta)).join("");
  return `<div class="obj" aria-hidden="true"><div class="hold"><svg class="art" ${VB}><defs>${clips}</defs><g transform="translate(50 ${BASE}) scale(${S}) translate(-50 -83)"><g class="shd" transform="translate(${SH_X} ${SH_Y})"><g class="shm">${sh}</g></g><g class="pc">${body}</g></g></svg></div></div>`;
}
function spinner(root) {
  const list = [];
  for (const el of root.querySelectorAll("[data-t]")) {
    const d = { el };
    for (const [key, v] of Object.entries(el.dataset)) d[key] = key === "t" || key === "cls" ? v : Number(v);
    list.push(d);
  }
  if (!list.length) return null;
  return (th) => {
    for (const d of list) {
      if (d.t === "w") {
        d.el.setAttribute("d", waveOf(d, th));
        continue;
      }
      d.el.setAttribute("transform", xfOf(d, th));
      if (d.t === "hd") d.el.setAttribute("opacity", shadeOf(d, th));
    }
  };
}
const EMPTY_JAR = '<svg class="eart" viewBox="0 0 64 60" aria-hidden="true" focusable="false"><path class="eo" d="M14 22h36v32a5 5 0 0 1-5 5H19a5 5 0 0 1-5-5Z"/><path class="eo" d="M10 15h44v7H10Z"/><path class="eo" d="M26 8h12v7H26Z"/></svg>';
export {
  EMPTY_JAR,
  THETA0,
  artHtml,
  artOf,
  riseUnits,
  spinner
};
