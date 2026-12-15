/*! span-bar-term-course-list · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SpanBarTermCourseList = (() => {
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

  // components/span-bar-term-course-list/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/span-bar-term-course-list/src/runtime/scope.js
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

  // components/span-bar-term-course-list/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/span-bar-term-course-list/src/runtime/media.js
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

  // components/span-bar-term-course-list/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/span-bar-term-course-list/src/runtime/form.js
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

  // components/span-bar-term-course-list/src/runtime/element.js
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

  // components/span-bar-term-course-list/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var outCubic = (t) => 1 - (1 - t) ** 3;

  // components/span-bar-term-course-list/src/effect.js
  var GROUPS = 5;
  var LEVELS = 4;
  var MAX_COURSES = 20;
  var SPANS = [["head", 0, 0.53], ["courses", 0.53, 2.84], ["foot", 2.84, 3.04]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { term: ["courses", 0.1], filtered: ["courses", 0.15], "row-hover": ["courses", 0.2], waitlist: ["courses", 0.3] };
  var HEAD_STEP = 70;
  var HEAD_MS = 480;
  var LITE_MS = 300;
  var FOLD_MS = 320;
  var MOVE_MS = 500;
  var MOVE_AT = 120;
  var BRACKET_MS = 700;
  var FLASH_MS = 400;
  var EASE_MS = 200;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var SHOW_AT = { head: 0.2, foot: 0.2 };
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var DAY = 864e5;
  var READ = 0.62;
  var SPAN_MIN = 0.45;
  var SPAN_MIN_N = 0.5;
  var RUL_A = 0.94;
  var RUL_B = 0.72;
  var SQUEEZE = 0.3;
  var EDGE = 0.03;
  var UNPIN = 0.15;
  var DROP = 28;
  var LIFT = 18;
  var SQUASH = 8;
  var DEF = {
    paper: "#18191a",
    ink: "#f2eee6",
    muted: "#aaa59a",
    line: "#2e3133",
    line2: "#575b5a",
    card: "#222527",
    accent: "#c5d95b",
    onAccent: "#18191a",
    accent2: "#d9b45c",
    level1: "#8fc28a",
    level2: "#e6a64f",
    level3: "#e0705a",
    level4: "#a99ee6",
    base: "#18191a",
    text: "#f2eee6",
    subtle: "#aaa59a",
    rule: "#2e3133",
    highlight: "#c5d95b",
    surface: "#222527"
  };
  var rgbOf = (value) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const hex = m[1].length === 3 ? m[1].replace(/./g, (ch) => ch + ch) : m[1];
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  var luminance = (rgb) => {
    const [r, g, b] = rgb.map((v) => {
      const x = v / 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  var contrast = (a, b) => {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  var mixRgb = (a, b, p) => a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
  var hexOf = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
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
  var room = (bg, fg, min) => lift(bg, fg, min);
  var liftAll = (colour, bgs, min) => {
    let x = colour;
    for (let i = 0; i < 3; i++) for (const bg of bgs) x = lift(x, bg, min);
    return x;
  };
  var hueTurn = (rgb, deg) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    h = (h + deg + 360) % 360;
    const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
    const [a, bb, c3] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
    return [a, bb, c3].map((v) => (v + m) * 255);
  };
  var deriveLevels = (acc) => [acc, hueTurn(acc, 70), hueTurn(acc, 150), hueTurn(acc, -70)];
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, l2, cd, ac, oa0, a2, lv;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      mu = mixRgb(tx, pg, 0.62);
      ln = mixRgb(tx, pg, 0.12);
      l2 = mixRgb(tx, pg, 0.3);
      cd = mixRgb(tx, pg, 0.05);
      ac = get("highlight");
      if (contrast(ac, pg) < 1.6) ac = lift(ac, pg, 3);
      oa0 = best(ac, [tx, pg]);
      a2 = hueTurn(ac, 40);
      lv = deriveLevels(ac);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      mu = get("muted");
      ln = get("line");
      l2 = get("line2");
      cd = get("card");
      ac = get("accent");
      if (contrast(ac, pg) < 1.6) ac = lift(ac, pg, 3);
      oa0 = get("onAccent");
      a2 = get("accent2");
      lv = [1, 2, 3, 4].map((n) => get(`level${n}`));
      let close = 0;
      for (let i = 0; i < 4; i++) if (lv.some((t, j) => j !== i && dist(t, lv[i]) < 24)) close++;
      if (close >= 3) lv = deriveLevels(lv[0]);
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.12);
      if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.3);
      if (dist(cd, pg) < 4) cd = mixRgb(tx, pg, 0.05);
    }
    const lightBg = luminance(pg) > 0.4;
    cd = room(cd, tx, 7);
    lv = lv.map((c) => lift(c, pg, 4.5));
    a2 = lift(a2, pg, 4.5);
    const sf = lv.map((c) => mixRgb(c, pg, lightBg ? 0.18 : 0.22));
    const ld = lv.map((c) => lightBg ? mixRgb(c, BLACK, 0.62) : mixRgb(c, BLACK, 0.6));
    mu = liftAll(mu, [pg, cd, ...sf], 4.5);
    const lt = lv.map((c) => contrast(pg, c) >= 4.5 ? pg : lift(best(c, [pg, tx]), c, 4.5));
    const p2 = contrast(pg, a2) >= 4.5 ? pg : lift(best(a2, [pg, tx]), a2, 4.5);
    const bf = lift(best(tx, [pg, cd]), tx, 4.5);
    const oa = best(ac, [oa0, tx, pg]);
    const acc = contrast(oa, ac) >= 4.5 ? ac : lift(ac, oa, 4.5);
    const hb = mixRgb(WHITE, acc, 0.16);
    const hf = lift(best(hb, [oa, tx, pg]), hb, 4.5);
    const out = { pg, tx, mu, ln, lw: l2, cd, ac: acc, oa, a2, p2, bf, hb, hf };
    lv.forEach((c, i) => {
      out[`l${i + 1}`] = c;
      out[`t${i + 1}`] = lt[i];
      out[`s${i + 1}`] = sf[i];
      out[`d${i + 1}`] = ld[i];
    });
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var isLight = (hex) => luminance(rgbOf(hex) || [0, 0, 0]) > 0.4;
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var LEVEL_CSS = [1, 2, 3, 4].map((n) => `.lv${n}{--lc:var(--k-l${n});--lt:var(--k-t${n});--ls:var(--k-s${n});--ld:var(--k-d${n})}`).join("");
  var MOVE = `transform calc(${MOVE_MS}ms / var(--k-sp,1)) cubic-bezier(.3,.7,.2,1) calc(${MOVE_AT}ms / var(--k-sp,1))`;
  var FOLD = `calc(${FOLD_MS}ms / var(--k-sp,1)) cubic-bezier(.4,0,.2,1)`;
  var CLIP = (l, r, inset, round) => `inset(${inset} calc(100% - ${r} + ${inset}) ${inset} calc(${l} + ${inset}) round ${round})`;
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,8cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line);outline:0 solid var(--line2);caret-color:var(--card)}
.chapter *{box-sizing:border-box}
.chapter.nar{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1240px;margin:0 auto;border:0 solid var(--accent);border-left-color:var(--on-accent);border-right-color:var(--accent2);border-bottom-color:var(--level1);outline:0 solid var(--level2);caret-color:var(--level3)}
.head{max-inline-size:760px;border:0 solid var(--level4);border-left-color:var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle);outline:0 solid var(--rule);caret-color:var(--highlight)}
.eb{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-a2);overflow-wrap:anywhere}
.heading{margin:0;font:400 clamp(40px,4.6cqi,68px)/1.04 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:16px 0 0;max-inline-size:600px;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.nar .heading{font-size:34px;line-height:1.08}
.nar .intro{font-size:16px}

.fbar{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:40px}
.fl{font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{display:inline-flex;align-items:center;gap:8px;min-block-size:36px;max-inline-size:100%;padding:4px 16px;margin:0;border:1px solid var(--k-ln);border-radius:var(--k-r18);background:transparent;
  color:var(--k-tx);font:600 14px/1.2 ${BODY};cursor:pointer;text-align:left;transition:background-color 160ms,color 160ms,border-color 160ms,transform 90ms}
.chip .cn{min-inline-size:0;overflow-wrap:anywhere}
.chip .cc{font-weight:400;color:var(--k-mu);font-variant-numeric:tabular-nums}
.hv .chip:hover{border-color:var(--k-lw)}
.chip[aria-checked="true"]{background:var(--k-tx);border-color:var(--k-tx);color:var(--k-bf)}
.chip[aria-checked="true"] .cc{color:var(--k-bf)}
.sw{flex:none;inline-size:8px;block-size:8px;border-radius:50%;background:var(--lc,var(--k-lw));transition:box-shadow 160ms}
.sw.all{background:conic-gradient(var(--k-l1) 0 25%,var(--k-l2) 0 50%,var(--k-l3) 0 75%,var(--k-l4) 0)}
.chip[aria-checked="true"] .sw{box-shadow:0 0 0 1.5px var(--k-pg)}
.chip:active,.bk:active,.ecta:active,.cta:active{transform:scale(.97)}

.legend{display:flex;flex-wrap:wrap;align-items:center;gap:8px 28px;margin-top:14px;font:500 11px/1.3 ${MONO};color:var(--k-mu)}
.legend.solo{margin-top:40px}
.lgi{display:inline-flex;align-items:center;gap:7px;min-inline-size:0}
.lgi>span{overflow-wrap:anywhere}
.lgt{flex:none;inline-size:18px;block-size:10px;border-radius:var(--k-r5);background:var(--k-a2)}
.lgh{flex:none;inline-size:28px;block-size:12px;border-radius:var(--k-r10);border:1.5px solid var(--k-l1);
  background:repeating-linear-gradient(45deg,var(--k-l1) 0 2px,color-mix(in srgb,var(--k-l1) 20%,var(--k-pg)) 2px 4px)}
.lgh.dsh{border-style:dashed;background:color-mix(in srgb,var(--k-l1) 14%,var(--k-pg))}
.lgc{flex:none;inline-size:28px;block-size:12px;border-radius:var(--k-r10);background:var(--k-lw)}
.lar{color:var(--k-mu)}
.lb{display:inline-flex;align-items:center;min-block-size:20px;padding:2px 9px;border-radius:var(--k-r10);border:1.5px solid var(--k-tx);color:var(--k-tx);font:600 11px/1.2 ${BODY};overflow-wrap:anywhere}
.lb.pre{border-style:dashed}
.lb.cls{border:1px solid var(--k-lw)}
/* courses */
.courses{position:relative;margin-top:56px;border:0 solid var(--surface)}
.fold{display:grid;grid-template-rows:1fr;transition:grid-template-rows ${FOLD},clip-path ${FOLD};clip-path:inset(0 -40px -40px -40px)}
.fold>.fi{min-block-size:0;overflow:hidden}
.fold.shut{grid-template-rows:0fr;clip-path:inset(0 -40px 100% -40px)}
.fold.shut>.fi{visibility:visible}
.gf+.gf>.fi>.group{margin-top:calc(64px * var(--k-d))}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%)}
.stash>*{display:block;white-space:nowrap}
.stash>.sz{font-size:0;line-height:0}
.bk>.stash{left:18px;top:50%}
.group{position:relative}
.ghead{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end;min-block-size:76px;padding:0 12px 10px;border-bottom:1px solid var(--k-ln)}
.gn{grid-column:1/5;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;min-inline-size:0;margin:0;font-weight:400}
.gt{font:400 26px/1.15 ${DISPLAY};color:var(--k-a2);overflow-wrap:anywhere;min-inline-size:0}
.gc{font:500 11px/1.3 ${MONO};letter-spacing:.06em;color:var(--k-mu);white-space:nowrap}
.gc.nc{display:inline-block;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);vertical-align:top}
.wd.off{display:inline-block;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);vertical-align:top}

