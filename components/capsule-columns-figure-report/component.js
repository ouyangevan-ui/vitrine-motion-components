/*! capsule-columns-figure-report · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var CapsuleColumnsFigureReport = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // components/capsule-columns-figure-report/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/capsule-columns-figure-report/src/runtime/scope.js
  function createScope() {
    const undo = /* @__PURE__ */ new Set();
    let alive = true;
    const add = (fn) => {
      if (!alive) {
        fn();
        return () => {
        };
      }
      undo.add(fn);
      return () => {
        if (undo.delete(fn)) fn();
      };
    };
    return {
      get alive() {
        return alive;
      },
      add,
      listen(target, type, handler, options) {
        target.addEventListener(type, handler, options);
        return add(() => target.removeEventListener(type, handler, options));
      },
      later(fn, ms) {
        let cancel = () => {
        };
        const id = setTimeout(() => {
          cancel();
          if (alive) fn();
        }, ms);
        const off = add(() => clearTimeout(id));
        cancel = off;
        return off;
      },
      frame(fn) {
        let cancel = () => {
        };
        const id = requestAnimationFrame((time) => {
          cancel();
          if (alive) fn(time);
        });
        const off = add(() => cancelAnimationFrame(id));
        cancel = off;
        return off;
      },
      loop(fn) {
        let id = 0, last = 0, running = true;
        const tick = (time) => {
          if (!running) return;
          const delta = last ? Math.min(time - last, 100) : 16;
          last = time;
          id = requestAnimationFrame(tick);
          fn(time, delta);
        };
        id = requestAnimationFrame(tick);
        return add(() => {
          running = false;
          cancelAnimationFrame(id);
        });
      },
      observe(observer) {
        return add(() => observer.disconnect());
      },
      animation(anim) {
        return add(() => anim.cancel());
      },
      dispose() {
        if (!alive) return;
        alive = false;
        const pending = [...undo].reverse();
        undo.clear();
        for (const fn of pending) {
          try {
            fn();
          } catch {
          }
        }
      }
    };
  }

  // components/capsule-columns-figure-report/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/capsule-columns-figure-report/src/runtime/media.js
  var percent = (entry, axis) => {
    const point = entry?.focalPoint;
    if (point && Number.isFinite(point[axis])) return Math.min(100, Math.max(0, point[axis] * 100));
    const raw = entry?.[axis === "x" ? "focalX" : "focalY"];
    return Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : 50;
  };
  var fitOf = (entry, slot) => {
    const wanted = entry?.fitMode;
    if (wanted === "contain" || wanted === "cover") return wanted;
    return slot?.fit === "contain" ? "contain" : "cover";
  };
  var assetRatioOf = (entry, slot) => {
    if (!slot?.resize || entry?.geometryMode !== "asset") return null;
    const width = Number(entry.assetWidth), height = Number(entry.assetHeight);
    return width > 0 && height > 0 ? [width, height] : null;
  };
  function buildSlot(scope, entry, path, { className = "", label = "", still = false, slot = null } = {}) {
    const box = document.createElement("div");
    box.className = className ? `slot ${className}` : "slot";
    box.dataset.mediaPath = path;
    box.dataset.slot = path;
    const ratio = assetRatioOf(entry, slot);
    if (ratio) {
      box.classList.add("follows-asset");
      box.style.setProperty("--asset-ratio", `${ratio[0]} / ${ratio[1]}`);
    }
    const video = entry?.type === "video";
    const node = document.createElement(video ? "video" : "img");
    let address = typeof entry?.src === "string" ? entry.src : "";
    if (typeof Blob === "function" && entry?.file instanceof Blob) {
      const local = URL.createObjectURL(entry.file);
      address = local;
      scope.add(() => URL.revokeObjectURL(local));
    }
    node.style.objectFit = fitOf(entry, slot);
    node.style.objectPosition = `${percent(entry, "x")}% ${percent(entry, "y")}%`;
    if (video) {
      node.muted = true;
      node.defaultMuted = true;
      node.loop = true;
      node.playsInline = true;
      node.preload = "auto";
      if (typeof entry?.alt === "string" && entry.alt) node.setAttribute("aria-label", entry.alt);
      if (address) node.src = address;
      if (!still && address) node.play()?.catch(() => {
      });
      scope.add(() => {
        node.pause();
        node.removeAttribute("src");
        node.load();
      });
    } else {
      node.alt = typeof entry?.alt === "string" ? entry.alt : "";
      node.decoding = "async";
      node.draggable = false;
      if (address) node.src = address;
      scope.add(() => node.removeAttribute("src"));
    }
    box.append(node);
    return box;
  }

  // components/capsule-columns-figure-report/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/capsule-columns-figure-report/src/runtime/form.js
  function demoForm(onSubmit = null) {
    return {
      attach(form, messages = {}) {
        const status = form.querySelector("[data-form-status]") || form.parentNode?.querySelector?.("[data-form-status]") || form.getRootNode().querySelector?.("[data-form-status]");
        const set = (state, text, detail = {}) => {
          form.dataset.formState = state;
          if (status && text !== void 0) status.textContent = text;
          form.dispatchEvent(new CustomEvent("vitrine-form", { detail: { state, ...detail } }));
        };
        const onSubmitEvent = async (event) => {
          event.preventDefault();
          if (form.dataset.formState === "sending") return;
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }
          set("sending", "");
          try {
            if (typeof onSubmit === "function") await onSubmit(new FormData(form));
            else await new Promise((resolve) => setTimeout(resolve, 1100));
            set("sent", messages.sent || "Thanks, sent.");
          } catch {
            set("failed", messages.failed || "Something went wrong. Please try again.");
          }
        };
        const onInput = () => {
          if (["sent", "failed"].includes(form.dataset.formState)) set("idle", "");
        };
        form.addEventListener("submit", onSubmitEvent);
        form.addEventListener("input", onInput);
        form.addEventListener("change", onInput);
        form.dataset.formState = "idle";
        return () => {
          form.removeEventListener("submit", onSubmitEvent);
          form.removeEventListener("input", onInput);
          form.removeEventListener("change", onInput);
          delete form.dataset.formState;
        };
      }
    };
  }

  // components/capsule-columns-figure-report/src/runtime/element.js
  var copy = (value) => structuredClone(value);
  var isPlain = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && !(typeof Blob === "function" && value instanceof Blob);
  var readPath = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  function fillFrom(base, given) {
    if (given === void 0 || given === null) return copy(base);
    if (Array.isArray(base)) {
      if (!Array.isArray(given)) return copy(base);
      if (!base.length) return copy(given);
      return given.map((item, index) => fillFrom(base[Math.min(index, base.length - 1)], item));
    }
    if (isPlain(base)) {
      if (!isPlain(given)) return copy(base);
      const merged = {};
      for (const key of Object.keys(base)) merged[key] = fillFrom(base[key], given[key]);
      for (const key of Object.keys(given)) if (!(key in base)) merged[key] = copy(given[key]);
      return merged;
    }
    if (typeof base === "string") return typeof given === "string" ? given : String(given);
    if (typeof base === "number") {
      const number = Number(given);
      return Number.isFinite(number) ? number : base;
    }
    if (typeof base === "boolean") return Boolean(given);
    return copy(given);
  }
  var kebab = (name) => name.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
  var SHELL_CSS = `
:host{display:block;position:relative;inline-size:100%;
  font-family:var(--font-family,system-ui,-apple-system,"Segoe UI",sans-serif);
  color:var(--ink,#16181c);line-height:1.4;-webkit-text-size-adjust:100%;text-size-adjust:100%}
:host([hidden]){display:none}
.root,.root *,.root *::before,.root *::after{box-sizing:border-box}
.root{position:relative;inline-size:100%}
.slot{position:relative;overflow:hidden}
.slot>img,.slot>video{display:block;inline-size:100%;block-size:100%}
.slot.follows-asset{aspect-ratio:var(--asset-ratio)}
.root :focus-visible{outline:2px solid currentColor;outline-offset:3px}
.sr-only{position:absolute;inline-size:1px;block-size:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
  function defineElement(spec) {
    const { tag, defaults: defaults2, fields = [], slots = [], links = [], motions = [], css: css2 = "", setup: setup2 } = spec;
    const ranges = { ...spec.ranges || {} };
    for (const item of motions) if (item.type === "range" && item.path?.startsWith("motion.")) ranges[item.path.slice(7)] = [item.min, item.max];
    function normalise(given) {
      const config = fillFrom(defaults2, given);
      for (const field of fields) {
        const holderPath = field.path.split(".");
        const last = holderPath.pop();
        const holder = holderPath.length ? readPath(config, holderPath.join(".")) : config;
        if (!holder || typeof holder[last] !== "string") continue;
        const letters = Array.from(holder[last]);
        if (letters.length > field.maxLength) holder[last] = letters.slice(0, field.maxLength).join("");
      }
      if (isPlain(config.motion)) {
        for (const [name, [low, high]] of Object.entries(ranges)) {
          if (typeof config.motion[name] === "number") config.motion[name] = Math.min(high, Math.max(low, config.motion[name]));
        }
      }
      return config;
    }
    class Part extends HTMLElement {
      #config = null;
      #forced = null;
      #scope = null;
      #api = null;
      formApi = null;
      constructor() {
        super();
        this.attachShadow({ mode: "open" });
      }
      set config(value) {
        this.#config = normalise(value);
        if (this.isConnected) this.restart();
      }
      get config() {
        return copy(this.#config);
      }
      set reduced(value) {
        const next = value === null || value === void 0 ? null : Boolean(value);
        if (next === this.#forced) return;
        this.#forced = next;
        if (this.#scope) this.restart();
      }
      get reduced() {
        return this.#forced;
      }
      connectedCallback() {
        if (!this.#config) this.#config = normalise(void 0);
        this.start();
      }
      disconnectedCallback() {
        this.stop();
      }
      start() {
        if (this.#scope || !this.#config) return;
        const scope = this.#scope = createScope();
        const config = this.#config;
        const reduced = isReduced(this.#forced);
        const sheet = document.createElement("style");
        sheet.textContent = SHELL_CSS + css2;
        const root = document.createElement("div");
        root.className = "root";
        this.shadowRoot.replaceChildren(sheet, root);
        this.toggleAttribute("data-reduced", reduced);
        const painted = [];
        if (isPlain(config.style)) {
          for (const [name, value] of Object.entries(config.style)) {
            if (typeof value !== "string" && typeof value !== "number") continue;
            const variable = "--" + kebab(name);
            this.style.setProperty(variable, String(value));
            painted.push(variable);
          }
        }
        scope.add(() => {
          for (const variable of painted) this.style.removeProperty(variable);
        });
        const make = (name, className, text2) => {
          const node = document.createElement(name);
          if (className) node.className = className;
          if (text2 !== void 0) node.textContent = text2;
          return node;
        };
        const mark = (node, path) => {
          node.dataset.field = path;
          return node;
        };
        const text = (name, className, path) => mark(make(name, className, String(readPath(config, path) ?? "")), path);
        const href = (path) => {
          const field = links.find((item) => item.path === path);
          return safeHref(readPath(config, path), field?.maxLength ?? 2048);
        };
        this.#api = setup2({
          host: this,
          root,
          config,
          scope,
          reduced,
          motion: isPlain(config.motion) ? config.motion : {},
          make,
          text,
          mark,
          href,
          form: this.formApi || demoForm(),
          editing: false,
          replayOnReturn: () => () => {
          },
          ratio: (path) => {
            const pair = assetRatioOf(readPath(config, path), slots.find((item) => item.path === path));
            return pair ? pair[0] / pair[1] : null;
          },
          slot: (path, options = {}) => {
            const declared = slots.find((item) => item.path === path) || null;
            return buildSlot(scope, readPath(config, path), path, { still: reduced, slot: declared, ...options });
          }
        }) || {};
        if (this.#forced === null) watchReduced(scope, () => this.restart());
      }
      stop() {
        if (!this.#scope) return;
        this.#scope.dispose();
        this.#scope = null;
        this.#api = null;
        this.shadowRoot.replaceChildren();
      }
      restart() {
        this.stop();
        if (this.isConnected) this.start();
      }
      refresh() {
        this.#api?.refresh?.();
      }
    }
    if (!customElements.get(tag)) customElements.define(tag, Part);
    function mount2(container, { config, reducedMotion = null, onSubmit = null } = {}) {
      let content = normalise(config);
      let forced = reducedMotion;
      const build = () => {
        const element = document.createElement(tag);
        element.formApi = demoForm(onSubmit);
        element.reduced = forced;
        element.config = content;
        return element;
      };
      let current = build();
      container.append(current);
      return {
        get element() {
          return current;
        },
        getConfig() {
          return copy(content);
        },
        update(next) {
          content = normalise(next);
          const element = build();
          current.replaceWith(element);
          current = element;
          return this;
        },
        refresh() {
          current?.refresh();
        },
        setReducedMotion(value) {
          forced = value ?? null;
          current.reduced = forced;
        },
        destroy() {
          current?.remove();
          current = null;
        }
      };
    }
    return { tagName: tag, defaults: copy(defaults2), mount: mount2 };
  }

  // components/capsule-columns-figure-report/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/capsule-columns-figure-report/src/effect.js
  var MAX_FIG = 3;
  var MAX_SH = 6;
  var POLL = 150;
  var STALL = 100;
  var HALF = 58;
  var JUMP = 0.3;
  var FLOOR = 0.4;
  var HOLD = 0.92;
  var seg = (v, a, b) => clamp((v - a) / (b - a));
  var r2 = (v) => Math.round(v * 100) / 100;
  var r4 = (v) => Math.round(v * 1e4) / 1e4;
  var px = (v) => `${r2(v)}px`;
  var bump = (u) => Math.sin(Math.PI * u) ** 2;
  function plan(has2, has3) {
    const pre = 0.1, A1 = 0.8, C = 0.2, A2 = 0.7, A3 = 0.6, tail = 0.1;
    const acts = [{ key: "act1", s: pre, len: A1 }], changes = [];
    let x = pre + A1;
    if (has2) {
      changes.push({ s: x, len: C });
      acts.push({ key: "act2", s: x + C, len: A2 });
      x += C + A2;
    }
    if (has3) {
      changes.push({ s: x, len: C });
      acts.push({ key: "act3", s: x + C, len: A3 });
      x += C + A3;
    }
    return { pre, acts, changes, tail, T: x + tail };
  }
  var xDone = (L, i) => {
    const A = L.acts[i], held = A.s + HOLD * A.len;
    return i === L.acts.length - 1 ? (held + L.T) / 2 : (held + A.s + A.len) / 2;
  };
  function timeline() {
    const L = plan(true, true);
    const out = [{ id: "head", start: 0, end: 1 }];
    L.acts.forEach((A, i) => {
      const from = i === 0 ? 0 : L.changes[i - 1].s;
      const to = i === L.acts.length - 1 ? L.T : L.changes[i].s;
      out.push({ id: A.key, start: +(1 + from).toFixed(4), end: +(1 + to).toFixed(4) });
    });
    return out;
  }
  var PREVIEW_POINTS = (() => {
    const L = plan(true, true), tl = timeline();
    const at = (i) => {
      const act = tl[i + 1];
      return r4((1 + xDone(L, i) - act.start) / (act.end - act.start));
    };
    return { figures: ["act1", at(0)], shares: ["act2", at(1)], dots: ["act3", at(2)] };
  })();
  var DEF = {
    paper: "#fbf5ea",
    ink: "#1e2a30",
    muted: "#59636a",
    line: "#d9cdb9",
    track: "#efe4d1",
    card: "#ffffff",
    tint: "#f2d9b8",
    accent: "#e9a21e",
    onAccent: "#1e2a30",
    accent2: "#2d6a5c",
    base: "#f7f4ee",
    text: "#1c1f24",
    subtle: "#5a5f68",
    rule: "#dcd7cd",
    highlight: "#c0532b",
    surface: "#ffffff"
  };
  var rgbOf = (value) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const hex = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  var luminance = (rgb) => {
    const [r, g, b] = rgb.map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  var contrast = (a, b) => {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  var mixRgb = (a, b, p) => a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
  var hexOf = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
  var WHITE = [255, 255, 255];
  var BLACK = [0, 0, 0];
  var away = (bg) => contrast(WHITE, bg) >= contrast(BLACK, bg) ? WHITE : BLACK;
  var best = (bg, list) => list.reduce((a, b) => contrast(b, bg) > contrast(a, bg) ? b : a);
  var lift = (colour, bg, min) => {
    if (contrast(colour, bg) >= min) return colour;
    const end = away(bg);
    if (contrast(end, bg) < min) return end;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (contrast(mixRgb(end, colour, mid), bg) >= min) hi = mid;
      else lo = mid;
    }
    return mixRgb(end, colour, hi);
  };
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  var fitGround = (bg, toward, pairs) => {
    const ok = (c) => pairs.every(([fg, min]) => contrast(fg, c) >= min);
    if (ok(bg)) return bg;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (ok(mixRgb(toward, bg, mid))) hi = mid;
      else lo = mid;
    }
    return mixRgb(toward, bg, hi);
  };
  var gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var toHsl = ([r, g, b]) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  };
  var fromHsl = ([h, s, l]) => {
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0), f(8), f(4)].map((v) => Math.round(v * 255));
  };
  var hueToward = (rgb, target, amount, sat) => {
    const [h, s, l] = toHsl(rgb);
    const d = (target - h + 540) % 360 - 180;
    return fromHsl([(h + d * amount + 360) % 360, sat ?? s, l]);
  };
  var rotate = (rgb, deg) => {
    const [h, s, l] = toHsl(rgb);
    return fromHsl([(h + deg + 360) % 360, Math.max(s, 0.35), l]);
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const own = (key, ...hostWrites) => {
      const v = rgbOf(style[key]);
      if (!v) return false;
      const hex = hexOf(v);
      return hex !== DEF[key] && !hostWrites.some((k) => {
        const o = rgbOf(style[k]);
        return o && hexOf(o) === hex;
      });
    };
    const theme = palette === "theme";
    let pg, tx, mu, ln, tk, cd, tn, ac, oa, a2;
    if (theme) {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.18);
      ac = get("highlight");
      tk = own("track", "surface") && within(get("track"), pg, 1.03, 1.8) ? get("track") : mixRgb(tx, pg, 0.07);
      const sf = get("surface");
      cd = own("card", "surface") ? get("card") : contrast(sf, pg) < 1.04 || !sameSide(sf, tx, pg) && contrast(sf, pg) > 1.5 ? mixRgb(tx, pg, 0.04) : sf;
      if (contrast(cd, pg) < 1.04) cd = mixRgb(tx, pg, luminance(pg) > 0.5 ? 0.04 : 0.08);
      tn = own("tint", "surface") ? get("tint") : mixRgb(ac, pg, 0.28);
      a2 = own("accent2", "highlight") ? get("accent2") : rotate(ac, 150);
      oa = own("onAccent", "text") ? get("onAccent") : best(ac, [tx, pg]);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("base"), get("text")]), pg, 7);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line");
      ln = within(line, pg, 1.08, 2.6) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.18);
      ac = get("accent");
      if (gap(ac, pg) < 24) ac = hueToward(ac, 42, 0.5, 0.75);
      const track = get("track");
      tk = within(track, pg, 1.03, 1.8) && sameSide(track, tx, pg) ? track : mixRgb(tx, pg, 0.07);
      const card = get("card");
      cd = within(card, pg, 1, 1.4) && (sameSide(card, tx, pg) || contrast(card, pg) < 1.06) ? card : mixRgb(away(tx), pg, 0.5);
      const tint = get("tint");
      tn = within(tint, pg, 1.04, 2.2) && sameSide(tint, tx, pg) ? tint : mixRgb(ac, pg, 0.28);
      a2 = get("accent2");
      oa = get("onAccent");
    }
    mu = lift(mu, pg, 4.5);
    ac = lift(ac, pg, 1.9);
    oa = contrast(oa, ac) >= 4.5 ? oa : lift(best(ac, [oa, tx, pg]), ac, 4.5);
    cd = fitGround(cd, away(tx), [[tx, 7]]);
    if (contrast(tn, pg) < 1.2) tn = mixRgb(ac, pg, 0.4);
    tn = fitGround(tn, away(tx), [[tx, 4.5]]);
    if (contrast(tn, pg) < 1.12) tn = mixRgb(ac, pg, 0.55);
    const a2t = lift(a2, pg, 4.5);
    let a2g = lift(a2, pg, 3);
    if (contrast(a2g, tk) < 3) a2g = lift(a2g, tk, 3);
    const out = { pg, tx, mu, ln, tk, cd, tn, ac, oa, a2t, a2g };
    for (const key of Object.keys(out)) out[key] = hexOf(out[key]);
    return out;
  }
  var firstNum = (s) => {
    const m = /\d[\d,]*(?:\.\d+)?|\.\d+/.exec(String(s ?? ""));
    if (!m) return null;
    const v = parseFloat(m[0].replace(/,/g, ""));
    return Number.isFinite(v) ? v : null;
  };
  var allNums = (s) => [...String(s ?? "").matchAll(/\d[\d,]*(?:\.\d+)?/g)].map((m) => parseFloat(m[0].replace(/,/g, ""))).filter(Number.isFinite);
  var dotRatio = (s) => {
    const str = String(s ?? "");
    const pct = /(\d+(?:\.\d+)?)\s*%/.exec(str);
    if (pct) return clamp(parseFloat(pct[1]) / 100);
    const n = allNums(str);
    if (n.length >= 2 && n[1] > 0) return clamp(n[0] / n[1]);
    return null;
  };
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var MASK = "linear-gradient(transparent,black 4px,black calc(100% - 4px),transparent)";
  var css = `
