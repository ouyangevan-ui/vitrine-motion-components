const S = (col, w = 2.4) => `fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const F = (fill, col, w = 2.4) => `fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"`;
function kiln(c) {
  const cup = (x, y, tilt = 0) => `<g transform="rotate(${tilt} ${x + 9} ${y})"><path d="M${x} ${y - 20}h18l-2.5 20h-13z" ${F(c.pg, c.tx, 2)}/><path d="M${x + 17} ${y - 15}c6 0 6 8 -1 9" ${S(c.tx, 2)}/></g>`;
  const heat = (x) => `<path d="M${x} 110c-7 -9 7 -16 0 -25c-7 -9 7 -16 0 -25" ${S(c.ac, 2.6)}/>`;
  return `<path d="M20 252H380" ${S(c.l2, 2)}/>
  <rect x="88" y="244" width="12" height="9" fill="${c.tx}"/><rect x="180" y="244" width="12" height="9" fill="${c.tx}"/>
  <rect x="80" y="128" width="120" height="118" rx="12" ${F(c.pg, c.tx)}/>
  <path d="M82 166H198M82 206H198" ${S(c.l2, 2)}/>
  <ellipse cx="140" cy="128" rx="58" ry="11" fill="${c.tx}"/>
  <g transform="rotate(-70 82 128)"><ellipse cx="140" cy="124" rx="60" ry="9" ${F(c.mu, c.tx)}/></g>
  ${heat(126)}${heat(146)}${heat(166)}
  <path d="M244 140V252M366 140V252" ${S(c.tx)}/>
  <rect x="236" y="168" width="138" height="6" rx="2" ${F(c.mu, c.tx, 2)}/>
  <rect x="236" y="222" width="138" height="6" rx="2" ${F(c.mu, c.tx, 2)}/>
  ${cup(254, 168)}${cup(282, 168)}${cup(310, 168)}${cup(338, 168)}
  ${cup(258, 222)}${cup(288, 222)}${cup(318, 222, 22)}${cup(346, 222)}`;
}
function tray(c) {
  const cup = (x, y) => `<rect x="${x - 30}" y="${y}" width="60" height="6" rx="3" ${F(c.pg, c.tx, 2)}/>
    <path d="M${x - 22} ${y - 34}h44l-5 34h-34z" ${F(c.pg, c.tx, 2)}/>
    <path d="M${x - 21} ${y - 26}H${x + 21}" ${S(c.ac, 3.2)}/>
    <path d="M${x + 20} ${y - 26}c12 0 12 16 -2 18" ${S(c.tx, 2)}/>`;
  const stack = (x, n) => Array.from({ length: n }, (_, i) => cup(x, 216 - i * 40)).join("");
  return `<path d="M20 240H380" ${S(c.l2, 2)}/>
  <rect x="56" y="222" width="260" height="14" rx="7" ${F(c.mu, c.tx)}/>
  ${stack(110, 3)}${stack(186, 2)}${stack(262, 3)}
  <g transform="rotate(9 330 214)"><rect x="304" y="186" width="54" height="44" rx="2" ${F(c.pg, c.tx, 2)}/>
  <path d="M312 198H350M312 208H344M312 218H338" ${S(c.l2, 2)}/></g>`;
}
function shop(c) {
  const stripes = Array.from({ length: 10 }, (_, i) => `<rect x="${50 + i * 30}" y="94" width="30" height="26" fill="${i % 2 ? c.pg : c.ac}"/>`).join("");
  const scallops = Array.from({ length: 10 }, (_, i) => `<path d="M${50 + i * 30} 120a15 10 0 0 0 30 0z" fill="${i % 2 ? c.pg : c.ac}" stroke="${c.tx}" stroke-width="2"/>`).join("");
  const plate = (x) => `<circle cx="${x}" cy="188" r="15" ${F(c.pg, c.tx, 2)}/><circle cx="${x}" cy="188" r="8" ${S(c.l2, 2)}/>`;
  return `<rect x="50" y="56" width="300" height="196" ${F(c.pg, c.tx)}/>
  <rect x="50" y="56" width="300" height="30" fill="${c.tx}"/>
  ${stripes}<rect x="50" y="94" width="300" height="26" ${S(c.tx, 2)}/>${scallops}
  <rect x="74" y="146" width="62" height="106" ${F(c.mu, c.tx)}/><circle cx="126" cy="202" r="4" fill="${c.ac}"/>
  <rect x="160" y="146" width="168" height="76" ${F(c.sf, c.tx)}/>
  ${plate(186)}${plate(222)}${plate(258)}${plate(294)}
  <path d="M166 206H322" ${S(c.tx, 2)}/>
  <path d="M20 252H380" ${S(c.tx, 2.4)}/>
  <path d="M34 286Q200 258 368 284" fill="none" stroke="${c.l2}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="7 7"/>`;
}
function table(c) {
  const stools = [128, 188, 248, 308].map((x) => `<circle cx="${x}" cy="84" r="14" ${F(c.mu, c.tx, 2)}/><circle cx="${x}" cy="216" r="14" ${F(c.mu, c.tx, 2)}/>`).join("");
  const bowl = (x, y) => `<circle cx="${x}" cy="${y}" r="13" ${F(c.pg, c.tx, 2)}/><circle cx="${x}" cy="${y}" r="6.5" ${S(c.l2, 2)}/>`;
  return `<rect x="96" y="110" width="252" height="80" rx="6" ${F(c.l2, c.tx)}/>
  <circle cx="84" cy="150" r="66" fill="${c.pg}" opacity=".7"/>
  <rect x="96" y="110" width="252" height="80" rx="6" ${S(c.tx)}/>
  ${stools}
  <path d="M140 136c8 -8 22 -6 24 4c2 9 -10 14 -20 11c-8 -2 -10 -9 -4 -15z" ${F(c.ac, c.tx, 2)}/>
  <path d="M266 160c6 -9 22 -9 25 0c3 9 -9 15 -18 13c-9 -2 -12 -7 -7 -13z" ${F(c.ac, c.tx, 2)}/>
  ${bowl(206, 138)}${bowl(310, 136)}${bowl(214, 166)}
  <circle cx="64" cy="150" r="10" ${F(c.ac, c.tx, 2)}/><path d="M64 140V40" ${S(c.tx, 2)}/>`;
}
function bigKiln(c) {
  const bowl = (x, y, fill = c.pg) => `<path d="M${x - 12} ${y - 10}h24a12 10 0 0 1 -24 0z" fill="${fill}"/>`;
  const vase = (x, y, fill = c.pg) => `<path d="M${x - 5} ${y - 30}h10v6c8 4 9 14 6 24h-22c-3 -10 -2 -20 6 -24z" fill="${fill}"/>`;
  return `<path d="M20 258H380" ${S(c.l2, 2)}/>
  <rect x="120" y="40" width="22" height="22" ${F(c.mu, c.tx, 2)}/>
  <rect x="70" y="58" width="180" height="198" rx="8" ${F(c.mu, c.tx)}/>
  <rect x="90" y="78" width="140" height="160" rx="3" fill="${c.tx}"/>
  <path d="M92 128H228M92 180H228M92 232H228" ${S(c.l2, 3)}/>
  ${bowl(112, 128)}${vase(142, 128)}${bowl(172, 128)}${vase(204, 128, c.ac)}
  ${vase(114, 180, c.ac)}${bowl(146, 180)}${bowl(178, 180)}${vase(208, 180)}
  ${bowl(118, 232)}${bowl(150, 232, c.ac)}${vase(180, 232)}${bowl(210, 232)}
  <path d="M70 60L34 80V252L70 256Z" ${F(c.pg, c.tx)}/><path d="M44 150V184" ${S(c.tx, 3)}/>
  <path d="M282 194h76l-9 62h-58z" ${F(c.l2, c.tx)}/>
  <ellipse cx="320" cy="194" rx="38" ry="6" ${F(c.ac, c.tx, 2)}/>
  <path d="M308 230a13 13 0 0 1 22 -9" ${S(c.ac, 2.6)}/><path d="M331 214l-1 8 -8 -1" ${S(c.ac, 2.6)}/>
  <path d="M333 236a13 13 0 0 1 -22 9" ${S(c.ac, 2.6)}/><path d="M310 252l1 -8 8 1" ${S(c.ac, 2.6)}/>`;
}
function board(c) {
  const map = ["ppmpl", "lmtpa", "mtpla", "ptaml"];
  const fill = { p: c.pg, m: c.mu, l: c.l2, t: c.tx, a: c.ac };
  const tiles = map.flatMap((row, r) => [...row].map((k, col) => `<rect x="${110 + col * 38}" y="${92 + r * 40}" width="28" height="28" rx="2" ${F(fill[k], c.tx, 1.8)}/>`)).join("");
  return `<path d="M200 30L118 64M200 30L282 64" ${S(c.tx, 2)}/><circle cx="200" cy="30" r="5" fill="${c.tx}"/>
  <rect x="92" y="62" width="216" height="212" rx="6" ${F(c.pg, c.tx)}/>
  ${tiles}
  <g transform="rotate(-12 296 150)"><rect x="290" y="134" width="11" height="26" rx="2" ${F(c.ac, c.tx, 2)}/><path d="M295.5 140V154" ${S(c.pg, 2)}/></g>`;
}
const DRAW = [kiln, tray, shop, table, bigKiln, board];
const ART_COUNT = DRAW.length;
function drawArt(k, c) {
  const body = DRAW[(k % DRAW.length + DRAW.length) % DRAW.length](c);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 400 300"><rect width="400" height="300" fill="${c.sf}"/>${body}</svg>`.replace(/\n\s*/g, "");
}
export {
  ART_COUNT,
  drawArt
};
