const clamp = (x, min, max) => Math.max(min, Math.min(max, x));
const mod = (x, n) => (x % n + n) % n;
const cubic = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
const revealEase = Array.from({ length: 257 }, (_, i) => {
  if (i === 0 || i === 256) return i / 256;
  let lo = 0, hi = 1;
  for (let n = 0; n < 12; n++) {
    const mid = (lo + hi) / 2;
    if (cubic(mid, 0.2, 0.2) < i / 256) lo = mid;
    else hi = mid;
  }
  return cubic((hi + lo) / 2, 0.7, 1);
});
function photoIndex(column, row, count) {
  const rise = count % 5 === 0 ? 4 : 5;
  let across = 3;
  while (count > 3 && [0, rise, -rise].some((delta) => mod(across + delta, count) === 0)) across++;
  return mod(across * column + rise * row, count);
}
function gridSize(width, height, travel) {
  const narrow = width < 720;
  const w = narrow ? clamp(width * 0.4, 128, 180) : clamp(width * 0.2, 180, 340);
  const h = w * 4 / 3;
  const gap = narrow ? 12 : clamp(width * 0.018, 14, 28);
  const pitchX = w + gap, pitchY = h + gap;
  const diameter = 2 * Math.hypot(width * (narrow ? 0.6 : 0.56), height * (narrow ? 0.52 : 0.54));
  const cols = Math.ceil(diameter / pitchX) + 2;
  const rows = Math.ceil((diameter + 2 * travel * height) / pitchY) + 3;
  return { w, h, pitchX, pitchY, cols, rows };
}
function createWall(ctx, layer, photos) {
  const { make, motion } = ctx;
  let grid, cells = [], lastCycle, shiftColumn = 0, shiftRow = 0, focusY = 0;
  let offset = 0, remainder = 0, selected = -1, lastFront = null;
  const radians = motion.angle * Math.PI / 180, cos = Math.cos(radians), sin = Math.sin(radians);
  let W, H, originX, originY;
  const canonical = [];
  function nearest(index) {
    let best, distance = Infinity;
    for (const cell of cells) {
      if (cell.index !== index) continue;
      const d = cell.x ** 2 + (cell.y + remainder) ** 2;
      if (d < distance) {
        distance = d;
        best = cell;
      }
    }
    return best;
  }
  function assign(cycle) {
    for (const cell of cells) {
      const column = cell.c + shiftColumn;
      cell.y = (cell.r + mod(column, 2) / 2) * grid.pitchY;
      cell.index = photoIndex(column, cell.r - cycle + shiftRow, photos.length);
      const photo = photos[cell.index];
      const style = cell.node.style;
      style.top = cell.y - grid.h / 2 + "px";
      style.backgroundImage = photo.background;
      style.backgroundPosition = photo.image.style.objectPosition;
      style.backgroundSize = photo.image.style.objectFit;
      const tone = 0.96 + 0.08 * (mod(cell.index * 7, 9) / 8);
      style.backgroundColor = "rgb(" + [94, 90, 82].map((v) => Math.round(v * tone)).join(" ") + ")";
      cell.node.dataset.slot = photo.path;
    }
    photos.forEach((photo, index) => {
      const cell = nearest(index);
      if (!cell) return;
      cell.node.append(photo.slot);
      cell.node.style.backgroundImage = "none";
      photo.slot.classList.toggle("is-picked", index === selected);
      canonical[index] = cell;
    });
    lastCycle = cycle;
    lastFront = null;
  }
  function move(next) {
    offset = next;
    const full = offset + focusY;
    const cycle = Math.round(full / grid.pitchY);
    remainder = full - cycle * grid.pitchY;
    if (cycle !== lastCycle) assign(cycle);
    layer.style.transform = "translate3d(0," + remainder.toFixed(3) + "px,0)";
  }
  function resize(width, height) {
    W = width;
    H = height;
    originX = width * (width < 720 ? 0.4 : 0.44);
    originY = height * (width < 720 ? 0.48 : 0.46);
    grid = gridSize(width, height, motion.travel);
    layer.style.setProperty("--tile-width", grid.w + "px");
    layer.style.setProperty("--tile-height", grid.h + "px");
    const fragment = document.createDocumentFragment();
    cells = [];
    for (let j = 0; j < grid.cols; j++) {
      const c = j - Math.floor(grid.cols / 2), x = c * grid.pitchX;
      for (let i = 0; i < grid.rows; i++) {
        const r = i - Math.floor(grid.rows / 2);
        const node = make("div", "tile");
        node.style.left = x - grid.w / 2 + "px";
        cells.push({ c, r, x, node });
        fragment.append(node);
      }
    }
    layer.replaceChildren(fragment);
    lastCycle = null;
    move(offset);
    if (selected >= 0) focus(selected);
  }
  function unfold(t, simple) {
    const front = simple ? 1 : clamp((t + 0.85) / 0.6, 0, 1);
    layer.style.opacity = simple ? clamp((t + 0.8) / 0.5, 0, 1) : 1;
    if (front === lastFront && (front === 0 || front === 1)) return;
    lastFront = front;
    for (const cell of cells) {
      let p = front;
      if (front > 0 && front < 1) {
        const y = cell.y + remainder;
        const xScreen = originX + cos * cell.x - sin * y, yScreen = originY + sin * cell.x + cos * y;
        const distance = clamp(((W - xScreen) * Math.abs(sin) + (H - yScreen) * cos) / (W * Math.abs(sin) + H * cos), 0, 1);
        p = clamp((front - 0.8 * distance) / 0.2, 0, 1);
        p = revealEase[Math.round(p * 256)];
      }
      cell.node.style.opacity = p === 1 ? "" : p.toFixed(3);
      cell.node.style.transform = p === 1 ? "" : "scale(" + (0.94 + 0.06 * p).toFixed(4) + ")";
    }
  }
  function focus(index) {
    const target = nearest(index);
    if (!target) return;
    const globalRow = target.r - lastCycle + shiftRow;
    shiftColumn += target.c;
    shiftRow = globalRow;
    focusY = -offset - mod(shiftColumn, 2) * grid.pitchY / 2;
    selected = index;
    lastCycle = null;
    move(offset);
  }
  function clear() {
    if (selected < 0) return;
    selected = -1;
    shiftColumn = shiftRow = focusY = 0;
    lastCycle = null;
    move(offset);
  }
  function refreshPhotos() {
    lastCycle = null;
    move(offset);
  }
  return { resize, move, unfold, focus, clear, refreshPhotos, cell: (i) => canonical[i]?.node };
}
export {
  createWall,
  gridSize,
  photoIndex
};
