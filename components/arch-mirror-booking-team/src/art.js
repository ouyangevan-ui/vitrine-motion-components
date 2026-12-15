const SW = (d) => `<path class="sw" d="${d}"/>`;
const SCENES = [
  '<path class="sl" d="M7 92V28a13.5 13.5 0 0 1 27 0v64z"/><path class="sn" d="M19.9 15h1.2v77h-1.2zM7 52h27v1.2H7z"/><path class="sl" opacity=".45" d="M7 92h27l21 33H19z"/><path class="sd" opacity=".4" d="M0 104h100v21H0z"/>' + SW("M75 -4V31") + '<circle class="sb" opacity=".28" cx="75" cy="41" r="15"/><path class="sc" d="M70 35.6a5 5 0 0 1 10 0z"/><circle class="sb" cx="75" cy="41.2" r="6"/><path class="sd" d="M46 77h54v2.4H46zM52 68.6h7V77h-7zM51.3 66.4h8.4v2.4h-8.4zM66.6 62.4h2.8v5.2h-2.8z"/><circle class="sd" cx="68" cy="72" r="5"/><path class="sc" d="M77 72.6h15V77H77z"/><path class="sd" d="M78.6 68.4h12v4.2h-12z"/>',
  '<circle class="sl" cx="54" cy="27" r="15"/><path class="sn" d="M53.4 12h1.2v30h-1.2zM39 26.4h30v1.2H39z"/><path class="sl" opacity=".22" d="M41 36h26l25 89H16z"/><path class="sd" opacity=".4" d="M0 108h100v17H0z"/><circle class="sb" opacity=".3" cx="3" cy="60" r="15"/><path class="sc" d="M0 50a10 10 0 0 1 0 20z"/><path class="sb" d="M0 54.5a5.5 5.5 0 0 1 0 11z"/><path class="sd" d="M8 89h84v3H8z"/><path class="sd" opacity=".5" d="M12 92h76v33H12z"/><path class="sd" d="M20 82.6a9 6.4 0 0 0 18 0z"/><path class="sc" d="M62 80.5h13V89H62z"/><path class="sd" d="M61 78.6h15v2.2H61z"/>',
  '<path class="sl" d="M10 14h36v38H10z"/><path class="sn" opacity=".75" d="M10 21h36v2.2H10zM10 29h36v2.2H10zM10 37h36v2.2H10zM10 45h36v2.2H10z"/><path class="sl" opacity=".42" d="M12 63l34-7v4l-34 7zM12 71l34-7v4l-34 7zM12 79l34-7v4l-34 7zM12 87l34-7v4l-34 7z"/><path class="sd" opacity=".4" d="M0 106h100v19H0z"/><path class="sb" opacity=".25" d="M64 56h26l9 28H55z"/><path class="sc" d="M68 43h18l5 13H63z"/>' + SW("M77 56v52") + '<ellipse class="sd" cx="77" cy="108.6" rx="7" ry="1.8"/><path class="sd" fill-rule="evenodd" d="M28 125v-24a17 15 0 0 1 34 0v24zM33.5 104a11.5 9.5 0 0 1 23 0v6h-23z"/>',
  '<path class="sl" d="M30 108V58a20 20 0 0 1 40 0v50z"/><path class="sl" opacity=".4" d="M30 108h40l15 17H15z"/><path class="sd" opacity=".4" d="M0 108h100v17H0z"/>' + SW("M50 -4v22") + '<circle class="sb" opacity=".25" cx="50" cy="28" r="13"/><path class="sc" d="M40 27.4q10-12 20 0z"/><ellipse class="sb" cx="50" cy="27.8" rx="4.6" ry="2.2"/><path class="sd" d="M10 82h80v3.5H10zM16 85.5h2.6V100H16zM81.4 85.5H84V100h-2.6z"/>'
];
const MARKS = [
  '<circle class="gl" cx="19" cy="19" r="12.5"/>',
  '<path class="gl" d="M5.5 25a13.5 13.5 0 0 1 27 0z"/>',
  '<path class="gl" d="M19 4.5 33.5 19 19 33.5 4.5 19z"/>',
  '<path class="gl" d="M19 5.5 33.5 31.5h-29z"/>'
];
const CJK = /[぀-ヿ㐀-鿿가-힯豈-﫿]/;
function initialsOf(name) {
  const words = String(name ?? "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  const first = Array.from(words[0])[0] || "";
  if (CJK.test(first)) return first;
  return words.slice(0, 2).map((w) => Array.from(w)[0] || "").join("");
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function artHtml(name, gi) {
  const g = gi >= 0 && gi < SCENES.length ? gi : -1;
  const mark = g >= 0 ? `<svg class="glyph" viewBox="0 0 38 38" aria-hidden="true" focusable="false">${MARKS[g]}</svg>` : "";
  return `<span class="art" aria-hidden="true"><span class="refl"><svg class="scene" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${SCENES[g < 0 ? 0 : g]}</svg></span><span class="ini">${esc(initialsOf(name))}</span>${mark}</span>`;
}
function fogHtml(name, drawn) {
  return `<span class="fog" aria-hidden="true"><span class="mist"></span>${drawn ? `<span class="ghost">${esc(initialsOf(name))}</span>` : ""}<span class="drops"></span></span>`;
}
export {
  artHtml,
  fogHtml,
  initialsOf
};
