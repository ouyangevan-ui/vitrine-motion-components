/*! sun-track-day-agenda · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SunTrackDayAgenda = (() => {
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

  // components/sun-track-day-agenda/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/sun-track-day-agenda/src/runtime/scope.js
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

  // components/sun-track-day-agenda/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/sun-track-day-agenda/src/runtime/media.js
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

  // components/sun-track-day-agenda/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/sun-track-day-agenda/src/runtime/form.js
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

  // components/sun-track-day-agenda/src/runtime/element.js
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
        for (const [name, [low2, high]] of Object.entries(ranges)) {
          if (typeof config.motion[name] === "number") config.motion[name] = Math.min(high, Math.max(low2, config.motion[name]));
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

  // components/sun-track-day-agenda/src/runtime/ease.js
  var clamp = (value, low2 = 0, high = 1) => Math.min(high, Math.max(low2, value));

  // components/sun-track-day-agenda/src/effect.js
  var DAYS = 4;
  var TYPES = 4;
  var ROOMS = 4;
  var MAX_SLOTS = 40;
  var SPANS = [["head", 0, 0.49], ["agenda", 0.49, 1.65], ["foot", 1.65, 1.85]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { day1: ["agenda", 0.1], dusk: ["agenda", 0.55], day2: ["agenda", 0.15], details: ["agenda", 0.25] };
  var READ = 0.45;
  var LEAD = 0.3;
  var FOLLOW = 0.18;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var SETTLE = 120;
  var EASE = "cubic-bezier(.2,.8,.2,1)";
  var SHOW_AT = { head: 0.2, agenda: 0.12, foot: 0.2 };
  var DEF = {
    paper: "#fbf6ec",
    card: "#fffdf8",
    ink: "#231d19",
    muted: "#625a52",
    line: "#e3d9c9",
    rest: "#f2e9da",
    tone1: "#f5b9c4",
    tone2: "#a7d8cb",
    onTone: "#231d19",
    room1: "#d4552d",
    room2: "#3c78a8",
    room3: "#6b9a3a",
    room4: "#c7901c",
    dawn: "#f8c8b6",
    day: "#bcdcf2",
    dusk: "#f1a65f",
    night: "#2c305e",
    sun: "#ffcd3c",
    moon: "#f5edd3",
    accent: "#b5401d",
    onAccent: "#ffffff",
    base: "#f7f4ee",
    text: "#1f1c1a",
    subtle: "#5f5953",
    rule: "#ddd6cb",
    highlight: "#b5401d",
    surface: "#fffdf9"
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
  var SKY = { dawn: [248, 200, 182], day: [188, 220, 242], dusk: [241, 166, 95], night: [44, 48, 94] };
  var fixedSky = (pg) => {
    const dark = luminance(pg) < 0.2;
    return { dawn: mixRgb(SKY.dawn, pg, 0.85), dayc: mixRgb(SKY.day, pg, 0.85), dusk: mixRgb(SKY.dusk, pg, 0.9), night: dark ? mixRgb(SKY.night, pg, 0.8) : SKY.night };
  };
  var distinct = (list, gap = 28) => {
    let close = 0;
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) if (dist(list[i], list[j]) < gap) close++;
    return close;
  };
  var roomsFrom = (seed, pg) => [seed, hueTurn(seed, 90), hueTurn(seed, 180), hueTurn(seed, -90)].map((c) => lift(c, pg, 3));
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, cd, rs, t1, t2, ot0, rooms, sky, sun, moon, acc, oa0;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const light = luminance(pg) > 0.4;
      acc = get("highlight");
      mu = mixRgb(tx, pg, 0.58);
      ln = mixRgb(tx, pg, 0.14);
      cd = light ? mixRgb(WHITE, pg, 0.6) : mixRgb(WHITE, pg, 0.06);
      rs = mixRgb(tx, pg, 0.06);
      t1 = mixRgb(acc, pg, 0.45);
      t2 = mixRgb(hueTurn(acc, 150), pg, 0.45);
      ot0 = null;
      rooms = roomsFrom(acc, pg);
      sky = fixedSky(pg);
      sun = rgbOf("#ffcd3c");
      moon = mixRgb(WHITE, pg, 0.7);
      oa0 = best(acc, [tx, pg]);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      mu = get("muted");
      ln = get("line");
      cd = get("card");
      rs = get("rest");
      t1 = get("tone1");
      t2 = get("tone2");
      ot0 = get("onTone");
      rooms = [1, 2, 3, 4].map((n) => get(`room${n}`));
      sky = { dawn: get("dawn"), dayc: get("day"), dusk: get("dusk"), night: get("night") };
      sun = get("sun");
      moon = get("moon");
      acc = get("accent");
      oa0 = get("onAccent");
      if (distinct([sky.dawn, sky.dayc, sky.dusk, sky.night]) >= 2) sky = fixedSky(pg);
      if (distinct(rooms) >= 2) rooms = roomsFrom(contrast(rooms[0], pg) >= 1.6 ? rooms[0] : lift(rooms[0], pg, 3), pg);
      if (dist(t1, t2) < 28) t2 = hueTurn(t1, 150);
      if (dist(sun, sky.night) < 40) sun = rgbOf("#ffcd3c");
      if (luminance(pg) < 0.18) {
        cd = mixRgb(WHITE, pg, 0.06);
        rs = mixRgb(tx, pg, 0.06);
        if (contrast(ln, pg) < 1.15) ln = mixRgb(tx, pg, 0.16);
      }
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.14);
      if (contrast(acc, pg) < 1.6) acc = lift(acc, pg, 3);
    }
    cd = room(cd, tx, 7);
    rs = room(rs, tx, 7);
    mu = liftAll(mu, [pg, cd, rs], 4.5);
    const ot = ot0 ? best(t1, [ot0, tx, pg]) : best(t1, [tx, pg]);
    t1 = room(t1, ot, 4.5);
    t2 = room(t2, ot, 4.5);
    const oa = best(acc, [oa0, tx, pg, WHITE]);
    const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
    const at = lift(ac, pg, 4.5);
    rooms = rooms.map((c) => contrast(c, pg) >= 1.4 ? c : lift(c, pg, 2));
    const hb = mixRgb(tx, ac, 0.14);
    const hf = lift(best(hb, [oa, pg, tx]), hb, 4.5);
    const out = { pg, tx, mu, ln, cd, rs, t1, t2, ot, ac, oa, at, hb, hf, sun, moon, dawn: sky.dawn, dayc: sky.dayc, dusk: sky.dusk, night: sky.night };
    rooms.forEach((c, i) => {
      out[`r${i + 1}`] = c;
    });
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(120px * var(--k-d)) max(32px,5cqi);
  border:0 solid var(--paper);border-left-color:var(--card);border-right-color:var(--ink);border-bottom-color:var(--muted);outline:0 solid var(--line);caret-color:var(--rest)}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--tone1);border-left-color:var(--tone2);border-right-color:var(--on-tone);border-bottom-color:var(--room1);outline:0 solid var(--room2);caret-color:var(--room3)}
.head{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end;padding-bottom:calc(40px * var(--k-d));border-bottom:1px solid var(--k-ln);
  border-left:0 solid var(--room4);border-right:0 solid var(--dawn);border-top:0 solid var(--day);outline:0 solid var(--dusk);caret-color:var(--night)}
.hl{grid-column:1/8;min-inline-size:0}
.head.solo .hl{grid-column:1/-1}
.eb{margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.heading{margin:0;font:400 56px/1.05 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:20px 0 0;max-inline-size:560px;font:400 19px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.tabs{grid-column:8/13;display:flex;justify-content:flex-end;align-items:stretch;gap:12px;min-inline-size:0;
  border:0 solid var(--sun);border-left-color:var(--moon);border-right-color:var(--accent);border-bottom-color:var(--on-accent);outline:0 solid var(--base);caret-color:var(--text)}
.tab{position:relative;display:flex;flex-direction:column;flex:0 1 150px;min-inline-size:0;min-block-size:132px;padding:0;margin:0;border:1px solid var(--k-ln);border-radius:var(--k-r);
  background:var(--k-cd);color:var(--k-tx);font:inherit;text-align:left;cursor:pointer;overflow:hidden;transition:border-color .2s,box-shadow .2s,transform 90ms}
.tab[aria-selected="true"],.tab[aria-current="true"]{border-color:var(--k-tx);box-shadow:inset 0 0 0 .5px var(--k-tx)}
.tab:active{transform:scale(.97)}
.chapter .tab:focus-visible{outline:2px solid var(--k-tx);outline-offset:2px}
.sky{position:relative;flex:none;block-size:64px;overflow:hidden;background-image:linear-gradient(var(--k-night),var(--k-dusk))}
.skyd{position:absolute;inset:0;background-image:linear-gradient(var(--k-dayc),var(--k-dawn));clip-path:inset(0 0 100% 0);transition:clip-path 300ms ease-in}
.tab[aria-selected="true"] .skyd,.tab[aria-current="true"] .skyd{clip-path:inset(0);transition:clip-path 420ms ${EASE} 120ms}
.tsun{position:absolute;left:50%;bottom:-11px;inline-size:22px;block-size:22px;margin-left:-11px;border-radius:50%;background:var(--k-sun);transition:transform 300ms ease-in}
.tab[aria-selected="true"] .tsun,.tab[aria-current="true"] .tsun{transform:translateY(-21px);transition:transform 420ms ${EASE} 120ms}
.hz{position:absolute;left:0;right:0;bottom:0;block-size:1.5px;background:var(--k-tx);transform-origin:50% 50%}
.tb{display:flex;flex-direction:column;gap:4px;padding:10px 12px 12px;min-inline-size:0}
.tn{font:500 12px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere;transition:color .2s}
.tab[aria-selected="true"] .tn,.tab[aria-current="true"] .tn{color:var(--k-tx)}
.td{font:400 19px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.tn.solo{font:400 19px/1.2 ${DISPLAY};letter-spacing:0;text-transform:none;color:var(--k-tx)}
.tspan{font:500 11.5px/1.3 ${MONO};color:var(--k-mu)}
.legend{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin-top:28px;font:500 12px/1.3 ${MONO};color:var(--k-mu)}
.lgi{display:inline-flex;align-items:center;gap:8px;min-inline-size:0}
.lgi>span{overflow-wrap:anywhere}
.lgsep{inline-size:1px;block-size:14px;background:var(--k-ln)}
.lgn{color:var(--k-tx)}
.tag{display:inline-flex;align-items:center;min-block-size:22px;max-inline-size:100%;padding:3px 8px;border-radius:var(--k-rad4);font:500 11px/1.2 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-ot);overflow-wrap:anywhere}
.tg0{background:var(--k-t1)}
.tg1{background:var(--k-t2)}
.dot{flex:none;display:inline-block;inline-size:8px;block-size:8px;border-radius:50%;background:var(--rc,var(--k-r1));transition:transform .2s}
.rm0{--rc:var(--k-r1)}.rm1{--rc:var(--k-r2)}.rm2{--rc:var(--k-r3)}.rm3{--rc:var(--k-r4)}
.ico{flex:none;inline-size:18px;block-size:18px;overflow:visible}
.ico path,.ico circle,.ico ellipse{fill:none;stroke:var(--k-tx);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.ico .steam{stroke-dasharray:10;stroke-dashoffset:0}
/* agenda */
.agenda{position:relative;margin-top:calc(36px * var(--k-d));border:0 solid var(--subtle);border-left-color:var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.lists{position:relative}
.dp{display:grid;grid-template-rows:1fr;transition:grid-template-rows 380ms ${EASE}}
.dp.off{grid-template-rows:0fr}
.dpi{min-block-size:0}
.dp.off>.dpi,.dp.move>.dpi{overflow:hidden}
.dp.off .dpi [data-field]{clip-path:inset(0 0 100% 0)}
.dh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 24px;padding:8px 0 16px;border-bottom:1px solid var(--k-ln);margin:0 0 4px}
.chapter .dh:focus{outline:none}
.dhn{margin:0;font:400 32px/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;min-inline-size:0}
.dhs{font:500 13px/1.3 ${MONO};color:var(--k-mu)}
.rows{position:relative;margin:0;padding:0;list-style:none;--tw:134px;--rw:52px;--rail:16px;--sz:30px;--te:4px;--t0:calc(22px * var(--k-d) + 18px)}
.narrow .rows{--tw:0px;--rw:30px;--rail:12px;--sz:22px;--te:2px;--t0:calc(22px * var(--k-d) + 11px)}
.rows:has(> li.lt:first-of-type){--t0:calc(12px * var(--k-d) + 22px)}
.railbox{position:absolute;left:calc(var(--tw) + var(--rw) / 2 - var(--rail) / 2);inline-size:var(--rail);top:max(0px, calc(var(--t0) - 30px));bottom:0;border-radius:999px;box-shadow:0 0 0 1px var(--k-ln);pointer-events:none}
.railc{position:absolute;inset:0;border-radius:999px;overflow:hidden;box-shadow:inset -2px 0 0 color-mix(in srgb, var(--k-tx) 10%, transparent);
  background-image:linear-gradient(to right, transparent 3px, color-mix(in srgb, var(--k-pg) 45%, transparent) 3px 6px, transparent 6px),var(--grad,linear-gradient(var(--k-dawn),var(--k-night)))}
