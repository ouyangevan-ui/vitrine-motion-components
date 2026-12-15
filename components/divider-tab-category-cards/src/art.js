const ARTS = ["bowls", "plant", "tools", "paper", "towel", "lamp", "toy", "gift", "cup", "jar", "bag", "book"];
const DEFAULT_ORDER = ["bowls", "plant", "towel", "paper", "tools", "lamp", "toy", "gift"];
const GUESS = [
  ["bowls", /\b(kitchen|table|dining|bowl|plate|ceramic|potter|cook|tableware|dish)/],
  ["towel", /\b(bath|laundry|towel|linen|soap|bedding|skin|care)/],
  ["plant", /\b(garden|plant|flower|botanic|green|seed|outdoor|floral)/],
  ["tools", /\b(tool|workshop|hardware|repair|diy|bench|garage)/],
  ["paper", /\b(paper|post|station|note|letter|desk|office|card)/],
  ["lamp", /\b(light|lamp|candle)/],
  ["toy", /\b(toy|kid|child|little|baby|play|nursery)/],
  ["gift", /\b(gift|present|wrap)/],
  ["cup", /\b(coffee|tea|cup|mug|drink)/],
  ["jar", /\b(pantry|jar|preserve|honey|spice|larder|food|grocer)/],
  ["bag", /\b(bag|tote|carry|accessor)/],
  ["book", /\b(book|read|librar)/]
];
const guessArt = (name) => {
  const text = String(name ?? "").toLowerCase();
  return GUESS.find(([, re]) => re.test(text))?.[0] || "";
};
const artOf = (value, k, name = "") => {
  const word = String(value ?? "").trim().toLowerCase();
  return ARTS.includes(word) ? word : guessArt(name) || DEFAULT_ORDER[k % DEFAULT_ORDER.length];
};
const R = (c, x, y, w, h, rx = 0, t = "") => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ""}${t ? ` transform="${t}"` : ""}/>`;
const P = (c, d, t = "") => `<path class="${c}" d="${d}"${t ? ` transform="${t}"` : ""}/>`;
const E = (c, cx, cy, rx, ry, t = "") => `<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${t ? ` transform="${t}"` : ""}/>`;
const C = (c, cx, cy, r) => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const HS = (d) => `<path class="hs" d="${d}"/>`;
const DRAW = {
  bowls: () => P("f1", "M19 66Q19 94 50 94Q81 94 81 66Z") + E("f3", 50, 66, 31, 4.6) + E("f1", 50, 66, 27.5, 3.4) + P("f5", "M28 50Q28 77 50 77Q72 77 72 50Z") + E("f3", 50, 50, 22.5, 3.8) + E("f5", 50, 50, 19.5, 2.8) + HS("M24 71Q26 84 36 89") + HS("M32 54Q33 66 40 71") + P("f4", "M86.6 24l2.6.6-6.4 56-2.6-.4z") + E("f4", 81.4, 85, 4.4, 7, "rotate(6 81.4 85)"),
  plant: () => P("f2", "M50 62C38 52 33 38 37 24C48 32 53 46 50 62Z") + P("f2", "M50 62C60 50 66 36 62 20C51 30 47 46 50 62Z") + P("f2", "M49 63C36 60 24 50 20 38C33 38 44 48 49 63Z") + P("f2", "M51 63C64 60 76 50 80 38C67 38 56 48 51 63Z") + P("f2", "M50 62C47 46 49 26 50 12C53 26 54 46 50 62Z") + P("f1", "M34 68H66L62 94H38Z") + R("f4", 31, 61, 38, 8, 1.6) + HS("M37 72L39.5 89") + R("f4", 79, 46, 3, 24, 1.2, "rotate(14 80.5 58)") + P("f3", "M74 69Q79 66 84 70L80 90Q76.5 92 74 89Z", "rotate(10 79 79)"),
  tools: () => R("f4", 47, 14, 5, 76, 2.4, "rotate(-30 50 52)") + R("f2", 35, 12, 30, 11, 2, "rotate(-30 50 52)") + R("f2", 48, 18, 3.4, 30, 1.6, "rotate(28 50 52)") + R("f2", 52, 18, 3.4, 30, 1.6, "rotate(36 50 52)") + R("f1", 47.6, 46, 4.4, 40, 2.2, "rotate(28 50 52)") + R("f1", 51.6, 46, 4.4, 40, 2.2, "rotate(36 50 52)") + C("f5", 50.6, 50, 2.2) + R("f3", 36, 70, 28, 24, 6) + C("f5", 50, 82, 6) + C("f3", 50, 82, 2.4) + R("f5", 64, 88, 16, 4, 1) + HS("M39 75Q38.5 83 40 90"),
  paper: () => R("f2", 30, 26, 40, 68, 2.5) + R("f3", 61, 26, 3.2, 68) + HS("M34 32V88") + R("f5", 20, 62, 48, 30, 1.5, "rotate(-10 44 77)") + P("f3", "M20 62L44 78L68 62Z", "rotate(-10 44 77)") + R("f1", 40, 86, 46, 4, 1, "rotate(-28 63 88)") + P("f5", "M86 86l7 2-7 2z", "rotate(-28 63 88)") + P("f2", "M91.4 87.5l1.6.5-1.6.5z", "rotate(-28 63 88)"),
  towel: () => R("f2", 20, 80, 60, 14, 3) + R("f5", 70, 80, 2.2, 14) + R("f5", 74, 80, 2.2, 14) + R("f3", 23, 67, 54, 13, 3) + R("f5", 67, 67, 2.2, 13) + R("f5", 71, 67, 2.2, 13) + R("f5", 26, 55, 48, 12, 3) + R("f3", 64, 55, 2.2, 12) + R("f3", 68, 55, 2.2, 12) + E("f1", 46, 50, 13, 5.6) + E("fh", 43, 48.4, 6, 1.6),
  lamp: () => P("f5", "M38 40H62L80 88H20Z") + R("f4", 48.4, 36, 3.2, 52) + E("f4", 50, 89, 17, 5.4) + P("f3", "M32 42H68L59 16H41Z") + HS("M38 38L44 20") + R("f4", 46, 13, 8, 3.4, 1.4),
  toy: () => P("f1", "M14 64H38L44 54H58L64 64H70Q73 64 73 67V80H14Z") + R("fh", 46, 57, 9, 7, 1) + C("f2", 26, 84, 8) + C("f2", 61, 84, 8) + C("fh", 26, 84, 2.4) + C("fh", 61, 84, 2.4) + R("f3", 74, 76, 16, 16, 1.5) + R("f5", 76, 60, 14, 16, 1.5) + R("f2", 75, 44, 15, 16, 1.5, "rotate(8 82 52)"),
  gift: () => R("f2", 28, 52, 44, 41, 1.5) + R("f2", 24, 44, 52, 11, 2) + R("f1", 47, 44, 6, 49) + R("f1", 28, 68, 44, 5) + E("f1", 42, 38, 9, 5.4, "rotate(-24 42 38)") + E("f1", 58, 38, 9, 5.4, "rotate(24 58 38)") + C("f1", 50, 41, 3.6) + R("f5", 75, 62, 12, 16, 1.5, "rotate(12 81 70)") + R("f1", 72.2, 52, 1, 12, 0, "rotate(-28 72.7 58)") + C("fh", 82, 65, 1.4) + HS("M31 58V88"),
  cup: () => `<path class="s3" d="M43 38q-4-6 0-12t0-12"/><path class="s3" d="M55 40q-4-6 0-12t0-12"/>` + P("f5", "M67 56h5a11 11 0 0 1 0 22h-5v-6h5a5 5 0 0 0 0-10h-5z") + R("f5", 30, 48, 38, 45, 5) + R("f1", 30, 63, 38, 9) + HS("M34 53V86"),
  jar: () => `<path class="fl jg" d="M34 30H66V38Q76 42 76 54V86Q76 93 69 93H31Q24 93 24 86V54Q24 42 34 38Z"/>` + P("f3", "M27 58H73V85Q73 90 68 90H32Q27 90 27 85Z") + R("f2", 32, 20, 36, 11, 2) + R("f5", 34, 64, 32, 16, 1.5) + R("f2", 38, 70, 24, 2) + HS("M29 48Q27 64 29 82"),
  bag: () => `<path class="s4" d="M37 48V38a8 8 0 0 1 16 0V48"/><path class="s4" d="M47 48V38a8 8 0 0 1 16 0V48"/>` + P("f5", "M28 46H72L76 93H24Z") + C("f1", 50, 70, 10) + C("f5", 50, 70, 6.4) + C("f1", 50, 70, 3) + HS("M31 52L28.6 86"),
  book: () => R("f1", 16, 30, 15, 64, 1.4) + R("fh", 22.6, 36, 1.6, 52) + R("f2", 32, 22, 13, 72, 1.4) + R("fh", 37.6, 28, 1.6, 60) + R("f3", 46, 34, 16, 60, 1.4) + R("fh", 53.2, 40, 1.6, 48) + R("f4", 63, 26, 14, 68, 1.4, "rotate(16 63 94)") + R("fh", 69.2, 32, 1.6, 56, 0, "rotate(16 63 94)")
};
function artHtml(kind, extra = "") {
  return `<div class="aw${extra ? ` ${extra}` : ""}" aria-hidden="true"><div class="desk"></div><svg class="art" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" focusable="false">${E("fl sd", 50, 95, 33, 3.2)}<g class="obj">${DRAW[kind]()}</g></svg></div>`;
}
export {
  ARTS,
  artHtml,
  artOf,
  guessArt
};
