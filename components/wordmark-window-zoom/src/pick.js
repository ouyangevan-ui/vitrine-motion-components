const HEADROOM = 1.1;
const GRID = 640;
const FINEST = 3;
function findThroughPoint({ draw, box, stage, span = null }) {
  const grain = Math.min(FINEST, GRID / Math.max(box.width, box.height, 1));
  const rim = 2;
  const cols = Math.ceil(box.width * grain) + rim * 2, rows = Math.ceil(box.height * grain) + rim * 2;
  const sheet = document.createElement("canvas");
  sheet.width = cols;
  sheet.height = rows;
  const pen = sheet.getContext("2d", { willReadFrequently: true });
  if (!pen) return null;
  pen.setTransform(grain, 0, 0, grain, rim - box.x * grain, rim - box.y * grain);
  draw(pen);
  const pixels = pen.getImageData(0, 0, cols, rows).data;
  const depth = new Float32Array(cols * rows), slant = Math.SQRT2;
  for (let row = 1; row < rows - 1; row++) {
    for (let col = 1; col < cols - 1; col++) {
      const at = row * cols + col;
      if (pixels[at * 4 + 3] > 127) depth[at] = Math.min(depth[at - 1] + 1, depth[at - cols] + 1, depth[at - cols - 1] + slant, depth[at - cols + 1] + slant);
    }
  }
  for (let row = rows - 2; row > 0; row--) {
    for (let col = cols - 2; col > 0; col--) {
      const at = row * cols + col;
      if (depth[at]) depth[at] = Math.min(depth[at], depth[at + 1] + 1, depth[at + cols] + 1, depth[at + cols + 1] + slant, depth[at + cols - 1] + slant);
    }
  }
  let best = null;
  for (let row = 1; row < rows - 1; row++) {
    const y = box.y + (row + 0.5 - rim) / grain;
    const tall = Math.max(y, stage.height - y);
    for (let col = 1; col < cols - 1; col++) {
      const steps = depth[row * cols + col];
      if (steps < 1.5) continue;
      const x = box.x + (col + 0.5 - rim) / grain;
      if (span && (x < span.from || x > span.to)) continue;
      const corner = Math.hypot(Math.max(x, stage.width - x), tall);
      const room = (steps - 0.5) / grain;
      if (!best || room / corner > best.room / best.corner) best = { x, y, room, corner };
    }
  }
  return best && { x: best.x, y: best.y, room: best.room, reach: best.corner / best.room * HEADROOM };
}
export {
  findThroughPoint
};