.veil{position:absolute;inset:0;background:var(--k-night);clip-path:inset(0 0 100% 0)}
.moonm{position:absolute;left:50%;bottom:3px;inline-size:10px;block-size:10px;margin-left:-5px}
.moonm path{fill:var(--k-moon)}
.sun{position:absolute;left:calc(var(--tw) + var(--rw) / 2 - var(--sz) / 2);top:calc(var(--t0) - var(--sz) / 2);inline-size:var(--sz);block-size:var(--sz);z-index:3;pointer-events:none;will-change:transform}
.glow{position:absolute;inset:-14px;border-radius:50%;background-image:radial-gradient(var(--k-sun) 18%,transparent 70%)}
.narrow .glow{inset:-11px}
.orb{position:absolute;inset:0;border-radius:50%;overflow:hidden}
.disc{position:absolute;inset:0;border-radius:50%;background-color:var(--sc,var(--k-sun));transition:background-color .3s}
.dk{position:absolute;inset:0;border-radius:50%;background-color:var(--k-dusk);opacity:0}
.bite{position:absolute;inset:0;border-radius:50%;background-color:var(--k-night);transform:translate(8px,-8px) scale(0);transition:transform .3s}
.narrow .bite{transform:translate(6px,-6px) scale(0)}
.sun.moon .disc{background-color:var(--k-moon)}
.sun.moon .dk{visibility:hidden}
.sun.moon .bite{transform:translate(8px,-8px) scale(1)}
.narrow .sun.moon .bite{transform:translate(6px,-6px) scale(1)}
.sun.moon .glow{opacity:.4}
.sh,.shf{position:absolute;left:0;top:0;inline-size:1px;block-size:1.5px;background:var(--k-ac);transform-origin:0 50%;transform:scaleX(0);pointer-events:none;z-index:2}
.row{position:relative;display:grid;grid-template-columns:var(--tw) var(--rw) minmax(0,1fr);padding:calc(22px * var(--k-d)) 0;--ty:calc(22px * var(--k-d) + 17px)}
.row+.row::before{content:"";position:absolute;top:0;left:calc(var(--tw) + var(--rw));right:0;block-size:1px;background:var(--k-ln)}
.row.lt{padding:calc(12px * var(--k-d)) 0;--ty:calc(12px * var(--k-d) + 21px)}
.lt .tm{padding-top:9px}
.tick{position:absolute;left:calc(var(--tw) + var(--rw) / 2 - var(--rail) / 2 - var(--te));top:var(--ty);inline-size:calc(var(--rail) + 2 * var(--te));block-size:2px;
  background:linear-gradient(to right, color-mix(in srgb, var(--k-mu) 60%, transparent) var(--te), var(--k-pg) var(--te) calc(100% - var(--te)), color-mix(in srgb, var(--k-mu) 60%, transparent) calc(100% - var(--te)));transform-origin:0 50%;z-index:1;transition:background-color .15s,transform .28s ${EASE}}
.row.past .tick{background:var(--k-sun)}
.row.open .tick{transform:scaleX(1.4167)}
.tm{grid-column:1;display:flex;flex-direction:column;align-items:flex-end;min-inline-size:0;padding-right:16px;text-align:right}
.st{font:400 28px/1.2 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-tx);overflow-wrap:anywhere;transition:color .15s}
.row.cur .st,.row.cur .tml{color:var(--k-at)}
.q{color:var(--k-mu)}
.stw{display:flex;flex-direction:column;align-items:flex-end}
.en::before{content:"– "}
.en{margin-top:2px;font:500 13px/1.3 ${MONO};color:var(--k-mu);overflow-wrap:anywhere}
.code{margin-top:6px;font:500 10px/1.3 ${MONO};letter-spacing:.06em;color:var(--k-mu);overflow-wrap:anywhere}
.lt .tm{flex-direction:column}
.lt .st{font:400 19px/1.3 ${DISPLAY};color:var(--k-mu)}
.lt .en{margin-top:0;font:400 19px/1.3 ${DISPLAY};color:var(--k-mu)}
.lt .tline{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0 .3em}
.ct{grid-column:3;position:relative;min-inline-size:0;padding-left:28px}
.hb{position:absolute;left:0;top:0;bottom:0;inline-size:2px;background:var(--k-tx);transform:scaleY(0);transition:transform 220ms ${EASE};pointer-events:none}
.row:focus-within .hb{transform:none}
.row:focus-within .dot{transform:scale(1.25)}
@media (hover:hover) and (pointer:fine){.hv .row:hover .hb{transform:none}.hv .row:hover .dot{transform:scale(1.25)}}
.ctop{display:flex;justify-content:space-between;align-items:flex-start;gap:8px 16px;min-inline-size:0}
.ctop.bare{justify-content:flex-end}
.ti{margin:10px 0 0;font:400 26px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.ctop.none+.ti{margin-top:0}
.who{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin:8px 0 0;font:400 16px/1.45 ${BODY};color:var(--k-mu);min-inline-size:0}
.who>span{overflow-wrap:anywhere;min-inline-size:0}
.rmw{display:inline-flex;align-items:center;gap:8px;min-inline-size:0}
.rmn{color:var(--k-tx);overflow-wrap:anywhere}
.det{flex:none;display:inline-flex;align-items:center;gap:6px;margin:-1px 0;padding:3px 0;min-block-size:24px;border:0;background:none;color:var(--k-tx);font:500 12px/1.5 ${MONO};cursor:pointer;white-space:nowrap}
.det .dl{text-decoration:underline;text-decoration-color:var(--k-ac);text-decoration-thickness:1px;text-underline-offset:4px}
.pl{display:inline-block;inline-size:10px;block-size:10px;transition:transform .2s ${EASE}}
.pl path{stroke:currentColor;stroke-width:1.5;fill:none;stroke-linecap:round}
.open>.ct .det .pl,.open .det .pl{transform:rotate(45deg)}
.dw{display:grid;grid-template-rows:0fr;transition:grid-template-rows 280ms ${EASE}}
.dwi{min-block-size:0;overflow:hidden}
.dt{margin:0;padding-top:12px;max-inline-size:620px;font:400 16.5px/1.6 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;clip-path:inset(0 0 100% 0);transition:clip-path 280ms ${EASE}}
.open .dw{grid-template-rows:1fr}
.open .dt{clip-path:inset(0)}
.band{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:10px 16px;border-radius:var(--k-rad6);background:var(--k-rs);min-inline-size:0}
.bt{font:500 17px/1.35 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;min-inline-size:0}
.band .rmw{font:400 15px/1.4 ${BODY};color:var(--k-mu)}
.band .bw{font:400 15px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;min-inline-size:0}
.band .det{margin-left:auto}
.nx{display:flex;justify-content:flex-end;margin-top:24px}
.nxb{display:inline-flex;flex-wrap:wrap;justify-content:flex-end;gap:0 .35em;max-inline-size:100%;margin:0;padding:4px 0;border:0;background:none;color:var(--k-tx);font:500 13px/1.5 ${MONO};cursor:pointer;
  text-decoration:underline;text-decoration-color:var(--k-ac);text-underline-offset:4px;text-align:right}
.nxb>span{overflow-wrap:anywhere}

.cols{--n:2}
.cols .chd .dh{border:0;padding:0;margin:0}
.cols .dhn{font-size:24px}
.cols .chd{display:grid;--tw:134px;--rw:52px;grid-template-columns:var(--tw) var(--rw) repeat(var(--n),minmax(0,1fr));column-gap:0;padding:8px 0 16px;border-bottom:1px solid var(--k-ln);margin-bottom:4px}
.cols .chd>div{min-inline-size:0;padding-left:28px}
.cols .chd .ch1{grid-column:3}
.cols .row{grid-template-columns:var(--tw) var(--rw) repeat(var(--n),minmax(0,1fr))}
.cell{position:relative;min-inline-size:0;padding-left:28px;padding-right:12px}
.cell.span{grid-column:3/-1}
.cell .ctm{font:500 13px/1.3 ${MONO};color:var(--k-mu);margin-bottom:6px;overflow-wrap:anywhere}
.mg{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%)}
.mg [data-field]{clip-path:inset(0 0 100% 0)}

