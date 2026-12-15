import { clamp, approach } from "./ease.js";
function follow(scope, element, read, apply, smooth) {
  let target = 0, shown = -1, queued = false, stopLoop = null, stopped = false;
  const emit = (value) => {
    if (value === shown) return;
    shown = value;
    apply(value);
  };
  const chase = () => {
    if (stopLoop) return;
    stopLoop = scope.loop((_, delta) => {
      const next = approach(shown < 0 ? target : shown, target, delta, smooth);
      if (Math.abs(next - target) < 5e-4) {
        emit(target);
        stopLoop?.();
        stopLoop = null;
      } else emit(next);
    });
  };
  const measure = () => {
    queued = false;
    if (stopped) return;
    target = read();
    if (smooth > 0 && shown >= 0) chase();
    else emit(target);
  };
  const request = () => {
    if (queued || stopped) return;
    queued = true;
    scope.frame(measure);
  };
  const offScroll = scope.listen(window, "scroll", request, { passive: true });
  const offResize = scope.listen(window, "resize", request);
  const sizeWatch = new ResizeObserver(request);
  sizeWatch.observe(element);
  const offSize = scope.observe(sizeWatch);
  measure();
  return {
    get value() {
      return shown < 0 ? target : shown;
    },
    refresh() {
      target = read();
      shown = -1;
      emit(target);
    },
    stop() {
      stopped = true;
      offScroll();
      offResize();
      offSize();
      stopLoop?.();
      stopLoop = null;
    }
  };
}
function pinProgress(scope, track, apply, { smooth = 0, stage = null } = {}) {
  const read = () => {
    const box = track.getBoundingClientRect();
    const travel = box.height - (stage ? stage.offsetHeight : window.innerHeight);
    if (travel <= 0) return box.top <= 0 ? 1 : 0;
    return clamp(-box.top / travel);
  };
  return follow(scope, track, read, apply, smooth);
}
function passProgress(scope, element, apply, { smooth = 0 } = {}) {
  const read = () => {
    const box = element.getBoundingClientRect();
    return clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
  };
  return follow(scope, element, read, apply, smooth);
}
function scrollVelocity(scope, apply, { halfLife = 120 } = {}) {
  let lastY = window.scrollY, speed = 0, stopLoop = null;
  const wake = () => {
    if (stopLoop) return;
    stopLoop = scope.loop((_, delta) => {
      const y = window.scrollY;
      const instant = (y - lastY) / Math.max(delta, 1) * 1e3;
      lastY = y;
      speed = approach(speed, instant, delta, halfLife);
      if (Math.abs(speed) < 1 && instant === 0) {
        speed = 0;
        apply(0);
        stopLoop?.();
        stopLoop = null;
      } else apply(speed);
    });
  };
  const off = scope.listen(window, "scroll", wake, { passive: true });
  return { get value() {
    return speed;
  }, stop() {
    off();
    stopLoop?.();
    stopLoop = null;
  } };
}
export {
  passProgress,
  pinProgress,
  scrollVelocity
};