:host{display:block}
.chapter{position:relative;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(72px * var(--dens,1)) var(--m,24px) calc(72px * var(--dens,1));
  border:0 solid;border-color:var(--paper) var(--ink) var(--muted) var(--line);outline:0 solid var(--accent);caret-color:var(--accent2)}
.track{border:0 solid;border-color:var(--track) var(--card) var(--tint) var(--on-accent);outline:0 solid var(--base);caret-color:var(--text)}
.stage{border:0 solid;border-color:var(--subtle) var(--rule) var(--highlight) var(--surface)}
.sr{position:absolute;left:-9999px;top:auto;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.meas{position:absolute;left:0;top:0;visibility:hidden;white-space:pre;pointer-events:none;font:400 100px/1 ${DISPLAY};font-variant-numeric:tabular-nums}
.head{position:relative;max-inline-size:44rem}
.eyebrow{margin:0 0 14px;font:500 12px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-a2t)}
.heading{margin:0;font:500 clamp(34px,3.2vw,50px)/1.05 ${DISPLAY};letter-spacing:-.015em;color:var(--k-tx);text-wrap:balance}
.actno,.base,.bd,.odo,.tri{display:none}
.acts{position:relative;margin-top:calc(40px * var(--dens,1))}
.act{position:relative;display:grid;grid-template-columns:minmax(0,32fr) minmax(0,60fr);column-gap:8%;row-gap:20px;align-items:center;
  padding:calc(44px * var(--dens,1)) 0;border-top:1px solid var(--k-ln)}