.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:calc(72px * var(--k-d))}
.foot.bare{min-block-size:2px}
.fnote{flex:0 1 560px;min-inline-size:0;margin:0;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.cta,.cta2{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:52px;max-inline-size:100%;padding:8px 24px;border-radius:var(--k-r);
  font:600 16px/1.2 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s,transform 90ms}
.cta{background:var(--k-ac);color:var(--k-oa)}
.cta2{border:1.5px solid var(--k-tx);color:var(--k-tx)}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
@media (hover:hover){.cta:hover{background:var(--k-hb);color:var(--k-hf)}.cta:hover svg{transform:translateX(4px)}.cta2:hover{background:var(--k-tx);color:var(--k-pg)}}
.cta:active,.cta2:active,.det:active,.nxb:active{transform:scale(.97)}

.narrow .head{display:block}
.narrow .heading{font-size:36px;line-height:1.08}
.narrow .intro{font-size:16px}
.narrow .tabs{justify-content:flex-start;margin-top:24px;overflow-x:auto;padding:2px;scrollbar-width:none}
.narrow .tab{flex:0 0 128px;min-block-size:120px}
.narrow .sky{block-size:56px}
.narrow .dhn{font-size:26px}
.narrow .ct{padding-left:14px}
.narrow .row{--ty:calc(22px * var(--k-d) + 10px)}
.narrow .row.lt{--ty:calc(12px * var(--k-d) + 21px)}
.tml{font:500 14px/1.4 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-tx);overflow-wrap:anywhere;min-inline-size:0;transition:color .15s}
.narrow .ti{font-size:21px}
.narrow .who{font-size:15px}
.narrow .dtr{margin-top:8px}
.narrow .band .tml{color:var(--k-mu)}
.narrow .band .det{margin-left:0}
.narrow .code{margin-top:4px}
.narrow .foot{display:block}
.narrow .btns{display:flex;flex-direction:column;margin-top:20px}
.narrow .cta,.narrow .cta2{inline-size:100%}

@media print{.dp.off{grid-template-rows:1fr}.dp.off>.dpi,.dp.off .dpi [data-field]{clip-path:none}.dp+.dp{margin-top:48px}.dw{grid-template-rows:1fr}.dt{clip-path:none}.sh,.shf,.nx{display:none}
  .rin,.tab,.hz,.band,.lgi,.lgsep,.railc,.row .tick{transform:none!important;clip-path:none!important}.sun{transform:none!important}.glow{opacity:1!important}.dk{opacity:0!important}}

.still .dp+.dp{margin-top:calc(48px * var(--k-d))}
.still .sun,.still .tick,.still .disc,.still .pl,.still .dw,.still .dt{transition:none}

