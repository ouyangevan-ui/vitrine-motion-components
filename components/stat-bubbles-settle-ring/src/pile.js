const DT = 1 / 120;
const GRAVITY = 2600;
const E_BALL = 0.22;
const E_WALL = 0.18;
const DAMP = 0.996;
const CONTACT = 0.94;
const REST_SPEED = 6;
const REST_TIME = 0.25;
const BOUNCE_MIN = 60;
const ITERATIONS = 8;
const MOUTH = 40 * Math.PI / 180;
const TILT = 0.02, TILT_MAX = 14;
const STAT_SIZES = [0.42, 0.34, 0.44, 0.31, 0.38, 0.4, 0.33];
const PHOTO_SIZE = 0.36;
const START_X = [-0.28, 0.22, -0.08, 0.3, -0.2, 0.06, 0, 0.14];
function ringGeometry(W, H, narrow, still = false) {
  const R = narrow ? 0.46 * W : 0.46 * Math.min(W, H);
  const cx = 0.5 * W, cy = narrow && !still ? 0.56 * H : 0.5 * H;
  const shift = Math.max(0.5 * W - R - 0.04 * W, 0.3 * R);
  return { R, cx, cy, shift };
}
function ballSizes(R, count, { narrow = false, photo = true, scale = 1, fill = narrow ? 0.62 : 0.5 } = {}) {
  const grow = narrow ? 1.1 : 1;
  const sizes = Array.from({ length: count }, (_, k) => STAT_SIZES[k % STAT_SIZES.length] * R * grow);
  if (photo) sizes.push(PHOTO_SIZE * R * grow);
  const area = sizes.reduce((sum, d) => sum + Math.PI * d * d / 4, 0), room = fill * Math.PI * R * R / 2;
  const fit = area > room ? Math.sqrt(room / area) : 1;
  return sizes.map((d) => d * fit * scale);
}
function simulatePile({ R, diameters, gap, H, tilt = true, capAfterLast = 3, maxSeconds = 14 }) {
  const n = diameters.length;
  const r = Float64Array.from(diameters, (d) => d / 2);
  const w = Float64Array.from(r, (v) => 1 / (v * v));
  const x = new Float64Array(n), y = new Float64Array(n), vx = new Float64Array(n), vy = new Float64Array(n);
  const on = new Uint8Array(n), touch = new Uint8Array(n);
  const release = Array.from({ length: n }, (_, i) => Math.round(i * gap / DT));
  const startX = Array.from({ length: n }, (_, i) => R + START_X[i % START_X.length] * R);
  const startY = Array.from({ length: n }, (_, i) => -diameters[i]);
  const g = GRAVITY * H / 900;
  const cosMouth = Math.cos(MOUTH);
  const lastRelease = release[n - 1] || 0;
  const capStep = lastRelease + Math.round(capAfterLast / DT);
  const maxStep = Math.max(capStep, Math.round(maxSeconds / DT));
  const frames = new Float32Array((capStep + 1) * n * 3);
  let calm = 0, settled = -1, step = 0, recorded = -1;
  for (step = 0; step <= maxStep; step++) {
    for (let k = 0; k < n; k++) if (!on[k] && step >= release[k]) {
      on[k] = 1;
      x[k] = startX[k];
      y[k] = startY[k];
      vx[k] = 0;
      vy[k] = 0;
    }
    for (let k = 0; k < n; k++) {
      if (!on[k]) continue;
      vy[k] += g * DT;
      x[k] += vx[k] * DT;
      y[k] += vy[k] * DT;
      touch[k] = 0;
    }
    for (let pass = 0; pass < ITERATIONS; pass++) {
      for (let i = 0; i < n; i++) {
        if (!on[i]) continue;
        for (let j = i + 1; j < n; j++) {
          if (!on[j]) continue;
          const dx = x[j] - x[i], dy = y[j] - y[i], rr = r[i] + r[j], d2 = dx * dx + dy * dy;
          if (d2 >= (rr + 0.5) * (rr + 0.5)) continue;
          const d = Math.sqrt(d2) || 1e-6, nx = d2 ? dx / d : 0, ny = d2 ? dy / d : 1, overlap = rr - d, sum = w[i] + w[j];
          touch[i] = 1;
          touch[j] = 1;
          if (overlap > 0) {
            const push = overlap / sum;
            x[i] -= nx * push * w[i];
            y[i] -= ny * push * w[i];
            x[j] += nx * push * w[j];
            y[j] += ny * push * w[j];
          }
          const rv = (vx[j] - vx[i]) * nx + (vy[j] - vy[i]) * ny;
          if (rv < 0) {
            const e = -rv > BOUNCE_MIN ? E_BALL : 0, J = -(1 + e) * rv / sum;
            vx[i] -= J * w[i] * nx;
            vy[i] -= J * w[i] * ny;
            vx[j] += J * w[j] * nx;
            vy[j] += J * w[j] * ny;
          }
        }
      }
      for (let k = 0; k < n; k++) {
        if (!on[k]) continue;
        const dx = x[k] - R, dy = y[k] - R, d = Math.hypot(dx, dy), limit = R - r[k];
        if (d <= limit - 0.5 || d < 1e-6) continue;
        const ux = dx / d, uy = dy / d;
        if (uy <= -cosMouth) continue;
        touch[k] = 1;
        if (d > limit) {
          x[k] -= ux * (d - limit);
          y[k] -= uy * (d - limit);
        }
        const vn = vx[k] * ux + vy[k] * uy;
        if (vn > 0) {
          const e = vn > BOUNCE_MIN ? E_WALL : 0;
          vx[k] -= (1 + e) * vn * ux;
          vy[k] -= (1 + e) * vn * uy;
        }
      }
    }
    let fastest = 0, all = true;
    for (let k = 0; k < n; k++) {
      if (!on[k]) {
        all = false;
        continue;
      }
      const f = DAMP * (touch[k] ? CONTACT : 1);
      vx[k] *= f;
      vy[k] *= f;
      fastest = Math.max(fastest, Math.hypot(vx[k], vy[k]));
    }
    if (step <= capStep) {
      const base = step * n * 3;
      for (let k = 0; k < n; k++) {
        frames[base + k * 3] = on[k] ? x[k] : startX[k];
        frames[base + k * 3 + 1] = on[k] ? y[k] : startY[k];
        frames[base + k * 3 + 2] = tilt && on[k] ? Math.max(-TILT_MAX, Math.min(TILT_MAX, vx[k] * TILT)) : 0;
      }
      recorded = step;
    }
    calm = all && fastest < REST_SPEED ? calm + DT : 0;
    if (all && calm >= REST_TIME - 1e-9) {
      settled = step;
      break;
    }
  }
  const final = Array.from({ length: n }, (_, k) => ({ x: x[k], y: y[k] }));
  const endStep = settled >= 0 ? Math.min(settled, capStep) : capStep;
  return {
    n,
    R,
    r: Array.from(r),
    frames,
    recorded,
    release,
    final,
    settledAt: settled >= 0 ? settled * DT : null,
    end: endStep * DT,
    blend: settled < 0 || settled > capStep
  };
}
function poseAt(sim, t, out = []) {
  const { n, frames, recorded, release, final } = sim;
  const BLEND = 0.3;
  if (t >= sim.end + (sim.blend ? BLEND : 0)) {
    for (let k = 0; k < n; k++) out[k] = { x: final[k].x, y: final[k].y, deg: 0, shown: true };
    return out;
  }
  const at = Math.min(Math.max(0, t), sim.end) / DT, a = Math.min(Math.floor(at), recorded), b = Math.min(a + 1, recorded), f = at - a;
  const mix = sim.blend && t > sim.end ? (t - sim.end) / BLEND : 0;
  for (let k = 0; k < n; k++) {
    const pa = a * n * 3 + k * 3, pb = b * n * 3 + k * 3;
    let px = frames[pa] + (frames[pb] - frames[pa]) * f, py = frames[pa + 1] + (frames[pb + 1] - frames[pa + 1]) * f, deg = frames[pa + 2] + (frames[pb + 2] - frames[pa + 2]) * f;
    if (mix > 0) {
      px += (final[k].x - px) * mix;
      py += (final[k].y - py) * mix;
      deg *= 1 - mix;
    }
    out[k] = { x: px, y: py, deg, shown: at >= release[k] };
  }
  return out;
}
const pileTop = (sim) => Math.min(...sim.final.map((p, k) => p.y - sim.r[k]));
export {
  DT,
  PHOTO_SIZE,
  STAT_SIZES,
  ballSizes,
  pileTop,
  poseAt,
  ringGeometry,
  simulatePile
};
