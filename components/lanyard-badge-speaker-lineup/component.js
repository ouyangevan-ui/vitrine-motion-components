/*! lanyard-badge-speaker-lineup · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var LanyardBadgeSpeakerLineup = (() => {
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

  // components/lanyard-badge-speaker-lineup/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/lanyard-badge-speaker-lineup/src/runtime/scope.js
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

  // components/lanyard-badge-speaker-lineup/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/lanyard-badge-speaker-lineup/src/runtime/media.js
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

  // components/lanyard-badge-speaker-lineup/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/lanyard-badge-speaker-lineup/src/runtime/form.js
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

  // components/lanyard-badge-speaker-lineup/src/runtime/element.js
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

  // components/lanyard-badge-speaker-lineup/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/lanyard-badge-speaker-lineup/src/effect.js
  var MAX_SPEAKERS = 24;
  var SLOTS = 8;
  var TRACK_SLOTS = 4;
  var SPANS = [["head", 0.14, 0.47], ["keynotes", 0.47, 1.14], ["lineup", 1.14, 2.51], ["foot", 2.51, 2.81]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { lineup: ["lineup", 0.05], "stage-lights": ["keynotes", 0.1], "bio-open": ["lineup", 0.1], track: ["lineup", 0.05] };
  var RAIL_MS = 380;
  var PIN_MS = 160;
  var DROP_MS = 1e3;
  var STEP = 70;
  var STEP_FAST = 40;
  var CORD_MS = 320;
  var BAND_MS = 360;
  var SOFT_MS = 420;
  var LAMP_MS = 760;
  var CONE_MS = 560;
  var SHADE_AT = 420;
  var SHADE_MS = 400;
  var KL_MS = 220;
  var KSWING_MS = 700;
  var SPOT_SWING = 600;
  var PULSE_MS = 600;
  var DOT_MS = 180;
  var LIFT_MS = 300;
  var HOVER_MS = 600;
  var HEAD_MS = 460;
  var HEAD_STEP = 80;
  var FOOT_MS = 420;
  var FOOT_STEP = 90;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var RAIL_EASE = "cubic-bezier(.6,0,.2,1)";
  var LAMP_EASE = "cubic-bezier(.3,1.25,.5,1)";
  var OPEN_EASE = "cubic-bezier(.3,.8,.2,1)";
  var DEF = {
    paper: "#eef0f7",
    ink: "#14143a",
    muted: "#4c4f6b",
    line: "#d3d6e6",
    card: "#ffffff",
    dim: "#dcdde6",
    sheet: "#fdf7e6",
    stage: "#1b1f5e",
    rail: "#2a2d55",
    light: "#ffe9a8",
    tone1: "#ff6b4a",
    tone2: "#46c2b3",
    tone3: "#b49cff",
    tone4: "#ffc93c",
    onTone: "#14143a",
    accent: "#d23a20",
    onAccent: "#ffffff",
    base: "#f6f5f1",
    text: "#1c1b22",
    subtle: "#5c5a66",
    rule: "#d9d7de",
    highlight: "#3b5bdb",
    surface: "#ffffff"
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
  var hsl = (rgb) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return [(h + 360) % 360, s, l];
  };
  var fromHsl = ([h, s, l]) => {
    const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
    const [a, bb, c3] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
    return [a, bb, c3].map((v) => (v + m) * 255);
  };
  var turn = (rgb, deg, satDrop = 0, light = null) => {
    const [h, s, l] = hsl(rgb);
    return fromHsl([(h + deg + 360) % 360, clamp(s * (1 - satDrop), 0, 1), light ?? l]);
  };
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var apart = (list, min) => list.filter((c, i) => list.some((o, j) => j !== i && dist(c, o) < min)).length;
  var deriveTones = (acc) => [acc, turn(acc, 120), turn(acc, -110, 0.2), turn(acc, 45, 0, 0.7)];
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, cd, dm, sh, sg, rl, li, tones, on0, acc, oa0;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const dark = luminance(pg) < 0.18;
      mu = mixRgb(tx, pg, 0.58);
      ln = mixRgb(tx, pg, 0.14);
      cd = dark ? mixRgb(WHITE, pg, 0.06) : mixRgb(WHITE, pg, 0.7);
      dm = mixRgb(tx, pg, 0.12);
      acc = get("highlight");
      if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
      sh = mixRgb(acc, cd, 0.08);
      sg = dark ? mixRgb(BLACK, pg, 0.35) : tx;
      rl = mixRgb(tx, sg, 0.3);
      li = mixRgb(acc, WHITE, 0.25);
      tones = deriveTones(acc);
      const avg = (c) => tones.reduce((s, t) => s + contrast(c, t), 0);
      on0 = avg(tx) >= avg(pg) ? tx : pg;
      oa0 = best(acc, [tx, pg]);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      mu = get("muted");
      ln = get("line");
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.14);
      cd = get("card");
      dm = get("dim");
      sh = get("sheet");
      sg = get("stage");
      rl = get("rail");
      li = get("light");
      tones = [get("tone1"), get("tone2"), get("tone3"), get("tone4")];
      on0 = get("onTone");
      acc = get("accent");
      if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
      oa0 = get("onAccent");
      if (apart(tones, 28) >= 2) tones = deriveTones(tones[0]);
      if (dist(sg, pg) < 28) sg = mixRgb(BLACK, sg, 0.7);
    }
    if (dist(cd, pg) < 8) cd = luminance(pg) > 0.18 ? mixRgb(WHITE, pg, 0.6) : mixRgb(WHITE, pg, 0.08);
    if (dist(dm, cd) < 10) dm = mixRgb(tx, cd, 0.12);
    if (contrast(rl, pg) < 1.5) rl = lift(rl, pg, 1.5);
    mu = lift(mu, pg, 4.5);
    const oa = best(acc, [oa0, tx, pg]);
    const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
    const ct = lift(best(cd, [tx, pg]), cd, 7);
    const out = {
      pg,
      tx,
      mu,
      ln,
      cd,
      ct,
      cm: lift(mu, cd, 4.5),
      dm,
      dt: lift(best(dm, [tx, pg]), dm, 7),
      du: lift(mu, dm, 4.5),
      sh,
      st: lift(best(sh, [tx, pg]), sh, 7),
      sg,
      rl,
      rs: contrast(rl, sg) >= 1.6 ? rl : mixRgb(li, sg, 0.55),
      li,
      lt: lift(best(ln, [tx, pg]), ln, 4.5),
      ac,
      oa,
      ah: mixRgb(tx, ac, 0.15),
      h2: mixRgb(tx, pg, 0.12),
      sx: lift(best(ct, [cd, pg, WHITE]), ct, 4.5)
    };
    if (contrast(oa, out.ah) < 4.5) out.ah = ac;
    tones.forEach((t, i) => {
      out[`t${i + 1}`] = t;
      out[`o${i + 1}`] = lift(best(t, [on0, tx, pg]), t, 4.5);
    });
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Avenir Next", "Segoe UI", "Helvetica Neue", Arial, sans-serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var RAW = [
    "paper",
    "ink",
    "muted",
    "line",
    "card",
    "dim",
    "sheet",
    "stage",
    "rail",
    "light",
    "tone1",
    "tone2",
    "tone3",
    "tone4",
    "on-tone",
    "accent",
    "on-accent",
    "base",
    "text",
    "subtle",
    "rule",
    "highlight",
    "surface"
  ];
  var rawUse = (sel, list) => `${sel}{border:0 solid var(--${list[0]});border-left-color:var(--${list[1] || list[0]});border-right-color:var(--${list[2] || list[0]});border-bottom-color:var(--${list[3] || list[0]});outline-color:var(--${list[4] || list[0]});caret-color:var(--${list[5] || list[0]});${list[6] ? `text-decoration-color:var(--${list[6]})` : ""}}`;
  var RAW_CSS = [[".chapter", 0], [".wrap", 7], [".head", 14], [".lineup", 21]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
  var TONE_CSS = [1, 2, 3, 4].map((i) => `.t${i}{background-color:var(--k-t${i});color:var(--k-o${i})}.art.t${i} .ini{color:var(--k-o${i})}.art.t${i} .mk{fill:var(--k-o${i})}`).join("");
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px);overflow-x:clip}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *,.still,.still *{transition:none!important}
.wrap{position:relative;max-inline-size:1240px;margin:0 auto}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}

.head{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end}
.hl{grid-column:1/8;min-inline-size:0}
.hr{grid-column:8/13;min-inline-size:0;display:flex;justify-content:flex-end}
.eb{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.hd{margin:0;font:700 clamp(40px,5cqi,76px)/1 ${DISPLAY};letter-spacing:-.015em;color:var(--k-tx);overflow-wrap:anywhere}
.in{margin:18px 0 0;max-inline-size:560px;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.chips{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;max-inline-size:100%}
.chip{display:inline-flex;align-items:center;gap:8px;block-size:36px;padding:0 16px;margin:0;border-radius:999px;background-color:var(--k-cd);border:1px solid var(--k-ln);
  color:var(--k-ct);font:600 14px/1 ${BODY};white-space:nowrap;cursor:pointer;transition:background-color 200ms ease,color 200ms ease,border-color 200ms ease}
.chip[aria-checked="true"]{background-color:var(--k-ct);border-color:var(--k-ct);color:var(--k-sx)}
.dot{flex:none;inline-size:10px;block-size:10px;border-radius:50%}
.narrow .head{display:block}
.narrow .hd{font-size:36px;line-height:1.04}
.narrow .in{font-size:16px}
.narrow .hr{display:block;margin-top:20px}
.narrow .chips{justify-content:flex-start}
${TONE_CSS}

.keys{position:relative;margin-top:calc(48px * var(--k-d))}
.stage{position:relative;padding:0 48px calc(56px * var(--k-d));background-color:var(--k-sg);border-radius:calc(var(--k-r) * 1.4);isolation:isolate}
.narrow .stage{padding:0 16px calc(32px * var(--k-d))}
.sbar{position:absolute;left:0;right:0;top:22px;block-size:3px;background-color:var(--k-rs);z-index:3}
.lamp{position:absolute;left:0;top:0;inline-size:24px;block-size:14px;transform-origin:50% 0;z-index:1;pointer-events:none;transition:transform 300ms ${OPEN_EASE}}
.lamp .lh{position:absolute;left:0;top:0;inline-size:24px;block-size:14px;fill:var(--k-rs);z-index:2}
.cone{position:absolute;top:12px;left:12px;inline-size:200px;block-size:300px;margin-left:-100px;opacity:.35;pointer-events:none;
  mix-blend-mode:screen;background-image:linear-gradient(to bottom,var(--k-li) 0%,transparent 85%);clip-path:polygon(48% 0,52% 0,100% 100%,0 100%);transition:clip-path 300ms ${OPEN_EASE}}
.lamp.away{transform:rotate(12deg)}
.lamp.away .cone{clip-path:polygon(48.5% 0,51.5% 0,78% 100%,22% 100%)}
.kgrid{position:relative;z-index:2;list-style:none;margin:0;padding:calc(24px + var(--k-kc)) 0 0;display:grid;column-gap:48px;align-items:stretch}

.lineup{position:relative;margin-top:calc(56px * var(--k-d))}
.grid{list-style:none;margin:0;padding:0;display:grid;column-gap:24px;align-items:stretch}
.grid.single{justify-content:center}
.rail{grid-column:1/-1;position:relative;block-size:8px;margin-top:calc(40px * var(--k-d));z-index:0}
.rail.first{margin-top:0}
.narrow .rail{margin-top:calc(32px * var(--k-d))}
.narrow .rail.first{margin-top:0}
.rl{position:absolute;left:0;right:0;top:3px;block-size:2px;background-color:var(--k-rl);transform-origin:0 50%}
.pin{position:absolute;top:0;inline-size:8px;block-size:8px;border-radius:50%;background-color:var(--k-rl)}
.pin.l{left:-4px}.pin.r{right:-4px}
.badge{position:relative;z-index:1;display:flex;flex-direction:column;min-inline-size:0}
.badge.lifted{z-index:3}
.kbar{position:absolute;left:-16px;right:-16px;top:0;block-size:3px;background-color:var(--k-rs)}
.lift{flex:1;display:flex;flex-direction:column;transition:transform ${LIFT_MS}ms ${OPEN_EASE}}
.lifted .lift{transform:translateY(-6px) rotate(-1.5deg)}
.hang{position:relative;flex:1;display:flex;flex-direction:column;transform-origin:50% 0}
.cord{position:absolute;left:50%;bottom:100%;inline-size:2px;margin-left:-1px;block-size:var(--cl,28px);background-color:var(--k-t4);transform-origin:50% 0;transition:transform ${LIFT_MS}ms ${OPEN_EASE}}
.lifted .cord{transform:translateY(6px) scaleY(var(--cs,.8))}
.card{position:relative;flex:1;display:flex;flex-direction:column;min-inline-size:0;padding:30px 16px 0;background-color:var(--k-cd);border:1px solid var(--k-ln);
  border-radius:var(--k-r);color:var(--k-ct);box-shadow:0 0 0 0 var(--k-li),0 0 0 0 transparent;
  transition:background-color 240ms ease,color 240ms ease,border-color 240ms ease,box-shadow 320ms ease}
.hole{position:absolute;left:50%;top:11px;inline-size:40px;block-size:8px;margin-left:-20px;border-radius:99px;background-color:var(--k-dm);transition:background-color 240ms ease}
.pic{position:relative;flex:none;aspect-ratio:4/3;border-radius:8px;overflow:hidden;container-type:inline-size;isolation:isolate}
.face{position:absolute;inset:0;transition:transform 600ms ${EASE}}
.face>.ph{position:absolute;inset:0;inline-size:100%;block-size:100%}
.face>.ph>img{position:relative;z-index:1;transition:filter 240ms ease}
.art{position:absolute;inset:0;display:block;pointer-events:none;transition:background-color 240ms ease;
  background-image:radial-gradient(circle at calc(50% + var(--sx,0%)) 42%,var(--k-li) 0 28%,transparent 62%)}
.ini{position:absolute;left:0;right:0;top:44%;transform:translateY(-50%);text-align:center;font:700 30cqi/1 ${DISPLAY};letter-spacing:-.02em;white-space:nowrap;transition:color 240ms ease}
.mic2{position:absolute;right:7cqi;bottom:7cqi;inline-size:28px;block-size:28px}
.shade{position:absolute;inset:0;background-color:var(--k-sg);opacity:0;pointer-events:none;z-index:2}
.info{display:flex;flex-direction:column;align-items:flex-start;min-inline-size:0;padding-bottom:16px}
.who{margin-top:14px;min-inline-size:0;inline-size:100%}
.nm{margin:0;font:700 clamp(22px,1.7cqi,26px)/1.08 ${DISPLAY};color:var(--k-ct);overflow-wrap:anywhere;transition:color 240ms ease}
.ro{margin:6px 0 0;font:500 14px/1.4 ${BODY};color:var(--k-cm);overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;transition:color 240ms ease}
.tk{display:flex;align-items:flex-start;gap:8px;margin:12px 0 0;font:600 17px/1.35 ${BODY};color:var(--k-ct);transition:color 240ms ease}
.tk .tt{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;min-inline-size:0}
.mic{flex:none;inline-size:14px;block-size:14px;margin-top:4px;fill:var(--k-ac)}
.rb{display:inline-flex;align-items:center;gap:6px;margin:12px 0 0;padding:2px 0;border:0;background:none;cursor:pointer;color:var(--k-ct);font:600 14px/1.3 ${BODY};transition:color 240ms ease}
.rb .rbt{text-decoration:underline 1.5px;text-decoration-color:var(--k-ac);text-underline-offset:4px;white-space:nowrap}
.rb .pm{font:600 12px/1 ${MONO};inline-size:10px;text-align:center}
.rb.round{flex:none;flex-direction:column;gap:4px;margin:0;padding:0}
.rb.round .pm{inline-size:32px;block-size:32px;border-radius:50%;border:1.5px solid currentColor;display:grid;place-items:center;font-size:16px;transition:background-color 200ms ease}
.rb.round .rbt{font-size:11px;text-decoration:none}
.rbio{margin:12px 0 0;font:400 15px/1.55 ${BODY};color:var(--k-ct);overflow-wrap:anywhere}
.band{position:relative;flex:none;block-size:38px;margin:auto -16px 0;border-radius:0 0 var(--k-r1) var(--k-r1)}
.band.thin{block-size:8px}
.bl{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 14px;border-radius:inherit;transition:background-color 240ms ease,color 240ms ease}
.wh{font:600 13px/1 ${MONO};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-inline-size:0}
.tn{font:600 13px/1 ${BODY};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-inline-size:0;text-align:right}

.key .card{display:grid;grid-template-columns:42% minmax(0,1fr);column-gap:28px;grid-template-rows:1fr auto;row-gap:24px;padding:36px 28px 0;border:0}
.key .hole{inline-size:48px;block-size:10px;margin-left:-24px;top:13px;background-color:var(--k-sg)}
.key .pic{aspect-ratio:4/5;border-radius:10px}
.key .info{padding:2px 0 0}
.key .who{margin-top:14px}
.key .nm{font-size:clamp(32px,3cqi,48px);line-height:1.02}
.key .ro{margin-top:8px;font-size:16px}
.key .tk{margin-top:20px;font:500 clamp(22px,1.9cqi,28px)/1.2 ${DISPLAY};gap:0}
.key .tk .tt{display:block;-webkit-line-clamp:unset}
.q{color:var(--k-ac);font-weight:700}
.kl{display:inline-flex;align-items:center;block-size:26px;padding:0 10px;border-radius:4px;background-color:var(--k-ac);color:var(--k-oa);
  font:600 12px/1 ${MONO};letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;transform-origin:0 50%}
.key .band{grid-column:1/-1;block-size:44px;margin:0 -28px}
.key .wh,.key .tn{font-size:14px}
.key .bl{padding:0 20px}
.kgrid.one{justify-content:center}
.narrow .key .card{display:flex;flex-direction:column;padding:30px 16px 0}
.narrow .key .pic{aspect-ratio:4/3}
.narrow .key .nm{font-size:30px}
.narrow .key .tk{font-size:20px}
.narrow .key .info{padding-bottom:20px}
.narrow .key .band{margin:auto -16px 0}

.compact .card{padding:24px 16px 0;min-block-size:220px}
.narrow .compact .card{min-block-size:200px}
.cr{display:flex;align-items:flex-start;gap:14px;min-inline-size:0;align-self:stretch}
.compact .pic{inline-size:64px;block-size:64px;aspect-ratio:auto;border-radius:50%}
.compact .ini{font-size:22px;top:50%}
.compact .mic2{display:none}
.compact .who{flex:1;inline-size:auto;margin-top:4px}
.compact .nm{font-size:20px;line-height:1.1}
.compact .ro{display:block;font-size:13px;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.compact .info{padding-bottom:14px}
.compact .tk{font-size:15px;margin-top:12px}
.compact .tk .tt{-webkit-line-clamp:2}
.compact .band{block-size:32px}
.compact .wh,.compact .tn{font-size:12px}
.compact .bl{padding:0 12px}

.badge.off .card{background-color:var(--k-dm);color:var(--k-dt)}
.badge.off .nm,.badge.off .tk,.badge.off .rb,.badge.off .rbio{color:var(--k-dt)}
.badge.off .ro{color:var(--k-du)}
.badge.off .hole{background-color:var(--k-ln)}
.badge.off .bl{background-color:var(--k-ln);color:var(--k-lt)}
.badge.off .art{background-color:var(--k-dm)}
.badge.off .art .ini{color:var(--k-du)}
.badge.off .art .mk{fill:var(--k-du)}
.badge.off .ph img{filter:grayscale(1) brightness(.85)}
.lit .badge.on .card{box-shadow:0 0 0 10px var(--k-li),0 18px 40px -12px var(--k-li)}
.hv .badge:hover .face,.hv .badge:focus-within .face,.badge.hov .face{transform:scale(1.03)}

.drawer{grid-column:1/-1;display:grid;grid-template-rows:0fr;transition:grid-template-rows 440ms ${OPEN_EASE}}
.drawer.open{grid-template-rows:1fr}
.dz{min-block-size:0;overflow:hidden}
.dzi{position:relative;padding:22px 0 6px}
.notch{position:absolute;top:9px;left:var(--nx,50%);inline-size:14px;block-size:14px;margin-left:-7px;background-color:var(--k-sh);clip-path:polygon(50% 0,100% 100%,0 100%);
  transform:scale(0);transform-origin:50% 100%;transition:transform 120ms ease-out}
.drawer.open .notch{transform:scale(1);transition-delay:320ms}
.sheet{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;padding:28px 32px;background-color:var(--k-sh);border-radius:var(--k-r);
  color:var(--k-st);clip-path:inset(0 0 100% 0);transition:clip-path 440ms ${OPEN_EASE}}
.drawer.open .sheet{clip-path:inset(0 0 0 0)}
.bio{grid-column:1/9;margin:0;font:400 17px/1.65 ${BODY};color:var(--k-st);overflow-wrap:anywhere;clip-path:inset(0 0 100% 0);transition:clip-path 440ms ${OPEN_EASE}}
.bio.two{column-count:2;column-gap:32px}
.drawer.open .bio,.drawer.open .side .more{clip-path:inset(0 0 0 0)}
.side{grid-column:9/13;display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding-right:48px;min-inline-size:0}
.side .more{clip-path:inset(0 0 100% 0);transition:clip-path 440ms ${OPEN_EASE}}
.more{display:inline-flex;align-items:center;gap:8px;min-block-size:44px;max-inline-size:100%;padding:8px 18px;border-radius:999px;border:1.5px solid var(--k-st);color:var(--k-st);
  font:600 15px/1.2 ${BODY};text-decoration:none;overflow-wrap:anywhere}
.more svg{flex:none;inline-size:12px;block-size:12px}
a.more:hover{background-color:var(--k-h2)}
.card .more{margin-top:12px;border-color:currentColor;color:inherit;font-size:14px;min-block-size:38px}
.x{position:absolute;right:16px;top:16px;inline-size:32px;block-size:32px;border-radius:50%;border:1.5px solid var(--k-st);background:none;color:var(--k-st);display:grid;place-items:center;cursor:pointer;padding:0}
.x svg{inline-size:12px;block-size:12px}
.narrow .sheet{display:block;padding:24px 18px}
.narrow .bio{padding-right:36px}
.narrow .side{padding:16px 0 0}
.narrow .side .more{align-self:stretch;justify-content:center}
.narrow .bio.two{column-count:1}

.foot{display:flex;flex-direction:column;align-items:center;text-align:center;margin-top:calc(88px * var(--k-d))}
.fn{margin:0;max-inline-size:680px;font:500 clamp(22px,2cqi,30px)/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.narrow .fn{font-size:20px}
.btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:22px}
.btns:first-child{margin-top:0}
.cta{display:inline-flex;align-items:center;justify-content:center;min-block-size:52px;padding:10px 28px;border-radius:999px;font:700 15px/1.25 ${BODY};text-decoration:none;
  overflow-wrap:anywhere;transition:background-color 160ms ease,transform 80ms ease}
.cta.c1{background-color:var(--k-ac);color:var(--k-oa)}
.cta.c2{border:1.5px solid var(--k-tx);color:var(--k-tx)}
a.cta.c1:hover{background-color:var(--k-ah)}
a.cta.c2:hover{background-color:var(--k-h2)}
a.cta:active{transform:translateY(1px)}
.narrow .btns{flex-direction:column;align-self:stretch}

.head.pend .hz,.foot.pend .fz{clip-path:inset(0 0 100% 0)}
.stage.pend .lamp.l0{transform:rotate(-22deg)}
.stage.pend .lamp.l1{transform:rotate(22deg)}
.stage.pend .cone{clip-path:polygon(48% 0,52% 0,50.4% 100%,49.6% 100%)}
.stage.pend .shade{opacity:.6}
.stage.pend .kl{transform:scale(.6)}
.rail.pend .rl{transform:scaleX(0)}
.rail.pend .pin{transform:scale(0)}
.badge.pend .hang{transform:translateY(-40px) rotate(-7deg)}
.noswing .badge.pend .hang{transform:translateY(-12px)}
.badge.pend .cord{transform:scaleY(0)}
.badge.pend .bl{clip-path:inset(0 100% 0 0)}
`;
  var MIC = '<svg class="mic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8.5" y="2" width="7" height="12" rx="3.5"/><path d="M5 10.5h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.9V20h3v2H8v-2h3v-2.6a7 7 0 0 1-6-6.9z"/></svg>';
  var MIC_ART = '<svg class="mic2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect class="mk" x="8.5" y="2" width="7" height="12" rx="3.5"/><path class="mk" d="M5 10.5h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.9V20h3v2H8v-2h3v-2.6a7 7 0 0 1-6-6.9z"/></svg>';
  var ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 6h7.4M6.2 2.8 9.4 6 6.2 9.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CROSS = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var LAMP_HEAD = '<svg class="lh" viewBox="0 0 24 14" aria-hidden="true" focusable="false"><path d="M8 0h8l8 14H0z"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var trim = (value) => String(value ?? "").trim();
  var esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
  function initialsOf(name) {
    return String(name ?? "").trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => Array.from(w)[0] || "").join("");
  }
  function trackIndex(value, names) {
    const s = trim(value);
    if (!s) return -1;
    if (/^[1-4]$/.test(s)) return Number(s) - 1;
    return names.findIndex((n) => n && n.toLowerCase() === s.toLowerCase());
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 16, 0, 24);
    const kWanted = ["0", "1", "2"].includes(String(motion.keynotes)) ? Number(motion.keynotes) : 2;
    const tracksWanted = motion.tracks !== false;
    const lights = motion.lights !== false;
    const swing = motion.swing !== false && !lite;
    const width0 = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = width0 < 720;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `lb${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const stash = (path) => {
      const box = hidden(make("span", "stash"));
      box.append(ctx.text("span", "", path));
      return box;
    };
    const srOnly = (text) => make("span", "sr-only", text);
    const copyOf = (el, path) => {
      delete el.dataset.field;
      el.dataset.fieldCopy = path;
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable && !still], ["noswing", !swing], ["lit", lights]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.style.setProperty("--k-r1", `${Math.max(radius - 1, 0)}px`);
    chapter.style.setProperty("--k-kc", `${Math.round((narrow ? 40 : 52) * density)}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const names = Array.from({ length: TRACK_SLOTS }, (_, n) => trim(config.tracks?.[n]?.name));
    const named = names.map((n, i) => n ? i : -1).filter((i) => i >= 0);
    const chipsOn = tracksWanted && named.length >= 2;
    const list = (Array.isArray(config.speakers) ? config.speakers : []).slice(0, MAX_SPEAKERS).map((p) => p && typeof p === "object" ? p : {});
    const shownList = list.map((p, k) => ({ k, p })).filter((x) => filled(x.p.name));
    const kn = Math.min(kWanted, shownList.length);
    const speakers = shownList.map(({ k, p }, i) => {
      const ti = tracksWanted ? trackIndex(p.track, names) : -1;
      const inTrack = ti >= 0 && Boolean(names[ti]);
      return { k, p, i, key: i < kn, ti: inTrack ? ti : -1, tone: inTrack ? ti + 1 : 1 };
    });
    const keys = speakers.filter((s) => s.key), regs = speakers.filter((s) => !s.key);
    const compact = narrow || regs.length >= 13;
    const tracksMain = /* @__PURE__ */ new Set();
    const stashBox = make("div", "stashes");
    wrap.append(stashBox);
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const hz = [];
    const hl = make("div", "hl");
    if (filled(config.eyebrow)) {
      const eb = ctx.text("p", "eb hz", "eyebrow");
      hl.append(eb);
      hz.push(eb);
    }
    const hd = ctx.text("h2", "hd hz", "heading");
    hd.id = `${id}-h`;
    hl.append(hd);
    hz.push(hd);
    if (filled(config.intro)) {
      const it = ctx.text("p", "in hz", "intro");
      hl.append(it);
      hz.push(it);
    }
    head.append(hl);
    const chips = [];
    if (chipsOn) {
      const hr = make("div", "hr hz");
      const box = make("div", "chips");
      box.setAttribute("role", "radiogroup");
      const roomsTpl = trim(config.a11y?.rooms);
      if (roomsTpl) {
        const nm = roomsTpl.replace(/{heading}/g, trim(config.heading)).replace(/\s+/g, " ").trim();
        if (nm) box.setAttribute("aria-label", nm);
      }
      const addChip = (view2, path) => {
        const btn = make("button", "chip");
        btn.type = "button";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", "false");
        btn.tabIndex = -1;
        let dot = null;
        if (view2 >= 0) {
          dot = hidden(make("i", `dot t${view2 + 1}`));
          btn.append(dot);
        }
        btn.append(ctx.text("span", "cl", path));
        box.append(btn);
        chips.push({ view: view2, btn, dot });
      };
      if (filled(config.allLabel)) addChip(-1, "allLabel");
      for (const n of named) {
        addChip(n, `tracks.${n}.name`);
        tracksMain.add(n);
      }
      hr.append(box);
      head.append(hr);
      hz.push(hr);
    } else if (filled(config.allLabel)) stashBox.append(stash("allLabel"));
    wrap.append(head);
    const keysBox = make("div", "keys");
    keysBox.dataset.actBlock = "keynotes";
    let stage = null, kgrid = null;
    const lamps = [];
    if (keys.length) {
      stage = make("div", "stage");
      stage.append(hidden(make("i", "sbar")));
      kgrid = make("ul", "kgrid");
      if (filled(config.keynoteLabel)) kgrid.setAttribute("aria-label", trim(config.keynoteLabel));
      stage.append(kgrid);
      keysBox.append(stage);
    } else keysBox.style.marginTop = "0px";
    wrap.append(keysBox);
    const lineup = make("div", "lineup");
    lineup.dataset.actBlock = "lineup";
    const grid = make("ul", "grid");
    if (filled(config.heading)) grid.setAttribute("aria-label", trim(config.heading));
    lineup.append(grid);
    const live = make("p", "sr-only");
    const numFmt = (() => {
      try {
        return new Intl.NumberFormat(document.documentElement.lang || "en");
      } catch {
        return new Intl.NumberFormat("en");
      }
    })();
    live.setAttribute("aria-live", "polite");
    lineup.append(live);
    if (!regs.length) lineup.style.marginTop = "0px";
    wrap.append(lineup);
    const foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    const fz = [];
    if (filled(config.footnote)) {
      const fn = ctx.text("p", "fn fz", "footnote");
      foot.append(fn);
      fz.push(fn);
    }
    const btns = make("div", "btns");
    for (const [key, cls] of [["cta", "c1"], ["cta2", "c2"]]) {
      if (!filled(config[key]?.text)) continue;
      const href = ctx.href(`${key}.link`);
      const btn = make(href ? "a" : "span", `cta ${cls} fz`);
      if (href) btn.href = href;
      btn.append(ctx.text("span", "", `${key}.text`));
      btns.append(btn);
      fz.push(btn);
    }
    if (btns.childElementCount) foot.append(btns);
    wrap.append(foot);
    let bioMain = false, klMain = false;
    const trackSeen = /* @__PURE__ */ new Set();
    function buildBadge(s) {
      const { k, p, tone } = s;
      const base = `speakers.${k}`;
      const name = trim(p.name);
      const li = make("li", `badge${s.key ? " key" : ""}${!s.key && compact ? " compact" : ""}`);
      li.dataset.k = String(k);
      const lift2 = make("div", "lift");
      const hang = make("div", "hang");
      const cord = hidden(make("i", "cord"));
      const card = make("article", "card");
      card.append(hidden(make("i", "hole")));
      const pic = make("div", "pic");
      const face = make("div", "face");
      let art = null, photo = null;
      const artHtml = `<span class="art t${tone}" aria-hidden="true"><span class="ini">${esc(initialsOf(name))}</span>${MIC_ART}</span>`;
      if (k < SLOTS && p.media && typeof p.media === "object") {
        const box = ctx.slot(`${base}.media`, { className: "ph" });
        const img = box.querySelector("img");
        if (hasImg(p.media)) {
          photo = img;
          if (img && !filled(p.media.alt)) img.alt = `${name}${filled(p.role) ? `, ${trim(p.role)}` : ""}`;
        } else {
          box.classList.add("empty");
          box.insertAdjacentHTML("afterbegin", artHtml);
          if (img) img.alt = "";
        }
        face.append(box);
      } else face.insertAdjacentHTML("afterbegin", artHtml);
      art = face.querySelector(".art");
      pic.append(face);
      let shade = null;
      if (s.key) {
        shade = hidden(make("i", "shade"));
        pic.append(shade);
      }
      const info = make("div", "info");
      let kl = null;
      if (s.key && filled(config.keynoteLabel)) {
        kl = ctx.text("span", "kl", "keynoteLabel");
        if (klMain) copyOf(kl, "keynoteLabel");
        else klMain = true;
        info.append(kl);
      }
      const who = make("div", "who");
      const h3 = make("h3", "nm");
      h3.append(ctx.text("span", "", `${base}.name`));
      who.append(h3);
      if (filled(p.role) || filled(p.org)) {
        const ro = make("p", "ro");
        if (filled(p.role)) ro.append(ctx.text("span", "", `${base}.role`));
        if (filled(p.role) && filled(p.org)) ro.append(hidden(make("span", "", ", ")));
        if (filled(p.org)) ro.append(ctx.text("span", "", `${base}.org`));
        who.append(ro);
      }
      if (filled(p.talk)) {
        const tk = make("p", "tk");
        if (s.key) {
          const tt = make("span", "tt");
          tt.append(hidden(make("span", "q", "“")), ctx.text("span", "", `${base}.talk`), hidden(make("span", "q", "”")));
          tk.append(tt);
        } else {
          tk.insertAdjacentHTML("afterbegin", MIC);
          tk.append(ctx.text("span", "tt", `${base}.talk`));
        }
        info.append(who, tk);
      } else info.append(who);
      let rb = null, drawer = null;
      if (filled(p.bio)) {
        if (still) {
          info.append(ctx.text("p", "rbio", `${base}.bio`));
          const more = moreLink(s);
          if (more) info.append(more);
        } else {
          const round = compact && !s.key;
          rb = make("button", round ? "rb round" : "rb");
          rb.type = "button";
          rb.setAttribute("aria-expanded", "false");
          rb.setAttribute("aria-label", filled(config.bioLabel) ? `${trim(config.bioLabel)}: ${name}` : name);
          const rbt = ctx.text("span", "rbt", "bioLabel");
          if (bioMain) copyOf(rbt, "bioLabel");
          else {
            bioMain = true;
            rbt.setAttribute("aria-hidden", "true");
          }
          const pm = hidden(make("span", "pm", "+"));
          if (round) rb.append(pm, rbt);
          else rb.append(rbt, pm);
          drawer = buildDrawer(s);
          rb.setAttribute("aria-controls", drawer.li.id);
        }
      }
      const band = make("div", "band");
      const bl = make("div", `bl t${tone}`);
      const showTrack = s.ti >= 0;
      if (!filled(p.when) && !showTrack) band.classList.add("thin");
      if (filled(p.when)) bl.append(ctx.text("span", "wh", `${base}.when`));
      if (showTrack) {
        const tn = make("span", "tn", names[s.ti]);
        if (tracksMain.has(s.ti) || trackSeen.has(s.ti)) {
          tn.dataset.fieldCopy = `tracks.${s.ti}.name`;
          tn.setAttribute("aria-hidden", "true");
          bl.append(srOnly(`, ${names[s.ti]}`));
        } else {
          tn.dataset.field = `tracks.${s.ti}.name`;
          trackSeen.add(s.ti);
        }
        bl.append(tn);
      }
      band.append(bl);
      card.append(stash(`${base}.track`));
      if (!s.key && compact) {
        const cr = make("div", "cr");
        cr.append(pic, who);
        if (rb) cr.append(rb);
        info.prepend(cr);
        card.append(info, band);
      } else {
        if (rb) info.append(rb);
        card.append(pic, info, band);
      }
      hang.append(cord, card);
      lift2.append(hang);
      li.append(lift2);
      const b = { s, li, lift: lift2, hang, cord, card, pic, face, art, photo, shade, kl, rb, drawer, bl, state: "done" };
      if (rb) scope.listen(rb, "click", () => toggleBio(b));
      if (hoverable && !still) {
        scope.listen(li, "pointerenter", () => {
          if (!busyIn(hang)) swingOnce(b, 2, HOVER_MS);
        });
        scope.listen(li, "focusin", () => {
          if (!busyIn(hang)) swingOnce(b, 2, HOVER_MS);
        });
        if (art) {
          scope.listen(li, "pointermove", (event) => {
            const r = li.getBoundingClientRect();
            art.style.setProperty("--sx", `${clamp((event.clientX - r.left - r.width / 2) / r.width * 12, -6, 6).toFixed(1)}%`);
          });
          scope.listen(li, "pointerleave", () => art.style.removeProperty("--sx"));
        }
      }
      return b;
    }
    function moreLink(s) {
      const { k, p } = s;
      if (!filled(p.more?.text)) return null;
      const href = ctx.href(`speakers.${k}.more.link`);
      const a = make(href ? "a" : "span", "more");
      if (href) a.href = href;
      a.append(ctx.text("span", "", `speakers.${k}.more.text`));
      a.insertAdjacentHTML("beforeend", ARROW);
      return a;
    }
    function buildDrawer(s) {
      const { k, p } = s;
      const li = make("li", "drawer");
      li.id = `${id}-d${k}`;
      const dz = make("div", "dz");
      dz.inert = true;
      const dzi = make("div", "dzi");
      const notch = hidden(make("i", "notch"));
      const sheet = make("div", "sheet");
      sheet.setAttribute("role", "region");
      const bioTpl = trim(config.a11y?.bio);
      if (bioTpl) sheet.setAttribute("aria-label", bioTpl.replace(/{name}/g, trim(p.name)).replace(/\s+/g, " ").trim());
      const bio = ctx.text("p", String(p.bio).length > 320 && !narrow ? "bio two" : "bio", `speakers.${k}.bio`);
      const side = make("div", "side");
      const more = moreLink(s);
      if (more) side.append(more);
      const href = more?.getAttribute("href") || "";
      if (href) more.removeAttribute("href");
      const x = make("button", "x");
      x.type = "button";
      x.disabled = true;
      if (filled(config.a11y?.close)) x.setAttribute("aria-label", trim(config.a11y.close));
      x.innerHTML = CROSS;
      sheet.append(bio, side, x);
      dzi.append(notch, sheet);
      dz.append(dzi);
      li.append(dz);
      return { li, dz, notch, sheet, x, more, href };
    }
    const keyBadges = keys.map(buildBadge);
    const regBadges = regs.map(buildBadge);
    const all = [...keyBadges, ...regBadges];
    for (const b of keyBadges) {
      kgrid.append(b.li);
      if (b.drawer) kgrid.append(b.drawer.li);
    }
    for (const b of regBadges) {
      grid.append(b.li);
      if (b.drawer) grid.append(b.drawer.li);
    }
    for (const b of all) if (b.drawer) scope.listen(b.drawer.x, "click", () => closeBio(true));
    if (filled(config.keynoteLabel) && !klMain) stashBox.append(stash("keynoteLabel"));
    if (!bioMain) stashBox.append(stash("bioLabel"));
    for (const key of ["rooms", "bio", "close", "all", "count"]) if (filled(config.a11y?.[key])) stashBox.append(stash(`a11y.${key}`));
    for (const n of named) if (!tracksMain.has(n) && !trackSeen.has(n)) stashBox.append(stash(`tracks.${n}.name`));
    if (stage && lights) keyBadges.forEach((b, j) => {
      const el = hidden(make("div", `lamp l${j}`));
      el.insertAdjacentHTML("afterbegin", LAMP_HEAD);
      const cone = make("i", "cone");
      el.append(cone);
      stage.append(el);
      lamps.push({ el, cone, b });
    });
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    let rows = [], rails = [], layoutKey = "";
    function colsFor(w) {
      const r = regBadges.length;
      if (narrow) return { cols: 1, single: false };
      if (r <= 3) return { cols: Math.max(1, Math.min(r, 3)), single: true };
      if (w >= 1100) return { cols: r <= 6 ? 3 : 4, single: false };
      return { cols: r <= 12 ? 2 : 3, single: false };
    }
    function layout(force = false) {
      const w = widthNow();
      const { cols, single } = colsFor(w);
      const key = `${cols}|${single}`;
      if (key === layoutKey && !force) return false;
      const fresh = layoutKey === "";
      layoutKey = key;
      if (!fresh) settleRows();
      grid.style.gridTemplateColumns = single ? `repeat(${cols}, minmax(0, 380px))` : `repeat(${cols}, minmax(0, 1fr))`;
      grid.classList.toggle("single", single);
      for (const r of rails) r.remove();
      rails = [];
      rows = [];
      regBadges.forEach((b, i) => {
        const ri = Math.floor(i / cols), j = i % cols;
        if (!rows[ri]) rows[ri] = { ri, badges: [], rail: null, key: `row-${ri}` };
        rows[ri].badges.push(b);
        b.li.style.order = String(ri * 100 + 10 + j);
        if (b.drawer) b.drawer.li.style.order = String(ri * 100 + 70 + j);
      });
      for (const row of rows) {
        const g = narrow ? row.ri % 3 : 0;
        if (g === 0) {
          const rail = hidden(make("li", `rail${row.ri === 0 ? " first" : ""}`));
          rail.append(make("i", "rl"), make("i", "pin l"), make("i", "pin r"));
          rail.style.order = String(row.ri * 100);
          grid.append(rail);
          rails.push(rail);
          row.rail = rail;
        }
        for (const b of row.badges) {
          const cl = narrow ? g === 1 ? 30 : 18 : 24;
          b.li.style.marginTop = `${cl}px`;
          b.li.style.setProperty("--cl", `${g === 0 ? cl + 4 : cl + 2}px`);
          b.li.style.setProperty("--cs", String(Math.max(0.2, 1 - 6 / (cl + 4))));
        }
      }
      if (kgrid) {
        const kc = narrow ? 1 : keyBadges.length;
        kgrid.style.gridTemplateColumns = kc === 2 ? "repeat(2, minmax(0, 1fr))" : "minmax(0, 820px)";
        kgrid.classList.toggle("one", kc !== 2);
        keyBadges.forEach((b, j) => {
          const ri = narrow ? j : 0, jj = narrow ? 0 : j;
          b.li.style.order = String(ri * 100 + 10 + jj);
          if (b.drawer) b.drawer.li.style.order = String(ri * 100 + 70 + jj);
          b.li.querySelector(":scope > .kbar")?.remove();
          if (narrow && j > 0) {
            b.li.prepend(hidden(make("i", "kbar")));
            b.li.style.marginTop = "36px";
            b.li.style.paddingTop = "32px";
            b.li.style.setProperty("--cl", "33px");
          } else {
            b.li.style.marginTop = "0px";
            b.li.style.paddingTop = "0px";
            b.li.style.setProperty("--cl", `calc(var(--k-kc) + 2px)`);
          }
          b.li.style.setProperty("--cs", "0.85");
        });
      }
      return true;
    }
    function placeLamps() {
      if (!stage) return;
      const sr = stage.getBoundingClientRect();
      for (const lamp of lamps) {
        const r = lamp.b.li.getBoundingClientRect();
        if (!r.width) continue;
        const kb = lamp.b.li.querySelector(":scope > .kbar");
        const barY = kb ? r.top - sr.top + 1 : 22;
        lamp.el.style.left = `${(r.left - sr.left + r.width / 2 - 12).toFixed(1)}px`;
        lamp.el.style.top = `${(barY + 2).toFixed(1)}px`;
        const wCone = r.width + (narrow ? 60 : 260), hCone = Math.max(120, r.bottom - sr.top - barY - 10);
        lamp.cone.style.width = `${wCone.toFixed(0)}px`;
        lamp.cone.style.marginLeft = `${(-wCone / 2).toFixed(0)}px`;
        lamp.cone.style.height = `${hCone.toFixed(0)}px`;
      }
    }
    const running = /* @__PURE__ */ new Map();
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0;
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
    function animate(el, frames, duration, delay = 0, easing = EASE, done = null) {
      if (!el || typeof el.animate !== "function") {
        done?.();
        return null;
      }
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: "backwards" });
      let over = false;
      const end = () => {
        if (over) return;
        over = true;
        running.delete(anim);
        done?.();
      };
      running.set(anim, end);
      scope.animation(anim);
      anim.addEventListener("finish", end);
      anim.addEventListener("cancel", end);
      startLoop();
      return anim;
    }
    function finishAll() {
      for (let round = 0; round < 4 && running.size; round++) for (const [anim, end] of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
        end();
      }
      running.clear();
    }
    const busyIn = (el) => [...running.keys()].some((a) => a.effect?.target === el);
    function swingOnce(b, deg, ms, delay = 0) {
      if (still || !swing) return;
      animate(b.hang, [{ transform: "none" }, { transform: `rotate(${deg}deg)`, offset: 0.25 }, { transform: `rotate(${-deg * 0.6}deg)`, offset: 0.55 }, { transform: `rotate(${deg * 0.25}deg)`, offset: 0.8 }, { transform: "none" }], ms, delay, "ease-out");
    }
    const riseClip = (el, delay, ms, px = 10) => animate(el, [{ transform: `translateY(${px}px)`, clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(0 0 -20% 0)" }], ms, delay, EASE);
    function playHead(instant) {
      if (instant || still) return;
      hz.forEach((el, i) => riseClip(el, i * HEAD_STEP, HEAD_MS, 12));
    }
    function playFoot(instant) {
      if (instant || still) return;
      fz.forEach((el, i) => riseClip(el, i * FOOT_STEP, FOOT_MS));
    }
    const CONE_FULL = "polygon(48% 0, 52% 0, 100% 100%, 0% 100%)", CONE_LINE = "polygon(48% 0, 52% 0, 50.4% 100%, 49.6% 100%)";
    function playStage(instant) {
      if (instant || still) return;
      lamps.forEach((lamp, j) => {
        const from = j === 0 ? -22 : 22;
        if (!lite) animate(lamp.el, [{ transform: `rotate(${from}deg)` }, { transform: "rotate(0deg)" }], LAMP_MS, 0, LAMP_EASE);
        animate(lamp.cone, [{ clipPath: CONE_LINE }, { clipPath: CONE_FULL }], lite ? 300 : CONE_MS, 0, EASE);
      });
      const at = lamps.length && !lite ? SHADE_AT : 0;
      for (const b of keyBadges) {
        if (b.shade) animate(b.shade, [{ opacity: 0.6 }, { opacity: 0 }], SHADE_MS, at, "ease-out");
        if (b.kl) animate(b.kl, [{ transform: "scale(.6)" }, { transform: "scale(1.08)", offset: 0.7 }, { transform: "none" }], KL_MS, at, "ease-out");
        if (swing) animate(b.hang, [{ transform: "none" }, { transform: "rotate(2deg)", offset: 0.3 }, { transform: "rotate(-1.2deg)", offset: 0.65 }, { transform: "none" }], KSWING_MS, at - 200, "ease-in-out");
      }
    }
    function playRow(row, instant) {
      if (instant || still) return;
      const rail = row.rail;
      if (rail) {
        animate(rail.querySelector(".rl"), [{ transform: "scaleX(0)" }, { transform: "none" }], RAIL_MS, 0, RAIL_EASE);
        rail.querySelectorAll(".pin").forEach((pin, n) => animate(pin, [{ transform: "scale(0)" }, { transform: "scale(1.3)", offset: 0.6 }, { transform: "none" }], PIN_MS, n ? RAIL_MS - 60 : 40, "ease-out"));
      }
      const fast = row.badges.length > 4 || regBadges.length > 12;
      const t0 = rail ? RAIL_MS * 0.5 : 0, step = fast ? STEP_FAST : STEP;
      row.badges.forEach((b, j) => {
        const d = t0 + j * step;
        if (swing) {
          animate(b.hang, [
            { transform: "translateY(-40px) rotate(-7deg)", easing: "cubic-bezier(.55,0,1,.45)" },
            { transform: "translateY(0) rotate(4.5deg)", offset: 0.42, easing: "cubic-bezier(.3,0,.4,1)" },
            { transform: "translateY(0) rotate(-2.5deg)", offset: 0.64, easing: "cubic-bezier(.3,0,.4,1)" },
            { transform: "translateY(0) rotate(1deg)", offset: 0.82, easing: "cubic-bezier(.3,0,.4,1)" },
            { transform: "none" }
          ], DROP_MS, d, "linear");
        } else animate(b.hang, [{ transform: "translateY(-12px)" }, { transform: "none" }], SOFT_MS, d, EASE);
        animate(b.cord, [{ transform: "scaleY(0)" }, { transform: "none" }], CORD_MS, d, EASE);
        animate(b.bl, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], BAND_MS, d + (swing ? 380 : 160), "cubic-bezier(.45,0,.2,1)");
      });
    }
    const blocks = [];
    function buildBlocks() {
      blocks.length = 0;
      blocks.push({ key: "head", el: head, cls: [head], at: 0.2, play: playHead });
      if (stage) blocks.push({ key: "stage", el: stage, cls: [stage], at: 0.3, play: playStage });
      for (const row of rows) blocks.push({ key: row.key, row, el: row.badges[0].li, cls: [...row.rail ? [row.rail] : [], ...row.badges.map((b) => b.li)], at: 0.25, play: (instant) => playRow(row, instant) });
      blocks.push({ key: "foot", el: foot, cls: [foot], at: 0.2, play: playFoot });
      for (const b of blocks) b.state = memo.has(b.key) ? "done" : "idle";
    }
    const rectOf = (b) => {
      if (!b.row) return b.el.getBoundingClientRect();
      const rs = b.cls.map((el) => el.getBoundingClientRect());
      return { top: Math.min(...rs.map((r) => r.top)), bottom: Math.max(...rs.map((r) => r.bottom)), height: Math.max(...rs.map((r) => r.bottom)) - Math.min(...rs.map((r) => r.top)) };
    };
    function begin(b, instant) {
      b.state = "done";
      memo.add(b.key);
      for (const el of b.cls) el.classList.remove("pend");
      b.play(instant);
    }
    function prime() {
      if (still) {
        for (const b of blocks) {
          b.state = "done";
          memo.add(b.key);
        }
        return;
      }
      const vh = window.innerHeight, now = [];
      for (const b of blocks) {
        if (b.state === "done") continue;
        const r = rectOf(b);
        if (r.top >= vh) {
          b.state = "pending";
          for (const el of b.cls) el.classList.add("pend");
        } else if (r.bottom > 0) now.push(b);
        else {
          b.state = "done";
          memo.add(b.key);
        }
      }
      for (const b of now) begin(b, false);
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const b of blocks) {
        if (b.state !== "pending") continue;
        const r = rectOf(b);
        if (r.bottom <= 0) begin(b, true);
        else if (vh - r.top >= b.at * Math.min(r.height || 1, vh)) begin(b, instant);
      }
    }
    function settleRows() {
      for (const b of blocks) if (b.row && b.state === "pending") begin(b, true);
      finishAll();
    }
    function settleAll() {
      for (const b of blocks) if (b.state === "pending") begin(b, true);
      finishAll();
    }
    let view = -1;
    function setChips(v) {
      if (!chips.length) return;
      const on = chips.find((c) => c.view === v) || null;
      chips.forEach((c, n) => {
        c.btn.setAttribute("aria-checked", String(c === on));
        c.btn.tabIndex = c === on || !on && n === 0 ? 0 : -1;
      });
    }
    function select(v, mode = "pull") {
      view = v;
      setChips(v);
      const pull = mode === "pull" && !still;
      for (const b of all) {
        const isOn = v >= 0 && b.s.ti === v;
        b.li.classList.toggle("on", isOn);
        b.li.classList.toggle("off", v >= 0 && !isOn);
        if (pull && isOn && swing) swingOnce(b, 2.5, SPOT_SWING, 60);
      }
      lamps.forEach((lamp) => {
        const isOn = v >= 0 && lamp.b.s.ti === v;
        lamp.el.classList.toggle("away", v >= 0 && !isOn);
        if (pull && isOn) animate(lamp.cone, [{ opacity: 0.35 }, { opacity: 0.5 }, { opacity: 0.35 }], PULSE_MS, 0, "ease-in-out");
      });
      if (pull) {
        const c = chips.find((x) => x.view === v);
        if (c?.dot) animate(c.dot, [{ transform: "scale(1.4)" }, { transform: "none" }], DOT_MS, 0, "ease-out");
      }
      const count = all.filter((b) => b.s.ti === v).length;
      const fillIn = (tpl) => tpl.replace(/{n}/g, numFmt.format(count)).replace(/{total}/g, numFmt.format(all.length)).replace(/{room}/g, names[v] || "").replace(/\s+/g, " ").trim();
      live.textContent = mode === "pull" ? v < 0 ? fillIn(trim(config.a11y?.all)) : fillIn(trim(config.a11y?.count)) || names[v] || "" : "";
    }
    chips.forEach((c, n) => {
      scope.listen(c.btn, "click", () => select(c.view === view && !filled(config.allLabel) ? -1 : c.view, "pull"));
      scope.listen(c.btn, "keydown", (event) => {
        const map = { ArrowRight: n + 1, ArrowDown: n + 1, ArrowLeft: n - 1, ArrowUp: n - 1, Home: 0, End: chips.length - 1 };
        if (!(event.key in map)) return;
        event.preventDefault();
        const next = chips[clamp(map[event.key], 0, chips.length - 1)];
        next.btn.focus({ preventScroll: true });
        select(next.view, "pull");
      });
    });
    let openB = null;
    function placeNotch(b) {
      const dr = b.drawer.li.getBoundingClientRect(), r = b.li.getBoundingClientRect();
      b.drawer.notch.style.setProperty("--nx", `${(r.left - dr.left + r.width / 2).toFixed(1)}px`);
    }
    function setOpen(b, on, instant = false) {
      if (!b?.drawer) return;
      if (instant) chapter.classList.add("now");
      if (on) placeNotch(b);
      b.drawer.li.classList.toggle("open", on);
      b.drawer.dz.inert = !on;
      b.drawer.x.disabled = !on;
      if (b.drawer.more && b.drawer.href) {
        if (on) b.drawer.more.setAttribute("href", b.drawer.href);
        else b.drawer.more.removeAttribute("href");
      }
      b.rb.setAttribute("aria-expanded", String(on));
      b.rb.querySelector(".pm").textContent = on ? "−" : "+";
      b.li.classList.toggle("lifted", on);
      if (instant) {
        void chapter.offsetWidth;
        scope.later(() => chapter.classList.remove("now"), 60);
      }
    }
    function openBio(b, instant = false) {
      if (openB === b) return;
      if (openB) closeBio(false, instant);
      openB = b;
      setOpen(b, true, instant);
    }
    function closeBio(focus = false, instant = false) {
      const b = openB;
      if (!b) return;
      openB = null;
      setOpen(b, false, instant);
      if (!instant) swingOnce(b, 1.5, 500, LIFT_MS - 60);
      if (focus) b.rb.focus({ preventScroll: true });
    }
    function toggleBio(b) {
      if (openB === b) closeBio(false);
      else openBio(b);
    }
    scope.listen(chapter, "keydown", (event) => {
      if (event.key === "Escape" && openB) {
        event.preventDefault();
        closeBio(true);
      }
    });
    layout(true);
    buildBlocks();
    select(-1, "now");
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (!still) {
        if (jump) {
          triggers(true);
          finishAll();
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
        }
      } else if (busy() && now - lastFrame > STALL) finishAll();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      const y = window.scrollY;
      if (layout()) {
        buildBlocks();
        for (const b of blocks) if (b.row) {
          b.state = "done";
          memo.add(b.key);
        }
      }
      placeLamps();
      if (openB) placeNotch(openB);
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
    };
    let lastW = -1;
    const onResize = () => {
      const w = widthNow();
      if (w < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    };
    scope.listen(window, "resize", onResize);
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          onResize();
        } else placeLamps();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    lastW = chapter.clientWidth;
    placeLamps();
    prime();
    let frozen = false;
    function freeze() {
      lamps.forEach((lamp, j) => {
        lamp.el.style.transform = `rotate(${j === 0 ? -9 : 9}deg)`;
        lamp.cone.style.clipPath = "polygon(48% 0, 52% 0, 76% 100%, 24% 100%)";
      });
      for (const b of keyBadges) {
        if (b.shade) b.shade.style.opacity = "0.3";
        if (b.kl) b.kl.style.transform = "scale(.85)";
      }
      frozen = true;
    }
    function unfreeze() {
      if (!frozen) return;
      lamps.forEach((lamp) => {
        lamp.el.style.transform = "";
        lamp.cone.style.clipPath = "";
      });
      for (const b of keyBadges) {
        if (b.shade) b.shade.style.opacity = "";
        if (b.kl) b.kl.style.transform = "";
      }
      frozen = false;
    }
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
    const centre = (el) => docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2;
    function resetState() {
      settleAll();
      unfreeze();
      chapter.classList.add("now");
      if (openB) closeBio(false, true);
      select(-1, "now");
      for (const b of all) b.li.classList.remove("hov");
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 60);
    }
    const bioTarget = () => regBadges.find((b) => b.s.i === 2 && b.drawer) || regBadges.find((b) => b.drawer) || keyBadges.find((b) => b.drawer) || null;
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(head) - 0.18 * vh;
      else if (key === "keynotes" || key === "stage-lights") y = docTop(keysBox) - (stage ? 0.1 : 0.4) * vh;
      else if (key === "foot") y = docTop(foot) - 0.5 * vh;
      else if (key === "bio-open" && openB) {
        const top = docTop(openB.li) - 0.06 * vh, bottom = docTop(openB.drawer.li) + openB.drawer.li.offsetHeight;
        y = Math.max(top, bottom - 0.96 * vh);
        y = Math.min(y, top + 0.3 * vh);
      } else y = docTop(regBadges.length ? lineup : keysBox) - 0.08 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, chapterEnd());
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      resetState();
      if (key === "stage-lights") freeze();
      if (key === "track" && named.length) select(named[1] ?? named[0], "now");
      if (key === "bio-open") {
        const b = bioTarget();
        if (b) openBio(b, true);
      }
      const y = posFor(key);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const scrollToY = (y) => {
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastEventAt = performance.now();
      }
    };
    const into = (el) => scrollToY(Math.min(maxScroll(), Math.max(0, centre(el))));
    const reveal = (path) => {
      const key = String(path || "");
      settleAll();
      unfreeze();
      let m;
      if (m = /^speakers\.(\d+)(?:\.(.+))?$/.exec(key)) {
        const b = all.find((x) => x.s.k === Number(m[1]));
        if (!b) {
          scrollToY(locate("lineup"));
          return;
        }
        if (/^(bio|more\.)/.test(m[2] || "") && b.drawer) {
          select(-1, "now");
          openBio(b, true);
          scrollToY(Math.min(maxScroll(), Math.max(0, Math.max(docTop(b.li) - 0.06 * window.innerHeight, docTop(b.drawer.li) + b.drawer.li.offsetHeight - 0.96 * window.innerHeight))));
        } else {
          into(b.li);
          if (m[2] !== "media") swingOnce(b, 2, HOVER_MS);
        }
      } else if ((m = /^tracks\.(\d+)/.exec(key)) && names[Number(m[1])]) {
        if (chips.length) {
          select(Number(m[1]), "pull");
          into(head);
        } else {
          const b = all.find((x) => x.s.ti === Number(m[1]));
          into(b ? b.li : head);
        }
      } else if (key === "allLabel") {
        if (chips.length) select(-1, "pull");
        into(head);
      } else if (key === "keynoteLabel" && stage) into(stage);
      else if (key === "bioLabel") {
        const b = all.find((x) => x.rb);
        into(b ? b.li : lineup);
      } else if (/^(footnote|cta\.|cta2\.)/.test(key)) into(foot);
      else into(head);
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/lanyard-badge-speaker-lineup/src/index.js
  var defaults = {
    "eyebrow": "Speakers",
    "heading": "Who's on stage this year",
    "intro": "Two days, three rooms and a lineup of people who make things for a living. Pick a room to see who's in it.",
    "allLabel": "All speakers",
    "tracks": [
      {
        "name": "Main Stage"
      },
      {
        "name": "Studio"
      },
      {
        "name": "Workshops"
      },
      {
        "name": ""
      }
    ],
    "keynoteLabel": "Keynote",
    "bioLabel": "Read bio",
    "speakers": [
      {
        "name": "Odile Marchetti",
        "role": "Design Director",
        "org": "Fernway Studio",
        "talk": "Slow interfaces for a fast world",
        "when": "Day 1 · 09:30",
        "track": "1",
        "bio": "Odile leads a small studio that designs tools for archivists, librarians and anyone who works with a lot of old paper. Before that she spent a decade on public transport signage. She is happiest when a design gets out of the way.",
        "more": {
          "text": "Website",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Kwame Asante-Reid",
        "role": "Head of Research",
        "org": "Tallyport",
        "talk": "What we learned by deleting half our product",
        "when": "Day 2 · 09:30",
        "track": "1",
        "bio": "Kwame runs research for a payroll company used by thousands of small businesses. Last year his team argued for removing features instead of adding them, and kept the data to prove it. He will show what happened next.",
        "more": {
          "text": "Website",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Hana Lindqvist",
        "role": "Product Designer",
        "org": "Moorgate Health",
        "talk": "Designing forms people actually finish",
        "when": "Day 1 · 11:00",
        "track": "1",
        "bio": "Hana designs patient-facing forms for a hospital group. Her favorite metric is the number of phone calls a form makes unnecessary.",
        "more": {
          "text": "Talk details",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Rafael Ibarra",
        "role": "Creative Technologist",
        "org": "Independent",
        "talk": "Building with cardboard, tape and a browser",
        "when": "Day 1 · 14:00",
        "track": "2",
        "bio": "Rafael builds quick, physical mock-ups for museums and theaters. He will bring a box of cardboard and show how much you can learn before writing a line of production code.",
        "more": {
          "text": "Website",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Mei Tanaka-Hall",
        "role": "Content Designer",
        "org": "Brightwater Council",
        "talk": "Plain words for difficult letters",
        "when": "Day 1 · 15:30",
        "track": "2",
        "bio": "Mei rewrites the letters that local government sends when something has gone wrong: unpaid bills, missed appointments, appeals. She collects before-and-after examples.",
        "more": {
          "text": "Talk details",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Sean O'Fallon",
        "role": "Accessibility Lead",
        "org": "Lantern Books",
        "talk": "Hands-on: testing with a screen reader",
        "when": "Day 2 · 10:30",
        "track": "3",
        "bio": "Sean has tested reading apps with blind and low-vision readers for eight years. Bring a laptop: this workshop is mostly doing, with very little talking.",
        "more": {
          "text": "Workshop page",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Priya Venkataraman",
        "role": "Design Systems Lead",
        "org": "Quillfeather",
        "talk": "A design system for a team of three",
        "when": "Day 2 · 13:30",
        "track": "1",
        "bio": "Priya looks after the design system at a small software company where everyone has two jobs. Her talk is about doing just enough, and writing it down.",
        "more": {
          "text": "Website",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Tomasz Wierzba",
        "role": "Illustrator",
        "org": "Kestrel & Co.",
        "talk": "Hands-on: drawing icons that say one thing",
        "when": "Day 2 · 15:00",
        "track": "3",
        "bio": "Tomasz has drawn icon sets for transit maps, banks and a very popular weather app. In this workshop you will draw, swap and redraw until every icon says one thing clearly.",
        "more": {
          "text": "Workshop page",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      }
    ],
    "footnote": "Tickets include every talk, both days. Workshops have limited seats.",
    "cta": {
      "text": "Get tickets",
      "link": "#"
    },
    "cta2": {
      "text": "See the programme",
      "link": "#"
    },
    "a11y": {
      "rooms": "{heading} rooms",
      "bio": "{name} bio",
      "close": "Close bio",
      "all": "All {total} speakers",
      "count": "{n} of {total} speakers: {room}"
    },
    "style": {
      "paper": "#eef0f7",
      "ink": "#14143a",
      "muted": "#4c4f6b",
      "line": "#d3d6e6",
      "card": "#ffffff",
      "dim": "#dcdde6",
      "sheet": "#fdf7e6",
      "stage": "#1b1f5e",
      "rail": "#2a2d55",
      "light": "#ffe9a8",
      "tone1": "#ff6b4a",
      "tone2": "#46c2b3",
      "tone3": "#b49cff",
      "tone4": "#ffc93c",
      "onTone": "#14143a",
      "accent": "#d23a20",
      "onAccent": "#ffffff",
      "base": "#f6f5f1",
      "text": "#1c1b22",
      "subtle": "#5c5a66",
      "rule": "#d9d7de",
      "highlight": "#3b5bdb",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 16,
      "keynotes": "2",
      "tracks": true,
      "lights": true,
      "swing": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-lanyard-badge-speaker-lineup",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "allLabel", "maxLength": 18 }, { "path": "tracks.0.name", "maxLength": 20 }, { "path": "tracks.1.name", "maxLength": 20 }, { "path": "tracks.2.name", "maxLength": 20 }, { "path": "tracks.3.name", "maxLength": 20 }, { "path": "keynoteLabel", "maxLength": 16 }, { "path": "bioLabel", "maxLength": 16, "required": true }, { "path": "speakers.0.name", "maxLength": 32 }, { "path": "speakers.0.role", "maxLength": 40 }, { "path": "speakers.0.org", "maxLength": 40 }, { "path": "speakers.0.talk", "maxLength": 90 }, { "path": "speakers.0.when", "maxLength": 28 }, { "path": "speakers.0.track", "maxLength": 24 }, { "path": "speakers.0.bio", "maxLength": 600 }, { "path": "speakers.0.more.text", "maxLength": 24 }, { "path": "speakers.1.name", "maxLength": 32 }, { "path": "speakers.1.role", "maxLength": 40 }, { "path": "speakers.1.org", "maxLength": 40 }, { "path": "speakers.1.talk", "maxLength": 90 }, { "path": "speakers.1.when", "maxLength": 28 }, { "path": "speakers.1.track", "maxLength": 24 }, { "path": "speakers.1.bio", "maxLength": 600 }, { "path": "speakers.1.more.text", "maxLength": 24 }, { "path": "speakers.2.name", "maxLength": 32 }, { "path": "speakers.2.role", "maxLength": 40 }, { "path": "speakers.2.org", "maxLength": 40 }, { "path": "speakers.2.talk", "maxLength": 90 }, { "path": "speakers.2.when", "maxLength": 28 }, { "path": "speakers.2.track", "maxLength": 24 }, { "path": "speakers.2.bio", "maxLength": 600 }, { "path": "speakers.2.more.text", "maxLength": 24 }, { "path": "speakers.3.name", "maxLength": 32 }, { "path": "speakers.3.role", "maxLength": 40 }, { "path": "speakers.3.org", "maxLength": 40 }, { "path": "speakers.3.talk", "maxLength": 90 }, { "path": "speakers.3.when", "maxLength": 28 }, { "path": "speakers.3.track", "maxLength": 24 }, { "path": "speakers.3.bio", "maxLength": 600 }, { "path": "speakers.3.more.text", "maxLength": 24 }, { "path": "speakers.4.name", "maxLength": 32 }, { "path": "speakers.4.role", "maxLength": 40 }, { "path": "speakers.4.org", "maxLength": 40 }, { "path": "speakers.4.talk", "maxLength": 90 }, { "path": "speakers.4.when", "maxLength": 28 }, { "path": "speakers.4.track", "maxLength": 24 }, { "path": "speakers.4.bio", "maxLength": 600 }, { "path": "speakers.4.more.text", "maxLength": 24 }, { "path": "speakers.5.name", "maxLength": 32 }, { "path": "speakers.5.role", "maxLength": 40 }, { "path": "speakers.5.org", "maxLength": 40 }, { "path": "speakers.5.talk", "maxLength": 90 }, { "path": "speakers.5.when", "maxLength": 28 }, { "path": "speakers.5.track", "maxLength": 24 }, { "path": "speakers.5.bio", "maxLength": 600 }, { "path": "speakers.5.more.text", "maxLength": 24 }, { "path": "speakers.6.name", "maxLength": 32 }, { "path": "speakers.6.role", "maxLength": 40 }, { "path": "speakers.6.org", "maxLength": 40 }, { "path": "speakers.6.talk", "maxLength": 90 }, { "path": "speakers.6.when", "maxLength": 28 }, { "path": "speakers.6.track", "maxLength": 24 }, { "path": "speakers.6.bio", "maxLength": 600 }, { "path": "speakers.6.more.text", "maxLength": 24 }, { "path": "speakers.7.name", "maxLength": 32 }, { "path": "speakers.7.role", "maxLength": 40 }, { "path": "speakers.7.org", "maxLength": 40 }, { "path": "speakers.7.talk", "maxLength": 90 }, { "path": "speakers.7.when", "maxLength": 28 }, { "path": "speakers.7.track", "maxLength": 24 }, { "path": "speakers.7.bio", "maxLength": 600 }, { "path": "speakers.7.more.text", "maxLength": 24 }, { "path": "footnote", "maxLength": 140 }, { "path": "cta.text", "maxLength": 24 }, { "path": "cta2.text", "maxLength": 24 }, { "path": "a11y.rooms", "maxLength": 40 }, { "path": "a11y.bio", "maxLength": 40 }, { "path": "a11y.close", "maxLength": 24 }, { "path": "a11y.all", "maxLength": 40 }, { "path": "a11y.count", "maxLength": 48 }],
    links: [{ "path": "speakers.0.more.link", "maxLength": 300 }, { "path": "speakers.1.more.link", "maxLength": 300 }, { "path": "speakers.2.more.link", "maxLength": 300 }, { "path": "speakers.3.more.link", "maxLength": 300 }, { "path": "speakers.4.more.link", "maxLength": 300 }, { "path": "speakers.5.more.link", "maxLength": 300 }, { "path": "speakers.6.more.link", "maxLength": 300 }, { "path": "speakers.7.more.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }, { "path": "cta2.link", "maxLength": 300 }],
    slots: [{ "path": "speakers.0.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "speakers.1.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "speakers.2.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "speakers.3.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "speakers.4.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "speakers.5.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "speakers.6.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "speakers.7.media", "width": 800, "height": 1e3, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