.act:first-child{border-top:0;padding-top:calc(8px * var(--dens,1))}
.desc,.win{position:relative;z-index:1}
.no{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:500 11px/1 ${MONO};letter-spacing:.08em;color:var(--k-a2t)}
.no i,.actno .rl{display:block;inline-size:24px;block-size:1px;background:var(--k-a2t)}
.title{margin:0;font:500 22px/1.2 ${DISPLAY};color:var(--k-tx);text-wrap:balance}
.text{margin:10px 0 0;font:400 15px/1.55 ${BODY};color:var(--k-mu);max-inline-size:36ch}
.sbd{position:absolute;right:0;bottom:-.12em;z-index:0;font:700 clamp(110px,15vw,230px)/1 ${DISPLAY};letter-spacing:-.03em;white-space:nowrap;
  color:transparent;-webkit-text-stroke:1.5px var(--k-ln);pointer-events:none}
@supports not (-webkit-text-stroke:1px){.sbd,.bdn{color:color-mix(in srgb,var(--k-ln) 12%,transparent)}}
.page{position:relative}
.p-act1{block-size:var(--chin,380px)}

.cols{position:absolute;inset:0}
.colist{list-style:none;margin:0;padding:0}
.col{position:absolute;left:var(--x,0px);bottom:0;inline-size:var(--b,140px);block-size:var(--h,60%)}
.body{position:absolute;inset:0;border-radius:calc(var(--b,140px) / 2) calc(var(--b,140px) / 2) 0 0;background:var(--k-tn)}
.col.big .body{background:var(--k-ac)}
.cap{position:absolute;left:9px;top:9px;inline-size:var(--capd,122px);block-size:var(--capd,122px);border-radius:50%;background:var(--k-pg);
  box-shadow:inset 0 0 0 1px var(--k-ln);display:grid;place-items:center}