.hp .rin{transform:translateY(100%);clip-path:inset(0 0 100% 0)}
.hp .tab{transform:translateY(12px);clip-path:inset(100% 0 0 0)}
.hp .hz{transform:scaleX(0)}
.hp .tab[aria-selected="true"] .tsun{transform:none;transition:none}
.hp .lgi,.hp .lgsep{transform:translateY(100%);clip-path:inset(0 0 100% 0)}
.ap .railc{clip-path:inset(0 0 100% 0)}
.row.rp .rin{transform:translateY(100%);clip-path:inset(0 0 100% 0)}
.row.rp .tick{transform:scaleX(0)}
.row.rp .band{clip-path:inset(0 100% 0 0)}
.row.rp .steam{stroke-dashoffset:10}
.fp .rin{transform:translateY(100%);clip-path:inset(0 0 100% 0)}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PLUS = '<svg class="pl" viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M5 1v8M1 5h8"/></svg>';
  var CUP = '<svg class="ico" viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path class="steam" d="M6 5.5c-1-1.2 1-2.2 0-3.5"/><path class="steam" d="M9.5 5.5c-1-1.2 1-2.2 0-3.5"/><path d="M3 8h10v3.5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M13 9h1.2a1.8 1.8 0 0 1 0 3.6H12.6"/></svg>';
  var PLATE = '<svg class="ico" viewBox="0 0 18 18" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10" r="6"/><circle cx="10.5" cy="10" r="3.4"/><path d="M2.5 3v4.2M1.4 3v3a1.1 1.1 0 0 0 2.2 0V3M2.5 7.2V16"/></svg>';
  var MOON = '<svg class="moonm" viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M6.6 1.2A4 4 0 1 0 8.8 7.4 3.3 3.3 0 0 1 6.6 1.2z"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var trim = (value) => String(value ?? "").trim();
  var low = (value) => trim(value).toLowerCase();
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  function minutesOf(value) {
    const s = low(value);
    if (!s) return null;
    if (/^(noon|midday|12\s*noon)$/.test(s)) return 720;
    const m = /^(\d{1,2})(?:[:.h](\d{2}))?\s*(am|pm|a\.m\.?|p\.m\.?)?$/.exec(s);
    if (!m) return null;
    let h = Number(m[1]);
    const mi = m[2] ? Number(m[2]) : 0, ap = String(m[3] || "").replace(/\./g, "");
    if (ap && (h < 1 || h > 12)) return null;
    if (ap === "pm" && h < 12) h += 12;
    if (ap === "am" && h === 12) h = 0;
    if (h > 24 || mi > 59) return null;
    return h * 60 + mi;
  }
  var fmt = (m) => `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, "0")}`;
  var STOPS = [[300, "night"], [390, "dawn"], [600, "dayc"], [930, "dayc"], [1080, "dusk"], [1200, "night"]];
  function skyAt(m) {
    if (m <= STOPS[0][0]) return "var(--k-night)";
    for (let i = 1; i < STOPS.length; i++) {
      const [m1, c1] = STOPS[i], [m0, c0] = STOPS[i - 1];
      if (m <= m1) {
        const p = Math.round((m - m0) / (m1 - m0) * 100);
        if (c0 === c1 || p >= 100) return `var(--k-${c1})`;
        if (p <= 0) return `var(--k-${c0})`;
        return `color-mix(in srgb, var(--k-${c1}) ${p}%, var(--k-${c0}))`;
      }
    }
    return "var(--k-night)";
  }
  var sunAt = (m) => {
    if (m === null || m < 1080) return { moon: false, mix: 0 };
    if (m >= 1200) return { moon: true, mix: 100 };
    return { moon: false, mix: Math.round(40 + 60 * (m - 1080) / 120) };
  };
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 12, 0, 24);
    const sunOn = motion.sun !== false, roomsOn = motion.rooms !== false;
    const hostW = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = hostW < 720;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `st${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const copy2 = (tag, cls, path) => {
      const el = make(tag, cls, trim(readPath2(config, path)));
      el.dataset.fieldCopy = path;
      return hidden(el);
    };
    const days = Array.from({ length: DAYS }, (_, n) => ({ n, name: trim(config.days?.[n]?.name), date: trim(config.days?.[n]?.date) }));
    const named = days.filter((d) => d.name);
    const types = Array.from({ length: TYPES }, (_, n) => trim(config.types?.[n]?.name));
    const rooms = Array.from({ length: ROOMS }, (_, n) => trim(config.rooms?.[n]?.name));
    const dayOf = (value) => {
      const s = low(value);
      if (!s) return null;
      if (/^[1-4]$/.test(s)) return Number(s) - 1;
      for (const d of days) if (d.name && low(d.name) === s || d.date && low(d.date) === s) return d.n;
      const m = /^day\s*([1-4])$/.exec(s);
      return m ? Number(m[1]) - 1 : null;
    };
    const typeOf = (value) => {
      const s = low(value);
      if (/^[1-4]$/.test(s)) return Number(s) - 1;
      const hit = types.findIndex((t) => t && low(t) === s);
      return hit >= 0 ? hit : null;
    };
    const roomOf = (value) => {
      if (!roomsOn) return null;
      const s = low(value);
      if (!s) return null;
      let n = /^[1-4]$/.test(s) ? Number(s) - 1 : rooms.findIndex((r) => r && low(r) === s);
      return n >= 0 && rooms[n] ? n : null;
    };
    const list = (Array.isArray(config.slots) ? config.slots : []).slice(0, MAX_SLOTS);
    const slots = [];
    list.forEach((s, k) => {
      if (!s || !filled(s.title)) return;
      const t = typeOf(s.type);
      slots.push({ k, s, t, light: t !== null && t >= 2, min: minutesOf(s.start), room: roomOf(s.room), d: dayOf(s.day) });
    });
    const blocks = (named.length ? named : [{ n: 0, name: "", date: "" }]).map((d) => ({ ...d, rows: [] }));
    const blockOf = (n) => blocks.find((b) => b.n === n) || null;
    for (const r of slots) {
      const b = r.d !== null && named.length ? blockOf(r.d) : null;
      r.unk = !b && named.length > 0;
      (b || blocks[0]).rows.push(r);
    }
    for (const b of blocks) {
      const known = b.rows.filter((r) => !r.unk), unk = b.rows.filter((r) => r.unk);
      b.timed = known.length > 0 && known.every((r) => r.min !== null);
      if (b.timed) known.sort((x, y) => x.min - y.min || x.k - y.k);
      b.rows = [...known, ...unk];
      const mins = b.rows.map((r) => r.min);
      if (b.rows.length && mins.every((m) => m !== null)) {
        const ends = b.rows.map((r) => {
          const e = minutesOf(r.s.end);
          return e !== null && e > r.min ? e : r.min;
        });
        b.span = `${fmt(Math.min(...mins))} – ${fmt(Math.max(...ends))}`;
      } else b.span = "";
    }
    const colsMode = !still && !narrow && motion.view === "columns" && hostW >= 1100 && named.length >= 2 && named.length <= 3 && slots.every((r) => r.min !== null);
    const tabsUi = !colsMode && named.length >= 2;
    let cur = 0;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["nosun", !sunOn]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.style.setProperty("--k-rad4", `${(radius * 0.4).toFixed(1)}px`);
    chapter.style.setProperty("--k-rad6", `${(radius * 0.6).toFixed(1)}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const hl = make("div", "hl");
    const headIn = [];
    if (filled(config.eyebrow)) {
      const el = ctx.text("p", "eb rin", "eyebrow");
      hl.append(el);
      headIn.push(el);
    }
    const heading = ctx.text("h2", "heading rin", "heading");
    heading.id = `${id}-h`;
    hl.append(heading);
    headIn.push(heading);
    if (filled(config.intro)) {
      const el = ctx.text("p", "intro rin", "intro");
      hl.append(el);
      headIn.push(el);
    }
    head.append(hl);
    const tabs = [];
    if (tabsUi) {
      const box = make("div", "tabs");
      if (!still) {
        box.setAttribute("role", "tablist");
        box.setAttribute("aria-labelledby", `${id}-h`);
      }
      blocks.forEach((b, i) => {
        const btn = make("button", "tab");
        btn.type = "button";
        btn.id = `${id}-t${i}`;
        if (!still) {
          btn.setAttribute("role", "tab");
          btn.setAttribute("aria-controls", `${id}-p${i}`);
        }
        const sky = hidden(make("span", "sky"));
        sky.append(make("span", "skyd"), make("span", "tsun"), make("span", "hz"));
        const tb = make("span", "tb");
        const tnCls = b.date ? "tn" : "tn solo";
        tb.append(still ? copy2("span", tnCls, `days.${b.n}.name`) : ctx.text("span", tnCls, `days.${b.n}.name`));
        if (b.date) tb.append(still ? copy2("span", "td", `days.${b.n}.date`) : ctx.text("span", "td", `days.${b.n}.date`));
        if (b.span) tb.append(hidden(make("span", "tspan", b.span)));
        btn.append(sky, tb);
        box.append(btn);
        tabs.push({ btn, b });
      });
      head.append(box);
    } else head.classList.add("solo");
    const legend = make("div", "legend");
    const legendIn = [];
    types.forEach((name, n) => {
      if (!name) return;
      const it = make("span", "lgi");
      if (n < 2) it.append(ctx.text("span", `tag tg${n}`, `types.${n}.name`));
      else {
        it.insertAdjacentHTML("beforeend", n === 2 ? CUP : PLATE);
        it.append(ctx.text("span", "", `types.${n}.name`));
      }
      legend.append(it);
      legendIn.push(it);
    });
    const roomNames = roomsOn ? rooms.map((r, n) => [r, n]).filter(([r]) => r) : [];
    if (roomNames.length) {
      if (legendIn.length) {
        const sep = hidden(make("i", "lgsep"));
        legend.append(sep);
        legendIn.push(sep);
      }
      for (const [, n] of roomNames) {
        const it = make("span", "lgi");
        it.append(hidden(make("i", `dot rm${n}`)), ctx.text("span", "lgn", `rooms.${n}.name`));
        legend.append(it);
        legendIn.push(it);
      }
    }
    if (legend.childElementCount) head.append(legend);
    const agenda = make("div", "agenda");
    agenda.dataset.actBlock = "agenda";
    const lists = make("div", "lists");
    agenda.append(lists);
    const live = make("div", "sr-only");
    live.setAttribute("aria-live", "polite");
    agenda.append(live);
    const detFirst = (blocks[0].rows.find((r) => filled(r.s.detail)) || slots.find((r) => filled(r.s.detail)))?.k ?? -1;
    const nextFirst = 0;
    const views = [];
    const makeRail = (ol) => {
      const railbox = hidden(make("div", "railbox"));
      const railc = make("div", "railc");
      const veil = make("div", "veil");
      railc.append(veil);
      railc.insertAdjacentHTML("beforeend", MOON);
      railbox.append(railc);
      const sun = hidden(make("div", "sun"));
      const glow = make("i", "glow"), disc = make("i", "disc"), dk = make("i", "dk"), bite = make("i", "bite");
      const orb = make("i", "orb");
      orb.append(disc, dk, bite);
      sun.append(glow, orb);
      const sh = hidden(make("i", "sh")), shf = hidden(make("i", "shf"));
      ol.append(railbox, sun, sh, shf);
      return { railbox, railc, veil, sun, glow, disc, dk, sh, shf };
    };
    const roomBits = (r, base) => {
      if (r.room === null) return null;
      const w = make("span", "rmw");
      w.append(hidden(make("i", `dot rm${r.room}`)), copy2("span", "rmn", `rooms.${r.room}.name`));
      void base;
      return w;
    };
    const detailBits = (r, base, rowEl) => {
      if (!filled(r.s.detail)) return { btn: null, dw: null };
      const btn = make("button", "det");
      btn.type = "button";
      const dl = r.k === detFirst ? ctx.text("span", "dl", "detailLabel") : copy2("span", "dl", "detailLabel");
      btn.append(dl);
      btn.insertAdjacentHTML("beforeend", PLUS);
      const dw = make("div", "dw");
      const dwi = make("div", "dwi");
      const dt = ctx.text("p", "dt", `${base}.detail`);
      dt.id = `${id}-d${r.k}`;
      dwi.append(dt);
      dw.append(dwi);
      btn.setAttribute("aria-controls", dt.id);
      btn.setAttribute("aria-expanded", "false");
      r.det = btn;
      r.dw = dw;
      return { btn, dw };
    };
    function rowContent(r, inCell = false) {
      const base = `slots.${r.k}`, s = r.s;
      const parts = { tm: null, ct: null };
      const codeLine = () => {
        const code = hidden(make("span", "code"));
        const bits = [["day", s.day], ["type", s.type], ["room", s.room]].filter(([, v]) => filled(v));
        bits.forEach(([key], i) => {
          if (i) code.append(document.createTextNode(" · "));
          code.append(ctx.text("span", "", `${base}.${key}`));
        });
        return bits.length ? code : null;
      };
      const ct = make("div", inCell ? "cell" : "ct");
      if (!inCell) ct.append(hidden(make("i", "hb")));
      const inline = narrow || inCell;
      let tml = null;
      if (inline) {
        tml = make("span", inCell ? "ctm rin" : "tml");
        tml.append(ctx.text("span", "", `${base}.start`));
        if (filled(s.end)) {
          tml.append(hidden(make("span", "", " – ")));
          tml.append(ctx.text("span", "", `${base}.end`));
        }
      } else {
        const tm = make("div", "tm rin");
        const line = make("span", r.light ? "tline" : "stw");
        const st = make("span", "st");
        st.append(ctx.text("span", "", `${base}.start`));
        line.append(st);
        if (filled(s.end)) line.append(ctx.text("span", "en", `${base}.end`));
        tm.append(line);
        const code = codeLine();
        if (code) tm.append(code);
        parts.tm = tm;
      }
      if (r.light) {
        const band = make("div", "band rin");
        band.insertAdjacentHTML("beforeend", r.t === 2 ? CUP : PLATE);
        if (tml && !inCell) band.append(tml);
        const bt = ctx.text("h3", "bt", `${base}.title`);
        band.append(bt);
        r.title = bt;
        const rm = roomBits(r, base);
        if (rm) band.append(rm);
        if (filled(s.who)) band.append(ctx.text("span", "bw", `${base}.who`));
        const { btn, dw } = detailBits(r, base, null);
        if (btn) band.append(btn);
        if (inCell && tml) ct.append(tml);
        ct.append(band);
        if (narrow && !inCell) {
          const code = codeLine();
          if (code) {
            code.classList.add("dtr");
            ct.append(code);
          }
        } else if (inCell) {
          const code = codeLine();
          if (code) ct.append(code);
        }
        if (dw) ct.append(dw);
      } else {
        const ctop = make("div", "ctop rin");
        if (inline && tml && !inCell) ctop.append(tml);
        if (inCell && tml) ct.append(tml);
        if (types[r.t]) ctop.append(copy2("span", `tag tg${r.t}`, `types.${r.t}.name`));
        const { btn, dw } = detailBits(r, base, null);
        if (btn && !narrow) ctop.append(btn);
        if (!ctop.childElementCount) ctop.classList.add("none");
        else if (!types[r.t] && !(inline && tml && !inCell)) ctop.classList.add("bare");
        ct.append(ctop);
        const ti = ctx.text("h3", "ti rin", `${base}.title`);
        ct.append(ti);
        r.title = ti;
        const rm = roomBits(r, base);
        if (filled(s.who) || rm) {
          const who = make("p", "who rin");
          if (filled(s.who)) who.append(ctx.text("span", "", `${base}.who`));
          if (filled(s.who) && rm) who.append(hidden(make("span", "", "·")));
          if (rm) who.append(rm);
          ct.append(who);
        }
        if (btn && narrow) {
          const w = make("div", "dtr rin");
          w.append(btn);
          ct.append(w);
        }
        if (inline) {
          const code = codeLine();
          if (code) {
            code.classList.add("rin");
            ct.append(code);
          }
        }
        if (dw) ct.append(dw);
      }
      parts.ct = ct;
      return parts;
    }
    const headLine = (b, real) => {
      const dh = make("div", "dh rin");
      const h = make("h3", "dhn");
      h.id = `${id}-dh${b.n}`;
      h.tabIndex = -1;
      if (b.name) h.append(real ? ctx.text("span", "", `days.${b.n}.name`) : copy2("span", "", `days.${b.n}.name`));
      if (b.name && b.date) h.append(hidden(make("span", "", " · ")));
      if (b.date) h.append(real ? ctx.text("span", "", `days.${b.n}.date`) : copy2("span", "", `days.${b.n}.date`));
      dh.append(h);
      if (b.span) dh.append(hidden(make("span", "dhs", b.span)));
      return dh;
    };
    if (colsMode) {
      const n = blocks.length;
      const el = make("div", "dp cols");
      const dpi = make("div", "dpi");
      el.append(dpi);
      const chd = make("div", "chd rin");
      blocks.forEach((b, i) => {
        const c = make("div", i === 0 ? "ch1" : "");
        c.append(headLine(b, true));
        chd.append(c);
      });
      const ol = make("ol", "rows");
      el.style.setProperty("--n", String(n));
      dpi.append(chd, ol);
      const rail = makeRail(ol);
      const known = blocks.flatMap((b, i) => b.rows.filter((r) => !r.unk).map((r) => ({ r, i })));
      const mins = [...new Set(known.map((x) => x.r.min))].sort((a, b) => a - b);
      const bands = [];
      for (const m of mins) {
        const here = blocks.map((b, i) => known.filter((x) => x.i === i && x.r.min === m).map((x) => x.r));
        const depth = Math.max(...here.map((h) => h.length));
        for (let j = 0; j < depth; j++) bands.push({ m, cells: here.map((h) => h[j] || null) });
      }
      for (const r of blocks[0].rows.filter((x) => x.unk)) bands.push({ m: r.min, cells: blocks.map((_, i) => i === 0 ? r : null), unk: true });
      const vrows = [];
      for (const band of bands) {
        const li = make("li", "row");
        const present = band.cells.filter(Boolean);
        const first = present[0];
        const same = present.length === n && present.every((r) => r.light && r.t === first.t && low(r.s.title) === low(first.s.title) && low(r.s.end) === low(first.s.end));
        const tm = make("div", "tm rin");
        const st = make("span", "st");
        if (band.unk) st.append(hidden(make("span", "q", "? ")), make("span", "sr-only", "day not set "));
        st.append(copy2("span", "", `slots.${first.k}.start`));
        tm.append(st);
        li.append(hidden(make("i", "tick")), tm, make("span"));
        if (same) {
          li.classList.add("lt");
          const { ct } = rowContent(first, true);
          ct.classList.add("span");
          li.append(ct);
          const mg = make("div", "mg");
          hidden(mg);
          mg.inert = true;
          for (const r of present.slice(1)) {
            mg.append(rowContent(r, true).ct);
            r.li = li;
          }
          ct.append(mg);
          first.li = li;
          vrows.push({ li, r: first, title: first.title, tk: li.querySelector(":scope > .tick") });
        } else {
          if (present.every((r) => r.light)) li.classList.add("lt");
          let lead = null;
          band.cells.forEach((r, i) => {
            if (!r) {
              const e = make("div", "cell");
              e.style.gridColumn = String(3 + i);
              li.append(e);
              return;
            }
            const { ct } = rowContent(r, true);
            ct.style.gridColumn = String(3 + i);
            li.append(ct);
            r.li = li;
            if (!lead) lead = r;
          });
          vrows.push({ li, r: lead, title: lead.title, tk: li.querySelector(":scope > .tick") });
        }
        ol.append(li);
      }
      lists.append(el);
      views.push({ el, dpi, ol, ...rail, rows: vrows, block: null, i: 0 });
    } else {
      blocks.forEach((b, i) => {
        const el = make("div", "dp");
        el.id = `${id}-p${i}`;
        if (tabsUi && !still) {
          el.setAttribute("role", "tabpanel");
          el.setAttribute("aria-labelledby", `${id}-t${i}`);
        }
        const dpi = make("div", "dpi");
        el.append(dpi);
        const dh = headLine(b, !tabsUi || still);
        if (b.name || b.date || b.span) dpi.append(dh);
        const ol = make("ol", "rows");
        if (!b.rows.length) ol.style.minBlockSize = "64px";
        dpi.append(ol);
        const rail = makeRail(ol);
        const vrows = [];
        for (const r of b.rows) {
          const li = make("li", r.light ? "row lt" : "row");
          r.li = li;
          const { tm, ct } = rowContent(r);
          li.append(hidden(make("i", "tick")));
          if (tm) li.append(tm);
          else if (!narrow) li.append(make("span"));
          if (!tm) li.append(make("span"));
          li.append(ct);
          ol.append(li);
          vrows.push({ li, r, title: r.title, tk: li.querySelector(":scope > .tick") });
        }
        let nx = null;
        const nb = blocks[i + 1];
        if (!still && tabsUi && nb && filled(config.nextLabel)) {
          nx = make("div", "nx rin");
          const btn = make("button", "nxb");
          btn.type = "button";
          btn.append(i === nextFirst ? ctx.text("span", "", "nextLabel") : copy2("span", "", "nextLabel"));
          btn.append(copy2("span", "", `days.${nb.n}.name`));
          if (nb.date) {
            btn.append(hidden(make("span", "", "·")));
            btn.append(copy2("span", "", `days.${nb.n}.date`));
          }
          btn.append(hidden(make("span", "", "→")));
          btn.setAttribute("aria-label", `${trim(config.nextLabel)} ${nb.name}${nb.date ? ", " + nb.date : ""}`);
          nx.append(btn);
          dpi.append(nx);
          scope.listen(btn, "click", () => pickDay(i + 1, { next: true }));
        }
        lists.append(el);
        views.push({ el, dpi, dh, ol, nx, ...rail, rows: vrows, block: b, i });
      });
    }
    const foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    const footIn = [];
    if (filled(config.footnote)) {
      const el = ctx.text("p", "fnote rin", "footnote");
      foot.append(el);
      footIn.push(el);
    }
    const btns = make("div", "btns rin");
    for (const [key, cls] of [["cta", "cta"], ["cta2", "cta2"]]) {
      if (!filled(config[key]?.text)) continue;
      const href = ctx.href(`${key}.link`);
      const a = make(href ? "a" : "span", cls);
      if (href) a.href = href;
      a.append(ctx.text("span", "", `${key}.text`));
      if (cls === "cta") a.insertAdjacentHTML("beforeend", ARROW);
      btns.append(a);
    }
    if (btns.childElementCount) {
      foot.append(btns);
      footIn.push(btns);
    }
    if (!foot.childElementCount) foot.classList.add("bare");
    wrap.append(head, agenda, foot);
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now();
    function animate(el, frames, duration, delay = 0, easing = EASE, fill = "backwards", tag = "") {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill });
      anim.id = tag;
      running.add(anim);
      scope.animation(anim);
      const end = () => running.delete(anim);
      anim.addEventListener("finish", end);
      anim.addEventListener("cancel", end);
      kick();
      return anim;
    }
    const WIN = [{ transform: "translateY(100%)", clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(0 0 0 0)" }];
    const rise = (el, delay, dur = 420) => animate(el, WIN, dur, delay, EASE);
    const mine = (el, tags) => el && typeof el.getAnimations === "function" ? el.getAnimations().filter((a) => tags.includes(a.id)) : [];
    const lock = (el, off) => {
      el.inert = off;
      if (off) el.setAttribute("aria-hidden", "true");
      else el.removeAttribute("aria-hidden");
    };
    const view = () => views[colsMode ? 0 : cur];
    function measure(v) {
      if (!v) return;
      const rows = v.rows;
      v.ticks = rows.map((x) => x.li.offsetTop + (x.tk ? x.tk.offsetTop + 1 : 20));
      v.tops = rows.map((x) => x.li.offsetTop);
      v.bots = rows.map((x) => x.li.offsetTop + x.li.offsetHeight);
      const half = narrow ? 11 : 15;
      if (rows.length) {
        v.railTop = Math.max(0, v.ticks[0] - 30);
        v.railBot = v.bots[v.bots.length - 1] + 14;
      } else {
        v.railTop = 8;
        v.railBot = 56;
      }
      const h = v.railBot - v.railTop;
      v.railbox.style.top = `${v.railTop}px`;
      v.railbox.style.blockSize = `${h}px`;
      const stops = ["var(--k-dawn) 0 16px"];
      let any = false;
      rows.forEach((x, i) => {
        if (x.r.min !== null) {
          any = true;
          stops.push(`${skyAt(x.r.min)} ${(v.ticks[i] - v.railTop).toFixed(1)}px`);
        }
      });
      if (!any) stops.push(rows.length ? "var(--k-dusk) calc(100% - 32px)" : "var(--k-dawn) 16px");
      stops.push("var(--k-night) calc(100% - 16px) 100%");
      v.railc.style.setProperty("--grad", `linear-gradient(to bottom, ${stops.join(", ")})`);
      v.top = v.railTop + half;
      v.bot = v.railBot - half;
      v.seedTop = v.railTop + (narrow ? 6 : 8);
      v.seedBot = v.railBot - 26;
      v.endY = rows.length ? Math.min(v.seedBot, Math.max(v.ticks[rows.length - 1], v.railBot - 36)) : v.bot;
      v.top0 = v.sun.offsetTop;
      v.titles = rows.map((x) => {
        const t = x.title;
        if (!t) return null;
        const band = !narrow && x.li.classList.contains("lt") ? x.li.querySelector(".band") : null;
        if (band && !band.closest(".cell")) {
          let bx = 0, by = 0;
          for (let e = band; e && e !== v.ol; e = e.offsetParent) {
            bx += e.offsetLeft;
            by += e.offsetTop;
          }
          return { x: bx + 4, y: by + band.offsetHeight / 2 - 6, w: -6 };
        }
        let ox = 0, oy = 0;
        for (let e = t; e && e !== v.ol; e = e.offsetParent) {
          ox += e.offsetLeft;
          oy += e.offsetTop;
        }
        const w = t.firstChild ? (() => {
          const rg = document.createRange();
          rg.selectNodeContents(t);
          return rg.getBoundingClientRect().width;
        })() : t.offsetWidth;
        return { x: ox, y: oy + t.offsetHeight, w };
      });
      v.half = half;
      v.pad = narrow ? 11 : 14;
      v.rx = v.sun.offsetLeft + half;
    }
    function targetOf(v) {
      if (!v || !v.ticks) return { y: 0, row: -1 };
      const rows = v.rows;
      if (!sunOn || still) return { y: still ? rows.length ? v.ticks[0] : (v.top + v.bot) / 2 : v.top, row: still && rows.length ? 0 : -1 };
      if (!rows.length) return { y: (v.top + v.bot) / 2, row: -1 };
      if (pin !== null && pin < rows.length) return { y: v.ticks[pin], row: pin };
      const H = window.innerHeight, sy = window.scrollY, max = Math.max(0, document.documentElement.scrollHeight - H);
      if (max < 1) return { y: v.ticks[0], row: -1 };
      const top = v.ol.getBoundingClientRect().top;
      const L = (READ + (1 - READ) * clamp((sy - (max - H)) / H, 0, 1)) * H - top;
      const lead = LEAD * H;
      if (L < v.tops[0]) return { y: v.seedTop + (v.ticks[0] - v.seedTop) * clamp((L - (v.tops[0] - lead)) / lead, 0, 1), row: -1 };
      const last = rows.length - 1;
      if (L >= v.bots[last]) {
        const run = clamp(H + max - (top + sy) - v.bots[last] - 2, 24, lead);
        return { y: v.endY + (v.seedBot - v.endY) * clamp((L - v.bots[last]) / run, 0, 1), row: rows.length };
      }
      let i = 0;
      while (i < last && L >= v.tops[i + 1]) i++;
      const f = clamp((L - v.tops[i]) / Math.max(1, v.bots[i] - v.tops[i]), 0, 1);
      const to = i < last ? v.ticks[i + 1] : v.endY;
      return { y: v.ticks[i] + (to - v.ticks[i]) * f, row: i };
    }
    let sunY = 0, sunGoal = 0, goalRow = -1, shK = 0, shGoal = 0, shRow = -1, sunRow = -2, pin = null, holdUntil = 0;
    let lastScrollAt = 0, loopOff = null;
    const SEED = narrow ? 0.5 : 0.45;
    function looks(v, y) {
      let k = 1, g = 1, dk = 0;
      if (sunOn && !still && v.rows.length && v.ticks) {
        if (y < v.ticks[0]) {
          const e = clamp((y - v.seedTop) / Math.max(1, v.ticks[0] - v.seedTop), 0, 1);
          k = SEED + (1 - SEED) * e;
          g = e;
        } else if (y > v.endY && v.seedBot > v.endY) {
          const f = clamp((y - v.endY) / (v.seedBot - v.endY), 0, 1);
          k = 1 - (1 - SEED) * f;
          g = 1 - f;
          dk = f;
        }
      }
      if (lite) g = g >= 0.5 ? 1 : 0;
      const ext = (v.half + v.pad * Math.min(1, g * 4)) * k, lo = v.railTop - 2 + ext, hi = v.railBot + 2 - ext;
      return { y: lo <= hi ? clamp(y, lo, hi) : y, k, g, dk };
    }
    function paintSun(v) {
      const lk = looks(v, sunY);
      v.k = lk.k;
      v.py = lk.y;
      v.sun.style.transform = `translateY(${(lk.y - v.half - (v.top0 || 0)).toFixed(1)}px)${lk.k < 0.999 ? ` scale(${lk.k.toFixed(3)})` : ""}`;
      let row = -1;
      if (sunOn && !still) {
        for (let i = 0; i < v.rows.length; i++) if (v.ticks[i] <= sunY + 0.5) row = i;
      }
      if (row !== sunRow) {
        sunRow = row;
        v.rows.forEach((x, i) => x.li.classList.toggle("past", sunOn && !still && i <= row));
        let m = null;
        for (let i = row; i >= 0; i--) if (v.rows[i].r.min !== null) {
          m = v.rows[i].r.min;
          break;
        }
        const look = sunOn && !still ? sunAt(m) : { moon: false, mix: 0 };
        v.sun.classList.toggle("moon", look.moon);
        v.disc.style.setProperty("--sc", look.mix > 0 && !look.moon ? `color-mix(in srgb, var(--k-dusk) ${look.mix}%, var(--k-sun))` : "var(--k-sun)");
        v.moon = look.moon;
      }
      v.glow.style.opacity = (lk.g * (v.moon ? 0.4 : 1)).toFixed(3);
      v.dk.style.opacity = lk.dk.toFixed(3);
      const t = shRow >= 0 && shRow < v.rows.length ? v.titles?.[shRow] : null;
      if (!t || shK <= 1e-3) {
        v.sh.style.transform = "scaleX(0)";
        v.shf.style.transform = "scaleX(0)";
        return;
      }
      const sx = v.rx + v.half + 2, sy = lk.y;
      if (narrow) {
        const len2 = Math.max(4, t.x - 4 - sx);
        v.sh.style.transform = `translate(${sx.toFixed(1)}px, ${(sy - 0.75).toFixed(1)}px) scaleX(${(len2 * shK).toFixed(2)})`;
        v.shf.style.transform = "scaleX(0)";
        return;
      }
      const ex = t.x - 6, ey = t.y + 6;
      const dx = ex - sx, dy = ey - sy, len = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      const k1 = clamp(shK / 0.7, 0, 1), k2 = clamp((shK - 0.7) / 0.3, 0, 1);
      v.sh.style.transform = `translate(${sx.toFixed(1)}px, ${(sy - 0.75).toFixed(1)}px) rotate(${a.toFixed(4)}rad) scaleX(${(len * k1).toFixed(2)})`;
      v.shf.style.transform = `translate(${ex.toFixed(1)}px, ${(ey - 0.75).toFixed(1)}px) scaleX(${(Math.min(t.w + 6, 140) * k2).toFixed(2)})`;
    }
    function setCurRow(v, row) {
      v.rows.forEach((x, i) => x.li.classList.toggle("cur", i === row));
    }
    function step(now, dt) {
      lastFrame = performance.now();
      const v = view();
      if (!v || !v.ticks) return;
      const settled = Math.abs(sunGoal - sunY) < 1 || now - lastScrollAt > SETTLE;
      if (now >= holdUntil) {
        const k = lite ? 1 : 1 - Math.pow(1 - FOLLOW, Math.max(1, dt) / 16.67);
        sunY += (sunGoal - sunY) * k;
        if (Math.abs(sunGoal - sunY) < 0.3) sunY = sunGoal;
      }
      const want = sunOn && !still && goalRow >= 0 && goalRow < v.rows.length && settled && now >= holdUntil ? goalRow : -1;
      if (want !== shRow) {
        if (shK > 0) shK = Math.max(0, shK - dt / 160);
        else {
          shRow = want;
          if (want >= 0) setCurRow(v, want);
          else setCurRow(v, -1);
        }
      } else if (want >= 0) shK = Math.min(1, shK + dt / 320);
      if (want < 0 && shRow >= 0 && shK <= 0) {
        shRow = -1;
        setCurRow(v, -1);
      }
      paintSun(v);
    }
    const idle = () => Math.abs(sunGoal - sunY) < 0.3 && (shRow === -1 && shK <= 0 || shRow >= 0 && shK >= 1 && shRow === wantRow()) && performance.now() >= holdUntil && running.size === 0;
    const wantRow = () => {
      const v = view();
      return sunOn && !still && goalRow >= 0 && v && goalRow < v.rows.length ? goalRow : -1;
    };
    let lastT = performance.now();
    function kick() {
      lastFrame = performance.now();
      if (loopOff) return;
      lastT = performance.now();
      loopOff = scope.loop(() => {
        const now = performance.now(), dt = Math.min(64, now - lastT);
        lastT = now;
        step(now, dt);
        if (idle() && performance.now() - lastScrollAt > SETTLE + 20) {
          loopOff?.();
          loopOff = null;
        }
      });
    }
    function aim() {
      const v = view();
      if (!v) return;
      const t = targetOf(v);
      sunGoal = t.y;
      goalRow = t.row;
    }
    function snapSun() {
      const v = view();
      if (!v) return;
      holdUntil = 0;
      aim();
      sunY = sunGoal;
      shRow = wantRow();
      shK = shRow >= 0 ? 1 : 0;
      setCurRow(v, shRow);
      sunRow = -2;
      paintSun(v);
    }
    const detRows = slots.filter((r) => r.det);
    function setOpen(r, on, instant = false) {
      if (!r.det) return;
      const li = r.li;
      if (instant) chapter.classList.add("now");
      li.classList.toggle("open", on);
      r.det.setAttribute("aria-expanded", String(on));
      lock(r.dw, !on);
      if (instant) {
        void li.offsetWidth;
        chapter.classList.remove("now");
      }
      const until = performance.now() + (instant ? 0 : 320);
      const v = view();
      const tick = () => {
        measure(v);
        aim();
        if (instant) snapSun();
        else kick();
        if (performance.now() < until && scope.alive) scope.frame(tick);
      };
      tick();
    }
    for (const r of detRows) scope.listen(r.det, "click", () => setOpen(r, !r.li.classList.contains("open")));
    function paintTabs() {
      tabs.forEach((t, i) => {
        const on = i === cur;
        if (still) {
          if (i === 0) t.btn.setAttribute("aria-current", "true");
          return;
        }
        t.btn.setAttribute("aria-selected", String(on));
        t.btn.tabIndex = on ? 0 : -1;
      });
    }
    function showOnly(i) {
      views.forEach((v, j) => {
        const on = still || colsMode || j === i;
        v.el.classList.toggle("off", !on);
        lock(v.el, !on);
      });
    }
    const say = (text) => {
      live.textContent = text;
    };
    let switching = null;
    function goDay(to, { instant = false } = {}) {
      if (colsMode || still || to === cur || !views[to]) return;
      const from = cur, vo = views[from], vn = views[to];
      cur = to;
      paintTabs();
      if (switching) {
        switching();
        switching = null;
      }
      say(`${vn.block.name}${vn.block.date ? ", " + vn.block.date : ""}`);
      if (instant || lite) {
        for (const v of views) {
          for (const a of mine(v.veil, ["veil"])) a.cancel();
          for (const x of v.rows) for (const a of mine(x.li, ["out"])) a.cancel();
        }
        chapter.classList.add("now");
        showOnly(to);
        void chapter.offsetWidth;
        chapter.classList.remove("now");
        measure(vn);
        sunRow = -2;
        shRow = -1;
        shK = 0;
        if (instant) snapSun();
        else {
          aim();
          sunY = sunOn ? vn.seedTop : vn.top;
          holdUntil = performance.now() + 200;
          kick();
        }
        return;
      }
      shRow = -1;
      shK = 0;
      setCurRow(vo, -1);
      paintSun(vo);
      const sinkTo = sunOn ? vo.seedBot : vo.bot, sinkK = sunOn ? SEED : 1;
      animate(vo.sun, [{ transform: `translateY(${((vo.py ?? sunY) - vo.half - (vo.top0 || 0)).toFixed(1)}px) scale(${(vo.k ?? 1).toFixed(3)})` }, { transform: `translateY(${(sinkTo - vo.half - (vo.top0 || 0)).toFixed(1)}px) scale(${sinkK})` }], 360, 0, "cubic-bezier(.5,0,.75,0)", "forwards", "sink");
      if (sunOn) animate(vo.glow, [{ opacity: vo.glow.style.opacity || 1 }, { opacity: 0 }], 360, 0, "ease-in", "forwards", "sink");
      animate(vo.veil, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], 360, 0, "ease-in-out", "forwards", "veil");
      const outs = [...vo.rows].reverse();
      outs.forEach((x, k) => animate(x.li, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], 180, Math.min(k, 12) * 20, "ease-in", "forwards", "out"));
      if (vo.nx) animate(vo.nx, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], 180, 0, "ease-in", "forwards", "out");
      let t2 = null;
      const land = () => {
        for (const v of [vo, vn]) v.el.classList.remove("move");
        for (const a of [...mine(vo.sun, ["sink"]), ...mine(vo.glow, ["sink"]), ...mine(vo.veil, ["veil"]), ...mine(vn.veil, ["veil"])]) a.cancel();
        for (const x of vo.rows) for (const a of mine(x.li, ["out"])) a.cancel();
        if (vo.nx) for (const a of mine(vo.nx, ["out"])) a.cancel();
        chapter.classList.add("now");
        showOnly(to);
        void chapter.offsetWidth;
        chapter.classList.remove("now");
        for (const x of vn.rows) x.li.classList.remove("rp");
        measure(vn);
        sunRow = -2;
      };
      const t1 = scope.later(() => {
        vo.el.classList.add("move");
        vn.el.classList.add("move");
        showOnly(to);
        measure(vn);
        sunRow = -2;
        sunY = sunOn ? vn.seedTop : vn.top;
        holdUntil = performance.now() + 460;
        paintSun(vn);
        animate(vn.veil, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(100% 0 0 0)" }], 420, 40, "ease-in-out", "backwards", "veil");
        if (vn.dh) rise(vn.dh, 20, 360);
        vn.rows.forEach((x, k) => {
          x.li.classList.remove("rp");
          for (const el of x.li.querySelectorAll(".rin")) rise(el, 40 + Math.min(k, 12) * 35, 300);
        });
        if (vn.nx) rise(vn.nx, 40 + Math.min(vn.rows.length, 12) * 35, 300);
        t2 = scope.later(() => {
          switching = null;
          land();
          aim();
          kick();
        }, 480);
        aim();
        kick();
      }, 360);
      switching = () => {
        t1();
        if (t2) t2();
        land();
        holdUntil = 0;
      };
    }
    function pickDay(i, { next = false } = {}) {
      if (still) {
        const v = views[i];
        if (!v) return;
        window.scrollTo({ top: Math.max(0, docTop(v.el) - 96), behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastScrollAt = performance.now();
        return;
      }
      goDay(i);
      if (next) {
        const top = Math.max(0, docTop(lists) - 96);
        window.scrollTo({ top, behavior: lite ? "instant" : "smooth" });
        tabs[i]?.btn.focus({ preventScroll: true });
      }
    }
    tabs.forEach((t, i) => {
      scope.listen(t.btn, "click", () => pickDay(i));
      if (still) return;
      scope.listen(t.btn, "keydown", (event) => {
        let to = null;
        if (event.key === "ArrowRight") to = Math.min(tabs.length - 1, i + 1);
        else if (event.key === "ArrowLeft") to = Math.max(0, i - 1);
        else if (event.key === "Home") to = 0;
        else if (event.key === "End") to = tabs.length - 1;
        if (to === null) return;
        event.preventDefault();
        pickDay(to);
        tabs[to].btn.focus();
      });
    });
    function playHead(instant) {
      if (instant || still) return;
      if (lite) {
        rise(hl, 0, 400);
        return;
      }
      headIn.forEach((el, i) => rise(el, i * 70, 480));
      tabs.forEach((t, i) => {
        const at = 120 + i * 90;
        animate(t.btn, [{ transform: "translateY(12px)", clipPath: "inset(100% 0 0 0)" }, { transform: "none", clipPath: "inset(0 0 0 0)" }], 420, at, EASE);
        animate(t.btn.querySelector(".hz"), [{ transform: "scaleX(0)" }, { transform: "none" }], 360, at + 160, "cubic-bezier(.3,.7,.3,1)");
        if (i === cur) animate(t.btn.querySelector(".tsun"), [{ transform: "translateY(16px)" }, { transform: "translateY(-21px)" }], 480, at + 420, "cubic-bezier(.2,.8,.2,1)");
      });
      legendIn.forEach((el, i) => rise(el, 200 + i * 40, 360));
    }
    function playAgenda(instant) {
      if (instant || still) {
        snapSun();
        return;
      }
      const v = view();
      animate(v.railc, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], lite ? 400 : 1100, 0, "ease-out");
      aim();
      sunY = sunGoal;
      paintSun(v);
      kick();
    }
    function playRow(x, instant, delay = 0) {
      x.li.classList.remove("rp");
      if (instant || still) return;
      if (lite) {
        rise(x.li, 0, 300);
        return;
      }
      const parts = [...x.li.querySelectorAll(".rin")];
      parts.forEach((el, j) => rise(el, delay + j * 60, 420));
      animate(x.li.querySelector(":scope > .tick"), [{ transform: "scaleX(0)" }, { transform: x.li.classList.contains("open") ? "scaleX(1.4167)" : "none" }], 360, delay + 120, "cubic-bezier(.3,.7,.3,1)");
      for (const band of x.li.querySelectorAll(".band")) animate(band, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], 360, delay + 60, "cubic-bezier(.3,.7,.3,1)");
      for (const s of x.li.querySelectorAll(".steam")) animate(s, [{ strokeDashoffset: 10 }, { strokeDashoffset: 0 }], 500, delay + 300, "ease-out");
    }
    function playFoot(instant) {
      if (instant || still) return;
      footIn.forEach((el, i) => rise(el, i * 80, 420));
    }
    const entries = [
      { key: "head", el: head, pend: head, cls: "hp", play: playHead },
      { key: "agenda", el: agenda, pend: agenda, cls: "ap", play: playAgenda },
      { key: "foot", el: foot, pend: foot, cls: "fp", play: playFoot }
    ];
    const rowEntries = [];
    for (const v of views) for (const x of v.rows) rowEntries.push({ x, v, state: memo.has("agenda") ? "done" : "idle" });
    for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
    function begin(entry, instant) {
      entry.state = "done";
      memo.add(entry.key);
      entry.pend.classList.remove(entry.cls);
      entry.play(instant);
    }
    function prime() {
      if (still) {
        for (const entry of entries) {
          entry.state = "done";
          memo.add(entry.key);
        }
        for (const re of rowEntries) re.state = "done";
        return;
      }
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state === "done") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          entry.pend.classList.add(entry.cls);
        } else if (r.bottom > 0) begin(entry, false);
        else begin(entry, true);
      }
      const v = view();
      let k = 0;
      for (const re of rowEntries) {
        if (re.state === "done") continue;
        if (re.v !== v) {
          re.state = "done";
          continue;
        }
        const r = re.x.li.getBoundingClientRect();
        if (r.top >= vh) {
          re.state = "pending";
          re.x.li.classList.add("rp");
        } else if (r.bottom > 0) {
          re.state = "done";
          playRow(re.x, false, 200 + Math.min(k++, 10) * 60);
        } else {
          re.state = "done";
          playRow(re.x, true);
        }
      }
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.bottom <= 0) begin(entry, true);
        else if (vh - r.top >= SHOW_AT[entry.key] * Math.min(r.height || 1, vh)) begin(entry, instant);
      }
      for (const re of rowEntries) {
        if (re.state !== "pending") continue;
        const r = re.x.li.getBoundingClientRect();
        if (r.bottom <= 0 || instant) {
          re.state = "done";
          playRow(re.x, true);
        } else if (vh - r.top >= 0.25 * (r.height || 1)) {
          re.state = "done";
          playRow(re.x, false);
        }
      }
    }
    function finishAll() {
      if (switching) {
        switching();
        switching = null;
      }
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
      for (const v of views) {
        for (const a of [...mine(v.sun, ["sink"]), ...mine(v.glow, ["sink"]), ...mine(v.veil, ["veil"])]) a.cancel();
        for (const x of v.rows) for (const a of mine(x.li, ["out"])) a.cancel();
        if (v.nx) for (const a of mine(v.nx, ["out"])) a.cancel();
        v.el.classList.remove("move");
      }
      measure(view());
      snapSun();
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") begin(entry, true);
      for (const re of rowEntries) if (re.state === "pending") {
        re.state = "done";
        playRow(re.x, true);
      }
      finishAll();
    }
    let prevY = window.scrollY, eventY = prevY;
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      if (Math.abs(y - prevY) > 4) pin = null;
      prevY = eventY = y;
      lastScrollAt = performance.now();
      if (still) return;
      if (jump) {
        triggers(true);
        finishAll();
        return;
      }
      triggers(false);
      aim();
      if (lite) {
        sunY = sunGoal;
      }
      kick();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastScrollAt > 200) {
        if (Math.abs(y - eventY) > 4) pin = null;
        prevY = eventY = y;
        lastScrollAt = now;
        if (!still) {
          triggers(true);
          finishAll();
        }
      } else if (loopOff && now - lastFrame > STALL) finishAll();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      const y = window.scrollY;
      for (const v of views) if (!v.el.classList.contains("off")) measure(v);
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) {
        triggers(false);
        aim();
        if (!running.size && !switching) snapSun();
        else kick();
      } else snapAllStill();
    };
    function snapAllStill() {
      for (const v of views) {
        measure(v);
        const t = v.rows.length ? v.ticks[0] : (v.top + v.bot) / 2;
        sunY = t;
        sunRow = -2;
        shRow = -1;
        shK = 0;
        paintSun(v);
      }
    }
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const colsNow = () => (host.getBoundingClientRect().width || window.innerWidth) >= 1100;
    let lastW = -1;
    const sizeChanged = () => narrowNow() !== narrow || motion.view === "columns" && colsNow() !== hostW >= 1100;
    scope.listen(window, "resize", () => {
      if (sizeChanged()) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          if (sizeChanged()) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
          if (!running.size && !switching) relayout();
        }
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive && !running.size) relayout();
    });
    lastW = chapter.clientWidth;
    function resetBase() {
      paintTabs();
      showOnly(cur);
      for (const r of detRows) setOpen(r, still, true);
    }
    resetBase();
    if (still) snapAllStill();
    else {
      measure(view());
      snapSun();
    }
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const endCap = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
    function resetState({ day = 0, open = [] } = {}) {
      settleAll();
      pin = null;
      if (!still && !colsMode && day !== cur) goDay(day, { instant: true });
      for (const r of detRows) setOpen(r, still || open.includes(r), true);
      measure(view());
      snapSun();
    }
    function rowY(v, i) {
      measure(v);
      const y = docTop(v.ol) + v.ticks[i] - READ * window.innerHeight + 4;
      return Math.min(maxScroll(), endCap(), Math.max(0, y));
    }
    function pinTo(v, i) {
      if (!v.rows.length || still) return;
      pin = clamp(i, 0, v.rows.length - 1);
      snapSun();
    }
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(chapter);
      else if (key === "foot") y = docTop(foot) - 0.45 * vh;
      else y = docTop(agenda) - 0.12 * vh;
      return Math.min(maxScroll(), PREVIEW_POINTS[key] ? endCap() : Infinity, Math.max(0, y));
    }
    const duskIndex = (v) => {
      let i = v.rows.findIndex((x) => x.r.min !== null && x.r.min >= 1080);
      if (i < 0) i = v.rows.length - 1;
      return i;
    };
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      let y;
      if (key === "day2") {
        resetState({ day: Math.min(1, views.length - 1) });
        y = posFor("day2");
      } else if (key === "details") {
        const v0 = views[0];
        const hit = v0.rows.find((x, i2) => i2 >= 1 && x.r.det) || v0.rows.find((x) => x.r.det);
        resetState({ open: hit ? [hit.r] : [] });
        const i = hit ? v0.rows.indexOf(hit) : 0;
        y = v0.rows.length ? rowY(v0, i) : posFor("agenda");
        prevY = eventY = y;
        pinTo(v0, i);
      } else if (key === "day1" || key === "dusk") {
        resetState();
        const v = view();
        const i = key === "dusk" ? duskIndex(v) : 0;
        y = v.rows.length ? rowY(v, i) : posFor("agenda");
        pinTo(v, i);
      } else {
        resetState();
        y = posFor(key);
      }
      prevY = eventY = y;
      lastScrollAt = performance.now();
      return y;
    }
    const scrollToY = (y) => {
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastScrollAt = performance.now();
      }
    };
    const reveal = (path) => {
      const key = String(path || "");
      const sm = /^slots\.(\d+)(?:\.(.+))?$/.exec(key);
      const dm = /^days\.(\d+)\./.exec(key);
      const vh = window.innerHeight;
      if (sm) {
        const r = slots.find((x) => x.k === Number(sm[1]));
        if (!r) {
          scrollToY(locate("agenda"));
          return;
        }
        const vi = colsMode ? 0 : Math.max(0, views.findIndex((v2) => v2.rows.some((x) => x.r === r || x.li === r.li)));
        resetState({ day: vi, open: sm[2] === "detail" ? [r] : [] });
        const v = views[vi];
        const i = Math.max(0, v.rows.findIndex((x) => x.li === r.li));
        if (still) {
          scrollToY(Math.min(maxScroll(), Math.max(0, docTop(r.li) - 0.3 * vh)));
          return;
        }
        const y = rowY(v, i);
        scrollToY(y);
        pinTo(v, i);
      } else if (dm) {
        const vi = Math.max(0, blocks.findIndex((b) => b.n === Number(dm[1])));
        resetState({ day: colsMode ? 0 : vi });
        scrollToY(still ? Math.max(0, docTop(views[vi].el) - 96) : Math.min(maxScroll(), Math.max(0, docTop(chapter))));
      } else if (/^(types|rooms)\./.test(key)) {
        resetState();
        scrollToY(Math.min(maxScroll(), Math.max(0, docTop(legend) - 0.4 * vh)));
      } else if (key === "detailLabel") {
        const r = slots.find((x) => x.k === detFirst);
        if (r) reveal(`slots.${r.k}.title`);
        else scrollToY(locate("agenda"));
      } else if (key === "nextLabel") {
        resetState();
        const nx = views[0]?.nx;
        scrollToY(nx ? Math.min(maxScroll(), Math.max(0, docTop(nx) - 0.6 * vh)) : locate("agenda"));
      } else if (/^(footnote|cta|cta2)(\.|$)/.test(key)) scrollToY(locate("foot"));
      else scrollToY(locate("head"));
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }
  function readPath2(object, path) {
    return path.split(".").reduce((value, key) => value?.[key], object);
  }

  // components/sun-track-day-agenda/src/index.js
  var defaults = {
    "eyebrow": "Programme",
    "heading": "Two days, hour by hour",
    "intro": "Talks in the hall, hands-on workshops in the studios, and long lunches in between. Times may shift by a few minutes on the day.",
    "days": [
      {
        "name": "Day 1",
        "date": ""
      },
      {
        "name": "Day 2",
        "date": ""
      },
      {
        "name": "",
        "date": ""
      },
      {
        "name": "",
        "date": ""
      }
    ],
    "types": [
      {
        "name": "Talk"
      },
      {
        "name": "Workshop"
      },
      {
        "name": "Break"
      },
      {
        "name": "Meal"
      }
    ],
    "rooms": [
      {
        "name": "Main Hall"
      },
      {
        "name": "Print Room"
      },
      {
        "name": "Garden Studio"
      },
      {
        "name": "Courtyard"
      }
    ],
    "slots": [
      {
        "day": "1",
        "start": "8:30",
        "end": "9:15",
        "title": "Doors open, coffee and name badges",
        "who": "",
        "room": "4",
        "type": "3",
        "detail": "Pick up your wristband at the Courtyard gate. Pastries from the bakery next door."
      },
      {
        "day": "1",
        "start": "9:15",
        "end": "10:00",
        "title": "Why we still make things by hand",
        "who": "Ines Varga, furniture maker",
        "room": "1",
        "type": "1",
        "detail": "An opening talk about slow work, small runs and the joy of a well-fitted drawer."
      },
      {
        "day": "1",
        "start": "10:15",
        "end": "12:15",
        "title": "Letterpress for beginners",
        "who": "Tomas Okafor, Hollow Type Press",
        "room": "2",
        "type": "2",
        "detail": "Set a short line in wood type and print your own postcard to take home. Aprons provided."
      },
      {
        "day": "1",
        "start": "12:15",
        "end": "13:15",
        "title": "Lunch in the courtyard",
        "who": "",
        "room": "4",
        "type": "4",
        "detail": ""
      },
      {
        "day": "1",
        "start": "13:30",
        "end": "14:15",
        "title": "Small studios, long careers",
        "who": "Priya Halden, ceramicist",
        "room": "1",
        "type": "1",
        "detail": "What fifteen years of markets, kilns and commissions taught her about pricing and rest."
      },
      {
        "day": "1",
        "start": "14:30",
        "end": "16:30",
        "title": "Natural dyes from the kitchen garden",
        "who": "Maren Ashby, textile artist",
        "room": "3",
        "type": "2",
        "detail": "Onion skins, avocado stones and marigolds. You will leave with three dyed silk swatches."
      },
      {
        "day": "1",
        "start": "18:30",
        "end": "",
        "title": "Supper and the makers' market",
        "who": "",
        "room": "4",
        "type": "4",
        "detail": "Long tables under the lights, and a small market of work by this year's speakers."
      },
      {
        "day": "2",
        "start": "9:30",
        "end": "10:15",
        "title": "The quiet economics of repair",
        "who": "Joel Brennick, bicycle mechanic",
        "room": "1",
        "type": "1",
        "detail": ""
      },
      {
        "day": "2",
        "start": "10:30",
        "end": "12:30",
        "title": "Bind a sketchbook in an hour",
        "who": "Ada Lindqvist, bookbinder",
        "room": "2",
        "type": "2",
        "detail": "Coptic stitch, linen thread and a stack of offcut paper. No experience needed."
      },
      {
        "day": "2",
        "start": "12:30",
        "end": "13:00",
        "title": "Coffee and cake",
        "who": "",
        "room": "4",
        "type": "3",
        "detail": ""
      },
      {
        "day": "2",
        "start": "13:00",
        "end": "14:30",
        "title": "Wild clay walk and pinch pots",
        "who": "Priya Halden, ceramicist",
        "room": "3",
        "type": "2",
        "detail": ""
      },
      {
        "day": "2",
        "start": "15:00",
        "end": "15:45",
        "title": "Closing circle: what will you make next?",
        "who": "Ines Varga and guests",
        "room": "1",
        "type": "1",
        "detail": ""
      }
    ],
    "detailLabel": "Details",
    "nextLabel": "Next:",
    "footnote": "Workshops have 16 places each and are first come, first served on the day.",
    "cta": {
      "text": "Get tickets",
      "link": "#"
    },
    "cta2": {
      "text": "Meet the speakers",
      "link": "#"
    },
    "style": {
      "paper": "#fbf6ec",
      "card": "#fffdf8",
      "ink": "#231d19",
      "muted": "#625a52",
      "line": "#e3d9c9",
      "rest": "#f2e9da",
      "tone1": "#f5b9c4",
      "tone2": "#a7d8cb",
      "onTone": "#231d19",
      "room1": "#d4552d",
      "room2": "#3c78a8",
      "room3": "#6b9a3a",
      "room4": "#c7901c",
      "dawn": "#f8c8b6",
      "day": "#bcdcf2",
      "dusk": "#f1a65f",
      "night": "#2c305e",
      "sun": "#ffcd3c",
      "moon": "#f5edd3",
      "accent": "#b5401d",
      "onAccent": "#ffffff",
      "base": "#f7f4ee",
      "text": "#1f1c1a",
      "subtle": "#5f5953",
      "rule": "#ddd6cb",
      "highlight": "#b5401d",
      "surface": "#fffdf9"
    },
    "motion": {
      "palette": "brand",
      "view": "tabs",
      "sun": true,
      "rooms": true,
      "density": 1,
      "radius": 12
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-sun-track-day-agenda",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "days.0.name", "maxLength": 16 }, { "path": "days.0.date", "maxLength": 28 }, { "path": "days.1.name", "maxLength": 16 }, { "path": "days.1.date", "maxLength": 28 }, { "path": "days.2.name", "maxLength": 16 }, { "path": "days.2.date", "maxLength": 28 }, { "path": "days.3.name", "maxLength": 16 }, { "path": "days.3.date", "maxLength": 28 }, { "path": "types.0.name", "maxLength": 16 }, { "path": "types.1.name", "maxLength": 16 }, { "path": "types.2.name", "maxLength": 16 }, { "path": "types.3.name", "maxLength": 16 }, { "path": "rooms.0.name", "maxLength": 24 }, { "path": "rooms.1.name", "maxLength": 24 }, { "path": "rooms.2.name", "maxLength": 24 }, { "path": "rooms.3.name", "maxLength": 24 }, { "path": "slots.0.day", "maxLength": 16 }, { "path": "slots.0.start", "maxLength": 10, "required": true }, { "path": "slots.0.end", "maxLength": 10 }, { "path": "slots.0.title", "maxLength": 80, "required": true }, { "path": "slots.0.who", "maxLength": 60 }, { "path": "slots.0.room", "maxLength": 24 }, { "path": "slots.0.type", "maxLength": 16 }, { "path": "slots.0.detail", "maxLength": 280 }, { "path": "slots.1.day", "maxLength": 16 }, { "path": "slots.1.start", "maxLength": 10, "required": true }, { "path": "slots.1.end", "maxLength": 10 }, { "path": "slots.1.title", "maxLength": 80, "required": true }, { "path": "slots.1.who", "maxLength": 60 }, { "path": "slots.1.room", "maxLength": 24 }, { "path": "slots.1.type", "maxLength": 16 }, { "path": "slots.1.detail", "maxLength": 280 }, { "path": "slots.2.day", "maxLength": 16 }, { "path": "slots.2.start", "maxLength": 10, "required": true }, { "path": "slots.2.end", "maxLength": 10 }, { "path": "slots.2.title", "maxLength": 80, "required": true }, { "path": "slots.2.who", "maxLength": 60 }, { "path": "slots.2.room", "maxLength": 24 }, { "path": "slots.2.type", "maxLength": 16 }, { "path": "slots.2.detail", "maxLength": 280 }, { "path": "slots.3.day", "maxLength": 16 }, { "path": "slots.3.start", "maxLength": 10, "required": true }, { "path": "slots.3.end", "maxLength": 10 }, { "path": "slots.3.title", "maxLength": 80, "required": true }, { "path": "slots.3.who", "maxLength": 60 }, { "path": "slots.3.room", "maxLength": 24 }, { "path": "slots.3.type", "maxLength": 16 }, { "path": "slots.3.detail", "maxLength": 280 }, { "path": "slots.4.day", "maxLength": 16 }, { "path": "slots.4.start", "maxLength": 10, "required": true }, { "path": "slots.4.end", "maxLength": 10 }, { "path": "slots.4.title", "maxLength": 80, "required": true }, { "path": "slots.4.who", "maxLength": 60 }, { "path": "slots.4.room", "maxLength": 24 }, { "path": "slots.4.type", "maxLength": 16 }, { "path": "slots.4.detail", "maxLength": 280 }, { "path": "slots.5.day", "maxLength": 16 }, { "path": "slots.5.start", "maxLength": 10, "required": true }, { "path": "slots.5.end", "maxLength": 10 }, { "path": "slots.5.title", "maxLength": 80, "required": true }, { "path": "slots.5.who", "maxLength": 60 }, { "path": "slots.5.room", "maxLength": 24 }, { "path": "slots.5.type", "maxLength": 16 }, { "path": "slots.5.detail", "maxLength": 280 }, { "path": "slots.6.day", "maxLength": 16 }, { "path": "slots.6.start", "maxLength": 10, "required": true }, { "path": "slots.6.end", "maxLength": 10 }, { "path": "slots.6.title", "maxLength": 80, "required": true }, { "path": "slots.6.who", "maxLength": 60 }, { "path": "slots.6.room", "maxLength": 24 }, { "path": "slots.6.type", "maxLength": 16 }, { "path": "slots.6.detail", "maxLength": 280 }, { "path": "slots.7.day", "maxLength": 16 }, { "path": "slots.7.start", "maxLength": 10, "required": true }, { "path": "slots.7.end", "maxLength": 10 }, { "path": "slots.7.title", "maxLength": 80, "required": true }, { "path": "slots.7.who", "maxLength": 60 }, { "path": "slots.7.room", "maxLength": 24 }, { "path": "slots.7.type", "maxLength": 16 }, { "path": "slots.7.detail", "maxLength": 280 }, { "path": "slots.8.day", "maxLength": 16 }, { "path": "slots.8.start", "maxLength": 10, "required": true }, { "path": "slots.8.end", "maxLength": 10 }, { "path": "slots.8.title", "maxLength": 80, "required": true }, { "path": "slots.8.who", "maxLength": 60 }, { "path": "slots.8.room", "maxLength": 24 }, { "path": "slots.8.type", "maxLength": 16 }, { "path": "slots.8.detail", "maxLength": 280 }, { "path": "slots.9.day", "maxLength": 16 }, { "path": "slots.9.start", "maxLength": 10, "required": true }, { "path": "slots.9.end", "maxLength": 10 }, { "path": "slots.9.title", "maxLength": 80, "required": true }, { "path": "slots.9.who", "maxLength": 60 }, { "path": "slots.9.room", "maxLength": 24 }, { "path": "slots.9.type", "maxLength": 16 }, { "path": "slots.9.detail", "maxLength": 280 }, { "path": "slots.10.day", "maxLength": 16 }, { "path": "slots.10.start", "maxLength": 10, "required": true }, { "path": "slots.10.end", "maxLength": 10 }, { "path": "slots.10.title", "maxLength": 80, "required": true }, { "path": "slots.10.who", "maxLength": 60 }, { "path": "slots.10.room", "maxLength": 24 }, { "path": "slots.10.type", "maxLength": 16 }, { "path": "slots.10.detail", "maxLength": 280 }, { "path": "slots.11.day", "maxLength": 16 }, { "path": "slots.11.start", "maxLength": 10, "required": true }, { "path": "slots.11.end", "maxLength": 10 }, { "path": "slots.11.title", "maxLength": 80, "required": true }, { "path": "slots.11.who", "maxLength": 60 }, { "path": "slots.11.room", "maxLength": 24 }, { "path": "slots.11.type", "maxLength": 16 }, { "path": "slots.11.detail", "maxLength": 280 }, { "path": "detailLabel", "maxLength": 14, "required": true }, { "path": "nextLabel", "maxLength": 16 }, { "path": "footnote", "maxLength": 160 }, { "path": "cta.text", "maxLength": 24 }, { "path": "cta2.text", "maxLength": 24 }],
    links: [{ "path": "cta.link", "maxLength": 300 }, { "path": "cta2.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