.rul{grid-column:5/10;position:relative;align-self:stretch;margin-bottom:-11px;min-block-size:66px;--g:1}
.band{position:absolute;left:0;right:0;bottom:0;block-size:30px;background-color:var(--bandc,transparent);clip-path:inset(0 100% 0 0);transition:clip-path 200ms cubic-bezier(.3,.7,.2,1)}
.band.on{transition-duration:250ms}
.tks{position:absolute;left:0;right:0;bottom:0;top:22px;overflow:hidden}
.rl{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-lw);transform-origin:0 50%;transform:scaleX(clamp(0,calc(var(--g) * 1.1),1))}
.mt{position:absolute;left:0;bottom:0;block-size:30px;transform:translateX(var(--x));transition:${MOVE}}
.mtg{position:absolute;left:0;bottom:0;inline-size:1px;block-size:10px;transform-origin:50% 100%;transform:scaleY(clamp(0,calc((var(--g) * 1.1 - var(--f,0) + .05) * 10),1))}
.mtk{position:absolute;inset:0;background:var(--k-lw);transform-origin:50% 100%;transition:transform 300ms cubic-bezier(.3,.7,.2,1)}
.mtl{position:absolute;left:6px;bottom:3px;font:500 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--k-mu);white-space:nowrap;clip-path:inset(-3px -6px 0 -6px);transition:opacity 220ms,color 200ms}
.mtx{display:block;transform:translateY(calc((1 - clamp(0,calc((var(--g) * 1.1 - var(--f,0) - .02) * 9),1)) * 110%))}
.mt.off .mtk{transform:scaleY(0)}
.mt.off .mtl,.mt.nolab .mtl{opacity:0}
.mt.hl .mtl{color:var(--k-tx)}
.wks{position:absolute;inset:0;clip-path:inset(0 calc((1 - min(1,var(--g) * 1.1)) * 100%) 0 -2px)}
.wk{position:absolute;left:0;bottom:0;inline-size:1px;block-size:4px;background:var(--k-ln);transform-origin:50% 100%;transform:translateX(var(--x)) scaleY(var(--on,1));transition:${MOVE}}
.brk{position:absolute;bottom:0;inline-size:8px;block-size:14px;border:0 solid var(--k-tx);opacity:0;pointer-events:none}
.brk.l{left:-1px;border-left-width:1.5px;border-bottom-width:1.5px;transform-origin:0 100%}
.brk.r{right:-1px;border-right-width:1.5px;border-bottom-width:1.5px;transform-origin:100% 100%}

.flag{position:absolute;left:0;top:0;block-size:20px;padding:0 7px;border-radius:3px;background:var(--k-tx);color:var(--k-bf);font:500 11px/20px ${MONO};font-variant-numeric:tabular-nums;
  letter-spacing:.02em;white-space:nowrap;text-align:center;pointer-events:none;z-index:4;
  --fwp:calc(var(--fw,6) * 1ch + 14px);inline-size:var(--fwp);
  --fl:clamp(0px,calc(var(--fx,0) * 1px - var(--fwp) / 2),max(0px,calc(var(--rw,0) * 1px - var(--fwp))));
  transform-origin:50% 100%;transform:translateX(var(--fl)) scaleY(var(--pe,0));opacity:var(--pe,0)}
