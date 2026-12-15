import { clamp } from "./runtime/ease.js";
const qualityByHost = /* @__PURE__ */ new WeakMap();
function trackSpread(ctx, stage, paint) {
  const { scope, motion } = ctx;
  let quality = qualityByHost.get(ctx.host) || "full", h = 1, vh = 1, end = 0, travel = 1, pageTop = 0;
  let target = 0, drawn = 0, frame = 0, lastFrame = 0, listenedY = 0;
  let near = false, offScroll, watchdog, preview = null, initiallyVisible;
  const still = () => ctx.reduced || quality === "static" || vh < 520;
  const render = () => {
    const q = clamp(-drawn / h);
    const atPreview = preview && Math.abs(preview.y - window.scrollY) < 2;
    const complete = still() || ctx.editing || initiallyVisible || atPreview;
    const p = complete ? 1 : clamp((vh - drawn) / travel);
    const leave = still() ? 0 : atPreview ? preview.q : q;
    paint(p, leave, {
      still: still(),
      fixed: !motion.litFollow || still(),
      parallax: quality !== "simplified" && !navigator.connection?.saveData && !still() && !ctx.editing,
      settled: ctx.editing || still()
    });
  };
  const tick = (time) => {
    frame = 0;
    const dt = Math.max(0, time - lastFrame);
    lastFrame = time;
    drawn = target + (drawn - target) * Math.exp(-dt / Math.max(1, motion.glideMs / 3));
    if (Math.abs(drawn - target) < 0.2) drawn = target;
    render();
    if (drawn !== target) frame = requestAnimationFrame(tick);
  };
  function sample(snap = false) {
    listenedY = window.scrollY;
    target = stage.getBoundingClientRect().top;
    if (initiallyVisible === void 0) initiallyVisible = target < vh && target + h > 0;
    if (target >= vh || target <= 0) initiallyVisible = false;
    if (snap || still() || ctx.editing || motion.glideMs <= 0 || Math.abs(target - drawn) > 0.3 * vh) {
      cancelAnimationFrame(frame);
      frame = 0;
      drawn = target;
      render();
    } else if (!frame && drawn !== target) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!frame) render();
  }
  function refresh() {
    vh = Math.max(1, window.innerHeight);
    h = Math.max(1, stage.offsetHeight);
    pageTop = stage.getBoundingClientRect().top + window.scrollY;
    end = Math.max(0, document.documentElement.scrollHeight - vh);
    travel = Math.max(1, vh - Math.max(0, pageTop - end));
    sample(true);
  }
  const scroll = () => {
    if (preview && Math.abs(window.scrollY - preview.y) >= 2) preview = null;
    sample();
  };
  function proximity(value) {
    if (value === near) return;
    near = value;
    if (value) {
      offScroll = scope.listen(window, "scroll", scroll, { passive: true });
      watchdog = setInterval(() => {
        if (window.scrollY !== listenedY || frame && performance.now() - lastFrame > 100) sample(true);
      }, 150);
    } else {
      offScroll?.();
      clearInterval(watchdog);
    }
    refresh();
  }
  const io = new IntersectionObserver((entries) => proximity(entries.at(-1).isIntersecting), { rootMargin: "100% 0px" });
  scope.observe(io);
  io.observe(stage);
  scope.add(() => {
    cancelAnimationFrame(frame);
    clearInterval(watchdog);
  });
  refresh();
  function locate(id) {
    let y = pageTop, q = 0;
    if (id === "enter") y = pageTop - 0.05 * vh;
    else if (id === "leave") {
      q = 0.05;
      y += q * h;
    } else if (id === "lit-third") {
      const nav = stage.querySelector(".contents");
      const count = nav?.querySelectorAll(".entry").length || 0;
      q = count && count !== 4 ? 0.05 + 0.65 * (Math.min(2, count - 1) + 0.5) / count : 0.42;
      y += Math.min(q * h, Math.max(0, (nav?.offsetTop || 0) - 84));
    } else if (!["read", "photo", "title", "kicker", "indexLabel", "lede"].includes(id) && !/^(index\.|a11y\.|link\.)/.test(id)) return null;
    y = clamp(y, 0, end);
    preview = { y, q };
    if (Math.abs(window.scrollY - y) < 2) sample(true);
    return y;
  }
  return {
    refresh,
    locate,
    setQuality(mode) {
      quality = mode;
      qualityByHost.set(ctx.host, mode);
      refresh();
    },
    reveal(path) {
      const y = locate(path);
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        sample(true);
      }
    }
  };
}
export {
  trackSpread
};
