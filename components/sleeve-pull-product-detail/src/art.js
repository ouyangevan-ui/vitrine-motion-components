const n = (v) => Number(v.toFixed(2));
const DEG = Math.PI / 180;
const clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
let seq = 0;
const halfAt = (m, t) => {
  const tt = m.flip ? 1 - t : t, w = m.w;
  return w / 2 + (w * 0.46 - w / 2) * tt - w * 0.022 * Math.sin(Math.PI * tt);
};
const yAt = (m, t) => m.y + m.h * t;
const pt = (m, t, s) => `${n(m.cx + s * halfAt(m, t))} ${n(yAt(m, t))}`;
const run = (m, t0, t1, s) => Array.from({ length: 9 }, (_, i) => pt(m, t0 + (t1 - t0) * i / 8, s));
const arc = (r, k, sweep, to) => `A${n(r)} ${n(Math.max(k * r, 0.01))} 0 0 ${sweep} ${to}`;
const bodyD = (m) => `M${run(m, 0, 1, 1).join("L")}${arc(halfAt(m, 1), m.k, 1, pt(m, 1, -1))}L${run(m, 1, 0, -1).join("L")}${arc(halfAt(m, 0), m.k, 1, pt(m, 0, 1))}Z`;
const bandD = (m, tA, tB) => `M${run(m, tA, tB, 1).join("L")}${arc(halfAt(m, tB), m.k, 1, pt(m, tB, -1))}L${run(m, tB, tA, -1).join("L")}${arc(halfAt(m, tA), m.k, 0, pt(m, tA, 1))}Z`;
const ringD = (rx, ry, w) => `M${n(-rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0ZM${n(-rx + w)} 0a${n(rx - w)} ${n(ry - w)} 0 1 0 ${n(2 * (rx - w))} 0a${n(rx - w)} ${n(ry - w)} 0 1 0 ${n(-2 * (rx - w))} 0Z`;
const dripD = (len, dw, dir) => `M${n(-dw)} ${n(-1.4 * dir)}L${n(-dw)} 0Q${n(-dw)} ${n(len * dir)} 0 ${n(len * dir)}Q${n(dw)} ${n(len * dir)} ${n(dw)} 0L${n(dw)} ${n(-1.4 * dir)}Z`;
function partsOf(m) {
  const out = [];
  const dir = m.dripDir || 1, dripAt = dir > 0 ? m.tB : m.tA, bumpAt = dir > 0 ? m.tA : m.tB;
  for (const [a, t0, t1, w] of m.streaks || []) out.push({ a, t: t0, el: `<rect class="lt2" x="${n(-w)}" y="0" width="${n(2 * w)}" height="${n((t1 - t0) * m.h)}" rx="${n(w)}"/>` });
  for (const [a, t, r] of m.specks || []) out.push({ a, t, el: `<ellipse class="f5" rx="${n(r)}" ry="${n(r)}"/>` });
  for (const [a, len, dw] of m.drips || []) out.push({ a, t: dripAt, el: `<path class="${m.glaze}" d="${dripD(len, dw, dir)}"/>` });
  for (const [a, len, dw] of m.bumps || []) if (bumpAt > 1e-3) out.push({ a, t: bumpAt, el: `<path class="${m.glaze}" d="${dripD(len, dw, -dir)}"/>` });
  if (m.stamp) out.push({ a: m.stamp.a, t: m.stamp.t, el: `<circle class="fk" r="${m.stamp.r}"/><circle class="f4" r="${n(m.stamp.r * 0.42)}"/>` });
  return out;
}
function partTf(m, p, theta) {
  const b = (p.a - theta) * DEG, cb = Math.cos(b);
  if (cb <= 0.02) return null;
  const R = halfAt(m, p.t);
  return `translate(${n(m.cx + R * Math.sin(b))} ${n(yAt(m, p.t) + m.k * R * cb)}) scale(${n(cb)} 1)`;
}
function handleTf(m, theta) {
  const h = m.handle, b = (90 - theta) * DEG, sb = Math.sin(b), cb = Math.cos(b), front = cb > 1e-3;
  const sx = front && Math.abs(sb) < 0.18 ? sb < 0 ? -0.18 : 0.18 : sb;
  const R = halfAt(m, h.t) + h.off;
  const tf = `translate(${n(m.cx + R * sb)} ${n(yAt(m, h.t) + m.k * R * cb)}) scale(${n(Math.abs(sx) < 5e-3 ? 5e-3 : sx)} 1)`;
  return front ? [tf, null] : [null, tf];
}
const vis = (tf) => tf ? "" : ' visibility="hidden"';
function mugHtml(m, theta, idp) {
  const h = m.handle, ring = ringD(h.rx, h.ry, h.w), [hf, hb] = handleTf(m, theta);
  const R0 = halfAt(m, 0), Rm = m.w / 2, top = m.y - m.k * R0 - 1, bottom = m.y + m.h + m.k * halfAt(m, 1) + 1;
  const parts = partsOf(m).map((p) => {
    const tf = partTf(m, p, theta);
    return `<g class="pp" transform="${tf || "scale(0)"}"${vis(tf)}>${p.el}</g>`;
  }).join("");
  let topHtml = "";
  if (m.top === "open") {
    topHtml = `<ellipse class="f4" cx="${m.cx}" cy="${m.y}" rx="${n(R0)}" ry="${n(m.k * R0)}"/><ellipse class="${m.glaze}" cx="${m.cx}" cy="${n(m.y + 0.15)}" rx="${n(R0 - 1.3)}" ry="${n(m.k * (R0 - 1.3))}"/><ellipse class="dk2" cx="${m.cx}" cy="${n(m.y + 0.15)}" rx="${n(R0 - 1.3)}" ry="${n(m.k * (R0 - 1.3))}"/>`;
  } else if (m.top === "coffee") {
    const rc = R0 - 2.4;
    topHtml = `<ellipse class="${m.glaze}" cx="${m.cx}" cy="${m.y}" rx="${n(R0)}" ry="${n(m.k * R0)}"/><ellipse class="f5" cx="${m.cx}" cy="${n(m.y + 0.8)}" rx="${n(rc)}" ry="${n(m.k * rc)}"/><g class="foam" transform="translate(${m.cx} ${n(m.y + 0.8)}) scale(1 ${m.k}) rotate(${n(theta)})"><path class="f6" d="M-11.4 -1.6Q0 -16.8 11.4 -1.6Q0 -9.6 -11.4 -1.6Z"/></g>`;
  } else if (m.top === "foot") {
    const rg = R0 - 2.2;
    topHtml = `<ellipse class="f4" cx="${m.cx}" cy="${m.y}" rx="${n(R0)}" ry="${n(m.k * R0)}"/><ellipse class="dk2" cx="${m.cx}" cy="${m.y}" rx="${n(rg)}" ry="${n(m.k * rg)}"/><ellipse class="f4" cx="${m.cx}" cy="${n(m.y + 0.2)}" rx="${n(rg - 1)}" ry="${n(m.k * (rg - 1))}"/><g class="fst" transform="${footStampTf(m, theta)}"><circle class="fk" r="3"/><rect class="f4" x="-1.9" y="-.45" width="3.8" height=".9" rx=".45"/></g>`;
  }
  return `<g data-m="1"><g class="hb" transform="${hb || "scale(0)"}"${vis(hb)}><path class="${m.glaze}" d="${ring}" fill-rule="evenodd"/></g><path class="f4" d="${bodyD(m)}"/><clipPath id="${idp}"><path d="${bodyD(m)}"/></clipPath><g clip-path="url(#${idp})"><path class="${m.glaze}" d="${bandD(m, m.tA, m.tB)}"/>${parts}<rect class="lt" x="${n(m.cx - 0.53 * Rm)}" y="${n(top)}" width="${n(0.18 * Rm)}" height="${n(bottom - top)}"/><rect class="dk" x="${n(m.cx + 0.76 * Rm)}" y="${n(top)}" width="${n(0.3 * Rm)}" height="${n(bottom - top)}"/></g>${topHtml}<g class="hf" transform="${hf || "scale(0)"}"${vis(hf)}><path class="dk2" d="${ring}" fill-rule="evenodd" transform="translate(1.3 .7)"/><path class="${m.glaze}" d="${ring}" fill-rule="evenodd"/><path class="lt2" d="${ring}" fill-rule="evenodd"/></g></g>`;
}
function footStampTf(m, theta) {
  const R0 = halfAt(m, 0), rs = R0 * 0.5, b = (20 - theta) * DEG;
  return `translate(${n(m.cx + rs * Math.sin(b))} ${n(m.y + 0.2 + m.k * rs * Math.cos(b))}) scale(1 ${m.k}) rotate(${n(-theta)})`;
}
const mug = (o) => ({ k: 0.1, tA: 0.07, tB: 0.8, top: "open", handle: { t: 0.42, off: 3.2, rx: 7.4, ry: 11, w: 3.4 }, ...o });
const small = (cx, y, h, w, glaze, hr, extra = {}) => mug({ cx, y, h, w, glaze, handle: { t: 0.42, off: 3.2 * hr, rx: 7.4 * hr, ry: 11 * hr * (h / 52), w: 3.4 * hr }, ...extra });
const SPECKS = [
  [8, 0.2, 0.7],
  [34, 0.42, 0.6],
  [57, 0.27, 0.8],
  [83, 0.6, 0.6],
  [104, 0.18, 0.7],
  [128, 0.48, 0.9],
  [151, 0.33, 0.6],
  [176, 0.62, 0.7],
  [199, 0.24, 0.8],
  [222, 0.52, 0.6],
  [246, 0.36, 0.7],
  [292, 0.2, 0.6],
  [318, 0.55, 0.8],
  [341, 0.4, 0.6]
];
const MODELS = [
  [mug({
    cx: 50,
    y: 24,
    h: 50,
    w: 40,
    glaze: "f1",
    drips: [[18, 4, 1.6], [62, 6.5, 1.8], [108, 3, 1.3], [158, 5.2, 1.5], [206, 3.6, 1.4], [244, 6, 1.7], [312, 4.2, 1.5], [348, 2.8, 1.2]],
    bumps: [[40, 1.6, 1.4], [136, 2.2, 1.6], [226, 1.4, 1.2], [298, 2, 1.5]],
    streaks: [[48, 0.14, 0.62, 1.5], [186, 0.12, 0.56, 1.2], [282, 0.1, 0.64, 1.4]],
    stamp: { a: 270, t: 0.9, r: 2 }
  })],
  [mug({
    cx: 50,
    y: 24,
    h: 50,
    w: 39,
    glaze: "f2",
    drips: [[30, 5, 1.7], [100, 3.4, 1.4], [170, 5.6, 1.6], [232, 3, 1.3], [320, 4.4, 1.5]],
    bumps: [[70, 1.8, 1.4], [200, 1.5, 1.3], [345, 2, 1.5]],
    specks: SPECKS,
    stamp: { a: 270, t: 0.9, r: 2 }
  })],
  [mug({
    cx: 50,
    y: 28,
    h: 40,
    w: 38,
    k: 0.38,
    glaze: "f3",
    tA: 0,
    tB: 0.82,
    top: "coffee",
    handle: { t: 0.42, off: 3, rx: 7.6, ry: 10, w: 3.4 },
    drips: [[14, 4, 1.6], [64, 6, 1.8], [122, 3.4, 1.4], [178, 5, 1.6], [236, 3.6, 1.4], [300, 5.4, 1.7]],
    streaks: [[36, 0.06, 0.6, 1.6], [150, 0.08, 0.52, 1.3], [258, 0.05, 0.58, 1.5]]
  })],
  [
    small(64, 44, 18, 18, "fm", 0.5, { drips: [[60, 2.2, 1], [200, 1.8, 0.9], [300, 2, 1]] }),
    small(64, 56, 18, 19, "f3", 0.5, { drips: [[40, 2.6, 1], [140, 1.8, 0.9], [250, 2.2, 1]] }),
    small(36, 31, 24, 20, "f2", 0.62, { drips: [[30, 2.4, 1], [110, 3.2, 1.1], [220, 2.6, 1], [320, 2, 0.9]], specks: SPECKS.filter((_, i) => i % 2).map(([a, t]) => [a, t, 0.45]) }),
    small(36, 50, 24, 21, "f1", 0.62, { drips: [[25, 3, 1.1], [95, 2, 1], [170, 2.8, 1.1], [290, 2.4, 1]] })
  ],
  [mug({
    cx: 50,
    y: 27,
    h: 46,
    w: 38,
    k: 0.31,
    flip: true,
    glaze: "f1",
    tA: 0.14,
    tB: 0.93,
    dripDir: -1,
    top: "foot",
    handle: { t: 0.58, off: 3.2, rx: 7.4, ry: 11, w: 3.4 },
    drips: [[20, 4.2, 1.6], [76, 6, 1.8], [140, 3.2, 1.4], [204, 5.4, 1.6], [262, 3.6, 1.4], [322, 5, 1.6]],
    bumps: [[50, 1.4, 1.3], [170, 1.8, 1.4], [290, 1.3, 1.2]],
    streaks: [[110, 0.2, 0.8, 1.4], [240, 0.25, 0.85, 1.2]]
  })],
  [mug({
    cx: 50,
    y: 32,
    h: 40,
    w: 34,
    glaze: "f1",
    handle: { t: 0.42, off: 2.8, rx: 6.6, ry: 8.6, w: 3 },
    drips: [[22, 3.6, 1.4], [80, 5, 1.6], [150, 3, 1.3], [214, 4.4, 1.5], [258, 3.2, 1.3], [330, 4, 1.4]],
    bumps: [[48, 1.4, 1.2], [190, 1.8, 1.4], [300, 1.5, 1.2]],
    streaks: [[64, 0.12, 0.6, 1.2], [230, 0.14, 0.56, 1.1]],
    stamp: { a: 270, t: 0.9, r: 1.7 }
  })]
];
function paramsOf(k, t, still) {
  switch (k) {
    case 0:
      return { th: [still ? 30 : 75 * t] };
    case 1:
      return { th: [still ? 30 : 75 + 175 * t] };
    case 2:
      return { th: [still ? 30 : 120 * t] };
    case 3: {
      const u = still ? 0.5 : t;
      return { th: [40 * u, 0, 40 * u, 0], dxB: 6 - 12 * u, dxF: -12 + 24 * u, card: -5 + 8 * u };
    }
    case 4:
      return { th: [still ? 30 : 90 * t] };
    default: {
      const u = still ? 1 : t;
      return { th: [still ? 30 : 30 + 80 * t], dash: 1 - clamp01(u / 0.6), lift: -8 * clamp01((u - 0.6) / 0.4) };
    }
  }
}
const GROUND = '<rect class="fb" width="100" height="100"/><rect class="fl" y="66" width="100" height="34"/><rect class="fs" y="66" width="100" height=".7"/>';
const shadow = (cx, y, rx, ry = 2.4) => `<ellipse class="fs" cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
const STEAM = ["M43 27q-3-5 0-9t0-8", "M50 26q-3-5.4 0-9.6t0-8.6", "M57 27q-3-5 0-9t0-8"];
function artHtml(k, className = "art") {
  const kk = (k % 6 + 6) % 6, models = MODELS[kk], p = paramsOf(kk, 0, true), idp = `mg${++seq}`;
  const mugs = models.map((m, i) => mugHtml(m, p.th[i], `${idp}-${i}`));
  let inner;
  if (kk === 3) {
    inner = `<g class="card" transform="rotate(${p.card} 86 66)"><g transform="translate(0 -3)"><path class="f6" d="M80 58.6l10.6-1.4 2.2 16.6-10.6 1.4z"/><path class="fs" d="M82.6 63.2l5.6-.8.2 1-5.6.8zM83.2 66.4l4.2-.6.2 1-4.2.6z"/></g></g><g class="stB" transform="translate(${p.dxB} 0)"><g transform="translate(6.4 2.4) scale(.9)">${shadow(64, 75.4, 13, 2)}${mugs[0]}${mugs[1]}</g></g><g class="stF" transform="translate(${p.dxF} 0)">${shadow(36, 75.4, 16)}${mugs[2]}${mugs[3]}</g>`;
  } else if (kk === 5) {
    inner = shadow(50, 77, 31, 3) + '<ellipse class="f2" cx="50" cy="73.4" rx="30" ry="5.6"/><ellipse class="dk2" cx="50" cy="72.8" rx="17" ry="2.8"/><ellipse class="f2" cx="50" cy="72.4" rx="15.4" ry="2.2"/>' + mugs[0] + `<g class="steam" transform="translate(0 ${n(p.lift)})">${STEAM.map((d) => `<path class="st6" d="${d}" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="${n(p.dash)}"/>`).join("")}</g>`;
  } else {
    const sy = kk === 2 ? 75.4 : kk === 4 ? 78.6 : 75.8;
    inner = shadow(50, sy, kk === 2 ? 23 : 22) + mugs[0];
  }
  return `<svg class="${className}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" data-art="${kk}">${GROUND}${inner}</svg>`;
}
function bindArt(svg) {
  if (!svg) return null;
  const kk = Number(svg.dataset.art), models = MODELS[kk];
  const last = /* @__PURE__ */ new WeakMap();
  const put = (el, tf) => {
    if (!el) return;
    const want = tf || "scale(0)";
    if (last.get(el) === want) return;
    last.set(el, want);
    el.setAttribute("transform", want);
    if (tf) el.removeAttribute("visibility");
    else el.setAttribute("visibility", "hidden");
  };
  const mugs = [...svg.querySelectorAll("[data-m]")].map((g, i) => ({
    m: models[i],
    parts: partsOf(models[i]),
    pp: [...g.querySelectorAll(":scope > g[clip-path] > .pp")],
    hf: g.querySelector(":scope > .hf"),
    hb: g.querySelector(":scope > .hb"),
    foam: g.querySelector(".foam"),
    fst: g.querySelector(".fst")
  }));
  const extra = { stB: svg.querySelector(".stB"), stF: svg.querySelector(".stF"), card: svg.querySelector(".card"), steam: svg.querySelector(".steam"), sp: [...svg.querySelectorAll(".st6")] };
  let lastDash = null;
  return function pose(t, still = false) {
    const p = paramsOf(kk, clamp01(t), still);
    mugs.forEach((x, i) => {
      const th = p.th[i];
      x.parts.forEach((part, j) => put(x.pp[j], partTf(x.m, part, th)));
      const [hf, hb] = handleTf(x.m, th);
      put(x.hf, hf);
      put(x.hb, hb);
      if (x.foam) put(x.foam, `translate(${x.m.cx} ${n(x.m.y + 0.8)}) scale(1 ${x.m.k}) rotate(${n(th)})`);
      if (x.fst) put(x.fst, footStampTf(x.m, th));
    });
    if (kk === 3) {
      put(extra.stB, `translate(${n(p.dxB)} 0)`);
      put(extra.stF, `translate(${n(p.dxF)} 0)`);
      put(extra.card, `rotate(${n(p.card)} 86 66)`);
    }
    if (kk === 5) {
      put(extra.steam, `translate(0 ${n(p.lift)})`);
      const dash = n(p.dash);
      if (dash !== lastDash) {
        lastDash = dash;
        for (const el of extra.sp) el.setAttribute("stroke-dashoffset", String(dash));
      }
    }
  };
}
export {
  artHtml,
  bindArt
};
