const cell = (x, y) => `<rect class="f6" opacity=".22" x="${x}" y="${y}" width="24" height="22" rx="3"/>`;
const cells = () => {
  let out = "";
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) if (!(r === 1 && c === 2)) out += cell(136 + c * 34, 92 + r * 34);
  return out;
};
const PICTURES = {
  plant: [
    '<path class="f3" d="M128 210V96a72 72 0 0 1 144 0v114z"/><rect class="fp" x="197" y="24" width="6" height="186"/><rect class="fp" x="128" y="118" width="144" height="6"/>',
    '<path class="f2" d="M196 152C150 152 100 122 90 70c52 0 94 30 106 82z"/><path class="f2" d="M204 152c46 0 96-30 106-82-52 0-94 30-106 82z"/><path class="f2" d="M200 150C148 118 140 58 200 24c60 34 52 94 0 126z"/><path class="fb" d="M200 70l-30-10 0 8zM200 104l34-12-1 9zM132 92l26 6-3 7zM268 92l-26 6 3 7z"/><path class="f4" d="M154 160h92l-10 50h-72z"/><rect class="f4" x="144" y="148" width="112" height="18" rx="4"/>',
    '<rect class="f5" x="276" y="166" width="54" height="44" rx="8"/><path class="f5" d="M328 182l34-24 6 8-36 28z"/><path class="f5" d="M286 166a17 17 0 0 1 34 0h-8a9 9 0 0 0-18 0z"/>',
    '<circle class="f1" cx="200" cy="20" r="9"/>'
  ],
  parcel: [
    '<ellipse class="f3" cx="150" cy="96" rx="60" ry="40"/><ellipse class="f3" cx="225" cy="80" rx="62" ry="50"/><ellipse class="f3" cx="290" cy="104" rx="46" ry="32"/><rect class="f3" x="100" y="100" width="220" height="36" rx="18"/>',
    '<path class="f4" opacity=".8" d="M112 84l-16-24h74l16 24zM288 84l16-24h-74l-16 24z"/><path class="f4" d="M112 84h176v126H112z"/><rect class="f6" x="190" y="84" width="20" height="126"/><rect class="f3" x="130" y="118" width="48" height="32" rx="3"/>',
    '<rect class="f1" x="300" y="170" width="6" height="40"/><rect class="f1" x="276" y="126" width="54" height="52" rx="6"/><path class="f3" d="M303 134l17 19h-10v16h-14v-16h-10z"/>',
    '<rect class="f6" x="40" y="120" width="52" height="7" rx="3.5"/><rect class="f6" x="56" y="142" width="40" height="7" rx="3.5"/><rect class="f6" x="34" y="164" width="58" height="7" rx="3.5"/>'
  ],
  calendar: [
    '<rect class="f6" x="66" y="26" width="268" height="168" rx="16"/>',
    '<rect class="f3" x="118" y="56" width="164" height="154" rx="8"/>' + cells() + '<path class="f1" fill-rule="evenodd" d="M196 137a20 20 0 1 0 40 0a20 20 0 1 0-40 0zM201 137a15 15 0 1 0 30 0a15 15 0 1 0-30 0z"/><circle class="f1" cx="150" cy="56" r="8"/><circle class="f1" cx="200" cy="56" r="8"/><circle class="f1" cx="250" cy="56" r="8"/>',
    '<path class="f2" d="M92 176c-4-18 6-30 14-34 2 14-4 26-14 34z"/><path class="f4" d="M70 176h46l-6 34H76z"/><path class="f2" d="M318 148c14 10 18 32 8 46h-16c-10-14-6-36 8-46z"/><rect class="f4" x="313" y="192" width="10" height="18" rx="3"/>'
  ],
  tag: [
    '<circle class="f5" cx="200" cy="110" r="92"/>',
    '<g transform="rotate(-12 200 40)"><rect class="f4" x="198" y="0" width="4" height="46"/><path class="f3" fill-rule="evenodd" d="M158 72l42-30 42 30v122h-84zM200 58a8 8 0 1 0 0 16a8 8 0 1 0 0-16z"/><path class="f1" d="M200 100a28 28 0 1 1-26 18l11 4a16 16 0 1 0 15-10z"/><path class="f1" d="M196 88l20 12-20 12z"/></g>',
    '<path class="f2" d="M262 150h70l6 60h-82z"/><path class="f2" d="M280 150a17 17 0 0 1 34 0h-7a10 10 0 0 0-20 0z"/>'
  ],
  cup: [
    '<rect class="f3" x="84" y="30" width="232" height="150" rx="75"/>',
    '<path class="f1" fill-rule="evenodd" d="M258 88h14a30 30 0 0 1 0 60h-16v-14h16a16 16 0 0 0 0-32h-14z"/><path class="f1" d="M136 70h128v80a56 56 0 0 1-56 56h-16a56 56 0 0 1-56-56z"/><rect class="f4" x="110" y="198" width="180" height="12" rx="6"/>',
    '<path class="f3" d="M170 60c-12-14 8-24-4-40l8-4c14 18-6 28 4 40z"/><path class="f3" d="M200 56c-12-14 8-24-4-40l8-4c14 18-6 28 4 40z"/><path class="f3" d="M230 60c-12-14 8-24-4-40l8-4c14 18-6 28 4 40z"/>',
    '<ellipse class="f4" cx="322" cy="198" rx="13" ry="8"/>'
  ],
  chat: [
    '<circle class="f5" cx="120" cy="80" r="58"/>',
    '<path class="f6" d="M90 40h200a24 24 0 0 1 24 24v84a24 24 0 0 1-24 24H170l-36 34v-34H90a24 24 0 0 1-24-24V64a24 24 0 0 1 24-24z"/><circle class="f3" cx="150" cy="106" r="10"/><circle class="f3" cx="190" cy="106" r="10"/><circle class="f3" cx="230" cy="106" r="10"/>',
    '<path class="f1" d="M250 132h90a18 18 0 0 1 18 18v30a18 18 0 0 1-18 18h-14v12l-18-12h-58a18 18 0 0 1-18-18v-30a18 18 0 0 1 18-18z"/>',
    '<path class="f2" d="M295 158c-6-8-18-2-12 8l12 12 12-12c6-10-6-16-12-8z"/>'
  ],
  house: [
    '<ellipse class="f3" cx="200" cy="214" rx="196" ry="72"/><circle class="f5" cx="318" cy="56" r="30"/>',
    '<rect class="f4" x="120" y="92" width="160" height="118"/><path class="f1" d="M102 98l98-64 98 64z"/><rect class="f6" x="180" y="140" width="40" height="70" rx="4"/><rect class="f3" x="134" y="120" width="34" height="34" rx="3"/><rect class="f3" x="232" y="120" width="34" height="34" rx="3"/>',
    '<ellipse class="f2" cx="96" cy="198" rx="36" ry="24"/><ellipse class="f2" cx="306" cy="200" rx="28" ry="20"/>',
    '<rect class="f5" x="186" y="110" width="28" height="12" rx="3"/>'
  ],
  leaf: [
    '<circle class="f3" cx="200" cy="104" r="92"/>',
    '<rect class="f2" x="197" y="36" width="6" height="174"/><ellipse class="f2" cx="200" cy="40" rx="14" ry="30"/><ellipse class="f2" cx="168" cy="82" rx="34" ry="14" transform="rotate(-30 168 82)"/><ellipse class="f2" cx="232" cy="106" rx="32" ry="13" transform="rotate(30 232 106)"/><ellipse class="f2" cx="166" cy="140" rx="32" ry="13" transform="rotate(-28 166 140)"/><ellipse class="f2" cx="234" cy="170" rx="30" ry="12" transform="rotate(28 234 170)"/>',
    '<path class="f4" d="M296 118c18 12 22 40 10 60h-20c-12-20-8-48 10-60z"/><rect class="f6" x="290" y="176" width="12" height="34" rx="4"/>',
    '<circle class="f1" cx="118" cy="192" r="10"/>'
  ]
};
const PICTURE_KEYS = Object.keys(PICTURES);
const svgLayer = (inner, cls = "ly") => `<svg class="${cls}" viewBox="0 0 400 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${inner}</svg>`;
const miniLayers = (key) => {
  const p = PICTURES[key] || PICTURES.plant;
  return [p[0], p[1]];
};
export {
  PICTURES,
  PICTURE_KEYS,
  miniLayers,
  svgLayer
};
