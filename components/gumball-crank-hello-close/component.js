/*! gumball-crank-hello-close · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var GumballCrankHelloClose = (() => {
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

  // components/gumball-crank-hello-close/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/gumball-crank-hello-close/src/runtime/scope.js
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

  // components/gumball-crank-hello-close/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/gumball-crank-hello-close/src/runtime/media.js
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

  // components/gumball-crank-hello-close/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/gumball-crank-hello-close/src/runtime/form.js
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

  // components/gumball-crank-hello-close/src/runtime/element.js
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

  // components/gumball-crank-hello-close/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/gumball-crank-hello-close/src/effect.js
  var NARROW = 720;
  var MAX_STICKERS = 4;
  var MAX_LINKS = 5;
  var MAX_SURPRISES = 5;
  var SPANS = [["hello", 0.16, 0.2], ["machine", 0.2, 0.78], ["links", 0.78, 0.98]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { settled: ["machine", 0.5], "surprise-1": ["machine", 0.6] };
  var DEF = {
    ground: "#fff3e4",
    ink: "#2d2a6e",
    accent: "#e8533a",
    body: "#f7a5b8",
    chip1: "#ffd75e",
    chip2: "#9ee6c9",
    chip3: "#bfd9ff",
    bead1: "#e8533a",
    bead2: "#4fc9a0",
    bead3: "#ffc93c",
    bead4: "#6faef5",
    text: "#3b3870",
    muted: "#6e6a92",
    glass: "#eef6ff",
    highlight: "#ffffff",
    paper: "#fffdf6",
    focus: "#2d2a6e",
    base: "#fff3e4",
    themeAccent: "#e8533a"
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
    for (let i = 0; i < 16; i++) {
      const mid = (lo + hi) / 2;
      if (contrast(mixRgb(end, colour, mid), bg) >= min) hi = mid;
      else lo = mid;
    }
    return mixRgb(end, colour, hi);
  };
  var toHsl = ([r, g, b]) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    if (mx === mn) return [0, 0, l];
    const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  };
  var fromHsl = ([h, s, l]) => {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = (t) => {
      t = (t % 1 + 1) % 1;
      return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
    };
    const hh = h / 360;
    return [f(hh + 1 / 3), f(hh), f(hh - 1 / 3)].map((v) => v * 255);
  };
  var turn = (rgb, deg) => {
    const [h, s, l] = toHsl(rgb);
    return fromHsl([(h + deg) % 360, Math.max(s, 0.45), clamp(l, 0.42, 0.66)]);
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const def = (key) => rgbOf(DEF[key]);
    const changed = (key) => Boolean(rgbOf(style[key])) && hexOf(get(key)) !== DEF[key];
    const theme = palette === "theme";
    const pickOr = (key, bg, min) => {
      if (contrast(get(key), bg) >= min) return get(key);
      if (contrast(def(key), bg) >= min) return def(key);
      return lift(best(bg, [get(key), def(key)]), bg, min);
    };
    let gr, ink, tx, mu, acRaw, body, glass, hl, paper, chips, beads, fo;
    if (!theme) {
      gr = get("ground");
      ink = pickOr("ink", gr, 7);
      tx = pickOr("text", gr, 7);
      mu = pickOr("muted", gr, 4.5);
      acRaw = get("accent");
      body = get("body");
      glass = get("glass");
      hl = get("highlight");
      paper = get("paper");
      chips = ["chip1", "chip2", "chip3"].map(get);
      beads = ["bead1", "bead2", "bead3", "bead4"].map(get);
      fo = pickOr("focus", gr, 3);
    } else {
      gr = changed("ground") ? get("ground") : get("base");
      ink = lift(changed("ink") ? get("ink") : get("text"), gr, 7);
      tx = lift(get("text"), gr, 7);
      mu = contrast(get("muted"), gr) >= 4.5 ? get("muted") : lift(mixRgb(tx, gr, 0.62), gr, 4.5);
      acRaw = changed("accent") ? get("accent") : get("themeAccent");
      body = changed("body") ? get("body") : mixRgb(acRaw, gr, 0.55);
      glass = mixRgb(gr, tx, 0.96);
      paper = contrast(get("paper"), gr) >= 1.04 ? get("paper") : mixRgb(gr, tx, 0.97);
      const tints = [0.3, 0.2, 0.12];
      chips = ["chip1", "chip2", "chip3"].map((key, i) => changed(key) ? get(key) : mixRgb(acRaw, gr, tints[i]));
      beads = ["bead1", "bead2", "bead3", "bead4"].map((key, i) => changed(key) ? get(key) : i ? turn(acRaw, 90 * i) : acRaw);
      hl = get("highlight");
      fo = lift(get("focus"), gr, 3);
    }
    if (contrast(hl, glass) < 1.08) {
      if (luminance(glass) > 0.5) glass = mixRgb(ink, glass, 0.06);
      else hl = mixRgb(tx, glass, 0.45);
    }
    const ac = lift(acRaw, gr, 3);
    const pt = lift(best(paper, [ink, tx, gr]), paper, 7);
    const out = { gr, ink, tx, mu, ac, body, glass, hl, paper, pt, fo };
    chips.forEach((c, i) => {
      out[`ch${i + 1}`] = c;
      out[`ck${i + 1}`] = contrast(ink, c) >= 4.5 ? ink : lift(best(c, [ink, tx, gr]), c, 4.5);
    });
    beads.forEach((c, i) => {
      out[`b${i + 1}`] = c;
    });
    const plan = { light: luminance(gr) > 0.35 };
    for (const [key, value] of Object.entries(out)) plan[key] = hexOf(value);
    return plan;
  }
  var PLAN_KEYS = ["gr", "ink", "tx", "mu", "ac", "body", "glass", "hl", "paper", "pt", "fo", "ch1", "ch2", "ch3", "ck1", "ck2", "ck3", "b1", "b2", "b3", "b4"];
  var LOOP = [[12, 100], [-4, 34], [8, -60], [66, -74], [100, 0], [66, 84]];
  function beadPath(i) {
    const s = i % 2 ? 1 : -1, k = 0.78 + 0.22 * (i * 7 % 5 / 4), j = (i * 3 % 4 - 1.5) * 4;
    return LOOP.map(([x, y]) => [180 + s * (x * k + j), 170 + y * k]);
  }
  var durOf = (i) => 5500 + i * 37 % 26 * 100;
  var phaseOf = (i) => i * 0.618034 % 1;
  var pointAt = (pts, p) => {
    const n = pts.length, f = (p % 1 + 1) % 1 * n, a = Math.floor(f) % n, b = (a + 1) % n, u = f - Math.floor(f);
    return [pts[a][0] + (pts[b][0] - pts[a][0]) * u, pts[a][1] + (pts[b][1] - pts[a][1]) * u, 180 * ((p % 1 + 1) % 1)];
  };
  var tf = (x, y, a, extra = "") => `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${a.toFixed(1)}deg)${extra}`;
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var HAND = 'var(--chapter-font-hand, "Segoe Print", "Bradley Hand", "Chalkboard SE", "Comic Sans MS", cursive)';
  var OUT = "cubic-bezier(.2,.8,.2,1)";
  var POP = "cubic-bezier(.3,1.5,.5,1)";
  var css = `
.chapter{position:relative;display:block;inline-size:100%;box-sizing:border-box;overflow:clip;
  padding:var(--k-pv,144px) var(--k-m,96px);background-color:var(--k-gr);color:var(--k-tx);
  border:0 solid var(--ground);border-right-color:var(--ink);border-bottom-color:var(--text);border-left-color:var(--muted);
  outline:0 solid var(--accent);caret-color:var(--body);text-decoration-color:var(--glass)}
.chapter *,.chapter *::before,.chapter *::after{box-sizing:border-box}
.wrap{position:relative;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);grid-template-areas:"l m";column-gap:var(--k-cg,80px);align-items:center;
  max-inline-size:1240px;margin-inline:auto;
  border:0 solid var(--highlight);border-right-color:var(--paper);border-bottom-color:var(--chip1);border-left-color:var(--chip2);
  outline:0 solid var(--chip3);caret-color:var(--bead1);text-decoration-color:var(--bead2)}
.mirror .wrap{grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-areas:"m l"}
.left{grid-area:l;min-inline-size:0;display:flex;flex-direction:column;align-items:flex-start}
.right{grid-area:m;position:relative;min-inline-size:0;display:flex;flex-direction:column;align-items:center;
  border:0 solid var(--bead3);border-right-color:var(--bead4);border-bottom-color:var(--focus);border-left-color:var(--base);outline:0 solid var(--theme-accent)}
.lt,.lb{display:flex;flex-direction:column;align-items:flex-start;align-self:stretch;max-inline-size:100%;min-inline-size:0}
.narrow .wrap{display:flex;flex-direction:column;align-items:stretch}
.narrow .right{margin-block:calc(36px * var(--k-dn,1))}
.eye{display:flex;align-items:center;gap:10px;margin:0;max-inline-size:100%;font:500 13px/1.4 ${MONO};letter-spacing:.12em;color:var(--k-mu);overflow-wrap:anywhere}
.dot{flex:none;inline-size:8px;block-size:8px;border-radius:50%;background-color:var(--k-ac)}
.blink .dot{animation:gch-blink 2.4s ease-in-out infinite}
.away .dot{animation-play-state:paused}
@keyframes gch-blink{0%,83.3%,100%{transform:none}91.6%{transform:scale(.6)}}
.head{margin:calc(18px * var(--k-dn,1)) 0 0;max-inline-size:100%;font:400 var(--k-hf,78px)/1.02 ${DISPLAY};letter-spacing:-.01em;color:var(--k-ink)}
.head:first-child{margin-top:0}
.wd{display:inline-block;white-space:nowrap}
.em{position:relative;display:inline-block;font-style:italic;color:var(--k-ac)}
.wave{position:absolute;left:0;bottom:-.1em;inline-size:100%;block-size:.2em;overflow:visible;pointer-events:none}
.wave path{fill:none;stroke:var(--k-ac);stroke-width:2.5px;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}
.lede{margin:calc(24px * var(--k-dn,1)) 0 0;max-inline-size:34ch;font:400 18px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.email{position:relative;display:inline-block;max-inline-size:100%;margin-top:calc(36px * var(--k-dn,1));padding-block:4px 12px;
  font:400 var(--k-ef,43px)/1.15 ${DISPLAY};color:var(--k-ink);text-decoration:none;transition:color .36s linear}
.et{display:inline-block;inline-size:max-content;white-space:nowrap}
.brk .et{inline-size:auto;max-inline-size:100%;white-space:normal;overflow-wrap:anywhere}
.email .ul{position:absolute;left:0;right:0;bottom:4px;block-size:2px;background-color:var(--k-ink);transition:transform .2s linear;transform-origin:100% 50%}
.email .ew{position:absolute;left:0;bottom:0;inline-size:100%;block-size:10px;overflow:visible;pointer-events:none}
.email .ew path{fill:none;stroke:var(--k-ac);stroke-width:2.5px;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .36s ease-out}
a.email:hover,a.email:focus-visible{color:var(--k-ac)}
a.email:hover .ul,a.email:focus-visible .ul{transform:scaleX(0)}
a.email:hover .ew path,a.email:focus-visible .ew path{stroke-dashoffset:0}
.still .email,.still .email .ul,.still .email .ew path{transition:none}
.stks{display:flex;flex-wrap:wrap;gap:10px;margin:calc(22px * var(--k-dn,1)) 0 0;padding:0 4px 0 0;list-style:none;max-inline-size:100%}
.stk{display:inline-flex;align-items:center;min-block-size:32px;max-inline-size:100%;padding:5px 12px;border-radius:var(--k-sr,6px);
  font:600 14px/1.2 ${BODY};overflow-wrap:anywhere;transform:rotate(var(--tilt,0deg));transition:transform .2s ${OUT}}
.stk.c1{background-color:var(--k-ch1);color:var(--k-ck1)}
.stk.c2{background-color:var(--k-ch2);color:var(--k-ck2)}
.stk.c3{background-color:var(--k-ch3);color:var(--k-ck3)}
.stk:hover{transform:translateY(-3px)}
.still .stk,.still .stk:hover{transition:none;transform:rotate(var(--tilt,0deg))}
.lk{position:relative;inline-size:100%;margin-top:calc(48px * var(--k-dn,1))}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.chips li{display:block}
.chip{display:inline-flex;align-items:center;gap:7px;min-block-size:40px;max-inline-size:100%;padding:0 16px;border:1.5px solid var(--k-ink);border-bottom-width:1.5px;
  border-radius:var(--k-rr,20px);background-color:var(--k-gr);color:var(--k-ink);font:500 13px/1.2 ${MONO};text-decoration:none;overflow-wrap:anywhere;
  transition:background-color .2s linear,color .2s linear,transform .2s ${OUT}}
.chip svg{flex:none;inline-size:12px;block-size:12px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s ${OUT}}
a.chip:hover,a.chip:focus-visible{background-color:var(--k-ink);color:var(--k-gr);transform:translateY(-4px)}
a.chip:hover svg,a.chip:focus-visible svg{transform:translate(2px,-2px)}
.still .chip,.still .chip svg{transition:none}
.still a.chip:hover,.still a.chip:focus-visible,.still a.chip:hover svg{transform:none}
.base{display:block;inline-size:100%;block-size:1.5px;background-color:var(--k-ink);transform-origin:0 50%}
.chapter a:focus-visible{outline:2.5px solid var(--k-fo);outline-offset:3px}
.mach{position:relative;flex:none;inline-size:var(--k-mw,360px);aspect-ratio:360 / 520}
.msh{position:absolute;inset:0;transform-origin:50% 96%}
.mx{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible}
.mx .glass{fill:var(--k-glass)}
.mx .rim{fill:none;stroke:var(--k-ink);stroke-width:2.5;stroke-dasharray:1;stroke-dashoffset:0}
.mx .shine{fill:none;stroke:var(--k-hl);stroke-width:6;stroke-linecap:round}
.mx .bd,.mx .neck,.mx .box,.mx .tray,.mx .cface,.mx .knob,.mx .rb{stroke:var(--k-ink);stroke-linejoin:round}
.mx .bd,.mx .rb{stroke-width:2}
.mx .neck,.mx .box,.mx .tray,.mx .cface{stroke-width:2.5}
.mx .neck,.mx .box,.mx .tray{fill:var(--k-body)}
.mx .cface{fill:var(--k-gr)}
.mx .exit,.mx .handle{fill:var(--k-ink)}
.mx .knob{fill:var(--k-ac);stroke-width:2}
.mx .bh{fill:var(--k-hl)}
.mx .f1{fill:var(--k-b1)}
.mx .f2{fill:var(--k-b2)}
.mx .f3{fill:var(--k-b3)}
.mx .f4{fill:var(--k-b4)}
.mx .bi,.mx .bo,.mx .crk,.mx .cpre,.mx .roll{transform-box:view-box}
.mx .crk,.mx .cpre{transform-origin:180px 400px}
.mx .cpre{transition:transform .2s ${OUT}}
.prep .mx .cpre{transform:rotate(-20deg)}
.still .mx .cpre{transition:none}
.mx .roll{transform:translate(180px,465px) scale(0)}
.tag{position:absolute;left:calc(84 / 360 * 100%);top:calc(342 / 520 * 100%);max-inline-size:calc(150 / 360 * 100%);padding:2px 8px 3px;
  border:1.5px solid var(--k-ink);border-radius:5px;background-color:var(--k-paper);color:var(--k-pt);font:400 var(--k-tgf,14px)/1.15 ${HAND};
  white-space:nowrap;transform:rotate(-8deg);transform-origin:0 100%}
.tag.wrapit{white-space:normal;overflow-wrap:anywhere}
.hint{position:absolute;right:calc(100% - 62 / 360 * 100%);top:calc(380 / 520 * 100%);display:flex;align-items:center;gap:4px;
  inline-size:max-content;max-inline-size:var(--k-hw,140px);font:400 15px/1.1 ${HAND};color:var(--k-mu);transform:rotate(-4deg);text-align:right}
.hint span{min-inline-size:0;overflow-wrap:anywhere}
.harr{flex:none;inline-size:30px;block-size:18px;overflow:visible}
.harr path{fill:none;stroke:var(--k-mu);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.prep .harr{animation:gch-wig .5s ease-in-out}
@keyframes gch-wig{0%,100%{transform:none}30%{transform:translateX(-4px)}65%{transform:translateX(3px)}}
.crank{position:absolute;left:calc(148 / 360 * 100%);top:calc(368 / 520 * 100%);inline-size:calc(64 / 360 * 100%);aspect-ratio:1;margin:0;padding:0;
  border:0;border-radius:50%;background-color:transparent;color:var(--k-ink);cursor:pointer;-webkit-tap-highlight-color:transparent}
.chapter .crank:focus-visible{outline:3px solid var(--k-fo);outline-offset:4px}
.cf{position:absolute;left:calc(236 / 360 * 100%);top:calc(465 / 520 * 100%);inline-size:8px;block-size:8px;margin:-4px 0 0 -4px;border-radius:50%;transform:scale(0);pointer-events:none}
.cf.f1{background-color:var(--k-b1)}
.cf.f2{background-color:var(--k-b2)}
.cf.f3{background-color:var(--k-b3)}
.cf.f4{background-color:var(--k-b4)}
.note{position:absolute;left:var(--k-nl,238px);bottom:var(--k-nb,62px);z-index:2;inline-size:240px;padding:20px 18px 16px;
  background-color:var(--k-paper);color:var(--k-pt);border:1.5px solid var(--k-ink);border-top:0;border-radius:0 0 var(--k-nr,8px) var(--k-nr,8px);
  transform:rotate(-3deg);transform-origin:0 100%}
.zig{position:absolute;left:-1.5px;top:-8px;inline-size:calc(100% + 3px);block-size:9px;overflow:visible}
.zig .zf{fill:var(--k-paper)}
.zig .zl{fill:none;stroke:var(--k-ink);stroke-width:1.5px;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.ntext p{margin:0;font:500 16px/1.4 ${BODY};color:var(--k-pt);overflow-wrap:anywhere}
.cnt{display:block;margin-top:8px;text-align:right;font:500 12px/1 ${MONO};color:var(--k-pt)}
.note.shut{inline-size:0;block-size:0;padding:0;border:0;overflow:hidden;clip-path:inset(50%)}
.note.shut .ntext p,.note.shut .cnt{font-size:0;line-height:0;white-space:nowrap}
.nbox{display:contents}
.narrow .nbox{display:grid;grid-template-rows:0fr;inline-size:min(280px,100%);transition:grid-template-rows .24s ${OUT}}
.narrow .nbox.open{grid-template-rows:1fr}
.narrow .nclip{min-block-size:0;overflow:hidden}
.narrow .nbox.open .nclip{padding:14px 8px 6px}
.narrow .note{position:relative;left:auto;bottom:auto;inline-size:100%;transform-origin:30% 0}
.narrow .note.shut{inline-size:0}
.still .nbox{transition:none}
.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
.sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.pend-l .eye,.pend-l .lede,.pend-l .email{transform:translateY(12px)}
.pend-l .wd{transform:translateY(.4em) rotate(4deg)}
.pend-l .wave path{stroke-dashoffset:1}
.pend-l .stk{transform:scale(1.3) rotate(var(--tin,10deg))}
.pend-m .mach{transform:translateY(40px)}
.pend-m .rim{stroke-dashoffset:1}
.pend-m .bo{transform:translateY(-340px)}
.pend-k .base{transform:scaleX(0)}
.pend-k .chips li{transform:translateY(calc(-1 * var(--k-drop,90px))) rotate(var(--tin,14deg))}
`;
  var ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>';
  var WAVE_D = (() => {
    let d = "M1 6";
    for (let x = 1, up = true; x < 99; x += 7, up = !up) d += ` Q${(x + 3.5).toFixed(1)} ${up ? 1 : 11} ${Math.min(99, x + 7)} 6`;
    return d;
  })();
  var waveSvg = (cls) => `<svg class="${cls}" viewBox="0 0 100 12" aria-hidden="true"><path d="${WAVE_D}" pathLength="1"/></svg>`;
  var drawWave = (svg) => {
    const w = svg.clientWidth, h = svg.clientHeight;
    if (!(w > 4 && h > 2)) return;
    const mid = h / 2, amp = h * 0.32, half = Math.max(5, h * 0.9);
    let d = `M1 ${mid.toFixed(1)}`;
    for (let x = 1, up = true; x < w - 1; x += half, up = !up) {
      const nx = Math.min(w - 1, x + half);
      d += ` Q${((x + nx) / 2).toFixed(1)} ${(up ? mid - 2 * amp : mid + 2 * amp).toFixed(1)} ${nx.toFixed(1)} ${mid.toFixed(1)}`;
    }
    svg.setAttribute("viewBox", `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);
    svg.firstElementChild.setAttribute("d", d);
  };
  var ZIG = (() => {
    let d = "M0 9 L0 4", l = "M0 4";
    for (let x = 0, k = 0; x < 240; x += 8, k++) {
      const y = k % 2 ? 4 : 0;
      d += ` L${x + 8} ${y}`;
      l += ` L${x + 8} ${y}`;
    }
    return { fill: d + " L240 9 Z", line: l };
  })();
  var HARR = '<svg class="harr" viewBox="0 0 30 18" aria-hidden="true"><path d="M2 13 C8 3 18 2 27 9"/><path d="M21 9.5 27 9 25.5 3.5"/></svg>';
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var filled = (value) => String(value ?? "").trim().length > 0;
  var ARROWS = /[←-⇿➔-➿⟰-⟿⤀-⥿⬀-⯿︎️]/g;
  var spokenText = (value) => String(value ?? "").replace(ARROWS, " ").replace(/\s+/g, " ").replace(/^[\s\p{Pd}\p{Po}«»‹›]+|[\s\p{Pd}\p{Po}«»‹›]+$/gu, "");
  var pageLang = () => {
    const l = typeof document !== "undefined" && document.documentElement.lang || "en";
    try {
      return Intl.getCanonicalLocales(l)[0] || "en";
    } catch {
      return "en";
    }
  };
  function parseEmphasis(raw) {
    const text = String(raw ?? ""), out = [];
    let at = 0;
    for (const m of text.matchAll(/\*([^*\n]+)\*/g)) {
      if (m.index > at) out.push({ text: text.slice(at, m.index), em: false });
      out.push({ text: m[1], em: true });
      at = m.index + m[0].length;
    }
    if (at < text.length) out.push({ text: text.slice(at), em: false });
    return out;
  }
  var TILTS = [-3, 2, -1.5, 3];
  var played = /* @__PURE__ */ new WeakMap();
  function setup(ctx) {
    const { host, root, config, scope, make, text, href } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 20, 0, 40);
    const mirror = motion.mirror === true;
    const beadCount = Math.round(clamp(Number(motion.beads) || 16, 10, 24));
    const showCount = motion.showNumber === true;
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < NARROW;
    const narrow = narrowNow();
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const lang = pageLang();
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["mirror", mirror && !narrow]]) chapter.classList.toggle(cls, on);
    for (const key of PLAN_KEYS) chapter.style.setProperty(`--k-${key}`, plan[key]);
    chapter.style.setProperty("--k-dn", String(density));
    chapter.style.setProperty("--k-rr", `${radius}px`);
    chapter.style.setProperty("--k-sr", `${(6 * radius / 20).toFixed(2)}px`);
    chapter.style.setProperty("--k-nr", `${(8 * radius / 20).toFixed(2)}px`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const lt = make("div", "lt"), lb = make("div", "lb");
    let eye = null;
    if (filled(config.eyebrow)) {
      eye = make("p", "eye");
      const dot = make("span", "dot");
      dot.setAttribute("aria-hidden", "true");
      eye.append(dot, text("span", "", "eyebrow"));
      lt.append(eye);
    }
    const head = make("h2", "head");
    const parts = parseEmphasis(config.heading);
    head.setAttribute("aria-label", parts.map((p) => p.text).join("").replace(/\s+/g, " ").trim());
    const ht = make("span", "ht");
    ht.dataset.field = "heading";
    ht.setAttribute("aria-hidden", "true");
    const words = [];
    let word = null;
    const flush = () => {
      if (word) {
        ht.append(word);
        words.push(word);
        word = null;
      }
    };
    for (const part of parts) {
      for (const piece of part.text.split(/(\s+)/)) {
        if (!piece) continue;
        if (/^\s+$/.test(piece)) {
          flush();
          ht.append(document.createTextNode(piece));
          continue;
        }
        if (!word) word = make("span", "wd");
        if (part.em) {
          const em = make("span", "em", piece);
          em.insertAdjacentHTML("beforeend", waveSvg("wave"));
          word.append(em);
          word.classList.add("hasem");
        } else word.append(document.createTextNode(piece));
      }
    }
    flush();
    head.append(ht);
    lt.append(head);
    let lede = null;
    if (filled(config.lede)) {
      lede = text("p", "lede", "lede");
      lt.append(lede);
    }
    let email = null;
    if (filled(config.email)) {
      const to = href("emailLink");
      email = make(to ? "a" : "span", "email");
      if (to) email.href = to;
      const et = make("span", "et");
      et.dataset.field = "email";
      const raw = String(config.email), atI = raw.indexOf("@");
      if (atI > 0) {
        et.append(document.createTextNode(raw.slice(0, atI + 1)), make("wbr"), document.createTextNode(raw.slice(atI + 1)));
      } else et.textContent = raw;
      const ul = make("span", "ul");
      ul.setAttribute("aria-hidden", "true");
      email.append(et, ul);
      email.insertAdjacentHTML("beforeend", waveSvg("ew"));
      lb.append(email);
    }
    const stickers = (Array.isArray(config.stickers) ? config.stickers : []).slice(0, MAX_STICKERS).map((item, k) => ({ k, item })).filter(({ item }) => filled(item?.text));
    const stks = [];
    if (stickers.length) {
      const ul = make("ul", "stks");
      stickers.forEach(({ k }, i) => {
        const li = text("li", `stk c${i % 3 + 1}`, `stickers.${k}.text`);
        const tilt = TILTS[i % TILTS.length];
        li.style.setProperty("--tilt", `${tilt}deg`);
        li.style.setProperty("--tin", `${i % 2 ? -10 : 10}deg`);
        ul.append(li);
        stks.push({ li, tilt, tin: i % 2 ? -10 : 10 });
      });
      lb.append(ul);
    }
    const links = (Array.isArray(config.links) ? config.links : []).slice(0, MAX_LINKS).map((item, k) => ({ k, item })).filter(({ item }) => filled(item?.text));
    let lk = null, base = null;
    const chipLis = [];
    let drop = 90;
    if (links.length) {
      lk = make("div", "lk");
      lk.dataset.actBlock = "links";
      const ul = make("ul", "chips");
      links.forEach(({ k }, i) => {
        const li = make("li"), to = href(`links.${k}.link`), a = make(to ? "a" : "span", "chip");
        if (to) a.href = to;
        a.append(text("span", "cl", `links.${k}.text`));
        a.insertAdjacentHTML("beforeend", ARROW);
        li.append(a);
        const tin = i % 2 ? -14 : 14;
        li.style.setProperty("--tin", `${tin}deg`);
        ul.append(li);
        chipLis.push({ li, tin });
      });
      base = make("span", "base");
      base.setAttribute("aria-hidden", "true");
      lk.append(ul, base);
    }
    const right = make("div", "right");
    right.dataset.actBlock = "machine";
    const mach = make("div", "mach");
    const msh = make("div", "msh");
    const beadSvg = Array.from({ length: beadCount }, (_, i) => `<g class="bo"><g class="bi"><circle class="bd f${i % 4 + 1}" r="17"/><circle class="bh" cx="6" cy="-7" r="3"/></g></g>`).join("");
    msh.innerHTML = `<svg class="mx" viewBox="0 0 360 520" aria-hidden="true" focusable="false">
<defs><clipPath id="gch-globe"><circle cx="180" cy="170" r="148.5"/></clipPath></defs>
<circle class="glass" cx="180" cy="170" r="150"/>
<g class="beads" clip-path="url(#gch-globe)">${beadSvg}</g>
<path class="shine" d="M74 132 A118 118 0 0 1 128 66"/>
<circle class="rim" cx="180" cy="170" r="150" pathLength="1"/>
<path class="neck" d="M120 312 H240 L260 338 H100 Z"/>
<rect class="box" x="70" y="336" width="220" height="164" rx="22"/>
<path class="exit" d="M156 482 A24 24 0 0 1 204 482 Z"/>
<rect class="tray" x="140" y="482" width="196" height="12" rx="6"/>
<g class="crk"><g class="cpre"><circle class="cface" cx="180" cy="400" r="32"/><rect class="handle" x="152" y="395" width="56" height="10" rx="5"/><circle class="knob" cx="205" cy="400" r="7"/></g></g>
<g class="roll"><circle class="rb f1" r="17"/><circle class="bh" cx="6" cy="-7" r="3"/></g>
</svg>`;
    mach.append(msh);
    const svg = msh.querySelector(".mx");
    const beadEls = [...svg.querySelectorAll(".bo")].map((bo, i) => ({ i, bo, bi: bo.firstElementChild, pts: beadPath(i), dur: durOf(i), phase: phaseOf(i), anim: null }));
    const crankG = svg.querySelector(".crk"), rim = svg.querySelector(".rim"), roll = svg.querySelector(".roll"), rollBead = roll.querySelector(".rb");
    let tag = null;
    if (filled(config.machine?.tag)) {
      tag = text("div", "tag", "machine.tag");
      msh.append(tag);
    }
    let hint = null;
    if (filled(config.crankHint)) {
      hint = make("div", "hint");
      hint.setAttribute("aria-hidden", "true");
      hint.append(text("span", "", "crankHint"));
      hint.insertAdjacentHTML("beforeend", HARR);
      msh.append(hint);
    }
    const crank = make("button", "crank");
    crank.type = "button";
    const crankName = spokenText(config.a11y?.crank) || spokenText(config.crankHint) || spokenText(head.getAttribute("aria-label"));
    if (crankName) crank.setAttribute("aria-label", crankName);
    msh.append(crank);
    const confetti = Array.from({ length: lite ? 4 : 8 }, (_, k) => {
      const c = make("span", `cf f${k % 4 + 1}`);
      c.setAttribute("aria-hidden", "true");
      const size = 6 + k * 3 % 5;
      c.style.inlineSize = c.style.blockSize = `${size}px`;
      c.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
      mach.append(c);
      return c;
    });
    const note = make("div", "note shut");
    note.setAttribute("aria-hidden", "true");
    note.innerHTML = `<svg class="zig" viewBox="0 0 240 9" preserveAspectRatio="none" aria-hidden="true"><path class="zf" d="${ZIG.fill}"/><path class="zl" d="${ZIG.line}"/></svg>`;
    const ntext = make("div", "ntext");
    note.append(ntext);
    let cnt = null;
    if (showCount) {
      cnt = make("span", "cnt");
      cnt.setAttribute("aria-hidden", "true");
      note.append(cnt);
    }
    const stash = make("div", "stash");
    stash.setAttribute("aria-hidden", "true");
    const surprises = (Array.isArray(config.surprises) ? config.surprises : []).slice(0, MAX_SURPRISES).map((item, k) => ({ k, item })).filter(({ item }) => filled(item?.text)).map(({ k }) => ({ k, p: text("p", "", `surprises.${k}.text`) }));
    surprises.forEach((s, i) => (i ? stash : ntext).append(s.p));
    for (const path of ["a11y.crank", "a11y.step", "a11y.again"]) if (filled(readAt(config, path))) stash.append(text("span", "", path));
    const live = make("div", "sr-only");
    live.setAttribute("aria-live", "polite");
    let nbox = null;
    if (narrow) {
      nbox = make("div", "nbox");
      const nclip = make("div", "nclip");
      nclip.append(note);
      nbox.append(nclip);
      right.append(mach, nbox, stash, live);
    } else {
      mach.append(note);
      right.append(mach, stash, live);
    }
    let left = null;
    if (narrow) {
      lt.dataset.actBlock = "hello";
      wrap.append(lt, right);
      if (lb.childElementCount) wrap.append(lb);
      if (lk) wrap.append(lk);
    } else {
      left = make("div", "left");
      left.dataset.actBlock = "hello";
      left.append(lt);
      if (lb.childElementCount) left.append(lb);
      if (lk) left.append(lk);
      wrap.append(left, right);
    }
    const helloBlock = narrow ? lt : left;
    const px = (n) => `${Math.round(n * 100) / 100}px`;
    let W = 0, S = 1;
    function fitHeading() {
      const baseF = narrow ? 40 : clamp(0.054 * W, 44, 84);
      const maxLines = narrow ? 4 : 3, floor = 0.72 * baseF;
      let f = baseF;
      for (let i = 0; i < 14; i++) {
        chapter.style.setProperty("--k-hf", px(f));
        const lines = Math.round(head.offsetHeight / (f * 1.02));
        const wide = words.some((w) => w.offsetWidth > head.clientWidth + 1);
        if (lines <= maxLines && !wide || f <= floor) break;
        f = Math.max(floor, f * 0.95);
      }
    }
    function fitEmail() {
      if (!email) return;
      const baseF = narrow ? 26 : clamp(0.03 * W, 28, 46), floor = 0.7 * baseF;
      const room = () => email.parentNode.clientWidth;
      email.classList.remove("brk");
      let f = baseF;
      chapter.style.setProperty("--k-ef", px(f));
      for (let i = 0; i < 14 && email.firstChild.scrollWidth > room() + 0.5 && f > floor; i++) {
        f = Math.max(floor, f * 0.95);
        chapter.style.setProperty("--k-ef", px(f));
      }
      if (email.firstChild.scrollWidth > room() + 0.5) email.classList.add("brk");
    }
    function fitTag() {
      if (!tag) return;
      const baseF = Math.max(12, 14 * S), floor = 0.7 * baseF;
      tag.classList.remove("wrapit");
      let f = baseF;
      tag.style.setProperty("--k-tgf", px(f));
      for (let i = 0; i < 10 && tag.scrollWidth > tag.clientWidth + 0.5 && f > floor; i++) {
        f = Math.max(floor, f * 0.94);
        tag.style.setProperty("--k-tgf", px(f));
      }
      if (tag.scrollWidth > tag.clientWidth + 0.5) tag.classList.add("wrapit");
    }
    function placeNote() {
      if (narrow) return;
      const c = chapter.getBoundingClientRect(), m = mach.getBoundingClientRect(), r = right.getBoundingClientRect();
      const gap = parseFloat(getComputedStyle(wrap).columnGap) || 0;
      const limit = mirror ? r.right + gap * 0.75 : c.right - 12;
      let l = Math.min(238 * S, limit - m.left - 240), b = (520 - 458) * S;
      if (l < 216 * S) b = (520 - 330) * S;
      l = Math.max(l, 120 * S - 30);
      chapter.style.setProperty("--k-nl", px(l));
      chapter.style.setProperty("--k-nb", px(b));
    }
    function layout() {
      W = chapter.clientWidth || window.innerWidth;
      const m = narrow ? 16 : clamp(0.06 * W, 20, 96);
      chapter.style.setProperty("--k-m", px(m));
      chapter.style.setProperty("--k-pv", px(clamp(0.1 * W, 96, 150) * density));
      chapter.style.setProperty("--k-cg", px(clamp(0.05 * W, 32, 80)));
      const colW = narrow ? W - 2 * m : right.clientWidth || 360;
      const mw = narrow ? Math.min(300, W - 32) : Math.min(360, colW);
      S = mw / 360;
      chapter.style.setProperty("--k-mw", px(mw));
      const ml = narrow ? (W - mw) / 2 : (colW - mw) / 2 + (mirror ? m : clamp(0.05 * W, 32, 80) * 0.85);
      chapter.style.setProperty("--k-hw", px(clamp(62 * S + ml - 10, 60, 200)));
      fitHeading();
      fitEmail();
      fitTag();
      for (const w of chapter.querySelectorAll(".wave,.ew")) drawWave(w);
      placeNote();
      if (lk && lk.previousElementSibling) {
        const gap = lk.getBoundingClientRect().top - lk.previousElementSibling.getBoundingClientRect().bottom;
        drop = Math.round(clamp((Number.isFinite(gap) ? gap : 0) - 10, 12, 90));
      }
      chapter.style.setProperty("--k-drop", px(drop));
    }
    const churn = [];
    let rate = 1, rateTo = 1, rateLoop = null, inView = true, entered = true;
    function placeStatic(b) {
      const [x, y, a] = pointAt(b.pts, b.phase);
      b.bi.style.transform = tf(x, y, a);
    }
    for (const b of beadEls) {
      const moving = !still && !(lite && b.i % 2 === 1);
      if (!moving || typeof b.bi.animate !== "function") {
        placeStatic(b);
        continue;
      }
      const frames = [...b.pts, b.pts[0]].map(([x, y], n) => ({ transform: tf(x, y, 180 * n / 6), easing: "ease-in-out" }));
      b.anim = b.bi.animate(frames, { duration: b.dur, iterations: Infinity });
      b.anim.currentTime = b.phase * b.dur;
      churn.push(b.anim);
    }
    scope.add(() => {
      for (const anim2 of churn) anim2.cancel();
    });
    const syncChurn = () => {
      for (const anim2 of churn) {
        if (inView && entered) {
          if (anim2.playState !== "running") anim2.play();
        } else if (anim2.playState === "running") anim2.pause();
      }
    };
    const rateStep = (time, delta) => {
      const step = 0.6 * Math.min(delta, 64) / 400;
      rate += clamp(rateTo - rate, -step, step);
      for (const anim2 of churn) anim2.playbackRate = rate;
      if (Math.abs(rateTo - rate) < 1e-3) {
        rateLoop?.();
        rateLoop = null;
      }
    };
    const speedTo = (target) => {
      rateTo = target;
      if (!rateLoop && churn.length) rateLoop = scope.loop(rateStep);
    };
    if (hoverable && !still) {
      scope.listen(mach, "pointerenter", (event) => {
        if (event.pointerType !== "touch") speedTo(1.6);
      });
      scope.listen(mach, "pointerleave", (event) => {
        if (event.pointerType !== "touch") speedTo(1);
      });
      scope.listen(crank, "pointerenter", (event) => {
        if (event.pointerType !== "touch") mach.classList.add("prep");
      });
      scope.listen(crank, "pointerleave", () => mach.classList.remove("prep"));
    }
    if (typeof IntersectionObserver === "function") {
      const io = new IntersectionObserver((list) => {
        for (const entry of list) {
          inView = entry.isIntersecting;
          chapter.classList.toggle("away", !inView);
          syncChurn();
        }
      });
      io.observe(chapter);
      scope.observe(io);
    }
    let shown = -1, busy = false, queued = false, token = 0;
    const live1 = /* @__PURE__ */ new Set();
    const anim = (el, frames, options) => {
      const a = el.animate(frames, options);
      live1.add(a);
      const done = () => live1.delete(a);
      a.addEventListener("finish", done);
      a.addEventListener("cancel", done);
      return a;
    };
    const nf = new Intl.NumberFormat(lang);
    function setNote(k, instant) {
      const s = surprises[k];
      if (!s) return;
      for (const other of surprises) if (other !== s && other.p.parentNode === ntext) stash.append(other.p);
      ntext.append(s.p);
      if (cnt) cnt.textContent = `${nf.format(k + 1)} / ${nf.format(surprises.length)}`;
      note.classList.remove("shut");
      note.removeAttribute("aria-hidden");
      nbox?.classList.add("open");
      shown = k;
      const step = showCount && filled(config.a11y?.step) ? String(config.a11y.step).replace(/{n}/g, nf.format(k + 1)).replace(/{total}/g, nf.format(surprises.length)) : "";
      const say = [step, String(s.p.textContent).trim(), spokenText(config.a11y?.again)].filter(Boolean).join(" ");
      live.textContent = "";
      scope.later(() => {
        live.textContent = say;
      }, instant ? 30 : 60);
    }
    function closeNote() {
      note.classList.add("shut");
      note.setAttribute("aria-hidden", "true");
      nbox?.classList.remove("open");
      surprises.forEach((s, i) => (i ? stash : ntext).append(s.p));
      if (cnt) cnt.textContent = "";
      shown = -1;
      live.textContent = "";
    }
    function stopInteraction() {
      token++;
      for (const a of [...live1]) a.cancel();
      live1.clear();
      busy = false;
      queued = false;
      mach.classList.remove("prep");
    }
    const lowestBead = () => {
      let bestB = null, y = -Infinity;
      for (const b of beadEls) {
        const r = b.bi.getBoundingClientRect();
        const cy = r.top + r.height / 2;
        if (cy > y) {
          y = cy;
          bestB = b;
        }
      }
      return bestB;
    };
    async function press() {
      if (busy) {
        queued = true;
        return;
      }
      const next = surprises.length ? (shown + 1) % surprises.length : -1;
      if (still) {
        if (next >= 0) setNote(next, true);
        return;
      }
      busy = true;
      const my = ++token, ok = () => my === token && scope.alive !== false;
      try {
        if (shown >= 0) {
          await anim(note, [{ transform: "rotate(-3deg)" }, { transform: "translate(70px,-64px) rotate(8deg) scale(.45)" }], { duration: 240, easing: "cubic-bezier(.5,0,.8,.4)", fill: "forwards" }).finished;
          if (!ok()) return;
          for (const a of [...live1]) if (a.effect?.target === note) a.cancel();
          note.classList.add("shut");
          note.setAttribute("aria-hidden", "true");
          nbox?.classList.remove("open");
        }
        anim(crankG, [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: 520, easing: "cubic-bezier(.5,0,.3,1.3)" });
        anim(msh, [{ transform: "none" }, { transform: "rotate(-2deg)", offset: 0.35 }, { transform: "rotate(1.5deg)", offset: 0.7 }, { transform: "none" }], { duration: 420, easing: "ease-in-out" });
        await anim(roll, [{ transform: "translate(180px,465px) scale(0)" }, { transform: "translate(180px,465px) scale(0)" }], { duration: 280 }).finished;
        if (!ok()) return;
        const b = lowestBead();
        if (b) {
          const r = b.bi.getBoundingClientRect(), sr = svg.getBoundingClientRect(), cy = (r.top + r.height / 2 - sr.top) / (sr.height / 520);
          const down = Math.max(40, 340 - cy);
          anim(b.bo, [
            { transform: "none" },
            { transform: `translateY(${down.toFixed(0)}px)`, offset: 0.4 },
            { transform: "translateY(-340px)", offset: 0.41 },
            { transform: "translateY(-340px)", offset: 0.55 },
            { transform: "translateY(6px)", offset: 0.88 },
            { transform: "none" }
          ], { duration: 780, easing: "ease-in" });
          rollBead.setAttribute("class", `rb f${b.i % 4 + 1}`);
        }
        await anim(roll, [
          { transform: "translate(180px,465px) rotate(0deg) scale(.3)" },
          { transform: "translate(192px,465px) rotate(-58deg) scale(1)", offset: 0.22 },
          { transform: "translate(236px,465px) rotate(-270deg) scale(1)" }
        ], { duration: 360, easing: "ease-out", fill: "forwards" }).finished;
        if (!ok()) return;
        await anim(roll, [
          { transform: "translate(236px,465px) rotate(-270deg)" },
          { transform: "translate(236px,443px) rotate(-270deg)", offset: 0.3, easing: "ease-in" },
          { transform: "translate(236px,465px) rotate(-270deg)", offset: 0.55, easing: "ease-out" },
          { transform: "translate(236px,457px) rotate(-270deg)", offset: 0.77, easing: "ease-in" },
          { transform: "translate(236px,465px) rotate(-270deg)" }
        ], { duration: 480, easing: "ease-out", fill: "forwards" }).finished;
        if (!ok()) return;
        anim(roll, [
          { transform: "translate(236px,465px) rotate(-270deg) scale(1)" },
          { transform: "translate(236px,465px) rotate(-270deg) scale(1.25)", offset: 0.4 },
          { transform: "translate(236px,465px) rotate(-270deg) scale(0)" }
        ], { duration: 180, easing: "ease-in", fill: "forwards" });
        confetti.forEach((c, k) => {
          const angle = k / confetti.length * Math.PI * 2 + 0.35, dist = (30 + k * 13 % 31) * Math.max(0.8, S);
          const dx = Math.cos(angle) * dist, dy = Math.sin(angle) * dist;
          anim(c, [
            { transform: "translate(0,0) scale(1)" },
            { transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(1)`, offset: 0.45, easing: "ease-in" },
            { transform: `translate(${dx.toFixed(1)}px,${(dy + 40).toFixed(1)}px) scale(0)` }
          ], { duration: 600, easing: "ease-out", delay: 60 });
        });
        if (next >= 0) {
          setNote(next, false);
          await anim(note, [{ transform: "scale(.2) rotate(-12deg)" }, { transform: "rotate(-3deg)" }], { duration: 380, easing: "cubic-bezier(.3,1.4,.5,1)", delay: 40 }).finished;
        } else await new Promise((done) => scope.later(done, 420));
        if (!ok()) return;
        for (const a of [...live1]) if (a.effect?.target === roll) a.cancel();
      } catch {
      } finally {
        if (my === token) {
          busy = false;
          if (queued) {
            queued = false;
            scope.later(press, 0);
          }
        }
      }
    }
    scope.listen(crank, "click", () => press());
    const running = /* @__PURE__ */ new Set();
    const play = (el, frames, ms, delay, easing) => {
      const a = el.animate(frames, { duration: ms, delay: Math.max(0, delay), easing, fill: "backwards" });
      running.add(a);
      const done = () => running.delete(a);
      a.addEventListener("finish", done);
      a.addEventListener("cancel", done);
      return a;
    };
    const finishAll = () => {
      for (const a of [...running]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      running.clear();
    };
    scope.add(() => {
      for (const a of [...running]) a.cancel();
      running.clear();
      stopInteraction();
    });
    const RISE = [{ transform: "translateY(12px)" }, { transform: "none" }];
    function playLeft() {
      if (eye) play(eye, RISE, 320, 0, OUT);
      const order = [...words.filter((w) => !w.classList.contains("hasem")), ...words.filter((w) => w.classList.contains("hasem"))];
      order.forEach((w, i) => play(w, [{ transform: "translateY(.4em) rotate(4deg)" }, { transform: "none" }], 420, 120 + i * 60, POP));
      const lastAt = 120 + Math.max(0, order.length - 1) * 60;
      for (const path of ht.querySelectorAll(".wave path")) play(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 500, lastAt + 420, "cubic-bezier(.4,0,.2,1)");
      const after = lastAt + 200;
      [lede, email].filter(Boolean).forEach((el, i) => play(el, RISE, 300, after + i * 80, OUT));
      stks.forEach(({ li, tilt, tin }, i) => play(li, [{ transform: `scale(1.3) rotate(${tin}deg)` }, { transform: `rotate(${tilt}deg)` }], 260, after + 160 + i * 90, "cubic-bezier(.2,.9,.3,1.1)"));
    }
    function playMachine() {
      play(mach, [{ transform: "translateY(40px)" }, { transform: "none" }], 500, 0, "cubic-bezier(.2,.8,.2,1)");
      play(rim, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 600, 80, "cubic-bezier(.45,0,.2,1)");
      entered = false;
      syncChurn();
      beadEls.forEach((b, i) => {
        const a = play(b.bo, [{ transform: "translateY(-340px)" }, { transform: "translateY(0)", offset: 0.72, easing: "ease-out" }, { transform: "translateY(-12px)", offset: 0.86, easing: "ease-in" }, { transform: "none" }], 380, 300 + i * 50, "ease-in");
        a.addEventListener("finish", () => {
          if (b.anim && inView) b.anim.play();
        });
      });
      scope.later(() => {
        entered = true;
        syncChurn();
      }, 300 + beadEls.length * 50 + 380);
    }
    function playLinks() {
      play(base, [{ transform: "scaleX(0)" }, { transform: "none" }], 300, 0, "cubic-bezier(.65,0,.35,1)");
      const rowTop = (li) => li.offsetTop;
      const order = [...chipLis].sort((a, b) => rowTop(b.li) - rowTop(a.li) || chipLis.indexOf(a) - chipLis.indexOf(b));
      chipLis.forEach(({ li, tin }, j) => play(li, [
        { transform: `translateY(${-drop}px) rotate(${tin}deg)` },
        { transform: `translateY(0) rotate(${tin * 0.3}deg)`, offset: 0.5, easing: "ease-out" },
        { transform: "translateY(-14px) rotate(-2deg)", offset: 0.66, easing: "ease-in" },
        { transform: "translateY(0) rotate(1deg)", offset: 0.8, easing: "ease-out" },
        { transform: "translateY(-5px)", offset: 0.9, easing: "ease-in" },
        { transform: "none" }
      ], 520, 200 + order.indexOf(chipLis[j]) * 110, "ease-in"));
    }
    const entries = [
      { key: "left", el: narrow ? lt : left, cls: "pend-l", play: playLeft, at: (r, vh) => vh - r.top >= 0.25 * Math.min(r.height, vh) },
      { key: "mach", el: mach, cls: "pend-m", play: playMachine, at: (r, vh) => r.top < vh - 40 },
      ...lk ? [{ key: "links", el: lk, cls: "pend-k", play: playLinks, at: (r, vh) => r.top + r.height * 0.5 < vh }] : []
    ];
    for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
    const blinkOn = () => {
      if (!still && entries[0].state === "done") chapter.classList.add("blink");
    };
    function begin(entry, instant) {
      entry.state = "done";
      memo.add(entry.key);
      chapter.classList.remove(entry.cls);
      if (!instant && !still) entry.play();
      if (entry.key === "left") scope.later(blinkOn, instant || still ? 0 : 1600);
      if (entry.key === "mach" && (instant || still)) {
        entered = true;
        syncChurn();
      }
    }
    function prime() {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state === "done") continue;
        if (still) {
          entry.state = "done";
          memo.add(entry.key);
          continue;
        }
        const r = entry.el.getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          chapter.classList.add(entry.cls);
          if (entry.key === "mach") {
            entered = false;
            syncChurn();
          }
        } else {
          entry.state = "done";
          memo.add(entry.key);
        }
      }
      blinkOn();
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.bottom <= 0) begin(entry, true);
        else if (entry.at(r, vh)) begin(entry, instant);
      }
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") begin(entry, true);
      finishAll();
      entered = true;
      syncChurn();
      blinkOn();
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > 0.3 * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (!still) {
        if (jump) {
          triggers(true);
          finishAll();
          entered = true;
          syncChurn();
        } else triggers(false);
      }
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        if (!still) {
          triggers(true);
          finishAll();
          entered = true;
          syncChurn();
        }
      }
      scope.later(poll, 150);
    };
    scope.later(poll, 150);
    const relayout = () => {
      const y = window.scrollY;
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
    };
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
        if (chapter.clientWidth === lastW) return;
        lastW = chapter.clientWidth;
        if (narrowNow() !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        relayout();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive !== false) relayout();
    });
    lastW = chapter.clientWidth;
    layout();
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "hello") y = docTop(helloBlock) - 0.14 * vh;
      else if (key === "links" && lk) y = docTop(lk) + lk.offsetHeight - 0.8 * vh;
      else y = docTop(mach) + mach.offsetHeight / 2 - 0.5 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.round(Math.min(maxScroll(), y));
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      if (act === "links" && !lk) return null;
      settleAll();
      stopInteraction();
      closeNote();
      for (const a of churn) a.playbackRate = rate = rateTo = 1;
      if (key === "surprise-1" && surprises.length) setNote(0, true);
      const y = posFor(key);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      let y;
      const sm = /^surprises\.(\d+)\./.exec(key);
      if (sm) {
        y = locate("machine");
        const k = surprises.findIndex((s) => s.k === Number(sm[1]));
        if (k >= 0) setNote(k, true);
      } else if (/^(links|stickers)\.|^email/.test(key)) y = locate("hello");
      else if (/^(machine\.|crankHint|a11y\.)/.test(key)) y = locate("machine");
      else {
        y = Math.round(Math.min(maxScroll(), Math.max(0, docTop(chapter))));
        settleAll();
        stopInteraction();
        closeNote();
      }
      if (y !== null && y !== void 0) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
      }
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/gumball-crank-hello-close/src/index.js
  var defaults = {
    "eyebrow": "Say hello",
    "heading": "Hi there. Want to make something *together*?",
    "lede": "I'm always up for a good brief, a weird side project or just a chat about type.",
    "email": "hello@pinwheel-studio.example",
    "emailLink": "mailto:hello@pinwheel-studio.example",
    "stickers": [
      {
        "text": "Open to new projects"
      },
      {
        "text": "Illustration & UI"
      },
      {
        "text": "Based wherever the Wi-Fi is"
      }
    ],
    "links": [
      {
        "text": "Instagram",
        "link": "#"
      },
      {
        "text": "Dribbble",
        "link": "#"
      },
      {
        "text": "LinkedIn",
        "link": "#"
      }
    ],
    "machine": {
      "tag": "1 hello = 1 gumball"
    },
    "crankHint": "turn me!",
    "surprises": [
      {
        "text": "Fun fact: I sketch every logo on paper first."
      },
      {
        "text": "Current obsession: drawing tiny chairs."
      },
      {
        "text": "You found the last one. Go on, write to me!"
      }
    ],
    "a11y": {
      "crank": "Turn the crank for a surprise",
      "step": "Surprise {n} of {total}",
      "again": "Turn again for the next one"
    },
    "style": {
      "ground": "#fff3e4",
      "ink": "#2d2a6e",
      "accent": "#e8533a",
      "body": "#f7a5b8",
      "chip1": "#ffd75e",
      "chip2": "#9ee6c9",
      "chip3": "#bfd9ff",
      "bead1": "#e8533a",
      "bead2": "#4fc9a0",
      "bead3": "#ffc93c",
      "bead4": "#6faef5",
      "text": "#3b3870",
      "muted": "#6e6a92",
      "glass": "#eef6ff",
      "highlight": "#ffffff",
      "paper": "#fffdf6",
      "focus": "#2d2a6e",
      "base": "#fff3e4",
      "themeAccent": "#e8533a"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "mirror": false,
      "radius": 20,
      "beads": 16,
      "showNumber": false
    },
    "font": {
      "display": "",
      "body": "",
      "mono": "",
      "hand": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-gumball-crank-hello-close",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 28 }, { "path": "heading", "maxLength": 72, "required": true }, { "path": "lede", "maxLength": 140 }, { "path": "email", "maxLength": 48 }, { "path": "stickers.0.text", "maxLength": 28 }, { "path": "stickers.1.text", "maxLength": 28 }, { "path": "stickers.2.text", "maxLength": 28 }, { "path": "links.0.text", "maxLength": 20 }, { "path": "links.1.text", "maxLength": 20 }, { "path": "links.2.text", "maxLength": 20 }, { "path": "machine.tag", "maxLength": 24 }, { "path": "crankHint", "maxLength": 20 }, { "path": "surprises.0.text", "maxLength": 90 }, { "path": "surprises.1.text", "maxLength": 90 }, { "path": "surprises.2.text", "maxLength": 90 }, { "path": "a11y.crank", "maxLength": 48 }, { "path": "a11y.step", "maxLength": 40 }, { "path": "a11y.again", "maxLength": 40 }],
    links: [{ "path": "emailLink", "maxLength": 300 }, { "path": "links.0.link", "maxLength": 300 }, { "path": "links.1.link", "maxLength": 300 }, { "path": "links.2.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }, { "path": "motion.beads", "type": "range", "min": 10, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
