const f = (n) => Math.round(n * 100) / 100;
const R = (c, x, y, w, h, extra = "") => `<rect class="${c}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${extra}/>`;
const C = (c, cx, cy, r) => `<circle class="${c}" cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/>`;
const E = (c, cx, cy, rx, ry) => `<ellipse class="${c}" cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}"/>`;
const P = (c, d, extra = "") => `<path class="${c}" d="${d}"${extra}/>`;
const bar = (c, x1, y1, x2, y2, w) => {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, nx = -dy / len * (w / 2), ny = dx / len * (w / 2);
  return P(c, `M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}L${f(x2 - nx)} ${f(y2 - ny)}L${f(x1 - nx)} ${f(y1 - ny)}Z`);
};
const parcel = (c, x, y, w, h) => R(c, x, y, w, h) + R("d1", x + w / 2 - 0.6, y, 1.2, h) + R("d1", x, y + h / 2 - 0.6, w, 1.2) + C("d1", x + w / 2, y + h / 2, 1.5);
function storefront() {
  const far = R("d5", -8, -8, 256, 196) + R("d4", -8, 34, 30, 120) + R("d4", 218, 42, 30, 112) + R("d3", -8, 150, 256, 38) + R("d4", -8, 150, 256, 2);
  let mid = R("d1", 18, 16, 204, 9) + R("d3", 22, 25, 196, 3) + R("d2", 24, 28, 192, 122) + R("d3", 24, 28, 13, 122) + R("d3", 203, 28, 13, 122) + R("d4", 22, 28, 17, 4) + R("d4", 201, 28, 17, 4) + R("d3", 44, 31, 152, 10);
  for (let i = 0; i < 8; i++) {
    const c = i % 2 ? "d4" : "d3", t0 = 40 + i * 20, t1 = t0 + 20, b0 = 34 + i * 21.5, b1 = b0 + 21.5;
    mid += P(c, `M${t0} 44H${t1}L${b1} 62H${b0}Z`) + P(c, `M${b0} 62a${10.75} 4.6 0 0 0 21.5 0Z`);
  }
  let near = "";
  for (const x0 of [44, 146]) {
    near += R("d1", x0, 76, 50, 58) + R("d4", x0 + 4, 96, 42, 2) + R("d4", x0 + 4, 116, 42, 2) + R("d4", x0 - 2, 134, 54, 3);
    const items = [[7, 9, "box"], [6, 8, "jar"], [9, 7, "box"], [6, 9, "jar"], [5, 6, "box"]];
    for (const [shelf, shift] of [[96, 0], [116, 3]]) {
      let x = x0 + 6 + shift;
      items.forEach(([w, h, kind], j) => {
        if (x + w > x0 + 46) return;
        const hh = h - (j + shift) % 3;
        near += kind === "jar" ? R("d3", x, shelf - hh, w, hh) + R("d4", x - 0.6, shelf - hh - 2, w + 1.2, 2.2) : R("d3", x, shelf - hh, w, hh);
        x += w + 2.6;
      });
    }
  }
  near += R("d1", 104, 77, 32, 73) + R("d2", 109, 82, 22, 24) + R("d1", 119.4, 82, 1.2, 24) + R("d2", 110, 112, 20, 32) + C("d5", 129, 110, 2) + R("d4", 99, 148, 42, 3);
  near += R("d1", 110.6, 62, 1.2, 6) + R("d1", 128.2, 62, 1.2, 6) + R("d4", 106, 67, 28, 8) + R("d3", 108, 69, 24, 1.2);
  near += R("d2", 139, 131, 26, 19) + R("d1", 139, 137, 26, 1.4) + R("d1", 139, 143.4, 26, 1.4) + R("d1", 139, 131, 2.2, 19) + R("d1", 162.8, 131, 2.2, 19);
  return { far, mid, near };
}
function delivery() {
  const far = R("d5", -8, -8, 256, 196) + P("d4", "M-8 108V90H28L46 72L64 90H72V80H78V90H96V72L118 56L140 72V104H206V94H212V78H219V94H248V130H-8Z") + R("d5", 104, 80, 7, 8) + R("d5", 125, 80, 7, 8) + R("d5", 228, 100, 6, 6);
  const mid = R("d3", -8, 128, 256, 60) + R("d4", -8, 126, 256, 3) + R("d2", -8, 172, 256, 1.6);
  let near = E("d2", 118, 170, 72, 3.2);
  for (const cx of [66, 170]) {
    const cy = 146;
    near += P("d1", `M${cx - 22} ${cy}a22 22 0 1 0 44 0a22 22 0 1 0 -44 0ZM${cx - 18.5} ${cy}a18.5 18.5 0 1 1 37 0a18.5 18.5 0 1 1 -37 0Z`, ' fill-rule="evenodd"');
    for (const a of [0, 60, 120]) near += R("d3", cx - 18, cy - 0.7, 36, 1.4, ` transform="rotate(${a} ${cx} ${cy})"`);
    near += C("d1", cx, cy, 3);
  }
  near += bar("d1", 66, 146, 108, 146, 3.2) + bar("d1", 66, 146, 98, 104, 3) + bar("d1", 108, 146, 96, 98, 3.4) + bar("d1", 98, 105, 148, 103, 3.2) + bar("d1", 108, 146, 147, 112, 3.4) + bar("d1", 148, 99, 151, 116, 4.4) + bar("d1", 151, 114, 170, 146, 3) + bar("d1", 96, 98, 94, 90, 3) + P("d1", "M83 85.5H105L101.5 91H86.5Z") + bar("d1", 148, 100, 141, 88, 3) + bar("d1", 131, 86.5, 146, 86.5, 3) + bar("d1", 150, 121, 197, 121, 3) + bar("d1", 193, 121, 172, 146, 2.4);
  near += parcel("d3", 151, 79, 17, 17) + parcel("d4", 169, 73, 15, 23) + parcel("d3", 185, 82, 12, 14);
  near += R("d2", 146, 94, 52, 26) + R("d1", 146, 101.5, 52, 1.4) + R("d1", 146, 110.5, 52, 1.4) + R("d1", 146, 94, 2.4, 26) + R("d1", 195.6, 94, 2.4, 26);
  return { far, mid, near };
}
function workbench() {
  const far = R("d4", -8, -8, 256, 196) + R("d3", -8, 150, 256, 38) + R("d2", -8, 148, 256, 3) + R("d2", 150, 18, 64, 46) + R("d5", 154, 22, 26.5, 17) + R("d5", 183.5, 22, 26.5, 17) + R("d5", 154, 43, 26.5, 17) + R("d5", 183.5, 43, 26.5, 17);
  let mid = R("d3", 18, 46, 100, 4) + R("d3", 18, 78, 100, 4) + P("d2", "M24 50h6l-6 6Z") + P("d2", "M106 50h6v6Z") + P("d2", "M24 82h6l-6 6Z") + P("d2", "M106 82h6v6Z");
  for (const [x, w, h, y] of [[24, 10, 14, 46], [38, 9, 11, 46], [51, 11, 16, 46], [24, 9, 12, 78], [37, 11, 15, 78]]) mid += R("d2", x, y - h, w, h) + R("d1", x - 1, y - h - 2.4, w + 2, 2.4);
  mid += R("d3", 70, 36, 26, 10) + R("d2", 74, 28, 20, 8) + R("d3", 64, 68, 34, 10) + R("d2", 67, 59, 28, 9) + R("d3", 70, 51, 22, 8);
  mid += R("d2", 14, 104, 212, 8) + R("d1", 20, 112, 200, 5) + R("d1", 24, 112, 7, 38) + R("d1", 209, 112, 7, 38) + R("d1", 31, 136, 178, 3);
  let near = P("d5", "M100 58H140L164 104H76Z", ' opacity=".5"') + R("d1", 119.2, -8, 1.6, 54) + P("d1", "M106 44H134L142 58H98Z") + E("d5", 120, 58.6, 6, 2.4);
  near += C("d4", 52, 97, 7) + R("d3", 45.4, 95.6, 13.2, 1.5) + R("d3", 46.4, 99.2, 11.2, 1.3) + bar("d4", 58, 100, 74, 103.4, 1.4);
  near += R("d4", 86, 97, 28, 3) + R("d5", 84, 100, 32, 4);
  near += R("d1", 150, 92, 26, 12) + R("d3", 150, 96, 26, 1.2) + R("d4", 160, 99, 6, 2);
  near += R("d1", 166, 115, 32, 5) + bar("d1", 171, 120, 165, 150, 3) + bar("d1", 193, 120, 199, 150, 3) + R("d1", 168, 136, 30, 2.4);
  return { far, mid, near };
}
function counter() {
  let far = R("d4", -8, -8, 256, 196) + R("d3", -8, 44, 256, 3) + R("d3", -8, 78, 256, 3);
  const sizes = [[11, 12], [9, 9], [13, 14], [10, 8], [12, 11], [9, 13]];
  for (const shelf of [44, 78]) {
    let x = shelf === 44 ? 6 : 12, j = shelf === 44 ? 0 : 3;
    while (x < 236) {
      const [w, h] = sizes[j % sizes.length];
      far += R(j % 2 ? "d2" : "d3", x, shelf - h, w, h);
      x += w + 4 + j % 3;
      j++;
    }
  }
  const mid = R("d1", 8, 102, 224, 7) + R("d2", 14, 109, 212, 79) + R("d3", 26, 120, 56, 46) + R("d3", 92, 120, 56, 46) + R("d3", 158, 120, 56, 46);
  let near = P("d1", "M38 102L42 94H68L72 102Z") + R("d1", 53, 63, 4, 32) + R("d1", 32, 61, 46, 3) + C("d1", 55, 62, 3.2);
  for (const cx of [36, 74]) near += bar("d1", cx, 63, cx - 10, 82, 1) + bar("d1", cx, 63, cx + 10, 82, 1) + P("d3", `M${cx - 12} 82a12 5 0 0 0 24 0Z`);
  near += R("d1", 116, 99, 24, 3) + P("d1", "M119 99a9 9 0 0 1 18 0Z") + R("d1", 127.2, 88.4, 1.6, 2) + R("d5", 125.5, 86.4, 5, 2.4);
  near += R("d1", 160, 80, 46, 22) + R("d2", 160, 93.5, 46, 1.4) + R("d4", 177, 97, 12, 2);
  for (let i = 0; i < 7; i++) near += R("d4", 163.5 + i * 5.8, 75.6, 4, 4);
  return { far, mid, near };
}
const SCENES = [storefront, delivery, workbench, counter];
const SCENE_COUNT = SCENES.length;
function artSvg(kind, id) {
  const pat = `sl-tex-${id}`, vg = `sl-vg-${id}`;
  const { far, mid, near } = SCENES[(kind % 4 + 4) % 4]();
  const svg = (layer, body) => `<svg class="art ${layer}" viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
  return svg("L0", far) + svg("L1", mid) + svg("L2", near) + svg("L3", `<defs><pattern id="${pat}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect class="d5" width="1.3" height="6"/></pattern><radialGradient id="${vg}" cx="50%" cy="50%" r="72%"><stop offset=".62" style="stop-color:var(--k-d1);stop-opacity:0"/><stop offset="1" style="stop-color:var(--k-d1);stop-opacity:.18"/></radialGradient></defs><rect width="240" height="180" fill="url(#${pat})" opacity=".25"/><rect width="240" height="180" fill="url(#${vg})"/>`);
}
export {
  SCENE_COUNT,
  artSvg
};
