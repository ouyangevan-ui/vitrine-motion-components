const C = (n) => `var(--k-dr${n})`;
const FR = "var(--k-fr)";
const r = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ""} fill="${fill}"/>`;
const squareWin = (x, y, w, h) => r(x, y, w, h, FR) + r(x + 7, y + 7, w - 14, h - 14, C(4)) + r(x + w / 2 - 3, y + 7, 6, h - 14, FR) + r(x + 7, y + h * 0.45, w - 14, 6, FR);
const archWin = (x, y, w, h) => {
  const a = (i) => `M${x + i} ${y + h - i}V${y + w / 2}A${w / 2 - i} ${w / 2 - i} 0 0 1 ${x + w - i} ${y + w / 2}V${y + h - i}Z`;
  return `<path d="${a(0)}" fill="${FR}"/><path d="${a(7)}" fill="${C(4)}"/>` + r(x + w / 2 - 3, y + 7, 6, h - 14, FR) + r(x + 7, y + w / 2 + 10, w - 14, 6, FR);
};
const roundWin = (cx, cy, rr) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${FR}"/><circle cx="${cx}" cy="${cy}" r="${rr - 7}" fill="${C(4)}"/>` + r(cx - 3, cy - rr + 7, 6, 2 * rr - 14, FR) + r(cx - rr + 7, cy - 3, 2 * rr - 14, 6, FR);
const bed = (x, w, quilt, head) => r(x, 236, w, 92, head, 6) + r(x + 10, 262, w / 2 - 16, 20, FR, 8) + r(x + w / 2 + 6, 262, w / 2 - 16, 20, FR, 8) + r(x - 6, 282, w + 12, 54, quilt, 6) + r(x - 6, 282, w + 12, 9, FR, 4) + r(x, 336, 8, 10, head) + r(x + w - 8, 336, 8, 10, head);
const single = (x, w, quilt, head) => r(x, 244, w, 84, head, 6) + r(x + 12, 266, w - 24, 18, FR, 8) + r(x - 5, 284, w + 10, 52, quilt, 6) + r(x - 5, 284, w + 10, 8, FR, 4);
const plant = (x) => `<ellipse cx="${x + 14}" cy="262" rx="11" ry="26" fill="${C(6)}" transform="rotate(-24 ${x + 14} 284)"/><ellipse cx="${x + 18}" cy="256" rx="10" ry="30" fill="${C(6)}" transform="rotate(14 ${x + 18} 284)"/>` + r(x, 286, 32, 40, C(5), 4);
const lamp = (x, top = 214) => r(x + 13, top + 30, 4, 326 - top - 30, FR) + `<path d="M${x} ${top + 32}L${x + 6} ${top}H${x + 24}L${x + 30} ${top + 32}Z" fill="${C(6)}"/>` + r(x + 3, 322, 24, 6, FR, 3);
const chair = (x, c) => r(x, 252, 64, 70, c, 14) + r(x - 6, 276, 14, 50, c, 6) + r(x + 56, 276, 14, 50, c, 6) + r(x + 8, 292, 48, 18, FR, 6);
const sofa = (x, w, c) => r(x, 262, w, 38, c, 10) + r(x - 6, 286, w + 12, 40, c, 8) + r(x + 8, 280, w / 2 - 12, 14, FR, 6) + r(x + w / 2 + 4, 280, w / 2 - 12, 14, FR, 6);
const room = (floor, inner) => r(0, 0, 300, 400, C(1)) + r(0, 316, 300, 6, FR) + r(0, 322, 300, 78, C(floor)) + inner;
const SCENES = [
  () => room(3, squareWin(160, 64, 108, 128) + bed(56, 168, C(2), C(3)) + plant(18)),
  () => room(5, archWin(104, 48, 92, 150) + single(26, 96, C(3), C(5)) + single(178, 96, C(3), C(5)) + lamp(135, 226)),
  () => room(3, roundWin(92, 120, 50) + lamp(250, 206) + bed(104, 150, C(5), C(3)) + chair(14, C(2))),
  () => room(5, squareWin(186, 40, 96, 276) + bed(40, 140, C(2), C(5)) + sofa(196, 86, C(3)) + plant(250)),
  () => room(5, squareWin(186, 90, 70, 74) + r(36, 140, 8, 192, FR) + r(170, 140, 8, 192, FR) + r(36, 168, 142, 34, C(3), 5) + r(48, 156, 44, 14, FR, 6) + r(36, 168, 142, 7, FR, 3) + single(44, 126, C(3), C(5)) + r(152, 176, 4, 150, FR) + r(162, 176, 4, 150, FR) + plant(230)),
  () => room(3, squareWin(48, 46, 204, 72) + single(24, 100, C(5), C(3)) + single(176, 100, C(5), C(3)) + lamp(135, 222)),
  () => room(3, squareWin(14, 70, 84, 120) + squareWin(206, 70, 84, 120) + bed(70, 160, C(2), C(3)) + plant(250)),
  () => room(5, `<path d="M0 0H300V40L150 0L0 40Z" fill="${C(3)}"/><path d="M0 40L150 0L300 40V52L150 12L0 52Z" fill="${C(5)}"/>` + r(20, 214, 72, 112, FR, 4) + r(32, 252, 48, 74, C(5), 22) + `<path d="M46 326c-4-16 8-20 10-34 6 12 14 18 8 34Z" fill="${C(6)}"/>` + squareWin(196, 92, 72, 84) + bed(110, 160, C(3), C(5)))
];
function artHtml(n) {
  const scene = SCENES[(n % SCENES.length + SCENES.length) % SCENES.length]();
  return `<svg class="art" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${scene}</svg>`;
}
export {
  artHtml
};