.rd{position:relative;display:inline-block;line-height:1;white-space:nowrap}
.cap .rd{font:400 var(--capfs,32px)/1 ${DISPLAY};font-variant-numeric:tabular-nums;letter-spacing:-.01em;color:var(--k-tx)}
.val{display:inline-block;white-space:pre}
.lab{position:absolute;left:12px;right:12px;bottom:16px;font:500 12.5px/1.3 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.col.big .lab{color:var(--k-oa)}
.brk{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
.brk path{fill:none;stroke:var(--k-tx);stroke-width:1.5;stroke-dasharray:1 2;stroke-linejoin:round}
.brk circle{fill:var(--k-tx);transform-box:fill-box;transform-origin:center}
.cmp{position:absolute;left:var(--px,50%);top:var(--py,0px);margin:0;transform:translate(-50%,-50%);block-size:26px;padding:0 12px;border-radius:999px;
  background:var(--k-tx);color:var(--k-pg);font:500 11px/26px ${MONO};letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}

.odo{position:absolute;inset:0;justify-content:center;white-space:pre;pointer-events:none}
.wh{display:inline-block;block-size:1em;overflow:hidden;vertical-align:top;-webkit-mask-image:${MASK};mask-image:${MASK}}
.strip{display:block;white-space:pre;line-height:1;text-align:center;will-change:transform}
.oc{white-space:pre}

.bars{list-style:none;margin:0;padding:0;position:relative;inline-size:var(--tw,92%)}
.bar{position:relative;display:flex;flex-direction:column;justify-content:center;block-size:var(--rh,72px)}
.bl{display:block;font:500 15px/1.3 ${BODY};color:var(--k-tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.trw{position:relative;display:block;margin-top:14px;block-size:22px}
.tr{position:absolute;inset:0;border-radius:999px;background:var(--k-tk);overflow:hidden}
.fl{position:absolute;inset:0;border-radius:999px;background:var(--k-ac);transform:translateX(calc(var(--bwf,100%) - 100%))}
.bar.first .fl{background:var(--k-a2g)}
.pl{position:absolute;left:0;top:50%;block-size:36px;margin-top:-18px;padding:0 14px;border-radius:999px;background:var(--k-pg);
  box-shadow:inset 0 0 0 1px var(--k-tx);display:flex;align-items:center;transform:translateX(var(--pxf,0px))}
.pl .rd{font:500 17px/1 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-tx)}

.dw{display:flex;align-items:center;column-gap:8%;block-size:100%}
.gw{position:relative;flex:none}
.grid{display:grid;grid-template-rows:repeat(10,var(--d,20px));grid-auto-columns:var(--d,20px);grid-auto-flow:column;gap:var(--dg,11px)}
.dot{display:block;inline-size:var(--d,20px);block-size:var(--d,20px);border-radius:50%;background:var(--k-tk);transform:scale(.55)}
.dot.on{transform:scale(calc(.55 + .45 * var(--l,1)))}
.dot.on::after{content:"";display:block;inline-size:100%;block-size:100%;border-radius:50%;background:var(--k-a2g);opacity:var(--l,1)}
.side{flex:1 1 auto;min-inline-size:0;display:flex;flex-direction:column;align-items:flex-start}
.dv{margin:0;font:500 var(--dvfs,72px)/1 ${DISPLAY};letter-spacing:-.02em;color:var(--k-tx);white-space:var(--dvws,nowrap)}
.cardw{position:relative;margin-top:14px;inline-size:min(100%,var(--cdw,300px))}
.card{padding:20px 22px;border-radius:var(--rad,18px);background:var(--k-cd)}
.note{margin:0;font:400 16px/1.5 ${BODY};color:var(--k-tx)}
.pin{position:absolute;left:-7px;top:-7px;inline-size:14px;block-size:14px;border-radius:50%;background:var(--k-a2g)}

.foot{position:relative;margin-top:calc(36px * var(--dens,1));display:flex;flex-direction:column;align-items:flex-start;gap:12px}
.source{margin:0;font:400 12px/1.45 ${BODY};color:var(--k-mu);max-inline-size:44ch}
.cta{display:inline-flex;align-items:center;gap:8px;min-block-size:24px;font:500 14.5px/1.3 ${BODY};color:var(--k-tx);text-decoration:none;
  border-bottom:1px solid var(--k-tx);padding-bottom:2px}
.cta .arr{transition:transform .2s ease}
.cta:hover .arr{transform:translateX(3px)}
.cta:focus-visible{outline:2px solid var(--k-a2t);outline-offset:4px}

.narrow .act{grid-template-columns:minmax(0,1fr)}
.narrow .heading{font-size:26px}
.narrow .title{font-size:18px}
.narrow .text{font-size:14px;margin-top:6px}
.narrow .lab{font-size:11px;left:8px;right:8px;bottom:12px}
.narrow .bl{font-size:13.5px}
.narrow .trw{block-size:18px;margin-top:11px}
.narrow .pl{block-size:30px;margin-top:-15px;padding:0 12px}
.narrow .pl .rd{font-size:14.5px}
.narrow .dw{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:16px;row-gap:14px;align-items:center;align-content:start;padding-top:14px}
.narrow .side{display:contents}
.narrow .dv{grid-column:2;grid-row:1}
.narrow .cardw{grid-column:1 / -1;grid-row:2;margin:0;inline-size:100%}
.narrow .card{padding:16px 18px}
.narrow .note{font-size:14px}
.narrow .sbd{font-size:clamp(90px,26vw,140px)}


@media screen{
.is-live{padding:0}
.is-live .track{position:relative;block-size:calc(var(--vhpx) + var(--travel))}
.is-live .stage{position:sticky;top:0;block-size:var(--vhpx);overflow:clip;background:var(--k-pg)}
.is-live .head{position:absolute;left:var(--lx);top:var(--ht);inline-size:var(--lw);max-inline-size:none;z-index:2;will-change:transform}
.is-live .heading{font-size:calc(clamp(34px,3.2vw,50px) * var(--fit,1))}
.is-live.narrow .heading{font-size:calc(26px * var(--fit,1))}
.is-live .actno{display:flex;align-items:center;gap:10px;position:absolute;left:var(--lx);top:var(--nt);z-index:2;font:500 11px/1 ${MONO};letter-spacing:.08em;color:var(--k-a2t);will-change:transform}
.is-live .actno .num{display:inline-flex}
.is-live .actno .wh{-webkit-mask-image:none;mask-image:none}
.is-live .base{display:block;position:absolute;left:var(--cx);top:var(--wb);inline-size:var(--cw);block-size:1px;background:var(--k-ln);transform-origin:0 50%;z-index:1}
.is-live.mirror .base{transform-origin:100% 50%}
.is-live .bd{display:block;position:absolute;inset:0;pointer-events:none;z-index:0;overflow:clip}
.is-live .bdn{position:absolute;left:var(--bx,0px);top:var(--by,0px);font:700 var(--bdfs,300px)/1 ${DISPLAY};letter-spacing:-.03em;white-space:nowrap;
  color:transparent;-webkit-text-stroke:1.5px var(--k-ln);opacity:0;will-change:transform,opacity}
.is-live .bdn.off{display:none}
.is-live .sbd{display:none}
.is-live .acts{position:absolute;inset:0;margin:0;z-index:1}
.is-live .act{position:absolute;inset:0;display:block;padding:0;border:0;pointer-events:none}
.is-live .desc{position:absolute;left:var(--lx);top:var(--dt);inline-size:var(--lw);pointer-events:auto;will-change:transform}
.is-live .desc .no{display:none}
.is-live .title{font-size:calc(22px * var(--fit,1))}
.is-live.narrow .title{font-size:calc(18px * var(--fit,1))}
.is-live.narrow .text{font-size:calc(14px * var(--fit,1))}
.is-live .win{position:absolute;left:var(--cx);top:0;inline-size:var(--cw);block-size:var(--wb);overflow:clip}
.is-live .page{position:absolute;left:0;right:0;bottom:0;block-size:var(--chin);transform-origin:0 100%;pointer-events:auto;will-change:transform}
.is-live .bars{position:absolute;left:0;top:var(--bt)}
.is-live .bl{color:var(--k-mu);transition:color .15s}
.is-live .bar.on .bl{color:var(--k-tx)}
.is-live .odo{display:flex}
.is-live .tri{display:block;position:absolute;left:0;top:-14px;inline-size:0;block-size:0;margin-left:-6px;border:6px solid transparent;border-top-color:var(--k-tx);border-bottom:0;opacity:0}
.is-live .foot{position:absolute;left:var(--lx);bottom:calc(var(--vhpx) * .16);inline-size:var(--lw);margin:0;z-index:2}
.is-live.narrow .foot{bottom:0;block-size:64px;flex-direction:row;align-items:center;justify-content:space-between;gap:14px}
.is-live.narrow .source{flex:1 1 auto;min-inline-size:0;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.is-live.narrow .cta{flex:none}
}
@media print{
  .page,.desc,.head,.col,.cap,.cmp,.dv,.cardw,.card,.pin,.actno,.base,.bdn{transform:none!important;clip-path:none!important;opacity:1!important}
  .val{clip-path:none!important}.odo,.tri,.bd{display:none!important}
  .fl{transform:translateX(calc(var(--bwf,100%) - 100%))!important}.pl{transform:translateX(var(--pxf,0px))!important}
  .dot.on{--l:1!important}.brk path{stroke-dashoffset:0!important}.brk circle{transform:none!important}
}
`;
  var played = /* @__PURE__ */ new WeakSet();
  var filled = (v) => typeof v === "string" && v.trim() !== "";
  var fill = (template, map) => String(template).replace(/\{(\w+)\}/g, (all, key) => key in map ? map[key] : all);
  var SVG_NS = "http://www.w3.org/2000/svg";
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = config.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = quality === "simplified";
    const editing = Boolean(ctx.editing);
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const dens = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 18, 0, 40);
    const highlight = motion.highlight !== "none";
    const backdropOn = motion.backdropFigure !== false;
    const lang = document.documentElement.lang || void 0;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const text = (tag, cls2, path) => ctx.text(tag, cls2, path);
    const hostW = () => host.getBoundingClientRect().width || root.getBoundingClientRect().width || innerWidth;
    const narrow = hostW() < 720;
    const mirror = Boolean(motion.mirror) && !narrow;
    const P = colourPlan(config.style || {}, palette);
    const chapter = make("section", "chapter");
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("mirror", mirror);
    chapter.classList.toggle("lite", lite);
    const m0 = narrow ? 20 : clamp(hostW() * 0.05, 20, 80);
    const vars = {
      "--k-pg": P.pg,
      "--k-tx": P.tx,
      "--k-mu": P.mu,
      "--k-ln": P.ln,
      "--k-tk": P.tk,
      "--k-cd": P.cd,
      "--k-tn": P.tn,
      "--k-ac": P.ac,
      "--k-oa": P.oa,
      "--k-a2t": P.a2t,
      "--k-a2g": P.a2g,
      "--dens": dens,
      "--rad": `${radius}px`,
      "--m": px(m0)
    };
    for (const [k, v] of Object.entries(vars)) chapter.style.setProperty(k, String(v));
    root.append(chapter);
    const meas = hidden(make("span", "meas"));
    chapter.append(meas);
    const textW = (s, weight) => {
      meas.style.fontWeight = String(weight);
      meas.textContent = s;
      const w = meas.getBoundingClientRect().width;
      meas.textContent = "";
      return w;
    };
    const stash = (path) => {
      const box = hidden(make("span", "stash"));
      box.append(text("span", "", path));
      return box;
    };
    for (const path of ["a11y.rowLine", "a11y.dotsLine"]) {
      if (filled(config.a11y?.[path.split(".")[1]])) chapter.append(stash(path));
    }
    const rowTpl = filled(config.a11y?.rowLine) ? config.a11y.rowLine : "{label} {value}";
    const dotsTpl = filled(config.a11y?.dotsLine) ? config.a11y.dotsLine : "{value} {note}";
    const rowLine = (label, value) => filled(label) ? fill(rowTpl, { label: label.trim(), value: value.trim() }).trim() : value.trim();
    const head = make("div", "head");
    head.dataset.actBlock = "head";
    if (filled(config.eyebrow)) head.append(text("p", "eyebrow", "eyebrow"));
    const h2 = text("h2", "heading", "heading");
    h2.id = "h";
    head.append(h2);
    chapter.setAttribute("aria-labelledby", "h");
    const figs = (Array.isArray(config.figures) ? config.figures : []).slice(0, MAX_FIG).map((f, k) => ({ f: f || {}, k })).filter(({ f }) => filled(f.value));
    const shs = (Array.isArray(config.shares) ? config.shares : []).slice(0, MAX_SH).map((f, k) => ({ f: f || {}, k })).filter(({ f }) => filled(f.value) && filled(f.label));
    const has2 = shs.length > 0;
    const has3 = filled(config.dots?.value);
    const L = plan(has2, has3);
    const numFmt = (() => {
      try {
        return new Intl.NumberFormat(lang, { minimumIntegerDigits: 2, useGrouping: false });
      } catch {
        return new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2 });
      }
    })();
    const digitFmt = (() => {
      try {
        return new Intl.NumberFormat(lang, { useGrouping: false });
      } catch {
        return new Intl.NumberFormat(void 0, { useGrouping: false });
      }
    })();
    const counter = (str) => {
      const m = /\d[\d,]*(?:\.\d+)?/.exec(str);
      if (!m) return null;
      const token = m[0], dec = (token.split(".")[1] || "").length;
      let fmt;
      try {
        fmt = new Intl.NumberFormat(lang, { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: token.includes(",") });
      } catch {
        fmt = new Intl.NumberFormat(void 0, { minimumFractionDigits: dec, maximumFractionDigits: dec });
      }
      return { box: hidden(make("span", "odo")), pre: str.slice(0, m.index), post: str.slice(m.index + token.length), num: parseFloat(token.replace(/,/g, "")), fmt, last: "" };
    };
    const showCount = (c, k) => {
      const v = c.pre + c.fmt.format(c.num * k) + c.post;
      if (v !== c.last) {
        c.last = v;
        c.box.textContent = v;
      }
    };
    const COUNT_MS = 600;
    const animated = !still && !lite;
    const acts = [];
    const article = (key, n, titlePath, textPath) => {
      const art = document.createElement("article");
      art.className = `act ${key}`;
      art.dataset.actBlock = key;
      const desc = make("div", "desc");
      const no = hidden(make("div", "no"));
      no.append(make("span", "", numFmt.format(n)), make("i"));
      desc.append(no);
      const [a, b] = titlePath.split(".");
      if (filled(config[a]?.[b])) {
        const h3 = text("h3", "title", titlePath);
        h3.id = `t-${key}`;
        art.setAttribute("aria-labelledby", h3.id);
        desc.append(h3);
      }
      const [c, d] = textPath.split(".");
      if (filled(config[c]?.[d])) desc.append(text("p", "text", textPath));
      const win = make("div", "win");
      const page = make("div", `page p-${key}`);
      win.append(page);
      art.append(desc, win);
      const A = { key, art, desc, win, page, main: "", mainPath: "", count: "idle", t0: 0 };
      acts.push(A);
      return A;
    };
    const A1 = article("act1", 1, "act1.title", "act1.text");
    const colsBox = make("div", "cols");
    const ul = make("ul", "colist");
    const cols = figs.map(({ f, k }, i) => {
      const li = make("li", "col");
      const body = hidden(make("i", "body"));
      const cap = hidden(make("span", "cap"));
      const rd = make("span", "rd");
      const val = text("span", "val", `figures.${k}.value`);
      rd.append(val);
      const od = animated && !editing ? counter(String(f.value)) : null;
      if (od) rd.append(od.box);
      cap.append(rd);
      li.append(body, cap);
      let lab = null;
      if (filled(f.label)) {
        lab = hidden(text("span", "lab", `figures.${k}.label`));
        li.append(lab);
      }
      li.append(make("span", "sr", rowLine(f.label || "", String(f.value))));
      ul.append(li);
      const v = firstNum(f.value);
      return { li, cap, val, od, lab, k, w100: 0, vv: v !== null && v > 0 ? v : i + 1, h: 0, x: 0, y0: 0, last: {} };
    });
    let i1 = -1, i2 = -1;
    if (cols.length) {
      i1 = cols.reduce((best2, c, i) => c.vv > cols[best2].vv ? i : best2, 0);
      if (highlight) cols[i1].li.classList.add("big");
      A1.main = String(figs[i1].f.value);
      A1.mainPath = `figures.${figs[i1].k}.value`;
      if (cols.length >= 2) {
        i2 = -1;
        cols.forEach((c, i) => {
          if (i !== i1 && (i2 < 0 || c.vv > cols[i2].vv || c.vv === cols[i2].vv && Math.abs(i - i1) < Math.abs(i2 - i1))) i2 = i;
        });
      }
    }
    colsBox.append(ul);
    let brk = null, brkPath = null, brkDots = [], cmp = null;
    if (cols.length >= 2 && filled(config.compare)) {
      brk = document.createElementNS(SVG_NS, "svg");
      brk.setAttribute("class", "brk");
      brk.setAttribute("aria-hidden", "true");
      brkPath = document.createElementNS(SVG_NS, "path");
      brkPath.setAttribute("pathLength", "1");
      brk.append(brkPath);
      brkDots = [0, 1].map(() => {
        const c = document.createElementNS(SVG_NS, "circle");
        c.setAttribute("r", "2.5");
        brk.append(c);
        return c;
      });
      cmp = text("p", "cmp", "compare");
      colsBox.append(brk, cmp);
    }
    A1.page.append(colsBox);
    let A2 = null, bars = [];
    if (has2) {
      A2 = article("act2", 2, "act2.title", "act2.text");
      const list = make("ul", "bars");
      const pctN = shs.map(({ f }) => /%/.test(f.value) ? null : firstNum(f.value));
      const maxN = Math.max(0, ...pctN.filter((v) => v !== null));
      bars = shs.map(({ f, k }, i) => {
        const li = make("li", `bar${i === 0 && highlight ? " first" : ""}`);
        const bl = hidden(text("span", "bl", `shares.${k}.label`));
        const trw = hidden(make("span", "trw"));
        const tr = make("span", "tr"), fl = make("i", "fl");
        tr.append(fl);
        const pl = make("span", "pl"), rd = make("span", "rd");
        const val = text("span", "val", `shares.${k}.value`);
        rd.append(val);
        const od = animated && !editing ? counter(String(f.value)) : null;
        if (od) rd.append(od.box);
        pl.append(rd);
        trw.append(tr, pl);
        li.append(bl, trw, make("span", "sr", rowLine(f.label, String(f.value))));
        list.append(li);
        const n = firstNum(f.value);
        const frac = n === null ? 1 : /%/.test(f.value) ? clamp(n / 100) : maxN > 0 ? clamp(n / maxN) : 1;
        return { li, bl, fl, pl, val, od, frac, len: 0, pw: 0, out: false, pxf: 0, last: {} };
      });
      A2.page.append(list);
      A2.main = String(shs[0].f.value);
      A2.mainPath = `shares.${shs[0].k}.value`;
    }
    let A3 = null, dotEls = [], lit = 0, dv = null, cardw = null, card = null, pin = null, tri = null;
    const dotL = [];
    if (has3) {
      A3 = article("act3", acts.length + 1, "act3.title", "act3.text");
      const value = String(config.dots.value);
      const ratio = dotRatio(value);
      lit = ratio === null ? 100 : Math.round(ratio * 100);
      const dw = make("div", "dw");
      const gw = hidden(make("div", "gw"));
      const grid = make("div", "grid");
      for (let j = 0; j < 100; j++) {
        const dot = make("i", `dot${j < lit ? " on" : ""}`);
        grid.append(dot);
        dotEls.push(dot);
      }
      tri = make("i", "tri");
      gw.append(grid, tri);
      const side = make("div", "side");
      dv = hidden(text("p", "dv", "dots.value"));
      side.append(dv);
      if (filled(config.dots.note)) {
        cardw = hidden(make("div", "cardw"));
        card = make("div", "card");
        card.append(text("p", "note", "dots.note"));
        pin = make("i", "pin");
        cardw.append(card, pin);
        side.append(cardw);
      }
      dw.append(gw, side);
      const note = filled(config.dots.note) ? String(config.dots.note).trim() : "";
      A3.page.append(dw);
      A3.art.append(make("p", "sr", note ? fill(dotsTpl, { value: value.trim(), note }).trim() : value.trim()));
      A3.main = value;
      A3.mainPath = "dots.value";
    }
    let bd = null;
    if (backdropOn) {
      if (A1.main) {
        const sbd = hidden(make("span", "sbd", A1.main));
        sbd.dataset.fieldCopy = A1.mainPath;
        A1.art.prepend(sbd);
      }
      if (!still) {
        bd = hidden(make("div", "bd"));
        for (const A of acts) {
          if (!A.main) continue;
          A.bdn = make("span", "bdn", A.main);
          A.bdn.dataset.fieldCopy = A.mainPath;
          bd.append(A.bdn);
        }
      }
    }
    const actno = hidden(make("div", "actno"));
    const noNum = make("span", "num");
    const noWheel = make("span", "wh"), noStrip = make("span", "strip");
    noStrip.textContent = Array.from({ length: 10 }, (_, j) => digitFmt.format(j)).join("\n");
    noWheel.append(noStrip);
    noNum.append(make("span", "", digitFmt.format(0)), noWheel);
    actno.append(noNum, make("i", "rl"));
    const base = hidden(make("i", "base"));
    let foot = make("div", "foot");
    if (filled(config.source)) foot.append(text("p", "source", "source"));
    const href = ctx.href ? ctx.href("cta.link") : "";
    if (filled(config.cta?.text) && href) {
      const a = make("a", "cta");
      a.href = href;
      a.append(text("span", "", "cta.text"), hidden(make("span", "arr", "→")));
      foot.append(a);
    }
    if (!foot.childElementCount) foot = null;
    const track = make("div", "track");
    const stage = make("div", "stage");
    track.append(stage);
    const actsBox = make("div", "acts");
    for (const A of acts) actsBox.append(A.art);
    if (bd) stage.append(bd);
    stage.append(head, actno, base, actsBox);
    if (foot) stage.append(foot);
    chapter.append(track);
    let IW = innerWidth, vh = innerHeight, CW = 0, TW = 0, PITCH = 0, D = 0, GL = 0, GR = 0;
    function geom(G) {
      const { cw, chin, live, fit } = G;
      let ok = true;
      for (const A of acts) A.page.style.setProperty("--chin", px(chin));
      if (cols.length) {
        const n = cols.length;
        let b, gapc;
        if (narrow) {
          const g0 = 0.12 * dens;
          b = Math.min(0.36 * cw, cw / (n + (n - 1) * g0));
          gapc = g0 * b;
        } else {
          b = live ? clamp(0.14 * IW, 150, 220) * fit : clamp(0.22 * cw, 120, 170);
          gapc = 0.2 * b * dens;
        }
        const room = narrow ? cw : 0.92 * cw, gw0 = n * b + (n - 1) * gapc;
        if (gw0 > room) {
          b *= room / gw0;
          gapc *= room / gw0;
        }
        const capd = b - 18;
        const pg = A1.page;
        pg.style.setProperty("--b", px(b));
        pg.style.setProperty("--capd", px(capd));
        for (const c of cols) c.w100 = textW(c.val.textContent, 400) * 1.03;
        const wmax = Math.max(1, ...cols.map((c) => c.w100));
        pg.style.setProperty("--capfs", px(Math.min((narrow ? 0.3 : 0.34) * b, 0.78 * capd / (wmax / 100))));
        const labH = cols.map((c) => c.lab ? c.lab.offsetHeight : 0);
        const vmax = Math.max(...cols.map((c) => c.vv));
        const hmax = 0.86 * chin;
        const groupW = n * b + (n - 1) * gapc;
        const centre = live && !narrow && G.Wc ? (mirror ? 0.4 : 0.6) * G.Wc - G.cx : cw / 2;
        const x0 = clamp(centre - groupW / 2, narrow ? (cw - groupW) / 2 : 0.04 * cw, Math.max(narrow ? (cw - groupW) / 2 : 0.04 * cw, cw - 0.04 * cw - groupW));
        GL = x0;
        GR = x0 + groupW;
        cols.forEach((c, i) => {
          const need = 9 + capd + 12 + labH[i] + (narrow ? 12 : 16);
          c.h = Math.max(hmax * (c.vv / vmax), 0.34 * chin, need);
          c.x = x0 + i * (b + gapc);
          c.y0 = Math.max(0, c.h - Math.max(FLOOR * c.h, 9 + capd * 0.62));
          c.li.style.setProperty("--h", px(c.h));
          c.li.style.setProperty("--x", px(c.x));
          if (need > hmax + 1) ok = false;
        });
        if (brk) {
          const cx = (i) => cols[i].x + b / 2;
          const capTop = (i) => chin - cols[i].h + 9;
          const y1 = capTop(i2) - 14, y0 = capTop(i1) - 14;
          const xm = Math.abs(i1 - i2) === 1 ? cols[Math.max(i1, i2)].x - gapc / 2 : (cx(i1) + cx(i2)) / 2;
          brk.setAttribute("width", String(r2(cw)));
          brk.setAttribute("height", String(r2(chin)));
          brk.setAttribute("viewBox", `0 0 ${r2(cw)} ${r2(chin)}`);
          brkPath.setAttribute("d", `M${r2(cx(i2))} ${r2(y1)}H${r2(xm)}V${r2(y0)}H${r2(cx(i1))}`);
          brkDots[0].setAttribute("cx", String(r2(cx(i2))));
          brkDots[0].setAttribute("cy", String(r2(y1)));
          brkDots[1].setAttribute("cx", String(r2(cx(i1))));
          brkDots[1].setAttribute("cy", String(r2(y0)));
          const pw = cmp.offsetWidth;
          cmp.style.setProperty("--px", px(clamp(xm, pw / 2 + 2, Math.max(pw / 2 + 2, cw - pw / 2 - 2))));
          cmp.style.setProperty("--py", px(y0));
          if (y0 - 13 < 0) ok = false;
        }
      }
      if (bars.length) {
        const n = bars.length;
        const tw = narrow ? cw - 10 : 0.92 * cw;
        const rh = live ? Math.min((narrow ? 72 : 84) * dens * fit, chin / n) : (narrow ? 64 : 76) * dens;
        const pg = A2.page;
        pg.style.setProperty("--tw", px(tw));
        pg.style.setProperty("--rh", px(rh));
        pg.style.setProperty("--bt", px(live ? Math.max(0, (chin - rh * n) / 2) : 0));
        for (const bar of bars) {
          bar.len = bar.frac * tw;
          bar.pw = bar.pl.offsetWidth;
          bar.out = bar.len + 6 - bar.pw < 0;
          bar.pxf = bar.out ? Math.min(bar.len + 8, tw - bar.pw) : bar.len + 6 - bar.pw;
          bar.li.style.setProperty("--bwf", px(bar.len));
          bar.li.style.setProperty("--pxf", px(bar.pxf));
        }
        const need = bars[0].bl.offsetHeight + (narrow ? 11 + 18 + 6 : 14 + 22 + 7);
        if (live && rh < need + 2) ok = false;
        TW = tw;
      }
      if (A3) {
        const pg = A3.page;
        const w1 = textW(String(config.dots.value), 500) * 1.04 / 100;
        let d, g, fs, wrap = false;
        if (!narrow) {
          d = live ? clamp(0.016 * IW, 14, 24) * fit : 20;
          g = 0.55 * d * dens;
          const S = 10 * d + 9 * g, avail = cw - S - 0.08 * cw;
          fs = Math.min(live ? clamp(0.06 * IW, 56, 92) * fit : 64, avail / w1);
          if (fs < 36) {
            fs = 36;
            wrap = true;
          }
          pg.style.setProperty("--cdw", px(Math.min(300, avail)));
          pg.style.setProperty("--d", px(d));
          pg.style.setProperty("--dg", px(g));
          pg.style.setProperty("--dvfs", px(fs));
          pg.style.setProperty("--dvws", wrap ? "normal" : "nowrap");
          if (live) {
            const sideH = dv.offsetHeight + (cardw ? 14 + cardw.offsetHeight : 0);
            if (S + 28 > chin || sideH > chin) ok = false;
          }
        } else {
          const cardH = cardw ? cardw.offsetHeight : 0;
          const S = live ? Math.min(0.5 * cw, chin - 14 - (cardw ? 14 + cardH : 0) - 4) : Math.min(0.5 * cw, 190);
          d = S / (10 + 9 * 0.55 * dens);
          if (live && d < 9) ok = false;
          d = Math.max(d, 8);
          g = 0.55 * d * dens;
          const avail = cw - (10 * d + 9 * g) - 16;
          fs = Math.min(44 * fit, avail / w1);
          if (fs < 22) {
            fs = 22;
            wrap = true;
          }
          pg.style.setProperty("--cdw", px(cw));
          pg.style.setProperty("--d", px(d));
          pg.style.setProperty("--dg", px(g));
          pg.style.setProperty("--dvfs", px(fs));
          pg.style.setProperty("--dvws", wrap ? "normal" : "nowrap");
          if (live && dv.offsetHeight > S + 2) ok = false;
        }
        D = d;
        PITCH = d + g;
      }
      return ok;
    }
    function layoutStatic() {
      const cw = A1.win.offsetWidth || (narrow ? hostW() - 40 : 0.6 * (hostW() - 2 * m0));
      geom({ cw, chin: cols.length ? narrow ? 300 : 380 : 0, live: false, fit: 1 });
    }
    layoutStatic();
    let isLive = false;
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const actOf = (key) => acts.find((A) => A.key === key) || null;
    const prevAct = (key) => actOf(key) || (key === "act3" ? actOf("act2") || A1 : A1);
    const ACT_OF_PREVIEW = { figures: "act1", shares: "act2", dots: "act3" };
    const actOfPath = (path) => {
      const key = String(path || "");
      if (/^(figures\.|compare$|act1\.)/.test(key)) return "act1";
      if (/^(shares\.|act2\.|a11y\.rowLine$)/.test(key)) return "act2";
      if (/^(dots\.|act3\.|a11y\.dotsLine$)/.test(key)) return "act3";
      if (/^(eyebrow|heading)$/.test(key)) return "act1";
      return null;
    };
    if (still) {
      const pos = (el) => Math.max(0, Math.min(maxScroll(), Math.round(docTop(el) - 0.12 * window.innerHeight)));
      const locate2 = (id) => {
        const key = ACT_OF_PREVIEW[String(id)] || String(id);
        if (key === "head") return pos(head);
        if (/^act[123]$/.test(key)) return pos(prevAct(key).art);
        return null;
      };
      const reveal2 = (path) => {
        const key = actOfPath(path);
        const el = /^(eyebrow|heading)$/.test(String(path)) ? head : key ? prevAct(key).art : foot || head;
        window.scrollTo({ top: pos(el), behavior: "instant" });
      };
      return { locate: locate2, reveal: reveal2, refresh() {
        layoutStatic();
      } };
    }
    let start = 0, travel = 0, maxS = 0;
    const setVar = (name, value) => chapter.style.setProperty(name, value);
    function measure() {
      vh = window.innerHeight;
      IW = window.innerWidth;
      const Wc = chapter.clientWidth || hostW();
      const m = narrow ? Wc >= 360 ? 20 : 16 : clamp(Wc * 0.05, 20, 80);
      const W = Wc - 2 * m;
      setVar("--m", px(m));
      setVar("--vhpx", px(vh));
      travel = L.T * vh;
      setVar("--travel", px(travel));
      chapter.classList.add("is-live");
      let ok = false, cw = 0, cx = 0, bandTop = 0, bandH = 0;
      for (let level = 0; level <= 6 && !ok; level++) {
        const fit = 1 - 0.08 * level;
        setVar("--fit", String(fit));
        let lx, lw, wb, chin, ht;
        if (!narrow) {
          lw = 0.32 * W;
          cw = 0.6 * W;
          lx = mirror ? m + 0.68 * W : m;
          cx = mirror ? m : m + 0.4 * W;
          wb = 0.84 * vh;
          chin = 0.72 * vh;
          ht = 0.12 * vh * dens * fit;
        } else {
          lx = cx = m;
          lw = cw = W;
          ht = Math.max(18, 0.045 * vh) * dens * fit;
        }
        setVar("--lx", px(lx));
        setVar("--lw", px(lw));
        setVar("--cx", px(cx));
        setVar("--cw", px(cw));
        setVar("--ht", px(ht));
        const hb = ht + head.offsetHeight;
        const nt = hb + (narrow ? 16 : 28) * dens * fit;
        const dt = nt + 11 + (narrow ? 10 : 14);
        setVar("--nt", px(nt));
        setVar("--dt", px(dt));
        const descH = Math.max(0, ...acts.map((A) => A.desc.offsetHeight));
        bandH = narrow && bd && vh >= 740 ? Math.min(0.12 * vh, 104) : 0;
        if (narrow) {
          wb = vh - 64;
          bandTop = dt + descH + 8;
          chin = wb - (dt + descH + 14 + bandH);
        }
        setVar("--wb", px(wb));
        setVar("--chin", px(chin));
        const footTop = foot ? foot.offsetTop : narrow ? wb : 0.86 * vh;
        if (!narrow) {
          bandTop = dt + descH + 28;
          bandH = footTop - 24 - bandTop;
        }
        const okLeft = narrow ? chin >= 200 * fit : dt + descH + 16 <= footTop;
        ok = okLeft && chin > 0 && geom({ cw, chin, live: true, fit, cx, Wc });
      }
      if (!ok) {
        chapter.classList.remove("is-live");
        layoutStatic();
        return false;
      }
      CW = cw;
      if (bd) {
        for (const A of acts) {
          if (!A.bdn) continue;
          let L2, R;
          if (!narrow) {
            const cl = cx + (A === A1 && cols.length ? GL : 0), cr = cx + (A === A1 && cols.length ? GR : cw);
            if (!mirror) {
              L2 = m;
              R = cl - 28;
            } else {
              L2 = cr + 28;
              R = Wc - m;
            }
          } else {
            L2 = m;
            R = Wc - m;
          }
          const w1 = textW(A.main, 700) * 1.02 / 100;
          const fs = Math.min(0.38 * vh, (R - L2) / Math.max(w1, 0.01), bandH / 0.8);
          const off = bandH < 60 || R - L2 < 120 || fs < 36;
          A.bdn.classList.toggle("off", off);
          if (off) continue;
          A.bdn.style.setProperty("--bdfs", px(fs));
          A.bdn.style.setProperty("--bx", px(mirror ? R - w1 * fs : L2));
          A.bdn.style.setProperty("--by", px(bandTop + bandH / 2 - 0.45 * fs));
        }
      }
      start = docTop(track);
      maxS = maxScroll();
      caches = /* @__PURE__ */ new WeakMap();
      dotL.length = 0;
      return true;
    }
    let caches = /* @__PURE__ */ new WeakMap();
    const put = (el, key, value, write) => {
      if (!el) return;
      let c = caches.get(el);
      if (!c) caches.set(el, c = {});
      if (c[key] !== value) {
        c[key] = value;
        write(el, value);
      }
    };
    const st = (prop) => (el, v) => {
      el.style[prop] = v;
    };
    const cls = (name) => (el, v) => {
      el.classList.toggle(name, Boolean(v));
    };
    function paint1(a) {
      const n = cols.length;
      const stagger = n > 1 ? Math.min(0.16, (0.78 - 0.06 - 0.5) / (n - 1)) : 0, wl = n === 1 ? 0.7 : 0.5;
      cols.forEach((c, k) => {
        const e = seg(a, 0.06 + stagger * k, 0.06 + stagger * k + wl);
        const ty = c.y0 * (1 - outCubic(seg(e, 0, 0.85))) - 8 * bump(seg(e, 0.85, 1));
        put(c.li, "tf", `translate3d(0,${r2(ty)}px,0)`, st("transform"));
        const pulse = 1 + 0.06 * Math.sin(Math.PI * seg(e, 0.9, 1));
        put(c.cap, "sc", pulse === 1 ? "none" : `scale(${r4(pulse)})`, st("transform"));
      });
      if (brk) {
        put(brkPath, "dr", String(r4(1 - seg(a, 0.8, 0.95))), st("strokeDashoffset"));
        put(brkDots[0], "d0", `scale(${r4(outCubic(seg(a, 0.8, 0.83)))})`, st("transform"));
        put(brkDots[1], "d1", `scale(${r4(outCubic(seg(a, 0.93, 0.96)))})`, st("transform"));
        const ep = outCubic(seg(a, 0.88, 1));
        put(cmp, "tf", `translate(-50%,-50%) translate3d(0,${r2(8 * (1 - ep))}px,0)`, st("transform"));
        put(cmp, "clip", ep >= 1 ? "none" : `inset(0px ${r2((1 - ep) * 50)}% 0px ${r2((1 - ep) * 50)}% round 999px)`, st("clipPath"));
      }
    }
    function paint2(a) {
      const n = bars.length;
      const stagger = n > 1 ? Math.min(0.11, (0.96 - 0.46 - 0.04) / (n - 1)) : 0;
      bars.forEach((b, k) => {
        const e = seg(a, 0.04 + stagger * k, 0.5 + stagger * k);
        const w = outCubic(e) * b.len;
        put(b.fl, "tf", `translate3d(${r2(w - TW)}px,0,0)`, st("transform"));
        const x = b.out ? Math.min(w + 8, TW - b.pw) : Math.max(0, w + 6 - b.pw);
        put(b.pl, "tf", `translate3d(${r2(x)}px,0,0)`, st("transform"));
        put(b.li, "on", e > 0 ? "on" : "", cls("on"));
      });
    }
    function paintCount(A, i, pos, inView) {
      const items = A.key === "act1" ? cols : A.key === "act2" ? bars : null;
      if (!items || !items.some((it) => it.od)) return;
      const now = performance.now();
      if (A.count === "idle" && inView && Math.abs(i - pos) < 0.5) {
        A.count = "run";
        A.t0 = now;
        kick();
      }
      const k = A.count === "run" ? Math.min(1, (now - A.t0) / COUNT_MS) : 1;
      if (A.count === "run" && k >= 1) A.count = "done";
      const running = A.count === "run";
      for (const it of items) {
        if (!it.od) continue;
        put(it.val, "clip", running ? "inset(0px 0px 100% 0px)" : "none", st("clipPath"));
        put(it.od.box, "vis", running ? "visible" : "hidden", st("visibility"));
        if (running) showCount(it.od, outCubic(k));
      }
    }
    const counting = () => acts.some((A) => A.count === "run");
    function paint3(a) {
      for (let j = 0; j < lit; j++) {
        const tj = lite ? 0.05 + 0.6 * Math.floor(j / 10) * 10 / lit : 0.05 + 0.6 * j / lit;
        const l = Math.round(seg(a, tj, tj + (lite ? 0.04 : 0.05)) * 1e3) / 1e3;
        if (dotL[j] !== l) {
          dotL[j] = l;
          dotEls[j].style.setProperty("--l", String(l));
        }
      }
      if (lit > 0) {
        const jc = clamp((a - 0.05) / 0.6 * lit, 0, lit - 1e-3);
        const col = Math.floor(jc / 10), frac = jc / 10 - col;
        const lastCol = Math.floor((lit - 1) / 10);
        const c = Math.min(lastCol, col + inOutCubic(seg(frac, 0.8, 1)));
        put(tri, "tf", `translate3d(${r2(c * PITCH + D / 2)}px,0,0)`, st("transform"));
        put(tri, "op", String(r4(seg(a, 0.02, 0.06) * (1 - seg(a, 0.65, 0.72)))), st("opacity"));
      }
      const ev = outCubic(seg(a, 0.55, 0.8));
      put(dv, "tf", `translate3d(0,${r2(20 * (1 - ev))}px,0)`, st("transform"));
      put(dv, "clip", ev >= 1 ? "none" : `inset(${r2((1 - ev) * 100)}% 0px 0px 0px)`, st("clipPath"));
      if (cardw) {
        const ec = outCubic(seg(a, 0.6, 0.9));
        put(cardw, "tf", ec >= 1 ? "none" : `translate3d(${r2(48 * (1 - ec))}px,0,0) rotate(${r2(2 * (1 - ec))}deg)`, st("transform"));
        put(card, "clip", ec >= 1 ? "none" : `inset(0px ${r2((1 - ec) * 100)}% 0px 0px round ${radius}px)`, st("clipPath"));
        const ep = seg(a, 0.85, 0.95);
        put(pin, "tf", `translate3d(0,${r2(-12 * (1 - outCubic(ep)))}px,0) scale(${r4(1.4 - 0.4 * ep)})`, st("transform"));
        put(pin, "op", String(r4(seg(ep, 0, 0.3))), st("opacity"));
      }
    }
    const painters = { act1: paint1, act2: paint2, act3: paint3 };
    function paint(p) {
      const x = p * L.T;
      const ei = outCubic(seg(x, 0, L.pre));
      const ly = 16 * (1 - ei);
      put(head, "tf", `translate3d(0,${r2(ly - 24 * p)}px,0)`, st("transform"));
      put(actno, "tf", `translate3d(0,${r2(ly)}px,0)`, st("transform"));
      put(base, "tf", "none", st("transform"));
      const ts = L.changes.map((c) => seg(x, c.s, c.s + c.len));
      const pos = ts.reduce((s, t) => s + inOutCubic(t), 0);
      const posNo = ts.reduce((s, t) => s + inOutCubic(seg(t, 0.15, 0.85)), 0);
      const sy = window.scrollY, inView = sy > start - 0.75 * vh && sy < start + travel + 0.75 * vh;
      put(noStrip, "tf", `translate3d(0,${r4(-(1 + posNo))}em,0)`, st("transform"));
      acts.forEach((A, i) => {
        const span = L.acts[i];
        const a = seg(x, span.s, span.s + HOLD * span.len);
        const tOut = i < acts.length - 1 ? ts[i] : 0;
        const tIn = i > 0 ? ts[i - 1] : 1;
        let sc = 1;
        if (tIn < 1) sc = 1.04 - 0.04 * tIn;
        if (tOut > 0) sc = 1 - 0.06 * tOut;
        put(A.page, "tf", `translate3d(${r2((i - pos) * (CW + 48))}px,0,0)${sc !== 1 ? ` scale(${r4(sc)})` : ""}`, st("transform"));
        let cty = 0, clip = "none";
        if (tIn <= 0) clip = "inset(0px 0px 100% 0px)";
        else if (tOut >= 1) clip = "inset(100% 0px 0px 0px)";
        if (tOut > 0 && tOut < 1) {
          const e1 = seg(tOut, 0.15, 0.5);
          cty = -28 * e1;
          clip = e1 >= 1 ? "inset(100% 0px 0px 0px)" : e1 > 0 ? `inset(${r2(e1 * 100)}% 0px 0px 0px)` : "none";
        }
        if (tIn > 0 && tIn < 1) {
          const e2 = seg(tIn, 0.5, 0.85);
          cty = 28 * (1 - e2);
          clip = e2 <= 0 ? "inset(0px 0px 100% 0px)" : e2 < 1 ? `inset(0px 0px ${r2((1 - e2) * 100)}% 0px)` : "none";
        }
        put(A.desc, "cc", clip, st("clipPath"));
        put(A.desc, "ct", `translate3d(0,${r2(ly + cty)}px,0)`, st("transform"));
        if (A.bdn) {
          const drift = lite ? 0 : -0.03 * IW * a;
          let tx = drift, op = 1;
          if (tIn <= 0 || tOut >= 1) op = 0;
          if (tOut > 0 && tOut < 1) {
            tx = drift - (lite ? 0 : 0.4 * CW * inOutCubic(tOut));
            op = 1 - seg(tOut, 0.3, 0.6);
          }
          if (tIn > 0 && tIn < 1) {
            tx = lite ? 0 : 0.4 * CW * (1 - inOutCubic(tIn));
            op = seg(tIn, 0.4, 0.8);
          }
          put(A.bdn, "tf", `translate3d(${r2(tx)}px,0,0)`, st("transform"));
          put(A.bdn, "op", String(r4(op)), st("opacity"));
        }
        painters[A.key](a);
        paintCount(A, i, pos, inView);
      });
    }
    let target = 0, shown = 0, stopLoop = null, lastFrame = 0, paintedY = -1, lastEventAt = 0;
    function progress() {
      const y = window.scrollY;
      const reach = maxS - start;
      if (reach <= 0) return y >= maxS - 1 ? 1 : 0;
      return clamp((y - start) / Math.min(travel, reach));
    }
    const frame = (_, dt) => {
      lastFrame = performance.now();
      shown = approach(shown, target, dt, HALF);
      if (Math.abs(shown - target) < 5e-4) shown = target;
      paint(shown);
      if (shown === target && !counting()) {
        stopLoop?.();
        stopLoop = null;
      }
    };
    function kick() {
      if (isLive && !stopLoop) {
        lastFrame = performance.now();
        stopLoop = scope.loop(frame);
      }
    }
    function schedule() {
      if (!isLive) return;
      paintedY = window.scrollY;
      target = progress();
      if (editing || Math.abs(target - shown) * L.T > JUMP) {
        shown = target;
        paint(shown);
      } else if (acts.some((A) => A.count === "idle" && (A.key === "act1" ? cols : A.key === "act2" ? bars : []).some((it) => it.od))) paint(shown);
      if (shown !== target) kick();
    }
    function lockAt(y) {
      paintedY = y;
      const reach = maxS - start;
      target = shown = reach <= 0 ? y >= maxS - 1 ? 1 : 0 : clamp((y - start) / Math.min(travel, reach));
      paint(shown);
    }
    function relayout() {
      const y = window.scrollY;
      isLive = measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (isLive) {
        target = shown = progress();
        paintedY = window.scrollY;
        paint(shown);
      }
    }
    isLive = measure();
    if (isLive) {
      target = shown = progress();
      paintedY = window.scrollY;
      paint(shown);
      played.add(host.parentNode);
    }
    scope.listen(window, "scroll", () => {
      lastEventAt = performance.now();
      schedule();
    }, { passive: true });
    let ticks = 0;
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (isLive) {
        if (y !== paintedY && now - lastEventAt > 120) schedule();
        else if (stopLoop && now - lastFrame > STALL) {
          shown = target;
          paint(shown);
          stopLoop?.();
          stopLoop = null;
        }
        if (++ticks % 4 === 0 && (Math.abs(docTop(track) - start) > 1 || Math.abs(maxScroll() - maxS) > 1)) relayout();
        if (acts.some((A) => A.count === "run" && now - A.t0 > COUNT_MS + 50)) paint(shown);
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    scope.listen(window, "resize", () => {
      if (hostW() < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    let lastW = chapter.clientWidth;
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        const w = chapter.clientWidth;
        if (Math.abs(w - lastW) < 0.5) return;
        lastW = w;
        if (hostW() < 720 !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        relayout();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) {
        if (isLive) relayout();
        else layoutStatic();
      }
    });
    const clampY = (y) => Math.max(0, Math.min(maxScroll(), Math.round(y)));
    const yOfX = (x) => start + x / L.T * Math.max(1, Math.min(travel, maxS - start));
    const doneY = (key) => {
      const A = prevAct(key);
      return yOfX(xDone(L, acts.indexOf(A)));
    };
    function posFor(key) {
      if (key === "head") return start - 0.3 * vh;
      if (/^act[123]$/.test(key)) return doneY(key);
      return null;
    }
    function settle(y) {
      for (const A of acts) A.count = "done";
      stopLoop?.();
      stopLoop = null;
      lockAt(y);
      lastEventAt = performance.now();
    }
    function locate(id) {
      const key = ACT_OF_PREVIEW[String(id)] || String(id);
      if (!isLive) {
        if (key === "head") return clampY(docTop(head) - 0.12 * vh);
        return /^act[123]$/.test(key) ? clampY(docTop(prevAct(key).art) - 0.12 * vh) : null;
      }
      const raw = posFor(key);
      if (raw === null) return null;
      const y = clampY(raw);
      settle(y);
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      const act = actOfPath(key);
      if (!isLive) {
        const el = /^(eyebrow|heading)$/.test(key) ? head : act ? prevAct(act).art : foot || head;
        window.scrollTo({ top: clampY(docTop(el) - 0.12 * vh), behavior: "instant" });
        return;
      }
      let y;
      if (act) y = doneY(act);
      else {
        const now = window.scrollY;
        y = now >= start && now <= start + Math.min(travel, maxS - start) ? now : doneY("act1");
      }
      y = clampY(y);
      window.scrollTo({ top: y, behavior: "instant" });
      settle(y);
    };
    return { locate, reveal, refresh() {
      relayout();
    } };
  }

  // components/capsule-columns-figure-report/src/index.js
  var defaults = {
    "eyebrow": "By the numbers",
    "heading": "The year, in a few numbers",
    "act1": {
      "title": "Bookings moved online",
      "text": "Two sample figures side by side. Swap in your own before you publish."
    },
    "compare": "6× the pace",
    "act2": {
      "title": "Who comes along",
      "text": "Share of sample guests, by who they came with."
    },
    "act3": {
      "title": "Most come back",
      "text": "One square for every hundredth guest in the sample."
    },
    "dots": {
      "value": "6 in 10",
      "note": "Six in ten sample guests book again within a year."
    },
    "source": "Sample figures for layout. Replace them with your own.",
    "cta": {
      "text": "Read the full story",
      "link": "#"
    },
    "a11y": {
      "rowLine": "{label}: {value}",
      "dotsLine": "{value}: {note}"
    },
    "figures": [
      {
        "value": "+25%",
        "label": "Repeat visits (sample)"
      },
      {
        "value": "+150%",
        "label": "Online bookings (sample)"
      }
    ],
    "shares": [
      {
        "label": "With a partner (sample)",
        "value": "50%"
      },
      {
        "label": "With family (sample)",
        "value": "40%"
      },
      {
        "label": "With friends (sample)",
        "value": "30%"
      },
      {
        "label": "On their own (sample)",
        "value": "20%"
      }
    ],
    "style": {
      "paper": "#fbf5ea",
      "ink": "#1e2a30",
      "muted": "#59636a",
      "line": "#d9cdb9",
      "track": "#efe4d1",
      "card": "#ffffff",
      "tint": "#f2d9b8",
      "accent": "#e9a21e",
      "onAccent": "#1e2a30",
      "accent2": "#2d6a5c",
      "base": "#f7f4ee",
      "text": "#1c1f24",
      "subtle": "#5a5f68",
      "rule": "#dcd7cd",
      "highlight": "#c0532b",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "highlight": "largest",
      "mirror": false,
      "density": 1,
      "radius": 18,
      "backdropFigure": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-capsule-columns-figure-report",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 28 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "act1.title", "maxLength": 40 }, { "path": "act1.text", "maxLength": 150 }, { "path": "compare", "maxLength": 24 }, { "path": "act2.title", "maxLength": 40 }, { "path": "act2.text", "maxLength": 150 }, { "path": "act3.title", "maxLength": 40 }, { "path": "act3.text", "maxLength": 150 }, { "path": "dots.value", "maxLength": 16 }, { "path": "dots.note", "maxLength": 120 }, { "path": "source", "maxLength": 120 }, { "path": "cta.text", "maxLength": 26 }, { "path": "a11y.rowLine", "maxLength": 40 }, { "path": "a11y.dotsLine", "maxLength": 40 }, { "path": "figures.0.value", "maxLength": 10 }, { "path": "figures.0.label", "maxLength": 48 }, { "path": "figures.1.value", "maxLength": 10 }, { "path": "figures.1.label", "maxLength": 48 }, { "path": "shares.0.label", "maxLength": 40 }, { "path": "shares.0.value", "maxLength": 8 }, { "path": "shares.1.label", "maxLength": 40 }, { "path": "shares.1.value", "maxLength": 8 }, { "path": "shares.2.label", "maxLength": 40 }, { "path": "shares.2.value", "maxLength": 8 }, { "path": "shares.3.label", "maxLength": 40 }, { "path": "shares.3.value", "maxLength": 8 }],
    links: [{ "path": "cta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
