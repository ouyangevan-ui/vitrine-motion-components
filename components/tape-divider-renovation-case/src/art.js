const R = (c, x, y, w, h, extra = "") => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${extra}/>`;
const P = (c, d, extra = "") => `<path class="${c}" d="${d}"${extra}/>`;
const E = (c, cx, cy, rx, ry, extra = "") => `<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${extra}/>`;
const shade = (a) => ` fill-opacity="${a}"`;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const doors = (x, y, w, h, n, frame, door, inset = 1.1) => R(frame, x, y, w, h) + range(n).map((i) => {
  const dw = w / n;
  return R(door, (x + i * dw + inset).toFixed(2), y + inset, (dw - 2 * inset).toFixed(2), h - 2 * inset);
}).join("");
const gaps = (x, y, w, h, n) => range(n - 1).map((i) => R("gk", (x + (i + 1) * w / n - 0.25).toFixed(2), y, 0.5, h, shade(0.28))).join("");
const tiles = (x, y, w, h, size) => {
  let out = R("g6", x, y, w, h);
  for (let r = 0; r * size < h - 0.1; r++) for (let c = 0; c * size < w - 0.1; c++) {
    out += R("g2", (x + c * size + 0.3).toFixed(2), (y + r * size + 0.3).toFixed(2), (size - 0.6).toFixed(2), (size - 0.6).toFixed(2), (r + c) % 2 ? shade(0.72) : "");
  }
  return out;
};
const ROOMS = [
  () => R("g0", 0, 0, 160, 90) + R("g3", 0, 70, 160, 20) + R("gk", 0, 70, 160, 0.6, shade(0.18)) + R("g6", 96, 16, 30, 28) + R("gk", 96, 16, 30, 28, shade(0.08)) + doors(8, 12, 86, 18, 5, "g5", "g1") + doors(8, 46, 92, 24, 5, "g5", "g1") + R("g3", 6, 43, 96, 3) + R("g3", 108, 10, 22, 60) + R("gk", 108, 10, 22, 60, shade(0.1)) + R("gk", 110, 30, 18, 0.6, shade(0.3)) + R("gk", 126, 16, 1, 10, shade(0.35)) + R("gk", 126, 36, 1, 14, shade(0.35)) + R("g5", 26, 58, 74, 24) + R("g1", 27, 59.5, 72, 21) + R("g3", 22, 55, 82, 3.5) + R("gk", 22, 82, 82, 1.5, shade(0.12)) + R("g6", 48, 3, 64, 2.6) + R("gk", 48, 5.6, 64, 0.5, shade(0.2)),
  () => R("g0", 0, 0, 160, 90) + R("g5", 0, 70, 160, 20) + range(5).map((i) => R("gk", 0, 72 + i * 4, 160, 0.4, shade(0.14))).join("") + tiles(8, 30, 84, 13, 3.25) + R("g5", 8, 15, 84, 1.8) + R("g5", 8, 26, 84, 1.8) + E("g6", 20, 13.6, 4, 1.8) + E("g3", 31, 13.8, 3, 1.6) + E("g6", 64, 24.4, 4.5, 2) + E("g2", 76, 24.6, 3, 1.6) + R("g3", 48, 9, 3, 6) + R("g6", 54, 20.5, 3.4, 5.5) + doors(8, 46, 92, 24, 5, "g2", "g2", 0) + gaps(8, 46, 92, 24, 5) + R("g3", 6, 43, 96, 3) + R("gk", 102, 10, 30, 60) + R("g6", 103.5, 11.5, 12.75, 57) + R("g6", 117.75, 11.5, 12.75, 57) + R("gk", 103.5, 38, 27, 0.8, shade(0.5)) + R("g5", 60, 60, 42, 16) + R("g3", 57, 57, 48, 3.5) + R("gk", 57, 76, 48, 1.4, shade(0.12)) + [64, 81, 98].map((x) => R("gk", x - 0.3, 0, 0.6, 22) + P("g4", `M${x - 5} 27Q${x - 5} 21 ${x} 21Q${x + 5} 21 ${x + 5} 27Z`)).join(""),
  () => R("g0", 0, 0, 160, 90) + P("g6", "M70 0H160V44Z") + P("gk", "M70 0L160 44V46L68 0Z", shade(0.12)) + R("g3", 0, 72, 160, 18) + [40, 80, 120].map((x) => R("g0", x - 0.4, 72, 0.8, 18)).join("") + R("g0", 0, 80.6, 160, 0.8) + R("g1", 20, 22, 26, 26) + R("g6", 22.5, 24.5, 21, 21) + R("gk", 22.5, 24.5, 21, 21, shade(0.06)) + R("g3", 86, 54, 70, 18) + R("g6", 84, 51, 74, 4) + R("gk", 86, 70, 70, 2, shade(0.12)) + R("gk", 84, 20, 74, 0.8, shade(0.6)) + P("g1", "M86 21H104L102 60H88Z") + range(4).map((i) => R("gk", 90 + i * 3.5, 22, 0.5, 37, shade(0.18))).join(""),
  () => R("g0", 0, 0, 160, 90) + P("g6", "M70 0H160V44Z") + P("gk", "M70 0L160 44V46L68 0Z", shade(0.12)) + R("g2", 0, 46, 160, 26) + range(53).map((i) => R("gk", i * 3 + 1.4, 46, 0.35, 26, shade(0.2))).join("") + R("g5", 0, 72, 160, 18) + [76, 81, 86].map((y) => R("gk", 0, y, 160, 0.4, shade(0.16))).join("") + P("g4", "M19 50V30Q19 16 33 16Q47 16 47 30V50Z") + P("g6", "M22 47V30Q22 19 33 19Q44 19 44 30V47Z") + P("g6", "M92 56H150Q150 70 136 71H106Q92 70 92 56Z") + R("gk", 92, 56, 58, 1.6, shade(0.1)) + R("g4", 102, 71, 3, 4) + R("g4", 137, 71, 3, 4) + R("g4", 144, 44, 1.6, 12) + R("g4", 139, 44, 7, 1.6) + P("g3", "M8 64H20L18.5 72H9.5Z") + E("g2", 11, 58, 3, 7, ' transform="rotate(-18 11 58)"') + E("g2", 17, 57, 3, 8, ' transform="rotate(16 17 57)"') + E("g2", 14, 54, 2.6, 8),
  () => R("g0", 0, 0, 160, 90) + R("g6", 0, 0, 160, 40) + R("g5", 118, 22, 26, 22) + P("g5", "M114 24L131 12L148 24Z") + P("g3", "M0 44Q40 38 80 46T160 44V90H0Z") + E("g5", 40, 60, 10, 2.4, shade(0.5)) + E("g5", 92, 70, 14, 3, shade(0.5)) + E("g5", 128, 58, 8, 2, shade(0.5)) + range(12).map((i) => R("g1", 4 + i * 9, 34 + i % 3, 4, 14 - i % 3, i === 5 ? ' transform="rotate(14 24 40)"' : "")).join("") + R("g1", 0, 38, 112, 1.6),
  () => R("g0", 0, 0, 160, 90) + R("g6", 0, 0, 160, 40) + R("g5", 118, 22, 26, 22) + P("g5", "M114 24L131 12L148 24Z") + R("g2", 0, 42, 160, 12) + R("g5", 0, 53, 160, 2) + R("g2", 0, 57, 160, 14) + R("g5", 0, 70, 160, 2) + R("g2", 0, 74, 160, 16) + [12, 30, 52, 96, 140].map((x, i) => E("g2", x, 44 + i % 2, 7, 5) + E("gk", x, 44 + i % 2, 7, 5, shade(0.12))).join("") + P("g3", "M118 44H128L116 90H92Z") + [52, 62, 74, 84].map((y, i) => R("g0", 100 + (3 - i) * 4, y, 14, 0.8)).join(""),
  () => R("g0", 0, 0, 160, 90) + R("g5", 0, 18, 160, 54) + range(18).map((i) => range(6).map((r) => P("g1", `M${i * 9 + r % 2 * 4.5} ${24 + r * 8}l2 2-2 2-2-2z`, shade(0.45))).join("")).join("") + R("g3", 0, 0, 160, 18) + R("gk", 0, 18, 160, 1, shade(0.2)) + R("g6", 98, 28, 22, 22) + R("gk", 108.6, 28, 0.8, 22, shade(0.4)) + R("g3", 0, 72, 160, 18) + R("g1", 24, 52, 52, 16) + R("g1", 20, 58, 8, 14) + R("g1", 72, 58, 8, 14),
  () => R("g0", 0, 0, 160, 90) + R("g6", 0, 0, 160, 72) + [2, 9, 16].map((y) => R("g5", 0, y, 160, 3.5)).join("") + R("g6", 98, 28, 22, 22) + R("gk", 98, 28, 22, 22, shade(0.06)) + R("gk", 108.6, 28, 0.8, 22, shade(0.4)) + R("g5", 0, 72, 160, 18) + E("g3", 52, 80, 40, 5) + R("g2", 24, 52, 52, 16) + R("g2", 20, 58, 8, 14) + R("g2", 72, 58, 8, 14)
];
const NEXT = () => R("g0", 0, 0, 150, 100) + R("g6", 0, 0, 150, 60) + R("g2", 0, 64, 150, 36) + P("gk", "M30 64V34L75 16L120 34V64Z") + P("g6", "M33 62V36L75 19L117 36V62Z") + [52, 75, 98].map((x) => R("gk", x - 0.6, 24, 1.2, 40)).join("") + R("gk", 30, 44, 90, 1.2) + P("g5", "M18 80L40 72H58L54 76H42L22 84Z") + R("g5", 22, 82, 2, 6) + R("g5", 50, 76, 2, 10);
const svg = (view, body, cls = "art") => `<svg class="${cls}" viewBox="${view}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
const roomHtml = (pair, side) => svg("0 0 160 90", ROOMS[pair % 4 * 2 + (side === "after" ? 1 : 0)]());
const nextHtml = () => svg("0 0 150 100", NEXT());
const KIND_COLOURS = { tile: [2, 4], wood: [5, 1], stone: [3, 6], paint: [6, 3], metal: [4, 1], fabric: [1, 3], glass: [6, 2], plant: [3, 6] };
const KINDS = Object.keys(KIND_COLOURS);
const kindOf = (value) => {
  const k = String(value ?? "").trim().toLowerCase();
  return KIND_COLOURS[k] ? k : "paint";
};
const TEX = {
  tile: (a) => R("g6", 0, 0, 100, 100) + range(9).map((i) => {
    const x = 2 + i % 3 * 33, y = 2 + Math.floor(i / 3) * 33;
    return R(a, x, y, 30, 30) + R("g0", x + 3, y + 3, 12, 2.4, shade(0.45));
  }).join(""),
  wood: (a, b) => R(a, 0, 0, 100, 100) + [14, 33, 52, 71, 88].map((x, i) => P(b, `M${x} 0C${x + 6} 25 ${x - 6} 50 ${x + 3} 75S${x - 2} 100 ${x} 100H${x + 2.4}C${x} 90 ${x + 6} 80 ${x + 5.4} 75S${x + 8} 25 ${x + 2.4} 0Z`, shade(0.75 - i * 0.05))).join("") + E(b, 62, 40, 4.5, 7) + E(a, 62, 40, 2, 4),
  stone: (a, b) => R(a, 0, 0, 100, 100) + P(b, "M-4 30C20 26 34 46 58 40S90 52 104 46V48C88 54 70 44 58 43S22 30 -4 33Z", shade(0.7)) + P(b, "M10 104C22 80 40 76 52 64S80 50 104 30V33C82 54 64 66 54 67S26 84 13 104Z", shade(0.55)) + P(b, "M60 0C62 12 74 18 70 30L68 30C70 18 58 12 57 0Z", shade(0.4)),
  paint: (a) => R(a, 0, 0, 100, 100) + P("gk", "M-6 70C20 40 60 34 106 44V60C62 50 26 56 -6 86Z", shade(0.08)),
  metal: (a) => R(a, 0, 0, 100, 100) + R("gk", 0, 60, 100, 40, shade(0.12)) + range(11).map((i) => R("g6", i * 9 + 3, 0, 0.8 + i % 3 * 0.4, 100, shade(0.28))).join("") + E("gk", 50, 50, 12, 12, shade(0.35)) + E(a, 50, 48.6, 10, 10),
  fabric: (a, b) => R(a, 0, 0, 100, 100) + range(10).map((r) => range(10).map((c) => (r + c) % 2 ? R(b, c * 10, r * 10 + 2, 10, 6) : R(b, c * 10 + 2, r * 10, 6, 10, shade(0.6))).join("")).join(""),
  glass: (a) => R(a, 0, 0, 100, 100) + R("gk", 0, 0, 100, 100, shade(0.05)) + P("g0", "M14 100L64 0H80L30 100Z", shade(0.7)) + P("g0", "M50 100L100 0V20L60 100Z", shade(0.5)),
  plant: (a) => R(a, 0, 0, 100, 100) + E("g2", 34, 56, 12, 30, ' transform="rotate(-28 34 56)"') + E("g2", 64, 52, 12, 32, ' transform="rotate(24 64 52)"') + E("g2", 50, 40, 11, 30) + R("gk", 49, 40, 2, 60, shade(0.25))
};
function textureHtml(kind, k) {
  const pair = KIND_COLOURS[kind] || KIND_COLOURS.paint;
  const a = `g${pair[k % 2]}`, b = `g${pair[(k + 1) % 2]}`;
  return svg("0 0 100 100", TEX[kind](a, b), "tex");
}
export {
  KINDS,
  kindOf,
  nextHtml,
  roomHtml,
  textureHtml
};
