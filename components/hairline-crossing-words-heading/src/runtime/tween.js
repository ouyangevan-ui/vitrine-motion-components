import { outCubic } from "./ease.js";
function tween(scope, { from = 0, to = 1, duration = 600, delay = 0, ease = outCubic, update, done }) {
  let stop = () => {
  }, settled = false, resolve;
  const finished = new Promise((r) => {
    resolve = r;
  });
  const settle = (completed) => {
    if (settled) return;
    settled = true;
    stop();
    resolve(completed);
  };
  if (duration <= 0 && delay <= 0) {
    update?.(to, 1);
    done?.();
    settle(true);
    return { cancel() {
    }, finish() {
    }, finished };
  }
  let startTime = 0;
  stop = scope.loop((time) => {
    if (!startTime) startTime = time + delay;
    if (time < startTime) return;
    const t = duration > 0 ? Math.min(1, (time - startTime) / duration) : 1;
    update?.(from + (to - from) * ease(t), t);
    if (t >= 1) {
      done?.();
      settle(true);
    }
  });
  scope.add(() => settle(false));
  return {
    cancel() {
      settle(false);
    },
    finish() {
      if (!settled) {
        update?.(to, 1);
        done?.();
        settle(true);
      }
    },
    finished
  };
}
function animate(scope, element, keyframes, options) {
  const anim = element.animate(keyframes, { fill: "both", ...options });
  scope.animation(anim);
  return anim;
}
export {
  animate,
  tween
};
