function whenInView(scope, element, { amount = 0.2, once = true, margin = "0px", enter, leave } = {}) {
  let inside = false;
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const now = entry.isIntersecting && entry.intersectionRatio >= Math.min(amount, 0.999);
      if (now === inside) continue;
      inside = now;
      if (now) {
        enter?.(entry);
        if (once) stop();
      } else leave?.(entry);
    }
  }, { threshold: [0, amount], rootMargin: margin });
  watcher.observe(element);
  const stop = scope.observe(watcher);
  return { get inside() {
    return inside;
  }, stop };
}
export {
  whenInView
};