.flag::after{content:"";position:absolute;top:100%;left:calc(var(--fx,0) * 1px - var(--fl) - 5px);border:5px solid transparent;border-top-color:var(--k-tx);border-bottom:0}
.pline{position:absolute;left:0;top:25px;bottom:-10px;inline-size:2px;background:var(--k-tx);transform-origin:50% 0;transform:translateX(calc(var(--fx,0) * 1px - 1px)) scaleY(var(--pe,0));opacity:var(--pe,0);pointer-events:none;z-index:4}
.gb{margin:14px 0 2px;padding:0 12px;max-inline-size:calc(33.3% + 12px);font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.vl{position:absolute;left:0;top:0;inline-size:1px;block-size:0;background:var(--vc,var(--k-lw));transform-origin:50% 100%;transform:scaleY(0);transition:transform 200ms cubic-bezier(.4,0,.2,1);pointer-events:none;z-index:3}
.vl.on{transform:none;transition-duration:220ms}

.rows{margin:0;padding:0;list-style:none}
.row{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start;min-block-size:108px;padding:20px 12px;border-bottom:1px solid var(--k-ln);
  transition:background-color 200ms;--bh:22px}
.row.hov{background:var(--k-cd)}
.c1{grid-column:1/5;min-inline-size:0}
.c2{grid-column:5/10;min-inline-size:0}
.c3{grid-column:10/13;display:flex;flex-direction:column;align-items:flex-end;min-inline-size:0;text-align:right}
.tg{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:8px}
.lvw{display:inline-flex;align-items:stretch;max-inline-size:100%}
.lsq{display:inline-flex;align-items:center;justify-content:center;min-inline-size:16px;block-size:22px;padding:0 3px;border:1px solid var(--lc,var(--k-lw));border-right:0;border-radius:var(--k-r11) 0 0 var(--k-r11);
  font:500 10px/1 ${MONO};color:var(--k-tx);overflow-wrap:anywhere}
.ltg,.stg{display:inline-flex;align-items:center;min-block-size:22px;max-inline-size:100%;padding:2px 9px;border-radius:var(--k-r11);font:500 10.5px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;overflow-wrap:anywhere}
.ltg{background:var(--lc,var(--k-lw));color:var(--lt,var(--k-tx))}
.lsq+.ltg{border-radius:0 var(--k-r11) var(--k-r11) 0}
.row.lvn .ltg{background:var(--k-lw);color:var(--k-tx)}
.stg{background:var(--k-cd);border:1px solid var(--k-lw);color:var(--k-tx)}
.stg.few{background:var(--k-a2);border-color:var(--k-a2);color:var(--k-p2)}
.nm{margin:0;font:400 22px/1.2 ${DISPLAY};color:var(--k-tx)}
.nl{color:inherit;text-decoration:none}
a.nl::after{content:"";position:absolute;inset:0;z-index:1}
.nt{overflow-wrap:anywhere}
.uq{color:var(--k-mu);margin-right:6px}
.dt{margin:4px 0 0;font:400 14px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.tu{margin:4px 0 0;font:400 14px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.gr{font:500 10px/1 ${MONO};letter-spacing:.06em;color:var(--k-mu);white-space:nowrap}

.trk{position:relative;block-size:calc(var(--bh) + 12px);overflow-x:clip;overflow-clip-margin:2px;--bf:clamp(var(--x0,0px),var(--ph,var(--x1,0px)),var(--x1,0px))}
.trk::before{position:absolute;top:calc(var(--bh) / 2 - 1px);font:500 13px/1 ${MONO};color:var(--k-mu)}
.row.early .trk::before{content:"←";left:0}
.row.late .trk::before{content:"→";right:0}
.rail{position:absolute;left:0;right:0;top:calc(var(--bh) / 2 + 6px);block-size:1px;background:var(--k-ln)}
.barw{position:absolute;left:0;right:0;top:6px;block-size:var(--bh);transition:transform 200ms cubic-bezier(.3,.7,.2,1),filter 200ms}
.u0,.u1,.b0,.b1{position:absolute;inset:0}
.u0{background:color-mix(in srgb,var(--lc,var(--k-lw)) var(--k-uo,55%),var(--k-pg));clip-path:${CLIP("var(--x0,0px)", "var(--x1,0px)", "0px", "var(--k-rb)")}}
.u1{background:color-mix(in srgb,var(--lc,var(--k-lw)) 10%,var(--k-pg));clip-path:${CLIP("var(--x0,0px)", "var(--x1,0px)", "1px", "var(--k-rb1)")}}
.b0{background-color:var(--lc,var(--k-lw));clip-path:${CLIP("var(--x0,0px)", "var(--bf)", "0px", "var(--k-rb)")}}
.b1{display:none;clip-path:${CLIP("var(--x0,0px)", "var(--bf)", "1.5px", "var(--k-rb2)")}}
.row.sol .b0{background-image:repeating-linear-gradient(90deg,color-mix(in srgb,var(--lc) 72%,var(--k-pg)) 0 1px,transparent 1px var(--k-wk,24px));background-position:var(--k-wk0,0px) 0}
.row.full .b1{display:block;background:repeating-linear-gradient(45deg,var(--lc) 0 3px,color-mix(in srgb,var(--lc) 20%,var(--k-pg)) 3px 6px)}
.row.pre .b0{background:repeating-linear-gradient(90deg,var(--lc) 0 6px,transparent 6px 10px)}
.row.pre .b1{display:block;background:color-mix(in srgb,var(--lc) 14%,var(--k-pg))}
.nonotch .row.sol .b0,.lite .row.sol .b0{background-image:none}
.pen{position:absolute;left:0;top:6px;inline-size:var(--bh);block-size:var(--bh);border-radius:var(--k-rb);background:var(--lc,var(--k-lw));opacity:0;transform-origin:50% 100%;pointer-events:none;transition:box-shadow 160ms}
.pen.glow{box-shadow:0 0 14px 3px color-mix(in srgb,var(--lc,var(--k-lw)) 55%,transparent)}
.ptr{position:absolute;left:0;top:0;inline-size:2px;block-size:100%;background:var(--k-tx);transform:translateX(calc(var(--px,0px) - 1px)) scaleY(var(--pe,0));opacity:var(--pe,0);pointer-events:none;z-index:2}
.row.unr .barw,.row.unr .pen{visibility:hidden}
.row.hov .barw{transform:translateY(-2px);filter:drop-shadow(0 2px 0 var(--ld,var(--k-ln)))}
.row.hov .trk{--bf:var(--x1,0px)}
.row.hov .pen{visibility:hidden}
.trk.ease .b0,.trk.ease .b1{transition:clip-path ${EASE_MS}ms cubic-bezier(.3,.7,.2,1)}
.tq{position:absolute;left:0;top:calc(var(--bh) / 2 - 1px);font:500 14px/1 ${MONO};color:var(--k-mu)}
.dl{display:inline-block;max-inline-size:100%;margin:6px 0 0;font:400 14px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;transform:translateX(var(--dx,0px));transition:${MOVE}}
.pr{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:6px 10px;max-inline-size:100%}
.price{font:400 24px/1.15 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-tx);overflow-wrap:anywhere}
.pl{display:block;margin-top:4px;font:500 11px/1.3 ${MONO};letter-spacing:.04em;color:var(--k-mu);overflow-wrap:anywhere}
.bk{position:relative;z-index:2;display:inline-flex;align-items:center;gap:8px;min-block-size:40px;max-inline-size:100%;margin-top:12px;padding:6px 18px;border:1.5px solid var(--k-ac);border-radius:var(--k-r20);
  background:var(--k-ac);color:var(--k-oa);font:600 14px/1.2 ${BODY};text-decoration:none;text-align:left;transition:background-color .2s,border-color .2s,color .2s,transform 90ms}
.c3>.bk:first-child,.c3>.stash:first-child+.bk{margin-top:0}
.bt{min-inline-size:0;overflow-wrap:anywhere}
.ar{position:relative;flex:none;display:inline-block;inline-size:14px;block-size:14px;overflow:hidden}
.ar svg{position:absolute;inset:0;inline-size:14px;block-size:14px;transform:translateX(-3px);transition:transform 220ms cubic-bezier(.4,0,.2,1)}
.hv .bk:hover,.bk:focus-visible{background:var(--k-hb);border-color:var(--k-hb);color:var(--k-hf)}
.hv .bk:hover svg,.bk:focus-visible svg{transform:none}
.row.full .bk,.row.pre .bk,.row.cls .bk{background:transparent;color:var(--k-tx);border-color:var(--k-tx)}
.row.pre .bk{border-style:dashed}
.row.cls .bk{border:1px solid var(--k-lw)}
.hv .row.full .bk:hover,.hv .row.pre .bk:hover,.hv .row.cls .bk:hover,.row.full .bk:focus-visible,.row.pre .bk:focus-visible,.row.cls .bk:focus-visible{background:var(--k-cd);color:var(--k-tx)}
.row.cls .nt,.row.cls .price{color:var(--k-mu)}
.row.cls{--lc:var(--k-lw)}
${LEVEL_CSS}

.ecard{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:18px;margin-bottom:calc(40px * var(--k-d));padding:28px 32px;border:1px solid var(--k-lw);border-radius:var(--k-r12);background:var(--k-cd)}
.eru{position:relative;align-self:stretch;max-inline-size:520px;block-size:22px;border-bottom:1px solid var(--k-lw)}
.eru i{position:absolute;bottom:0;inline-size:1px;block-size:10px;background:var(--k-lw)}
.et{margin:0;max-inline-size:560px;font:400 24px/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.ecta,.cta{position:relative;display:inline-flex;align-items:center;gap:10px;max-inline-size:100%;text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s,transform 90ms}
.ecta{min-block-size:40px;padding:6px 18px;border:1.5px solid var(--k-tx);border-radius:var(--k-r20);color:var(--k-tx);font:600 14px/1.2 ${BODY}}
.hv .ecta:hover{background:var(--k-tx);color:var(--k-bf)}
.ecta svg,.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}

.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:calc(72px * var(--k-d));padding-top:24px;border-top:1px solid var(--k-ln)}
.foot.bare{padding-top:0;min-block-size:2px}
.fnote{flex:0 1 560px;min-inline-size:0;margin:0;font:400 16px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cta{min-block-size:44px;padding:8px 22px;border-radius:var(--k-r22);background:var(--k-tx);color:var(--k-bf);font:600 15px/1.2 ${BODY}}
.hv .cta:hover{background:var(--k-mu);color:var(--k-pg)}
.hv .cta:hover svg{transform:translateX(3px)}

.nar .fbar{display:block}
.nar .fl{display:block;margin-bottom:10px}
.nar .ghead{display:block;padding:0 0 0;min-block-size:0}
.nar .gt{font-size:22px}
.nar .rul{display:block;margin:12px 0 -1px;min-block-size:54px}
.nar .tks{top:20px}
.nar .gb{max-inline-size:none;padding:0}
.nar .row{display:block;min-block-size:0;padding:18px 0;--bh:16px}
.nar .row:active{background:var(--k-cd)}
.nar .nm{font-size:20px}
.nar .c2{margin-top:14px}
.nar .dl{transform:none}
.nar .c3{display:flex;flex-direction:row;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;margin-top:12px;text-align:left}
.nar .price{font-size:20px}
.nar .pl{margin-top:0}
.nar .bk{flex:1 0 100%;justify-content:center;min-block-size:48px;margin-top:6px}
.nar .ecard{padding:22px 18px}
.nar .et{font-size:21px}
.nar .ecta{justify-content:center;inline-size:100%}
.nar .foot{display:block}
.nar .cta{display:flex;justify-content:center;inline-size:100%;margin-top:18px}

.still .flag,.still .pline,.still .ptr,.still .pen,.lite .pen{display:none}
.still .row.dim .nt,.still .row.dim .price,.still .row.dim .dl,.still .row.dim .tu{color:var(--k-mu)}
.still .row.dim{--lc:var(--k-lw);--lt:var(--k-tx)}
.still .row.dim .bk{background:transparent;color:var(--k-tx);border:1px solid var(--k-lw)}
.still .row.dim .stg.few{background:var(--k-cd);border-color:var(--k-lw);color:var(--k-tx)}
.still *{transition:none!important}

.head.pend .ein{opacity:0}
.foot.pend{opacity:0}

@media print{
  .chapter .trk{--bf:var(--x1,0px)!important}
  .chapter .rul{--g:1!important}
  .flag,.pline,.ptr,.pen{display:none!important}
  .head.pend .ein,.foot.pend{opacity:1!important}
}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var trim = (value) => String(value ?? "").trim();
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  function scrollerOf(host) {
    for (let el = host.parentElement || host.getRootNode()?.host; el && el !== document.body && el !== document.documentElement; el = el.parentElement || el.getRootNode()?.host) {
      const oy = getComputedStyle(el).overflowY;
      if (/auto|scroll|overlay/.test(oy)) return el;
    }
    return null;
  }
  var LANGS = { en: "en-GB", fr: "fr-FR", de: "de-DE", es: "es-ES", it: "it-IT", nl: "nl-NL", pt: "pt-PT", ja: "ja-JP", zh: "zh-CN" };
  var EN_MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  var daysIn = (y, m) => y ? new Date(Date.UTC(y, m, 0)).getUTCDate() : [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  function monthTable(locale) {
    const list = EN_MONTHS.map((full, i) => ({ m: i + 1, names: /* @__PURE__ */ new Set([full, full.slice(0, 3), ...full === "september" ? ["sept"] : []]) }));
    if (!/^en/.test(locale)) {
      try {
        for (const opt of [{ month: "long" }, { month: "short" }]) {
          const f = new Intl.DateTimeFormat(locale, { ...opt, timeZone: "UTC" });
          list.forEach((x) => {
            const n = f.format(Date.UTC(2001, x.m - 1, 1)).toLowerCase().replace(/\./g, "").trim();
            if (n && !/\d/.test(n)) x.names.add(n);
          });
        }
      } catch {
      }
    }
    return list;
  }
  function readDate(raw, months, order = "dmy") {
    const s = trim(raw);
    if (!s) return null;
    const ok = (y, m2, d, wd = "") => m2 >= 1 && m2 <= 12 && d >= 1 && d <= daysIn(y, m2) ? { y: y || null, m: m2, d, wd } : null;
    const words = s.split(/[^\p{L}]+/u).filter(Boolean);
    const monthOf = (t) => {
      const w = t.toLowerCase();
      const hit = months.find((x) => x.names.has(w));
      return hit ? hit.m : null;
    };
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)/.exec(s);
    if (m) return ok(+m[1], +m[2], +m[3]);
    m = /(?:(\d{4})\s*年\s*)?(\d{1,2})\s*月\s*(\d{1,2})\s*日?/.exec(s);
    if (m) return ok(m[1] ? +m[1] : null, +m[2], +m[3]);
    const mw = words.find((w) => monthOf(w));
    if (mw) {
      const nums = s.replace(/(\d)(st|nd|rd|th)\b/gi, "$1").match(/\d+/g) || [];
      let y = null, d = null;
      for (const t of nums) {
        if (t.length === 4) {
          if (y === null) y = +t;
        } else if (d === null && t.length <= 2) d = +t;
      }
      if (d === null) return null;
      const wd = words.find((w) => w !== mw && !/^(st|nd|rd|th|of|de|der|el|la|le)$/i.test(w)) || "";
      return ok(y, monthOf(mw), d, wd);
    }
    m = /(?:^|[^\d])(\d{1,2})[/.\-](\d{1,2})(?:[/.\-](\d{2,4}))?(?!\d)/.exec(s);
    if (m) {
      const a = +m[1], b = +m[2];
      const [d, mo] = order === "mdy" ? [b, a] : [a, b];
      const y = m[3] ? m[3].length === 2 ? 2e3 + +m[3] : m[3].length === 4 ? +m[3] : null : null;
      return ok(y, mo, d, words[0] || "");
    }
    return null;
  }
  var NO_YEAR = 2e3;
  var charsOf = (s) => [...s].reduce((n, ch) => n + (ch.codePointAt(0) > 11903 ? 1.8 : 1), 0);
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 20, 0, 20);
    const speed = clamp(Number(motion.speed) || 1, 0.6, 1.6);
    const T = (ms) => ms / speed;
    const filterOn = motion.filter !== false, openLevel = motion.openLevel !== false;
    const pageLocale = (() => {
      try {
        return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
      } catch {
        return "en";
      }
    })();
    const locale = motion.lang && motion.lang !== "en" ? LANGS[motion.lang] || "en-GB" : /^en(-|$)/i.test(pageLocale) ? "en-GB" : pageLocale;
    const order = motion.dateOrder === "mdy" ? "mdy" : "dmy";
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const BH = narrow ? 16 : 22, MINL = narrow ? 22 : 30;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `sb${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const copyOf = (tag, cls, path) => {
      const el = hidden(make(tag, cls, trim(readAt(config, path))));
      el.setAttribute("data-field-copy", path);
      return el;
    };
    const lock = (el, off) => {
      if (off) {
        el.setAttribute("aria-hidden", "true");
        el.inert = true;
      } else {
        el.removeAttribute("aria-hidden");
        el.inert = false;
      }
    };
    const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
    const noun = trim(config.countNoun), one = trim(config.countOne);
    const numFmt = (() => {
      try {
        return new Intl.NumberFormat(pageLocale);
      } catch {
        return new Intl.NumberFormat("en");
      }
    })();
    const plural = (() => {
      try {
        return new Intl.PluralRules(pageLocale);
      } catch {
        return new Intl.PluralRules("en");
      }
    })();
    const isOne = (n) => plural.select(n) === "one";
    const word = (n) => isOne(n) ? one || noun : noun || one;
    const countStr = (n) => noun || one ? `${numFmt.format(n)} ${word(n)}` : "";
    const lab = (key) => trim(config[key]).toLowerCase();
    const W8 = { few: lab("fewLabel"), full: lab("fullLabel"), pre: lab("preLabel"), started: lab("startedLabel"), ended: lab("endedLabel") };
    const statusOf = (value) => {
      const s = trim(value).toLowerCase();
      if (!s) return "";
      for (const key of ["few", "full", "pre", "started", "ended"]) if (W8[key] && s === W8[key]) return key;
      return "other";
    };
    const levelNames = Array.from({ length: LEVELS }, (_, n) => trim(config.levels?.[n]?.name));
    const groupNames = Array.from({ length: GROUPS }, (_, n) => trim(config.groups?.[n]?.name));
    const levelOf = (value) => {
      const s = trim(value);
      if (/^[1-4]$/.test(s)) {
        const n2 = Number(s) - 1;
        return levelNames[n2] ? n2 : null;
      }
      const n = levelNames.findIndex((x) => x && x.toLowerCase() === s.toLowerCase());
      return s && n >= 0 ? n : null;
    };
    const groupOf = (value) => {
      const s = trim(value);
      if (/^[1-5]$/.test(s)) return Number(s) - 1;
      const n = groupNames.findIndex((x) => x && x.toLowerCase() === s.toLowerCase());
      return s && n >= 0 ? n : null;
    };
    const months = monthTable(locale);
    const fmt = (opt) => {
      try {
        return new Intl.DateTimeFormat(locale, { ...opt, timeZone: "UTC" });
      } catch {
        return new Intl.DateTimeFormat("en-GB", { ...opt, timeZone: "UTC" });
      }
    };
    const F = { mo: fmt({ month: "short" }), day: fmt({ day: "numeric", month: "short" }) };
    const moName = (mi) => F.mo.format(Date.UTC(Math.floor(mi / 12), mi % 12, 1)).replace(/\.$/, "");
    const list = (Array.isArray(config.courses) ? config.courses : []).slice(0, MAX_COURSES);
    const recs = list.map((c0, k) => {
      const c = c0 || {};
      const st = statusOf(c.status);
      return { k, c, base: `courses.${k}`, lv: levelOf(c.level), g: groupOf(c.group), st, p: readDate(c.start, months, order), q: readDate(c.end, months, order), links: [] };
    }).filter((r) => filled(r.c.name));
    const normN = (v) => String(v ?? "").toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, " ").trim();
    const sampleSet = new Set((Array.isArray(ctx.sampleCourses) ? ctx.sampleCourses : []).map(normN));
    const isSample = (name) => /^\s*sample\b/i.test(String(name ?? "")) || sampleSet.has(normN(name));
    const countsOn = motion.showCounts !== false && Boolean(noun || one) && recs.length > 0 && recs.every((r) => !isSample(r.c.name));
    const firstYear = recs.find((r) => r.p?.y)?.p.y ?? null, noYear = firstYear === null;
    let prev = null;
    for (const r of recs) {
      const p = r.p;
      if (!p) {
        r.unread = true;
        continue;
      }
      const y = p.y ? p.y : prev ? prev.y + (prev.m > p.m ? 1 : 0) : firstYear ?? NO_YEAR;
      prev = { y, m: p.m };
      let s = Date.UTC(y, p.m - 1, p.d), e = s;
      if (r.q) {
        const yq = r.q.y || y + (r.q.m < p.m ? 1 : 0);
        e = Date.UTC(yq, r.q.m - 1, r.q.d);
        if (e < s) [s, e] = [e, s];
      }
      r.s = s;
      r.e = e + DAY;
      r.one = e === s;
    }
    const known = recs.filter((r) => r.g !== null);
    const firstG = known.length ? Math.min(...known.map((r) => r.g)) : 0;
    for (const r of recs) {
      r.gUnk = r.g === null;
      if (r.gUnk) r.g = firstG;
    }
    const sortIn = (a, b) => a.gUnk - b.gUnk || Boolean(a.unread) - Boolean(b.unread) || (a.s ?? 0) - (b.s ?? 0) || a.k - b.k;
    const groups = Array.from({ length: GROUPS }, (_, n) => ({ n, name: groupNames[n], rows: recs.filter((r) => r.g === n).sort(sortIn) })).filter((g) => g.rows.length);
    const ordered = groups.flatMap((g) => g.rows);
    const options = [];
    const namedLevels = levelNames.map((name, n) => ({ n, name })).filter((x) => x.name && recs.some((r) => r.lv === x.n));
    const filterUi = filterOn && namedLevels.length >= 1;
    const openN = openLevel && levelNames[3] ? 3 : -1;
    const matches = (r, key) => key === "all" || r.lv === key || openN >= 0 && r.lv === openN;
    if (filterUi) {
      options.push({ key: "all", name: trim(config.allLabel), path: "allLabel" });
      for (const x of namedLevels) options.push({ key: x.n, name: x.name, path: `levels.${x.n}.name` });
    }
    const optionOf = (key) => options.find((o) => o.key === key);
    let filter = "all";
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["nar", narrow], ["still", still], ["lite", lite], ["hv", hoverable]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-sp", String(speed));
    chapter.style.setProperty("--k-uo", isLight(plan.pg) ? "70%" : "55%");
    for (const cap of [4, 5, 10, 11, 12, 18, 20, 22]) chapter.style.setProperty(`--k-r${cap}`, `${Math.min(radius, cap)}px`);
    chapter.style.setProperty("--k-rb", `${Math.min(radius, BH / 2)}px`);
    chapter.style.setProperty("--k-rb1", `${Math.max(0, Math.min(radius, BH / 2) - 1)}px`);
    chapter.style.setProperty("--k-rb2", `${Math.max(0, Math.min(radius, BH / 2) - 1.5)}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const headIn = [];
    if (filled(config.eyebrow)) {
      const eb = ctx.text("p", "eb ein", "eyebrow");
      head.append(eb);
      headIn.push(eb);
    }
    const heading = ctx.text("h2", "heading ein", "heading");
    heading.id = `${id}-h`;
    head.append(heading);
    headIn.push(heading);
    if (filled(config.intro)) {
      const intro = ctx.text("p", "intro ein", "intro");
      head.append(intro);
      headIn.push(intro);
    }
    const live = make("div", "sr-only");
    live.setAttribute("aria-live", "polite");
    if (filterUi) {
      const fbar = make("div", "fbar ein");
      let labelId = null;
      if (filled(config.filterLabel)) {
        const fl = ctx.text("span", "fl", "filterLabel");
        fl.id = labelId = `${id}-fl`;
        fbar.append(fl);
      }
      const chips = make("div", "chips");
      chips.setAttribute("role", "radiogroup");
      if (labelId) chips.setAttribute("aria-labelledby", labelId);
      for (const o of options) {
        const btn = make("button", "chip");
        btn.type = "button";
        btn.setAttribute("role", "radio");
        const sw = hidden(make("i", o.key === "all" ? "sw all" : `sw lv${o.key + 1}`));
        o.n = recs.filter((r) => matches(r, o.key)).length;
        btn.append(sw, ctx.text("span", "cn", o.path));
        if (countsOn) btn.append(hidden(make("span", "cc", countStr(o.n))));
        btn.setAttribute("aria-label", countsOn ? `${o.name}, ${countStr(o.n)}` : o.name);
        scope.listen(btn, "click", () => choose(o.key));
        scope.listen(btn, "keydown", (event) => {
          const i = options.indexOf(o);
          let j = null;
          if (event.key === "ArrowRight" || event.key === "ArrowDown") j = Math.min(options.length - 1, i + 1);
          else if (event.key === "ArrowLeft" || event.key === "ArrowUp") j = Math.max(0, i - 1);
          else if (event.key === "Home") j = 0;
          else if (event.key === "End") j = options.length - 1;
          if (j === null) return;
          event.preventDefault();
          options[j].el.focus();
          if (j !== i) choose(options[j].key);
        });
        o.el = btn;
        chips.append(btn);
      }
      fbar.append(chips);
      head.append(fbar);
      headIn.push(fbar);
    }
    const legend = make("div", filterUi ? "legend ein" : "legend solo ein");
    const lgi = (...parts) => {
      const it = make("span", "lgi");
      it.append(...parts);
      legend.append(it);
    };
    const arrow = () => hidden(make("span", "lar", "→"));
    if (W8.few) lgi(hidden(make("i", "lgt")), ctx.text("span", "lgw", "fewLabel"));
    if (W8.full) lgi(hidden(make("i", "lgh")), ctx.text("span", "lgw", "fullLabel"), ...filled(config.waitlistButton) ? [arrow(), ctx.text("span", "lb", "waitlistButton")] : []);
    if (W8.pre) lgi(hidden(make("i", "lgh dsh")), ctx.text("span", "lgw", "preLabel"), ...filled(config.preButton) ? [arrow(), ctx.text("span", "lb pre", "preButton")] : []);
    if (W8.started) lgi(hidden(make("i", "lgc")), ctx.text("span", "lgw", "startedLabel"));
    if (W8.ended) lgi(hidden(make("i", "lgc")), ctx.text("span", "lgw", "endedLabel"), ...filled(config.closedButton) ? [arrow(), ctx.text("span", "lb cls", "closedButton")] : []);
    if (!filterUi && filled(config.closedButton) && !W8.ended) lgi(ctx.text("span", "lb cls", "closedButton"));
    if (legend.childElementCount) {
      head.append(legend);
      headIn.push(legend);
    }
    const courses = make("div", "courses");
    courses.dataset.actBlock = "courses";
    const stash = hidden(make("div", "stash"));
    const cardFold = make("div", "fold cf shut");
    const cardIn = make("div", "fi");
    const card = make("div", "ecard");
    const eru = hidden(make("div", "eru"));
    for (let i = 0; i < 4; i++) {
      const t = make("i");
      t.style.left = `${i * 33.3}%`;
      eru.append(t);
    }
    card.append(eru, ctx.text("p", "et", "noMatchText"));
    const cardLinks = [];
    if (filled(config.noMatchCta?.text)) {
      const href = ctx.href("noMatchCta.link");
      const btn = make(href ? "a" : "span", "ecta");
      if (href) {
        btn.href = href;
        cardLinks.push([btn, href]);
      }
      btn.append(ctx.text("span", "bt", "noMatchCta.text"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      card.append(btn);
    }
    cardIn.append(card);
    cardFold.append(cardIn);
    courses.append(cardFold);
    let fallbackMain = false, prefixMain = false;
    const levelMain = /* @__PURE__ */ new Set();
    const gs = groups.map((g, gi) => {
      const fold = make("div", "fold gf");
      const fi = make("div", "fi");
      const sec = make("section", "group");
      const hid = `${id}-g${g.n}`;
      sec.setAttribute("aria-labelledby", hid);
      const gh = make("div", "ghead");
      const h3 = make("h3", "gn");
      h3.id = hid;
      let gt;
      if (g.name) gt = ctx.text("span", "gt", `groups.${g.n}.name`);
      else if (filled(config.groupFallback)) {
        if (!fallbackMain) {
          gt = ctx.text("span", "gt", "groupFallback");
          fallbackMain = true;
        } else gt = copyOf("span", "gt", "groupFallback");
        if (gt.hasAttribute("data-field-copy")) h3.append(make("span", "sr-only", trim(config.groupFallback)));
      } else gt = make("span", "gt", String(g.n + 1));
      const gc = hidden(make("span", countsOn ? "gc" : "gc nc"));
      const gnum = make("span", "gcn", "");
      const w1 = gi === 0 && noun ? ctx.text("span", "wd", "countNoun") : copyOf("span", "wd", "countNoun");
      const w2 = gi === 0 && one ? ctx.text("span", "wd", "countOne") : copyOf("span", "wd", "countOne");
      gc.append(gnum, document.createTextNode(" "), w1, w2);
      h3.append(gt, gc);
      const rul = hidden(make("div", "rul"));
      const band = make("i", "band");
      const tks = make("div", "tks");
      const wks = make("div", "wks");
      tks.append(wks);
      const rl = make("i", "rl");
      const bl = make("i", "brk l"), br = make("i", "brk r");
      const pline = make("i", "pline");
      const flag = make("span", "flag");
      const flagT = make("span", "flt", "");
      flag.append(flagT);
      rul.append(band, tks, rl, bl, br, pline, flag);
      gh.append(h3, rul);
      sec.append(gh);
      if (filled(config.groups?.[g.n]?.blurb)) sec.append(ctx.text("p", "gb", `groups.${g.n}.blurb`));
      const ol = make("ol", "rows");
      sec.append(ol);
      const v1 = hidden(make("i", "vl")), v2 = hidden(make("i", "vl"));
      sec.append(v1, v2);
      fi.append(sec);
      fold.append(fi);
      courses.append(fold);
      return { ...g, fold, sec, gh, gnum, w1, w2, rul, band, tks, wks, rl, bl, br, flag, flagT, flagTxt: "", ol, v1, v2, ticks: [], weeks: [], state: "in", hovered: null, links: [], pin: false };
    });
    if (!fallbackMain && filled(config.groupFallback)) stash.append(ctx.text("span", "sf", "groupFallback"));
    for (let n = 0; n < GROUPS; n++) if (!groups.some((g) => g.n === n)) {
      for (const key of ["name", "blurb"]) if (filled(config.groups?.[n]?.[key])) stash.append(ctx.text("span", "sf sz", `groups.${n}.${key}`));
    }
    if (filterOn) {
      for (let n = 0; n < LEVELS; n++) if (levelNames[n] && !namedLevels.some((x) => x.n === n)) stash.append(ctx.text("span", "sf sz", `levels.${n}.name`));
    }
    if (filterOn && !filterUi) {
      for (const key of ["filterLabel", "allLabel"]) if (filled(config[key])) stash.append(ctx.text("span", "sf sz", key));
    }
    if (stash.childElementCount) (gs[0]?.rul || courses).append(stash);
    const anyLevel = recs.some((r) => filled(r.c.level));
    gs.forEach((g, gi) => {
      for (const r of g.rows) r.tint = r.lv !== null ? r.lv : !anyLevel ? gi % LEVELS : null;
    });
    for (const g of gs) for (const r of g.rows) {
      const c = r.c, base = r.base;
      const li = make("li", "fold rf");
      const fi = make("div", "fi");
      const row = make("div", "row");
      const lvCls = r.tint !== null ? `lv${r.tint + 1}` : "lvn";
      row.classList.add(lvCls);
      if (r.one || r.unread) row.classList.add("one");
      if (r.unread) row.classList.add("unr");
      if (r.st === "full") row.classList.add("full");
      else if (r.st === "pre") row.classList.add("pre");
      else if (r.st === "started" || r.st === "ended") row.classList.add("cls");
      else if (r.tint !== null && !r.one) row.classList.add("sol");
      r.li = li;
      r.row = row;
      r.group = g;
      const c1 = make("div", "c1");
      const tg = make("div", "tg");
      if (filled(c.level)) {
        const raw = trim(c.level), lvName = r.lv !== null ? levelNames[r.lv] : "";
        const lvw = make("span", "lvw");
        if (r.lv === null || raw.toLowerCase() === lvName.toLowerCase()) lvw.append(ctx.text("span", "ltg", `${base}.level`));
        else {
          const sq = hidden(ctx.text("span", "lsq", `${base}.level`));
          let tag;
          if (!filterUi && !levelMain.has(r.lv)) {
            tag = hidden(ctx.text("span", "ltg", `levels.${r.lv}.name`));
            levelMain.add(r.lv);
          } else tag = copyOf("span", "ltg", `levels.${r.lv}.name`);
          lvw.append(sq, tag, make("span", "sr-only", lvName));
        }
        tg.append(lvw);
      }
      let stg = null;
      if (filled(c.status)) stg = ctx.text("span", r.st === "few" ? "stg few" : "stg", `${base}.status`);
      if (stg && narrow) tg.append(stg);
      if (tg.childElementCount) c1.append(tg);
      const h4 = make("h4", "nm");
      if (r.gUnk && filled(c.group)) {
        h4.append(hidden(make("span", "uq", "?")));
      }
      const href = ctx.href(`${base}.link`);
      const nl = make(href ? "a" : "span", "nl");
      nl.append(ctx.text("span", "nt", `${base}.name`));
      if (href) {
        nl.href = href;
        r.links.push([nl, href]);
        nl.setAttribute("aria-label", `${trim(c.name)}, ${trim(c.start)}`);
      }
      h4.append(nl);
      c1.append(h4);
      if (filled(c.detail)) c1.append(ctx.text("p", "dt", `${base}.detail`));
      if (!filled(c.tutor) && filled(c.group)) {
        const st = hidden(make("span", "stash"));
        st.append(ctx.text("span", "grv sz", `${base}.group`));
        c1.append(st);
      } else if (filled(c.tutor)) {
        const tu = make("p", "tu");
        if (filled(config.tutorPrefix)) {
          if (!prefixMain) {
            tu.append(ctx.text("span", "tp", "tutorPrefix"));
            prefixMain = true;
          } else tu.append(copyOf("span", "tp", "tutorPrefix"));
          tu.append(document.createTextNode(" "));
        }
        tu.append(ctx.text("span", "tt", `${base}.tutor`));
        if (filled(c.group)) {
          const gr = hidden(make("span", "gr"));
          gr.append(document.createTextNode(" · "), ctx.text("span", "grv", `${base}.group`));
          tu.append(gr);
        }
        c1.append(tu);
      }
      const c2 = make("div", "c2");
      const trk = hidden(make("div", "trk"));
      const barw = make("div", "barw");
      barw.append(make("i", "u0"), make("i", "u1"), make("i", "b0"), make("i", "b1"));
      const pen = make("i", "pen"), ptr = make("i", "ptr");
      trk.append(make("i", "rail"), barw, pen, ptr);
      if (r.unread) trk.append(make("span", "tq", "?"));
      const dl = make("p", "dl");
      const parts = [["start", ""], ["end", " – "], ["when", " · "], ["sessions", " · "]].filter(([key]) => filled(c[key]));
      parts.forEach(([key, sep], i) => {
        if (i) dl.append(document.createTextNode(sep));
        dl.append(ctx.text("span", `d-${key}`, `${base}.${key}`));
      });
      c2.append(trk);
      if (parts.length) c2.append(dl);
      const c3 = make("div", "c3");
      if (stg && !narrow || filled(c.price)) {
        const pr = make("div", "pr");
        if (stg && !narrow) pr.append(stg);
        if (filled(c.price)) pr.append(ctx.text("span", "price", `${base}.price`));
        c3.append(pr);
      }
      if (filled(c.places)) c3.append(ctx.text("span", "pl", `${base}.places`));
      const swap = r.st === "full" ? "waitlistButton" : r.st === "pre" ? "preButton" : r.st === "started" || r.st === "ended" ? "closedButton" : null;
      const btnText = swap ? trim(config[swap]) : trim(c.cta?.text);
      if (btnText) {
        const h2 = swap === "closedButton" ? ctx.href(`${base}.link`) : ctx.href(`${base}.cta.link`);
        const bk = make(h2 ? "a" : "span", "bk");
        bk.append(swap ? copyOf("span", "bt", swap) : ctx.text("span", "bt", `${base}.cta.text`));
        if (swap && filled(c.cta?.text)) {
          const st = hidden(make("span", "stash"));
          st.append(ctx.text("span", "sf", `${base}.cta.text`));
          bk.append(st);
        }
        const ar = hidden(make("span", "ar"));
        ar.innerHTML = ARROW;
        bk.append(ar);
        if (h2) {
          bk.href = h2;
          r.links.push([bk, h2]);
          bk.setAttribute("aria-label", `${btnText}: ${trim(c.name)}`);
        }
        c3.append(bk);
      } else if (swap && filled(c.cta?.text)) {
        const st = hidden(make("span", "stash"));
        st.append(ctx.text("span", "sf", `${base}.cta.text`));
        c3.append(st);
      }
      row.append(c1, c2, c3);
      fi.append(row);
      li.append(fi);
      g.ol.append(li);
      Object.assign(r, { barw, pen, ptr, dl: parts.length ? dl : null, trk, geo: null, state: "in", inF: true, cx0: 0, cx1: 0, glow: false });
      if (hoverable) {
        scope.listen(row, "pointerenter", (event) => {
          if (event.pointerType !== "touch") hoverOn(r);
        });
        scope.listen(row, "pointerleave", () => hoverOff(r));
      }
      scope.listen(row, "focusin", () => hoverOn(r));
      scope.listen(row, "focusout", (event) => {
        if (!row.contains(event.relatedTarget)) hoverOff(r);
      });
    }
    for (const g of gs) g.hasBar = g.rows.some((r) => !r.unread);
    if (still) courses.append(cardFold);
    courses.append(live);
    const foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
    if (filled(config.cta?.text)) {
      const href = ctx.href("cta.link");
      const btn = make(href ? "a" : "span", "cta");
      if (href) btn.href = href;
      btn.append(ctx.text("span", "bt", "cta.text"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      foot.append(btn);
    }
    if (!foot.childElementCount) foot.classList.add("bare");
    wrap.append(head, courses, foot);
    const monthIdx = (ms) => {
      const d = new Date(ms);
      return d.getUTCFullYear() * 12 + d.getUTCMonth();
    };
    const monthStart = (mi) => Date.UTC(Math.floor(mi / 12), mi % 12, 1);
    function rangeOf(rs) {
      const ok = rs.filter((r) => !r.unread);
      let m0, m1;
      if (ok.length) {
        m0 = Math.min(...ok.map((r) => monthIdx(r.s)));
        m1 = Math.max(...ok.map((r) => monthIdx(r.e - DAY)));
      } else {
        const y = firstYear ?? NO_YEAR;
        m0 = y * 12;
        m1 = m0 + 2;
      }
      if (m1 - m0 + 1 < 3) m1 = m0 + 2;
      const count = m1 - m0 + 1;
      return { m0, m1, count, d0: monthStart(m0), d1: monthStart(m1 + 1), quarterly: count > 14, crossYear: Math.floor(m0 / 12) !== Math.floor(m1 / 12) };
    }
    const fullRange = rangeOf(recs);
    let range = fullRange;
    const extM0 = fullRange.m0 - 3, extM1 = fullRange.m1 + 3;
    const mondays = [];
    {
      let d = monthStart(extM0);
      while (new Date(d).getUTCDay() !== 1) d += DAY;
      for (; d < monthStart(extM1 + 1); d += 7 * DAY) mondays.push(d);
    }
    for (const g of gs) {
      for (let mi = extM0; mi <= extM1; mi++) {
        const mt = make("span", "mt");
        const mtg = make("span", "mtg");
        mtg.append(make("i", "mtk"));
        const lw = make("span", "mtl");
        const lbl = make("span", "mtx", "");
        lw.append(lbl);
        mt.append(mtg, lw);
        g.tks.append(mt);
        g.ticks.push({ mi, el: mt, lbl });
      }
      for (const d of mondays) {
        const wk = make("i", "wk");
        g.wks.append(wk);
        g.weeks.push({ d, el: wk });
      }
    }
    let W = 0;
    const xOf = (ms) => (ms - range.d0) / (range.d1 - range.d0) * W;
    const measureW = () => {
      const el = gs.find((g) => g.rul.clientWidth)?.rul;
      W = el ? el.clientWidth : 0;
      return W;
    };
    function labelFor(mi) {
      const name = moName(mi);
      const short = narrow ? name.slice(0, /^en(-|$)/i.test(locale) ? 3 : 4) : name;
      const yy = String(Math.floor(mi / 12) % 100).padStart(2, "0");
      if (range.quarterly) return noYear ? short : `${short} ’${yy}`;
      if (range.crossYear && !noYear && mi % 12 === 0) return `${short} ’${yy}`;
      return short;
    }
    function placeTicks() {
      const per = W / range.count;
      const skip = narrow && per < 34 ? 2 : 1;
      const w = Math.max(1, W);
      for (const g of gs) {
        for (const t of g.ticks) {
          const inR = t.mi >= range.m0 && t.mi <= range.m1;
          const on = inR && (!range.quarterly || t.mi % 3 === 0);
          const x = xOf(monthStart(t.mi));
          t.el.style.setProperty("--x", `${x.toFixed(2)}px`);
          t.el.style.setProperty("--f", clamp(x / w, -1, 2).toFixed(4));
          t.el.classList.toggle("off", !on);
          t.el.classList.toggle("nolab", on && !range.quarterly && skip > 1 && (t.mi - range.m0) % skip !== 0);
          const txt = labelFor(t.mi);
          if (on && t.lbl.textContent !== txt) t.lbl.textContent = txt;
        }
        for (const wk of g.weeks) {
          const on = !range.quarterly && wk.d >= range.d0 && wk.d < range.d1;
          wk.el.style.setProperty("--x", `${xOf(wk.d).toFixed(2)}px`);
          wk.el.style.setProperty("--on", on ? "1" : "0");
        }
      }
    }
    const weekPlan = () => ({ wk: 7 * DAY / Math.max(1, range.d1 - range.d0) * W, ref: xOf(mondays[0] ?? range.d0) });
    let weekNow = { wk: 0, ref: 0 };
    function setWeeks(wk, ref) {
      weekNow = { wk, ref };
      const off = range.quarterly || wk < 6;
      chapter.classList.toggle("nonotch", off);
      if (off) return;
      chapter.style.setProperty("--k-wk", `${wk.toFixed(2)}px`);
      chapter.style.setProperty("--k-wk0", `${((ref % wk + wk) % wk).toFixed(2)}px`);
    }
    function sizeFlag() {
      let n = 4;
      for (let mi = range.m0; mi <= range.m1; mi++) for (const d of [1, 28]) n = Math.max(n, charsOf(F.day.format(Date.UTC(Math.floor(mi / 12), mi % 12, d))));
      chapter.style.setProperty("--fw", n.toFixed(1));
      chapter.style.setProperty("--rw", W.toFixed(1));
      for (const g of gs) g.flagTxt = "";
    }
    function dayLabel(x) {
      const total = Math.max(1, Math.round((range.d1 - range.d0) / DAY));
      const i = clamp(Math.floor(x / Math.max(1, W) * total + 1e-6), 0, total - 1);
      return F.day.format(range.d0 + i * DAY);
    }
    function geoOf(r) {
      if (r.unread) return null;
      let a, b;
      const out = r.e <= range.d0 ? "early" : r.s >= range.d1 ? "late" : "";
      if (r.one) {
        let cx = xOf(r.s + DAY / 2);
        if (!out) cx = clamp(cx, BH / 2, Math.max(BH / 2, W - BH / 2));
        a = cx - BH / 2;
        b = cx + BH / 2;
      } else {
        a = xOf(r.s);
        b = xOf(r.e);
        if (b - a < MINL) b = a + MINL;
        if (!out && a >= 0 && b > W) {
          a = Math.max(0, a - (b - W));
          b = W;
        }
      }
      return { a, b, out };
    }
    const setX = (r, a, b) => {
      r.cx0 = a;
      r.cx1 = b;
      r.trk.style.setProperty("--x0", `${a.toFixed(2)}px`);
      r.trk.style.setProperty("--x1", `${b.toFixed(2)}px`);
    };
    const snapX = (r) => {
      if (r.row) setX(r, r.geo ? r.geo.a : 0, r.geo ? r.geo.b : 0);
    };
    function placeRow(r) {
      const geo2 = geoOf(r);
      r.geo = geo2;
      const row = r.row;
      row.classList.toggle("early", geo2?.out === "early");
      row.classList.toggle("late", geo2?.out === "late");
      if (r.dl && !narrow) {
        const w = r.dl.offsetWidth;
        const dx = geo2 ? clamp(Math.min(geo2.a, W - w), 0, Math.max(0, W)) : 0;
        r.dl.style.setProperty("--dx", `${dx.toFixed(1)}px`);
        r.dx = dx;
      } else r.dx = 0;
    }
    function placeAll(rows = recs) {
      placeTicks();
      for (const r of rows) if (r.row) placeRow(r);
    }
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null, transUntil = 0;
    const busy = () => running.size > 0 || performance.now() < transUntil || Boolean(tween);
    function startLoop() {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        lastFrame = performance.now();
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    }
    function animate(el, frames, duration, delay = 0, easing = EASE, fill = "backwards", tag = "") {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration: Math.max(1, duration), delay: Math.max(0, delay), easing, fill });
      anim.id = tag;
      running.add(anim);
      scope.animation(anim);
      const end = () => running.delete(anim);
      anim.addEventListener("finish", end);
      anim.addEventListener("cancel", end);
      startLoop();
      return anim;
    }
    const holdTransitions = (ms) => {
      transUntil = Math.max(transUntil, performance.now() + ms);
      startLoop();
    };
    const snap = () => {
      chapter.classList.add("now");
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 60);
    };
    function playHead(instant) {
      if (instant || still) return;
      headIn.forEach((el, i) => {
        if (lite) animate(el, [{ opacity: 0 }, { opacity: 1 }], T(LITE_MS), i * T(HEAD_STEP));
        else animate(el, [{ transform: "translateY(14px)", opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: "none", opacity: 1 }], T(HEAD_MS), i * T(HEAD_STEP));
      });
    }
    function playFoot(instant) {
      if (instant || still) return;
      if (lite) {
        animate(foot, [{ opacity: 0 }, { opacity: 1 }], T(LITE_MS));
        return;
      }
      animate(foot, [{ transform: "translateY(14px)", opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: "none", opacity: 1 }], T(HEAD_MS));
    }
    const entries = [{ key: "head", el: head, kind: "head", play: playHead }, { key: "foot", el: foot, kind: "foot", play: playFoot }];
    for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
    function beginBatch(list2, instant) {
      if (instant && list2.length) chapter.classList.add("now");
      for (const entry of list2) {
        entry.state = "done";
        memo.add(entry.key);
        entry.el.classList.remove("pend");
        entry.play(instant);
      }
      if (instant && list2.length) {
        void chapter.offsetWidth;
        scope.later(() => chapter.classList.remove("now"), 60);
      }
    }
    const scroller = scrollerOf(host);
    const pos = () => scroller ? scroller.scrollTop : window.scrollY;
    const viewH = () => (scroller ? scroller.clientHeight : window.innerHeight) || 900;
    const originTop = () => scroller ? scroller.getBoundingClientRect().top + scroller.clientTop : 0;
    const maxScrollOf = () => Math.max(0, scroller ? scroller.scrollHeight - scroller.clientHeight : document.documentElement.scrollHeight - window.innerHeight);
    function prime() {
      if (still) {
        for (const entry of entries) {
          entry.state = "done";
          memo.add(entry.key);
        }
        return;
      }
      const vh = viewH(), o = originTop(), now = [], gone = [];
      for (const entry of entries) {
        if (entry.state === "done") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.top - o >= vh) {
          entry.state = "pending";
          entry.el.classList.add("pend");
        } else if (r.bottom - o > 0) now.push(entry);
        else gone.push(entry);
      }
      beginBatch(gone, true);
      beginBatch(now, false);
    }
    const geo = { ok: false, vh: 900, top: 0, max: 0 };
    function measure() {
      if (still) return;
      const y = pos(), o = originTop();
      geo.vh = viewH();
      geo.top = chapter.getBoundingClientRect().top - o + y;
      geo.max = maxScrollOf();
      for (const g of gs) {
        const hb = g.gh.getBoundingClientRect(), rb = g.rul.getBoundingClientRect(), sb = g.sec.getBoundingClientRect();
        g.hd = hb.top - o + y;
        g.ry = rb.bottom - o + y;
        g.bot = sb.bottom - o + y;
        let last = g.ry, n = 0;
        for (const r of g.rows) {
          if (!r.inF || r.unread) continue;
          const tb = r.trk.getBoundingClientRect();
          r.cy = tb.top + tb.height / 2 - o + y;
          last = Math.max(last, r.cy);
          n++;
        }
        g.last = last;
        g.vis = g.state === "in" && g.rows.some((r) => r.inF);
        g.live = n > 0;
      }
      for (const entry of entries) if (entry.state === "pending") {
        const b = entry.el.getBoundingClientRect();
        entry.y0 = b.top - o + y;
        entry.h = b.height;
      }
      geo.ok = W > 0;
    }
    const prog = (cur, s0, s1) => {
      if (s1 > geo.max) {
        s1 = geo.max;
        s0 = Math.min(s0, s1 - SQUEEZE * geo.vh);
      }
      return s1 - s0 < 1 ? cur >= s1 ? 1 : 0 : clamp((cur - s0) / (s1 - s0), 0, 1);
    };
    const cache = /* @__PURE__ */ new WeakMap();
    const put = (el, name, value) => {
      let m = cache.get(el);
      if (!m) cache.set(el, m = {});
      if (m[name] === value) return;
      m[name] = value;
      if (name.startsWith("--")) el.style.setProperty(name, value);
      else el.style[name] = value;
    };
    function paintRow(r, ph, fx, pe) {
      const t = r.trk;
      put(t, "--ph", `${clamp(ph, -9999, 9999).toFixed(1)}px`);
      put(t, "--px", `${fx.toFixed(1)}px`);
      put(t, "--pe", pe.toFixed(3));
      let tf = "", op = "0", glow = false;
      if (r.geo && !lite && !r.row.classList.contains("hov")) {
        const x0 = r.cx0, x1 = r.cx1, rel = ph - x0;
        if (rel >= -DROP && ph < x1) {
          let hx = x0, dy = 0, s;
          if (rel < 0) {
            dy = LIFT * rel / DROP;
            s = clamp(1 + rel / SQUASH, 0, 1);
            op = clamp((rel + DROP) / (DROP * 0.35), 0, 1).toFixed(2);
          } else {
            s = clamp(1 - rel / SQUASH, 0, 1);
            hx = clamp(ph - BH, x0, Math.max(x0, x1 - BH));
            op = "1";
            glow = true;
          }
          tf = `translate(${hx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${(1 + 0.15 * s).toFixed(3)},${(1 - 0.15 * s).toFixed(3)})`;
        }
      }
      put(r.pen, "transform", tf);
      put(r.pen, "opacity", op);
      if (r.glow !== glow) {
        r.glow = glow;
        r.pen.classList.toggle("glow", glow);
      }
    }
    function paintGroup(g, gr, P) {
      put(g.rul, "--g", gr.toFixed(4));
      const on = g.live && W > 0;
      const ph = !on || P >= 1 ? 1e5 : P <= 0 ? -1e5 : -DROP + P * (W + DROP);
      const fx = clamp(ph, 0, W);
      const pe = on ? clamp(Math.min(P, 1 - P) / EDGE, 0, 1) : 0;
      put(g.rul, "--fx", fx.toFixed(1));
      put(g.rul, "--pe", pe.toFixed(3));
      if (pe > 0) {
        const txt = dayLabel(fx);
        if (g.flagTxt !== txt) {
          g.flagTxt = txt;
          g.flagT.textContent = txt;
        }
      }
      for (const r of g.rows) if (r.inF && r.row) paintRow(r, ph, fx, pe);
    }
    let pinY = null, pinArmed = false, pinT = 0;
    function update() {
      if (still || !geo.ok) return;
      const now = performance.now();
      if (tween) stepTween(now);
      const y = pos(), vh = geo.vh;
      if (pinY !== null && !pinArmed) {
        if (Math.abs(y - pinY) < 2) pinArmed = true;
        else if (now - pinT > 1e3) {
          for (const g of gs) g.pin = false;
          pinY = null;
        }
      }
      const moved = pinArmed && Math.abs(y - pinY) > UNPIN * vh;
      for (const g of gs) {
        if (!g.vis) continue;
        if (g.pin && moved && (g.bot <= y || g.hd >= y + vh)) g.pin = false;
        let gr = 1, P = 1;
        if (!g.pin) {
          gr = prog(y, g.hd - RUL_A * vh, g.hd - RUL_B * vh);
          const s0 = g.ry - READ * vh;
          P = prog(y, s0, s0 + Math.max(g.last - g.ry, (narrow ? SPAN_MIN_N : SPAN_MIN) * vh));
        }
        paintGroup(g, gr, P);
      }
      if (pinY !== null && !gs.some((g) => g.pin)) pinY = null;
    }
    let rafOff = null;
    function kick() {
      if (rafOff || still) return;
      rafOff = scope.frame(() => {
        rafOff = null;
        lastFrame = performance.now();
        update();
        if (tween) kick();
      });
    }
    function pinAt(y) {
      if (still) return;
      measure();
      for (const g of gs) g.pin = g.vis && g.hd < y + geo.vh;
      pinY = y;
      pinArmed = false;
      pinT = performance.now();
      update();
    }
    let tween = null;
    function startTween(rows) {
      const items = rows.filter((r) => r.row && r.geo).map((r) => ({ r, a0: r.cx0, b0: r.cx1, a1: r.geo.a, b1: r.geo.b }));
      for (const r of rows) if (r.row && !r.geo) snapX(r);
      const w1 = weekPlan();
      tween = { t0: performance.now() + T(MOVE_AT), d: T(MOVE_MS), items, w0: { ...weekNow }, w1 };
      startLoop();
      kick();
    }
    function stepTween(now) {
      const k = clamp((now - tween.t0) / tween.d, 0, 1), e = outCubic(k);
      for (const it of tween.items) setX(it.r, it.a0 + (it.a1 - it.a0) * e, it.b0 + (it.b1 - it.b0) * e);
      const { w0, w1 } = tween;
      if (w0.wk > 0) setWeeks(w0.wk + (w1.wk - w0.wk) * e, w0.ref + (w1.ref - w0.ref) * e);
      else setWeeks(w1.wk, w1.ref);
      if (k >= 1) tween = null;
    }
    function endTween() {
      if (tween) stepTween(Infinity);
    }
    function finishAll() {
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
      endTween();
      transUntil = 0;
      snap();
      kick();
    }
    function settleAll() {
      beginBatch(entries.filter((entry) => entry.state === "pending"), true);
      finishAll();
    }
    function triggers(instant) {
      const vh = geo.vh, y = pos(), go = [], gone = [];
      for (const entry of entries) {
        if (entry.state !== "pending" || entry.y0 === void 0) continue;
        const top = entry.y0 - y, bottom = top + entry.h;
        if (bottom <= 0) gone.push(entry);
        else if (vh - top >= SHOW_AT[entry.kind] * Math.min(entry.h || 1, vh)) go.push(entry);
      }
      beginBatch(gone, true);
      beginBatch(go, instant);
    }
    function syncLinks() {
      for (const r of recs) if (r.row) for (const [el, href] of r.links) {
        if (r.state === "out" || r.group.state === "out") el.removeAttribute("href");
        else el.href = href;
      }
      const cardOff = cardFold.classList.contains("shut");
      for (const [el, href] of cardLinks) {
        if (cardOff) el.removeAttribute("href");
        else el.href = href;
      }
    }
    function paintChips() {
      for (const o of options) {
        const on = o.key === filter;
        o.el.setAttribute("aria-checked", on ? "true" : "false");
        o.el.tabIndex = on ? 0 : -1;
      }
    }
    function paintCounts() {
      for (const g of gs) {
        const n = still ? g.rows.length : g.rows.filter((r) => r.inF).length;
        g.gnum.textContent = String(n);
        const useOne = n === 1 && one;
        g.w1.classList.toggle("off", Boolean(useOne));
        g.w2.classList.toggle("off", !useOne);
      }
    }
    let cardForced = false, ready = false;
    function setCard(open) {
      if (still) open = true;
      cardFold.classList.toggle("shut", !open);
      lock(cardFold, !open);
    }
    function apply(key, { instant = false } = {}) {
      filter = key;
      paintChips();
      let n = 0;
      for (const r of recs) {
        r.inF = matches(r, key);
        if (r.inF) n++;
      }
      const o = optionOf(key);
      if (o && options.length) {
        const cs = countsOn ? countStr(n) : "";
        live.textContent = o.name && cs ? `${o.name}: ${cs}` : o.name || cs;
      }
      if (still) {
        for (const r of recs) if (r.row) r.row.classList.toggle("dim", key !== "all" && !r.inF);
        setCard(cardForced || n === 0);
        paintCounts();
        syncLinks();
        return;
      }
      const smooth = !instant && !lite;
      if (!smooth) chapter.classList.add("now");
      for (const r of recs) {
        if (!r.row) continue;
        r.state = r.inF ? "in" : "out";
        r.li.classList.toggle("shut", !r.inF);
        lock(r.li, !r.inF);
      }
      for (const g of gs) {
        const any = g.rows.some((r) => r.inF);
        g.state = any ? "in" : "out";
        g.fold.classList.toggle("shut", !any);
        lock(g.fold, !any);
        if (!any && g.hovered) hoverOff(g.hovered, true);
      }
      setCard(cardForced || n === 0);
      paintCounts();
      const own = recs.filter((r) => r.lv === key && !r.unread);
      const next = key === "all" ? fullRange : rangeOf(own.length ? own : recs.filter((r) => r.inF));
      const changed = next.m0 !== range.m0 || next.m1 !== range.m1;
      range = next;
      measureW();
      const rowsIn = recs.filter((r) => r.inF && r.row);
      placeAll(rowsIn);
      sizeFlag();
      if (smooth) {
        startTween(rowsIn);
        holdTransitions(T(FOLD_MS + MOVE_AT + MOVE_MS) + 80);
        if (changed) {
          for (const g of gs) if (g.state === "in") {
            for (const el of [g.bl, g.br]) animate(el, [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "none", offset: 0.35 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], T(BRACKET_MS), T(MOVE_AT + MOVE_MS), EASE, "none");
          }
        }
      } else {
        tween = null;
        for (const r of rowsIn) snapX(r);
        const w = weekPlan();
        setWeeks(w.wk, w.ref);
        holdTransitions(FOLD_MS + 60);
        void chapter.offsetWidth;
        scope.later(() => chapter.classList.remove("now"), 60);
      }
      syncLinks();
      if (ready) {
        measure();
        kick();
        scope.later(() => {
          measure();
          kick();
        }, T(FOLD_MS) + 60);
      }
    }
    function choose(key) {
      if (!optionOf(key) && key !== "all") return;
      if (!still) {
        beginBatch(entries.filter((entry) => entry.state === "pending"), true);
        for (const anim of [...running]) {
          try {
            anim.finish();
          } catch {
            anim.cancel();
          }
        }
        chapter.classList.remove("now");
        void chapter.offsetWidth;
      }
      apply(key);
    }
    const ease = (r) => {
      r.trk.classList.add("ease");
      if (r.easeOff) r.easeOff();
      r.easeOff = scope.later(() => {
        r.easeOff = null;
        r.trk.classList.remove("ease");
      }, EASE_MS + 60);
    };
    function hoverOn(r, { instant = false } = {}) {
      if (r.state === "out") return;
      const g = r.group;
      if (g.hovered && g.hovered !== r) hoverOff(g.hovered, true);
      g.hovered = r;
      if (!instant && !still && !r.row.classList.contains("hov")) ease(r);
      r.row.classList.add("hov");
      kick();
      if (!r.geo || !W) return;
      const gb = g.sec.getBoundingClientRect(), rb = g.rul.getBoundingClientRect(), tb = r.trk.getBoundingClientRect();
      const top = rb.bottom - gb.top, barY = tb.top + 6 + BH / 2 - gb.top - 2;
      const left = rb.left - gb.left;
      const ends = [r.geo.a, r.geo.b].map((x) => clamp(x, 0, W));
      const vc = r.tint !== null ? `var(--k-l${r.tint + 1})` : "var(--k-lw)";
      const cls = r.row.classList.contains("cls");
      [g.v1, g.v2].forEach((v, i) => {
        v.style.left = `${(left + ends[i] - (i ? 1 : 0)).toFixed(1)}px`;
        v.style.top = `${top.toFixed(1)}px`;
        v.style.blockSize = `${Math.max(0, barY - top).toFixed(1)}px`;
        v.style.setProperty("--vc", cls ? "var(--k-lw)" : vc);
        v.classList.add("on");
      });
      g.band.style.setProperty("--bandc", r.tint !== null && !cls ? `var(--k-s${r.tint + 1})` : "var(--k-cd)");
      const wv = Math.max(1, W);
      if (!instant && !still) {
        g.band.classList.remove("on");
        g.band.style.transition = "none";
        g.band.style.clipPath = `inset(0 ${(wv - ends[0]).toFixed(1)}px 0 ${ends[0].toFixed(1)}px)`;
        void g.band.offsetWidth;
        g.band.style.transition = "";
      }
      g.band.classList.add("on");
      g.band.style.clipPath = `inset(0 ${(wv - ends[1]).toFixed(1)}px 0 ${ends[0].toFixed(1)}px)`;
      const mA = monthIdx(r.s), mB = monthIdx(r.e - DAY);
      for (const t of g.ticks) t.el.classList.toggle("hl", t.mi === mA || t.mi === mB);
      if (!instant && !still) holdTransitions(280);
    }
    function hoverOff(r, quick = false) {
      const g = r.group;
      if (r.row.classList.contains("hov") && !quick && !still) ease(r);
      r.row.classList.remove("hov");
      kick();
      if (g.hovered !== r) return;
      g.hovered = null;
      g.v1.classList.remove("on");
      g.v2.classList.remove("on");
      g.band.classList.remove("on");
      const geo2 = r.geo, wv = Math.max(1, W);
      if (geo2) g.band.style.clipPath = `inset(0 ${(wv - clamp(geo2.a, 0, W)).toFixed(1)}px 0 ${clamp(geo2.a, 0, W).toFixed(1)}px)`;
      else g.band.style.clipPath = "";
      for (const t of g.ticks) t.el.classList.remove("hl");
      if (!quick) holdTransitions(240);
    }
    function layout() {
      measureW();
      chapter.classList.add("now");
      tween = null;
      placeAll();
      for (const r of recs) snapX(r);
      const w = weekPlan();
      setWeeks(w.wk, w.ref);
      sizeFlag();
      for (const g of gs) if (g.hovered) hoverOn(g.hovered, { instant: true });
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 60);
    }
    let prevY = pos(), eventY = prevY, lastEventAt = performance.now();
    scope.listen(scroller || window, "scroll", () => {
      const y = pos(), jump = Math.abs(y - prevY) > JUMP * geo.vh;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (still) return;
      if (jump) {
        triggers(true);
        finishAll();
      } else triggers(false);
      kick();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = pos();
      if (!still) {
        if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
          prevY = eventY = y;
          triggers(true);
          finishAll();
        } else if (busy() && now - lastFrame > STALL) finishAll();
        if (geo.ok && !busy()) {
          const top = chapter.getBoundingClientRect().top - originTop() + y;
          if (Math.abs(top - geo.top) > 1 || Math.abs(viewH() - geo.vh) > 1 || Math.abs(maxScrollOf() - geo.max) > 1) {
            measure();
            kick();
          }
        }
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      const y = window.scrollY;
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      measure();
      if (!still) {
        triggers(false);
        update();
      }
    };
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
    let lastW = -1;
    scope.listen(window, "resize", () => {
      if (narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          if (narrowNow() !== narrow) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
          if (!busy()) relayout();
        } else if (!still && ready) {
          measure();
          kick();
        }
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive && !busy()) relayout();
    });
    lastW = chapter.clientWidth;
    setCard(false);
    apply("all", { instant: true });
    if (options.length) live.textContent = "";
    layout();
    prime();
    measure();
    update();
    ready = true;
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
    function resetState({ key = "all", hover = null } = {}) {
      settleAll();
      for (const g of gs) if (g.hovered) hoverOff(g.hovered, true);
      cardForced = false;
      apply(optionOf(key) || key === "all" ? key : "all", { instant: true });
      if (hover) hoverOn(hover, { instant: true });
      chapter.classList.add("now");
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 60);
    }
    const thirdLevel = () => optionOf(2) ? 2 : namedLevels.length ? namedLevels[namedLevels.length - 1].n : "all";
    const firstVisible = () => ordered.find((r) => r.state === "in") || ordered[0] || null;
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(chapter);
      else if (key === "foot") y = docTop(foot) - 0.45 * vh;
      else if (key === "waitlist") {
        const r = ordered.find((x) => x.st === "full") || firstVisible();
        y = r ? docTop(r.row) + r.row.offsetHeight / 2 - vh / 2 : docTop(courses) - 0.08 * vh;
      } else y = docTop(courses) - 0.08 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, chapterEnd());
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      if (key === "filtered") resetState({ key: thirdLevel() });
      else if (key === "row-hover") resetState({ hover: firstVisible() });
      else resetState();
      const y = posFor(key);
      prevY = eventY = y;
      lastEventAt = performance.now();
      pinAt(y);
      return y;
    }
    const scrollToY = (y) => {
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastEventAt = performance.now();
        pinAt(y);
      }
    };
    let cardTimer = null;
    const reveal = (path) => {
      const key = String(path || "");
      const cm = /^courses\.(\d+)(?:\.|$)/.exec(key);
      const lm = /^levels\.(\d+)\./.exec(key);
      const gm = /^groups\.(\d+)\./.exec(key);
      const vh = window.innerHeight;
      if (cm && recs.find((x) => x.k === Number(cm[1]))?.row) {
        const r = recs.find((x) => x.k === Number(cm[1]));
        resetState();
        scrollToY(Math.min(maxScroll(), Math.max(0, docTop(r.row) + r.row.offsetHeight / 2 - vh / 2)));
        r.group.pin = true;
        update();
        if (!still) animate(r.row, [{ backgroundColor: plan.cd }, { backgroundColor: plan.cd, offset: 0.5 }, { backgroundColor: "transparent" }], FLASH_MS, 0, "linear", "none");
      } else if (gm) {
        resetState();
        const g = gs.find((x) => x.n === Number(gm[1]) && x.state === "in");
        scrollToY(g ? Math.min(maxScroll(), Math.max(0, docTop(g.sec) - 0.2 * vh)) : locate("courses"));
      } else if (lm || /^(filterLabel|allLabel|fewLabel|fullLabel|preLabel|startedLabel|endedLabel|waitlistButton|preButton|closedButton)$/.test(key)) {
        resetState();
        scrollToY(Math.min(maxScroll(), Math.max(0, docTop(legend.isConnected ? legend : head) - 0.4 * vh)));
      } else if (/^noMatch(Text|Cta)/.test(key)) {
        resetState();
        cardForced = true;
        setCard(true);
        syncLinks();
        chapter.classList.add("now");
        void chapter.offsetWidth;
        scope.later(() => chapter.classList.remove("now"), 60);
        scrollToY(Math.min(maxScroll(), Math.max(0, docTop(cardFold) - 0.25 * vh)));
        if (cardTimer) cardTimer();
        cardTimer = scope.later(() => {
          cardTimer = null;
          cardForced = false;
          apply(filter, { instant: still });
        }, 1600);
      } else if (/^(footnote|cta)(\.|$)/.test(key)) scrollToY(locate("foot"));
      else if (/^(groupFallback|countNoun|countOne|tutorPrefix)$/.test(key)) scrollToY(locate("courses"));
      else scrollToY(locate("head"));
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/span-bar-term-course-list/src/index.js
  var defaults = {
    "eyebrow": "Winter & spring term 2027",
    "heading": "Courses at Tollowen",
    "intro": "From a single Saturday morning to a twelve-week certificate, every course is on one shared calendar. Pick a level to see just those.",
    "filterLabel": "Level",
    "allLabel": "All",
    "levels": [
      {
        "name": "Beginner"
      },
      {
        "name": "Improver"
      },
      {
        "name": "Advanced"
      },
      {
        "name": "Open to all"
      }
    ],
    "countNoun": "courses",
    "countOne": "course",
    "tutorPrefix": "with",
    "fewLabel": "Few places",
    "fullLabel": "Full",
    "preLabel": "Pre-register",
    "startedLabel": "Started",
    "endedLabel": "Ended",
    "waitlistButton": "Join waitlist",
    "preButton": "Register interest",
    "closedButton": "See next dates",
    "groups": [
      {
        "name": "Term courses",
        "blurb": "Weekly evenings or full weeks, from four weeks to a whole term."
      },
      {
        "name": "Short courses",
        "blurb": "One to five days, with lunch from the garden."
      },
      {
        "name": "Half days & demonstrations",
        "blurb": ""
      },
      {
        "name": "",
        "blurb": ""
      },
      {
        "name": "",
        "blurb": ""
      }
    ],
    "groupFallback": "More courses",
    "courses": [
      {
        "name": "12-Week Certificate in Cookery",
        "detail": "",
        "group": "1",
        "level": "4",
        "start": "Mon 11 Jan 2027",
        "end": "Fri 2 Apr 2027",
        "when": "Mon–Fri · 9am–5pm",
        "sessions": "60 days",
        "tutor": "Orla Keaney & team",
        "price": "£13,800",
        "places": "2 places left",
        "status": "Few places",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Bread & Fermentation",
        "detail": "",
        "group": "1",
        "level": "2",
        "start": "Tue 19 Jan 2027",
        "end": "Tue 23 Feb 2027",
        "when": "Tuesdays · 6–9pm",
        "sessions": "6 sessions",
        "tutor": "Kit Morrow",
        "price": "£420",
        "places": "",
        "status": "Full",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Pastry Foundations",
        "detail": "",
        "group": "1",
        "level": "1",
        "start": "Thu 4 Feb 2027",
        "end": "Thu 25 Mar 2027",
        "when": "Thursdays · 6–9pm",
        "sessions": "8 sessions",
        "tutor": "Ines Valcourt",
        "price": "£520",
        "places": "5 places left",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Butchery & Charcuterie",
        "detail": "",
        "group": "1",
        "level": "3",
        "start": "Sat 6 Mar 2027",
        "end": "Sat 24 Apr 2027",
        "when": "Saturdays · 10am–3pm",
        "sessions": "8 sessions",
        "tutor": "Rafe Dunnell",
        "price": "£880",
        "places": "4 places left",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Cooking for the Family Table",
        "detail": "",
        "group": "1",
        "level": "1",
        "start": "Wed 14 Apr 2027",
        "end": "Wed 12 May 2027",
        "when": "Wednesdays · 6–8.30pm",
        "sessions": "5 sessions",
        "tutor": "Orla Keaney",
        "price": "£340",
        "places": "",
        "status": "Pre-register",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Five-Day Foundation Week",
        "detail": "",
        "group": "2",
        "level": "1",
        "start": "Mon 25 Jan 2027",
        "end": "Fri 29 Jan 2027",
        "when": "Mon–Fri · 9.30am–4pm",
        "sessions": "5 days",
        "tutor": "Ines Valcourt",
        "price": "£1,150",
        "places": "1 place left",
        "status": "Few places",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Knife Skills Intensive",
        "detail": "",
        "group": "2",
        "level": "2",
        "start": "Sat 13 Feb 2027",
        "end": "Sun 14 Feb 2027",
        "when": "Weekend · 10am–4pm",
        "sessions": "2 days",
        "tutor": "Rafe Dunnell",
        "price": "£290",
        "places": "",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Spring Preserving",
        "detail": "",
        "group": "2",
        "level": "4",
        "start": "Fri 9 Apr 2027",
        "end": "Sat 10 Apr 2027",
        "when": "Fri–Sat · 10am–4pm",
        "sessions": "2 days",
        "tutor": "Kit Morrow",
        "price": "£260",
        "places": "",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Advanced Patisserie Week",
        "detail": "",
        "group": "2",
        "level": "3",
        "start": "Mon 17 May 2027",
        "end": "Fri 21 May 2027",
        "when": "Mon–Fri · 9am–5pm",
        "sessions": "5 days",
        "tutor": "Ines Valcourt",
        "price": "£1,320",
        "places": "",
        "status": "Full",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Soups & Breads for Winter",
        "detail": "",
        "group": "3",
        "level": "4",
        "start": "Sat 16 Jan 2027",
        "end": "",
        "when": "Saturday · 10am–1.30pm",
        "sessions": "Half day",
        "tutor": "Kit Morrow",
        "price": "£95",
        "places": "6 places left",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Sushi at Home",
        "detail": "",
        "group": "3",
        "level": "2",
        "start": "Thu 4 Mar 2027",
        "end": "",
        "when": "Thursday · 6–9pm",
        "sessions": "One evening",
        "tutor": "Mei Ashdown",
        "price": "£110",
        "places": "",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "name": "Sunday Roast Demonstration",
        "detail": "",
        "group": "3",
        "level": "4",
        "start": "Sun 21 Mar 2027",
        "end": "",
        "when": "Sunday · 2–4pm",
        "sessions": "Demonstration",
        "tutor": "Orla Keaney",
        "price": "£45",
        "places": "",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      }
    ],
    "noMatchText": "Nothing at this level this term — ask us about the next one.",
    "noMatchCta": {
      "text": "Ask about private lessons",
      "link": "#"
    },
    "footnote": "Each course page has the full dates, the weekly times and what to bring.",
    "cta": {
      "text": "Download the term brochure",
      "link": "#"
    },
    "style": {
      "paper": "#18191a",
      "ink": "#f2eee6",
      "muted": "#aaa59a",
      "line": "#2e3133",
      "line2": "#575b5a",
      "card": "#222527",
      "accent": "#c5d95b",
      "onAccent": "#18191a",
      "accent2": "#d9b45c",
      "level1": "#8fc28a",
      "level2": "#e6a64f",
      "level3": "#e0705a",
      "level4": "#a99ee6",
      "base": "#f6f3ec",
      "text": "#1f1d1a",
      "subtle": "#625d55",
      "rule": "#ddd7cc",
      "highlight": "#4d6b2f",
      "surface": "#fffdf8"
    },
    "motion": {
      "palette": "brand",
      "filter": true,
      "openLevel": true,
      "density": 1,
      "radius": 20,
      "dateOrder": "dmy",
      "lang": "en",
      "speed": 1,
      "showCounts": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = { "sampleCourses": ["12-Week Certificate in Cookery", "Bread & Fermentation", "Pastry Foundations", "Butchery & Charcuterie", "Cooking for the Family Table", "Five-Day Foundation Week", "Knife Skills Intensive", "Spring Preserving", "Advanced Patisserie Week", "Soups & Breads for Winter", "Sushi at Home", "Sunday Roast Demonstration", "Fish & Shellfish", "Vegetables from the Garden", "Chocolate & Confectionery", "Wild Food Walk & Lunch", "Professional Plating", "Cooking with Kids", "Italian Kitchen", "Summer Certificate Taster"] };
  var { tagName, mount } = defineElement({
    tag: "vt-span-bar-term-course-list",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 72, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "filterLabel", "maxLength": 20 }, { "path": "allLabel", "maxLength": 12 }, { "path": "levels.0.name", "maxLength": 24 }, { "path": "levels.1.name", "maxLength": 24 }, { "path": "levels.2.name", "maxLength": 24 }, { "path": "levels.3.name", "maxLength": 24 }, { "path": "countNoun", "maxLength": 16 }, { "path": "countOne", "maxLength": 16 }, { "path": "tutorPrefix", "maxLength": 12 }, { "path": "fewLabel", "maxLength": 20 }, { "path": "fullLabel", "maxLength": 20 }, { "path": "preLabel", "maxLength": 20 }, { "path": "startedLabel", "maxLength": 20 }, { "path": "endedLabel", "maxLength": 20 }, { "path": "waitlistButton", "maxLength": 20 }, { "path": "preButton", "maxLength": 20 }, { "path": "closedButton", "maxLength": 20 }, { "path": "groups.0.name", "maxLength": 32 }, { "path": "groups.0.blurb", "maxLength": 140 }, { "path": "groups.1.name", "maxLength": 32 }, { "path": "groups.1.blurb", "maxLength": 140 }, { "path": "groups.2.name", "maxLength": 32 }, { "path": "groups.2.blurb", "maxLength": 140 }, { "path": "groups.3.name", "maxLength": 32 }, { "path": "groups.3.blurb", "maxLength": 140 }, { "path": "groups.4.name", "maxLength": 32 }, { "path": "groups.4.blurb", "maxLength": 140 }, { "path": "groupFallback", "maxLength": 24 }, { "path": "courses.0.name", "maxLength": 60, "required": true }, { "path": "courses.0.detail", "maxLength": 140 }, { "path": "courses.0.group", "maxLength": 24 }, { "path": "courses.0.level", "maxLength": 24 }, { "path": "courses.0.start", "maxLength": 24, "required": true }, { "path": "courses.0.end", "maxLength": 24 }, { "path": "courses.0.when", "maxLength": 40 }, { "path": "courses.0.sessions", "maxLength": 20 }, { "path": "courses.0.tutor", "maxLength": 40 }, { "path": "courses.0.price", "maxLength": 14 }, { "path": "courses.0.places", "maxLength": 24 }, { "path": "courses.0.status", "maxLength": 20 }, { "path": "courses.0.cta.text", "maxLength": 26 }, { "path": "courses.1.name", "maxLength": 60, "required": true }, { "path": "courses.1.detail", "maxLength": 140 }, { "path": "courses.1.group", "maxLength": 24 }, { "path": "courses.1.level", "maxLength": 24 }, { "path": "courses.1.start", "maxLength": 24, "required": true }, { "path": "courses.1.end", "maxLength": 24 }, { "path": "courses.1.when", "maxLength": 40 }, { "path": "courses.1.sessions", "maxLength": 20 }, { "path": "courses.1.tutor", "maxLength": 40 }, { "path": "courses.1.price", "maxLength": 14 }, { "path": "courses.1.places", "maxLength": 24 }, { "path": "courses.1.status", "maxLength": 20 }, { "path": "courses.1.cta.text", "maxLength": 26 }, { "path": "courses.2.name", "maxLength": 60, "required": true }, { "path": "courses.2.detail", "maxLength": 140 }, { "path": "courses.2.group", "maxLength": 24 }, { "path": "courses.2.level", "maxLength": 24 }, { "path": "courses.2.start", "maxLength": 24, "required": true }, { "path": "courses.2.end", "maxLength": 24 }, { "path": "courses.2.when", "maxLength": 40 }, { "path": "courses.2.sessions", "maxLength": 20 }, { "path": "courses.2.tutor", "maxLength": 40 }, { "path": "courses.2.price", "maxLength": 14 }, { "path": "courses.2.places", "maxLength": 24 }, { "path": "courses.2.status", "maxLength": 20 }, { "path": "courses.2.cta.text", "maxLength": 26 }, { "path": "courses.3.name", "maxLength": 60, "required": true }, { "path": "courses.3.detail", "maxLength": 140 }, { "path": "courses.3.group", "maxLength": 24 }, { "path": "courses.3.level", "maxLength": 24 }, { "path": "courses.3.start", "maxLength": 24, "required": true }, { "path": "courses.3.end", "maxLength": 24 }, { "path": "courses.3.when", "maxLength": 40 }, { "path": "courses.3.sessions", "maxLength": 20 }, { "path": "courses.3.tutor", "maxLength": 40 }, { "path": "courses.3.price", "maxLength": 14 }, { "path": "courses.3.places", "maxLength": 24 }, { "path": "courses.3.status", "maxLength": 20 }, { "path": "courses.3.cta.text", "maxLength": 26 }, { "path": "courses.4.name", "maxLength": 60, "required": true }, { "path": "courses.4.detail", "maxLength": 140 }, { "path": "courses.4.group", "maxLength": 24 }, { "path": "courses.4.level", "maxLength": 24 }, { "path": "courses.4.start", "maxLength": 24, "required": true }, { "path": "courses.4.end", "maxLength": 24 }, { "path": "courses.4.when", "maxLength": 40 }, { "path": "courses.4.sessions", "maxLength": 20 }, { "path": "courses.4.tutor", "maxLength": 40 }, { "path": "courses.4.price", "maxLength": 14 }, { "path": "courses.4.places", "maxLength": 24 }, { "path": "courses.4.status", "maxLength": 20 }, { "path": "courses.4.cta.text", "maxLength": 26 }, { "path": "courses.5.name", "maxLength": 60, "required": true }, { "path": "courses.5.detail", "maxLength": 140 }, { "path": "courses.5.group", "maxLength": 24 }, { "path": "courses.5.level", "maxLength": 24 }, { "path": "courses.5.start", "maxLength": 24, "required": true }, { "path": "courses.5.end", "maxLength": 24 }, { "path": "courses.5.when", "maxLength": 40 }, { "path": "courses.5.sessions", "maxLength": 20 }, { "path": "courses.5.tutor", "maxLength": 40 }, { "path": "courses.5.price", "maxLength": 14 }, { "path": "courses.5.places", "maxLength": 24 }, { "path": "courses.5.status", "maxLength": 20 }, { "path": "courses.5.cta.text", "maxLength": 26 }, { "path": "courses.6.name", "maxLength": 60, "required": true }, { "path": "courses.6.detail", "maxLength": 140 }, { "path": "courses.6.group", "maxLength": 24 }, { "path": "courses.6.level", "maxLength": 24 }, { "path": "courses.6.start", "maxLength": 24, "required": true }, { "path": "courses.6.end", "maxLength": 24 }, { "path": "courses.6.when", "maxLength": 40 }, { "path": "courses.6.sessions", "maxLength": 20 }, { "path": "courses.6.tutor", "maxLength": 40 }, { "path": "courses.6.price", "maxLength": 14 }, { "path": "courses.6.places", "maxLength": 24 }, { "path": "courses.6.status", "maxLength": 20 }, { "path": "courses.6.cta.text", "maxLength": 26 }, { "path": "courses.7.name", "maxLength": 60, "required": true }, { "path": "courses.7.detail", "maxLength": 140 }, { "path": "courses.7.group", "maxLength": 24 }, { "path": "courses.7.level", "maxLength": 24 }, { "path": "courses.7.start", "maxLength": 24, "required": true }, { "path": "courses.7.end", "maxLength": 24 }, { "path": "courses.7.when", "maxLength": 40 }, { "path": "courses.7.sessions", "maxLength": 20 }, { "path": "courses.7.tutor", "maxLength": 40 }, { "path": "courses.7.price", "maxLength": 14 }, { "path": "courses.7.places", "maxLength": 24 }, { "path": "courses.7.status", "maxLength": 20 }, { "path": "courses.7.cta.text", "maxLength": 26 }, { "path": "courses.8.name", "maxLength": 60, "required": true }, { "path": "courses.8.detail", "maxLength": 140 }, { "path": "courses.8.group", "maxLength": 24 }, { "path": "courses.8.level", "maxLength": 24 }, { "path": "courses.8.start", "maxLength": 24, "required": true }, { "path": "courses.8.end", "maxLength": 24 }, { "path": "courses.8.when", "maxLength": 40 }, { "path": "courses.8.sessions", "maxLength": 20 }, { "path": "courses.8.tutor", "maxLength": 40 }, { "path": "courses.8.price", "maxLength": 14 }, { "path": "courses.8.places", "maxLength": 24 }, { "path": "courses.8.status", "maxLength": 20 }, { "path": "courses.8.cta.text", "maxLength": 26 }, { "path": "courses.9.name", "maxLength": 60, "required": true }, { "path": "courses.9.detail", "maxLength": 140 }, { "path": "courses.9.group", "maxLength": 24 }, { "path": "courses.9.level", "maxLength": 24 }, { "path": "courses.9.start", "maxLength": 24, "required": true }, { "path": "courses.9.end", "maxLength": 24 }, { "path": "courses.9.when", "maxLength": 40 }, { "path": "courses.9.sessions", "maxLength": 20 }, { "path": "courses.9.tutor", "maxLength": 40 }, { "path": "courses.9.price", "maxLength": 14 }, { "path": "courses.9.places", "maxLength": 24 }, { "path": "courses.9.status", "maxLength": 20 }, { "path": "courses.9.cta.text", "maxLength": 26 }, { "path": "courses.10.name", "maxLength": 60, "required": true }, { "path": "courses.10.detail", "maxLength": 140 }, { "path": "courses.10.group", "maxLength": 24 }, { "path": "courses.10.level", "maxLength": 24 }, { "path": "courses.10.start", "maxLength": 24, "required": true }, { "path": "courses.10.end", "maxLength": 24 }, { "path": "courses.10.when", "maxLength": 40 }, { "path": "courses.10.sessions", "maxLength": 20 }, { "path": "courses.10.tutor", "maxLength": 40 }, { "path": "courses.10.price", "maxLength": 14 }, { "path": "courses.10.places", "maxLength": 24 }, { "path": "courses.10.status", "maxLength": 20 }, { "path": "courses.10.cta.text", "maxLength": 26 }, { "path": "courses.11.name", "maxLength": 60, "required": true }, { "path": "courses.11.detail", "maxLength": 140 }, { "path": "courses.11.group", "maxLength": 24 }, { "path": "courses.11.level", "maxLength": 24 }, { "path": "courses.11.start", "maxLength": 24, "required": true }, { "path": "courses.11.end", "maxLength": 24 }, { "path": "courses.11.when", "maxLength": 40 }, { "path": "courses.11.sessions", "maxLength": 20 }, { "path": "courses.11.tutor", "maxLength": 40 }, { "path": "courses.11.price", "maxLength": 14 }, { "path": "courses.11.places", "maxLength": 24 }, { "path": "courses.11.status", "maxLength": 20 }, { "path": "courses.11.cta.text", "maxLength": 26 }, { "path": "noMatchText", "maxLength": 120 }, { "path": "noMatchCta.text", "maxLength": 26 }, { "path": "footnote", "maxLength": 160 }, { "path": "cta.text", "maxLength": 26 }],
    links: [{ "path": "courses.0.link", "maxLength": 300 }, { "path": "courses.0.cta.link", "maxLength": 300 }, { "path": "courses.1.link", "maxLength": 300 }, { "path": "courses.1.cta.link", "maxLength": 300 }, { "path": "courses.2.link", "maxLength": 300 }, { "path": "courses.2.cta.link", "maxLength": 300 }, { "path": "courses.3.link", "maxLength": 300 }, { "path": "courses.3.cta.link", "maxLength": 300 }, { "path": "courses.4.link", "maxLength": 300 }, { "path": "courses.4.cta.link", "maxLength": 300 }, { "path": "courses.5.link", "maxLength": 300 }, { "path": "courses.5.cta.link", "maxLength": 300 }, { "path": "courses.6.link", "maxLength": 300 }, { "path": "courses.6.cta.link", "maxLength": 300 }, { "path": "courses.7.link", "maxLength": 300 }, { "path": "courses.7.cta.link", "maxLength": 300 }, { "path": "courses.8.link", "maxLength": 300 }, { "path": "courses.8.cta.link", "maxLength": 300 }, { "path": "courses.9.link", "maxLength": 300 }, { "path": "courses.9.cta.link", "maxLength": 300 }, { "path": "courses.10.link", "maxLength": 300 }, { "path": "courses.10.cta.link", "maxLength": 300 }, { "path": "courses.11.link", "maxLength": 300 }, { "path": "courses.11.cta.link", "maxLength": 300 }, { "path": "noMatchCta.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 20 }, { "path": "motion.speed", "type": "range", "min": 0.6, "max": 1.6 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
