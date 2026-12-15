const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const lerp = (from, to, t) => from + (to - from) * t;
function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease) {
  if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
  let t = clamp((value - inLow) / (inHigh - inLow));
  if (ease) t = ease(t);
  return lerp(outLow, outHigh, t);
}
const segment = (progress, start, end, ease) => remap(progress, start, end, 0, 1, ease);
const linear = (t) => t;
const inQuad = (t) => t * t;
const outQuad = (t) => 1 - (1 - t) * (1 - t);
const inOutQuad = (t) => t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
const inCubic = (t) => t * t * t;
const outCubic = (t) => 1 - (1 - t) ** 3;
const inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
const outQuart = (t) => 1 - (1 - t) ** 4;
const inOutQuart = (t) => t < 0.5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4;
const outExpo = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t);
const inOutSine = (t) => 0.5 - Math.cos(Math.PI * t) / 2;
const outBack = (amount = 1.4) => (t) => {
  const u = t - 1;
  return 1 + u * u * ((amount + 1) * u + amount);
};
const outBounce = (bounces = 3, decay = 0.35) => {
  const ratio = Math.sqrt(decay);
  let total = 1;
  for (let i = 1, span = 2 * ratio; i <= bounces; i++, span *= ratio) total += span;
  return (t) => {
    if (t >= 1) return 1;
    let time = t * total;
    if (time < 1) return time * time;
    time -= 1;
    let span = 2 * ratio, height = decay;
    for (let i = 0; i < bounces; i++) {
      if (time < span) {
        const half = span / 2, x = (time - half) / half;
        return 1 - height * (1 - x * x);
      }
      time -= span;
      span *= ratio;
      height *= decay;
    }
    return 1;
  };
};
function toLinearCss(ease, steps = 24) {
  const points = [];
  for (let i = 0; i <= steps; i++) points.push(+ease(i / steps).toFixed(4));
  return `linear(${points.join(", ")})`;
}
const approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);
export {
  approach,
  clamp,
  inCubic,
  inOutCubic,
  inOutQuad,
  inOutQuart,
  inOutSine,
  inQuad,
  lerp,
  linear,
  outBack,
  outBounce,
  outCubic,
  outExpo,
  outQuad,
  outQuart,
  remap,
  segment,
  toLinearCss
};
