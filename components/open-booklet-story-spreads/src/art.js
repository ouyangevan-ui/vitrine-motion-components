const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
const SHAPES = [
  '<circle cx="268" cy="112" r="120"/>',
  '<path d="M90 300V180a110 110 0 0 1 220 0V300Z"/>',
  '<path d="M0 300L400 300L400 6Z"/>',
  '<rect x="0" y="66" width="400" height="40"/><rect x="0" y="130" width="400" height="40"/><rect x="0" y="194" width="400" height="40"/>'
];
const DOTS = [290, 22, 63, 42];
const PANEL = [30, 74, 340, 172];
const reg = (x, y) => `<circle cx="${x}" cy="${y}" r="6"/><path d="M${x - 11} ${y}h22M${x} ${y - 11}v22"/>`;
const diamonds = () => Array.from({ length: 5 }, (_, i) => {
  const x = 200 + (i - 2) * 14, y = 34;
  return `<path d="M${x} ${y - 3.5}L${x + 3.5} ${y}L${x} ${y + 3.5}L${x - 3.5} ${y}Z"/>`;
}).join("");
function plateHtml(k, { big = "", small = "", uid = "p" } = {}) {
  const shape = SHAPES[(k % 4 + 4) % 4];
  const dots = `${uid}-d`, [dx, dy, dw, dh] = DOTS, [px, py, pw, ph] = PANEL;
  return `<svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><pattern id="${dots}" width="7" height="7" patternUnits="userSpaceOnUse"><circle class="a3" cx="3.5" cy="3.5" r="1.5"/></pattern></defs><rect class="ab" width="400" height="300"/><g class="la"><g class="a1">${shape}</g></g>` + (big ? `<g class="lb"><rect class="yp" x="${px}" y="${py}" width="${pw}" height="${ph}"/><text class="yt" x="200" y="200" text-anchor="middle">${esc(big)}</text></g>` : "") + `<g class="lc"><rect class="fr3" x="10" y="10" width="380" height="280"/><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="url(#${dots})"/><g class="a3">${diamonds()}</g></g><g class="lk"><g class="kk">${reg(28, 28)}${reg(372, 28)}${reg(28, 272)}${reg(372, 272)}</g>` + (small ? `<text class="st" x="200" y="277" text-anchor="middle">${esc(small)}</text>` : "") + "</g></svg>";
}
export {
  plateHtml
};
