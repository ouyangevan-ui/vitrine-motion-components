import { createWall } from "./wall.js";
import { palette, photoBrightness, setShade } from "./shade.js";
const wallApis = /* @__PURE__ */ new WeakMap();
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (p) => 1 - (1 - clamp(p)) ** 3;
const rgb = (channels) => "rgb(" + channels.join(" ") + ")";
function setup(ctx) {
  const { make, text, mark, root, config, motion, scope } = ctx;
  const stage = make("section", "stage");
  const imagePlane = mark(make("div", "image-plane"), "a11y.wall");
  imagePlane.setAttribute("role", "img");
  imagePlane.setAttribute("aria-label", config.a11y.wall);
  const axis = make("div", "axis"), layer = make("div", "wall");
  axis.setAttribute("aria-hidden", "true");
  axis.append(layer);
  imagePlane.append(axis);
  const wash = make("div", "wash"), exitWash = make("div", "exit-wash");
  wash.dataset.colorRole = "field";
  const enter = make("div", "act-plane"), rest = make("div", "act-plane"), leave = make("div", "act-plane");
  enter.dataset.actBlock = "enter";
  rest.dataset.actBlock = "rest";
  leave.dataset.actBlock = "leave";
  const corner = make("div", "corner");
  const heading = make(motion.headingLevel === "h2" ? "h2" : "h1", "heading");
  const lines = [0, 1].filter((i) => config.title[i]?.trim()).map((i) => text("span", "line", "title." + i));
  for (const line of lines) {
    if (heading.firstChild) heading.append(document.createTextNode(" "));
    heading.append(line);
  }
  const kicker = config.kicker.trim() ? text("div", "kicker", "kicker") : null;
  if (kicker) corner.append(kicker);
  corner.append(heading);
  enter.append(corner);
  const lede = config.lede.trim() ? text("p", "lede", "lede") : null;
  const href = ctx.href("link.href");
  const link = config.link.label.trim() ? text(href ? "a" : "span", "link", "link.label") : null;
  if (href && link) link.setAttribute("href", href);
  const copy = lede || link ? make("div", "copy") : null;
  if (copy) {
    if (lede) copy.append(lede);
    if (link) copy.append(link);
    leave.append(copy);
  }
  const pause = make("button", "pause");
  pause.type = "button";
  const bars = mark(make("i", "pause-bars"), "a11y.pause");
  const arrow = mark(make("i", "play-arrow"), "a11y.play");
  bars.title = config.a11y.pause;
  arrow.title = config.a11y.play;
  bars.setAttribute("aria-hidden", "true");
  arrow.setAttribute("aria-hidden", "true");
  pause.append(bars, arrow);
  rest.append(imagePlane, wash, exitWash);
  stage.append(enter, rest, leave, pause);
  root.append(stage);
  const colours = palette(config.style, motion.palette === "theme");
  stage.style.setProperty("--wall-ground", rgb(colours.ground));
  stage.style.setProperty("--wall-light", rgb(colours.light));
  stage.style.setProperty("--ink-rgb", colours.ground.join(" "));
  stage.style.setProperty("--angle", motion.angle + "deg");
  if (config.font.serif) stage.style.setProperty("--serif-face", config.font.serif);
  if (config.font.body) stage.style.setProperty("--body-face", config.font.body);
  const photos = Array.from({ length: clamp(config.photos.length, 5, 10) }, (_, i) => {
    const path = "photos." + i + ".media", slot = ctx.slot(path), image = slot.firstElementChild;
    return { path, slot, image, background: image.getAttribute("src") ? "url(" + JSON.stringify(image.src) + ")" : "none" };
  });
  const wall = createWall(ctx, layer, photos);
  let W, H, viewport, maxScroll, short, quality = "full", staticMode, simple;
  let paused = false, decoded = false, brightest = null, near = false, visible = false;
  let current = 0, target = 0, idle = 0, lastOffset, lastProgress, frame = 0, previous = null;
  let armed = false, initial = true, selected = -1, preview = null, cancelResize, stopScroll;
  const mediaPrint = matchMedia("print");
  function mode() {
    staticMode = ctx.reduced || short || mediaPrint.matches || quality === "static";
    simple = quality === "simplified" || navigator.connection?.saveData === true || navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2;
    pause.hidden = staticMode || simple || !motion.idle || ctx.editing;
    pause.setAttribute("aria-pressed", String(paused));
    pause.setAttribute("aria-label", (paused ? arrow : bars).title);
    bars.hidden = paused;
    arrow.hidden = !paused;
  }
  function typeset() {
    stage.style.removeProperty("--fitted");
    const maxSize = parseFloat(getComputedStyle(heading).fontSize);
    const cornerWidth = parseFloat(getComputedStyle(corner).maxWidth);
    const width = Math.max(1, cornerWidth - 2);
    if (kicker) {
      kicker.style.letterSpacing = "";
      kicker.style.fontSize = "";
      if (W < 720 && kicker.offsetWidth > cornerWidth) {
        kicker.style.letterSpacing = "normal";
        let size = parseFloat(getComputedStyle(kicker).fontSize);
        while (kicker.offsetWidth > cornerWidth && size > 1) {
          size = Math.max(1, size - 0.5);
          kicker.style.fontSize = size + "px";
        }
      }
    }
    if (lede) {
      lede.style.fontSize = "";
      if (W < 720) {
        let size = 15;
        while (size > 10 && lede.offsetHeight > 5 * size * 1.4 + 1) lede.style.fontSize = --size + "px";
      }
    }
    for (const line of lines) {
      line.style.textWrap = "";
      line.style.whiteSpace = "pre";
      line.style.maxWidth = "";
      if (W < 720 && line.offsetWidth > width * 1.35) {
        line.style.whiteSpace = "normal";
        line.style.maxWidth = width + "px";
        line.style.textWrap = "balance";
      }
    }
    function fits(size) {
      stage.style.setProperty("--fitted", size + "px");
      if (lines.some((line) => line.offsetWidth > width || line.offsetHeight > size * 1.8 + 1)) return false;
      if (!copy) return true;
      const copyRight = copy.offsetLeft + copy.offsetWidth + 24, copyBottom = copy.offsetTop + copy.offsetHeight + 24;
      return [kicker, ...lines].filter(Boolean).every((el) => {
        const x = corner.offsetLeft + el.offsetLeft;
        const y = corner.offsetTop + el.offsetTop;
        return x >= copyRight || y >= copyBottom || y + el.offsetHeight < copy.offsetTop - 20;
      });
    }
    if (!fits(maxSize)) {
      let low = 1, high = maxSize;
      for (let i = 0; i < 11; i++) {
        const mid = (low + high) / 2;
        if (fits(mid)) low = mid;
        else high = mid;
      }
      fits(low);
    }
    const zones = [];
    for (const el of [kicker, ...lines, copy].filter(Boolean)) {
      const local = el === copy;
      const x = (local ? 0 : corner.offsetLeft) + el.offsetLeft;
      const y = (local ? 0 : corner.offsetTop) + el.offsetTop;
      const large = lines.includes(el) && parseFloat(getComputedStyle(el).fontSize) >= 24;
      zones.push({ x, y, bottom: y + el.offsetHeight, ratio: large ? 3.1 : 4.6, plate: local ? 0.86 : 0 });
    }
    setShade(stage, motion, colours, brightest, zones, W, H);
  }
  function enterPart(node, p, x, y) {
    if (!node) return;
    node.style.opacity = p === 1 ? "" : String(p);
    node.style.clipPath = p === 0 ? "inset(50%)" : "";
    node.style.transform = p === 1 ? "" : "translate3d(" + x * (1 - p) + "px," + y * (1 - p) + "px,0)";
  }
  function draw(force = false) {
    const t = staticMode ? 0 : current;
    const offset = staticMode ? 0 : idle - motion.travel * H * t;
    if (force || offset !== lastOffset) {
      wall.move(offset);
      lastOffset = offset;
    }
    const progress = ctx.editing || selected >= 0 || preview || !armed ? Math.max(0, t) : t;
    if (!force && progress === lastProgress) {
      if (progress > -0.85 && progress < -0.25) wall.unfold(progress, simple);
      return;
    }
    lastProgress = progress;
    wall.unfold(progress, simple);
    lines.forEach((line, i) => enterPart(line, smooth((progress + 0.55) / 0.4), 56 * (i + 1), 0));
    const k = smooth((progress + 0.6) / 0.4);
    enterPart(kicker, k, 28, 0);
    if (kicker) kicker.style.setProperty("--rule", k);
    const p = smooth((progress + 0.4) / 0.3);
    enterPart(copy, p, 0, 16);
    if (copy) copy.inert = p === 0;
    corner.style.transform = "translateY(" + -28 * Math.max(0, t) + "px)";
    exitWash.style.opacity = 0.12 * Math.max(0, t);
  }
  function drifting() {
    return near && visible && decoded && !document.hidden && !staticMode && !simple && !ctx.editing && selected < 0 && !preview && !paused && motion.idle > 0;
  }
  function tick(now) {
    frame = 0;
    const dt = previous === null ? 0 : Math.min(64, now - previous);
    previous = now;
    if (drifting()) idle -= dt * motion.idle / 1e3;
    const blending = motion.glideMs > 0 && !staticMode && !preview && selected < 0;
    current += (target - current) * (blending ? 1 - Math.exp(-dt / motion.glideMs) : 1);
    if (Math.abs(target - current) < 1e-4) current = target;
    draw();
    if (drifting() || current !== target) schedule();
    else previous = null;
  }
  function schedule() {
    if (!frame && near && !document.hidden && !staticMode) frame = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = null;
  }
  function scroll(snap = false) {
    const top = stage.getBoundingClientRect().top;
    if (top >= viewport - 1) armed = true;
    const endTop = Math.max(0, window.scrollY + top - maxScroll);
    const raw = top >= endTop ? -clamp((top - endTop) / Math.max(1, viewport - endTop)) : clamp(-top / H);
    if (preview && Math.abs(window.scrollY - preview.y) <= 2) target = preview.t;
    else {
      if (preview && !snap) preview = null;
      target = selected >= 0 ? 0 : raw;
    }
    if (initial || snap || !motion.glideMs || staticMode) {
      current = target;
      draw(initial || snap);
    }
    initial = false;
    schedule();
  }
  function measure() {
    const width = Math.max(1, stage.clientWidth), height = Math.max(1, stage.clientHeight);
    viewport = Math.max(1, window.innerHeight);
    short = viewport < 520;
    maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport);
    mode();
    if (width !== W || height !== H) {
      W = width;
      H = height;
      wall.resize(W, H);
    }
    typeset();
    scroll(true);
    if (staticMode) stop();
  }
  function queueMeasure() {
    cancelResize?.();
    cancelResize = scope.later(measure, 150);
  }
  scope.listen(pause, "click", () => {
    paused = !paused;
    mode();
    schedule();
  });
  scope.listen(document, "visibilitychange", () => {
    stop();
    if (!document.hidden) scroll(true);
  });
  scope.listen(window, "resize", queueMeasure);
  scope.listen(mediaPrint, "change", measure);
  const resize = new ResizeObserver(queueMeasure);
  resize.observe(stage);
  resize.observe(document.documentElement);
  if (document.body) resize.observe(document.body);
  scope.observe(resize);
  scope.add(stop);
  measure();
  const proximity = new IntersectionObserver((entries) => {
    const next = entries.at(-1).isIntersecting;
    if (next === near) return;
    near = next;
    if (near) {
      stopScroll = scope.listen(window, "scroll", () => scroll(), { passive: true });
      scroll(true);
    } else {
      stopScroll?.();
      stop();
    }
  }, { rootMargin: "50% 0px" });
  proximity.observe(stage);
  scope.observe(proximity);
  const visibility = new IntersectionObserver((entries) => {
    visible = entries.at(-1).intersectionRatio >= 0.3;
    if (!visible) previous = null;
    schedule();
  }, { threshold: [0, 0.3] });
  visibility.observe(stage);
  scope.observe(visibility);
  document.fonts?.ready.then(() => {
    if (scope.alive) measure();
  });
  if (document.fonts) scope.listen(document.fonts, "loadingdone", queueMeasure);
  Promise.all(photos.map(photoBrightness)).then((values) => {
    if (!scope.alive) return;
    brightest = values.includes(null) ? null : Math.max(...values);
    decoded = true;
    wall.refreshPhotos();
    typeset();
    draw(true);
    schedule();
  });
  function inspectMedia() {
    return photos.map((p, i) => {
      const rect = wall.cell(i).getBoundingClientRect();
      return {
        key: p.path,
        path: p.path,
        label: "" + (i + 1),
        labelEn: "Photo " + (i + 1),
        reference: { width: 900, height: 1200 },
        asset: { width: p.image.naturalWidth, height: p.image.naturalHeight },
        display: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
        src: config.photos[i]?.media?.src || ""
      };
    });
  }
  function clear() {
    selected = -1;
    preview = null;
    wall.clear();
    scroll(true);
  }
  function locate(id) {
    const stops = { enter: -0.05, rest: 0, leave: 0.05, drifted: 0.5 };
    if (!Object.hasOwn(stops, id)) return null;
    const t = stops[id], top = window.scrollY + stage.getBoundingClientRect().top;
    const y = clamp(top + t * (t < 0 ? viewport : H), 0, maxScroll);
    selected = -1;
    wall.clear();
    preview = { t, y };
    current = target = t;
    draw(true);
    return y;
  }
  function reveal(path) {
    const index = photos.findIndex((p) => p.path === path);
    if (index < 0) throw new TypeError("Unknown media path");
    preview = null;
    selected = index;
    stage.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    current = target = 0;
    draw(true);
    wall.focus(index);
    draw(true);
    return inspectMedia()[index];
  }
  const api = {
    inspectMedia,
    reveal,
    clear,
    locate,
    refresh: measure,
    setQuality(value) {
      quality = value;
      measure();
    }
  };
  wallApis.set(ctx.host, api);
  scope.add(() => wallApis.delete(ctx.host));
  return api;
}
export {
  setup,
  wallApis
};
