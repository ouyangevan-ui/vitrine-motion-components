/*! turning-seal-credential-ledger · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TurningSealCredentialLedger = (() => {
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

  // components/turning-seal-credential-ledger/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/turning-seal-credential-ledger/src/runtime/scope.js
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

  // components/turning-seal-credential-ledger/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/turning-seal-credential-ledger/src/runtime/media.js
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

  // components/turning-seal-credential-ledger/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/turning-seal-credential-ledger/src/runtime/form.js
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

  // components/turning-seal-credential-ledger/src/runtime/element.js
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

  // components/turning-seal-credential-ledger/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/turning-seal-credential-ledger/src/effect.js
  var MAX_CR = 8;
  var MAX_PR = 4;
  var MARKS = ["key", "columns", "laurel", "shield", "ribbon", "check", "rosette"];
  var POLL = 150;
  var STALL = 100;
  var HALF = 58;
  var JUMP = 0.3;
  var COUNT_MS = 900;
  var COUNT_DELAY = 120;
  var seg = (v, a, b) => clamp((v - a) / (b - a));
  var easeOut = (t) => 1 - (1 - t) ** 2;
  var smooth = (t) => t * t * (3 - 2 * t);
  var r2 = (v) => Math.round(v * 100) / 100;
  var r4 = (v) => Math.round(v * 1e4) / 1e4;
  var f1 = (v) => Math.round(v * 10) / 10;
  var xy = (p) => `${f1(p[0])} ${f1(p[1])}`;
  var filled = (v) => typeof v === "string" && v.trim() !== "";
  var fill = (template, map) => String(template).replace(/\{(\w+)\}/g, (all, key) => key in map ? map[key] : all);
  var SVG_NS = "http://www.w3.org/2000/svg";
  var CREDS = [
    { kind: "License", mark: "key", year: "2010", name: "Sample: Licensed to practice by the state board", issuer: "Issued by the state licensing board (sample)", number: "No. 000-0000 (sample)", verify: "#" },
    { kind: "Insurance", mark: "shield", year: "", name: "Sample: Insured for professional liability", issuer: "Policy details on request (sample)", number: "", verify: "" },
    { kind: "Membership", mark: "laurel", year: "2020", name: "Sample: Member of the regional professional association", issuer: "Listed in the member directory (sample)", number: "Member No. 0000 (sample)", verify: "" },
    { kind: "Training", mark: "check", year: "", name: "Sample: Completed continuing education every year", issuer: "Course provider named here (sample)", number: "", verify: "" },
    { kind: "Partner", mark: "ribbon", year: "", name: "Sample: Approved partner of a named institution", issuer: "For schools, agencies or referral partners (sample)", number: "", verify: "" }
  ];
  var CRED_EXAMPLES = [
    null,
    null,
    null,
    null,
    null,
    { kind: "Recognition", mark: "rosette", year: "", name: "Sample: Listed in an independent peer-review directory", issuer: "Directory named here (sample)", number: "", verify: "" },
    { kind: "Registration", mark: "columns", year: "", name: "Sample: Registered with the national regulator", issuer: "Regulator named here (sample)", number: "Reg. 0000 (sample)", verify: "" },
    { kind: "Permit", mark: "key", year: "", name: "Sample: Holds a current city trade permit", issuer: "City permits office (sample)", number: "", verify: "" }
  ];
  var SAMPLE_NAMES = new Set([...CREDS, ...CRED_EXAMPLES].filter(Boolean).map((c) => c.name.trim().toLowerCase()));
  var isReal = (c) => filled(c.name) && !/^\s*sample\b/i.test(c.name) && !SAMPLE_NAMES.has(c.name.trim().toLowerCase());
  var PREVIEWS = [["pressed", "sealed", 0.917], ["turning", "credential-2", 0.3306], ["signed", "promises", 0.9095]];
  var PREVIEW_ACT = Object.fromEntries(PREVIEWS.map(([id, act]) => [id, act]));
  var DEF = {
    paper: "#f1ece2",
    ink: "#1d2521",
    muted: "#5b605a",
    line: "#cfc7b8",
    ghost: "#afa797",
    seal: "#b23a26",
    tint: "#e7e0d2",
    accent: "#1f5a4a",
    base: "#f7f4ee",
    text: "#1c1f24",
    subtle: "#5a5f68",
    rule: "#dcd7cd",
    highlight: "#9b3d2b",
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
  var gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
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
    let pg, tx, mu, ln, gh, sl, tn, ac;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.16);
      gh = own("ghost", "rule", "line") ? get("ghost") : mixRgb(tx, pg, 0.32);
      const hl = get("highlight");
      sl = lift(hl, pg, 4.5);
      if (contrast(sl, pg) < 4.5) sl = tx;
      ac = mixRgb(hl, tx, 0.65);
      const sf = get("surface");
      tn = own("tint", "surface") ? get("tint") : within(sf, pg, 1.03, 1.6) ? sf : mixRgb(sl, pg, 0.08);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("base"), get("text")]), pg, 7);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line");
      ln = within(line, pg, 1.08, 2.6) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.16);
      const ghost = get("ghost");
      gh = within(ghost, pg, 1.3, 4) && sameSide(ghost, pg, tx) ? ghost : mixRgb(tx, pg, 0.32);
      sl = get("seal");
      if (gap(sl, pg) < 48) sl = mixRgb(away(pg), sl, 0.5);
      const tint = get("tint");
      tn = within(tint, pg, 1.01, 1.6) ? tint : mixRgb(sl, pg, 0.08);
      ac = get("accent");
      if (gap(ac, pg) < 48) ac = mixRgb(tx, ac, 0.6);
    }
    mu = lift(mu, pg, 4.5);
    sl = lift(sl, pg, 4.5);
    if (contrast(sl, tn) < 3) tn = mixRgb(pg, tn, 0.6);
    ac = lift(ac, pg, 3);
    const oa = contrast(pg, ac) >= 4.5 ? pg : lift(best(ac, [pg, tx]), ac, 4.5);
    const out = { pg, tx, mu, ln, gh, sl, tn, ac, oa };
    for (const key of Object.keys(out)) out[key] = hexOf(out[key]);
    return out;
  }
  var P = (r, deg, c = 200) => {
    const a = deg * Math.PI / 180;
    return [c + r * Math.sin(a), c - r * Math.cos(a)];
  };
  var arcD = (r, a0, a1) => `M${xy(P(r, a0))}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${xy(P(r, a1))}`;
  var sectorD = (r0, r1, a0, a1) => {
    const L = a1 - a0 > 180 ? 1 : 0;
    return `M${xy(P(r1, a0))}A${r1} ${r1} 0 ${L} 1 ${xy(P(r1, a1))}L${xy(P(r0, a1))}A${r0} ${r0} 0 ${L} 0 ${xy(P(r0, a0))}Z`;
  };
  var circD = (cx, cy, r) => `M${f1(cx + r)} ${f1(cy)}A${r} ${r} 0 1 1 ${f1(cx - r)} ${f1(cy)}A${r} ${r} 0 1 1 ${f1(cx + r)} ${f1(cy)}`;
  var polarD = (cx, cy, f, N) => {
    let d = "";
    for (let i = 0; i <= N; i++) {
      const th = i / N * 2 * Math.PI, r = f(th);
      d += `${i ? "L" : "M"}${f1(cx + r * Math.sin(th))} ${f1(cy - r * Math.cos(th))}`;
    }
    return d + "Z";
  };
  var starD = (cx, cy, R, r, points) => {
    let d = "";
    for (let i = 0; i < points * 2; i++) {
      const a = i * Math.PI / points, rr = i % 2 ? r : R;
      d += `${i ? "L" : "M"}${f1(cx + rr * Math.sin(a))} ${f1(cy - rr * Math.cos(a))}`;
    }
    return d + "Z";
  };
  var teethD = (count, rIn, rCtl, c) => {
    let d = `M${xy(P(rIn, 0, c))}`;
    const step = 360 / count;
    for (let i = 0; i < count; i++) d += `Q${xy(P(rCtl, i * step + step / 2, c))} ${xy(P(rIn, (i + 1) * step, c))}`;
    return d + "Z";
  };
  var TEETH = teethD(60, 192, 204, 200);
  var TICKS = Array.from({ length: 120 }, (_, i) => `M${xy(P(140, i * 3))}L${xy(P(146, i * 3))}`).join("");
  var ROSE = [
    polarD(200, 200, (t) => 104 + 26 * Math.sin(12 * t), 480),
    polarD(200, 200, (t) => 104 + 26 * Math.sin(12 * t + Math.PI / 12), 480),
    polarD(200, 200, (t) => 70 + 14 * Math.sin(18 * t), 480)
  ];
  var laurel = () => {
    const out = [];
    const branch = (flip) => {
      const P0 = [46, 80], C1 = [16, 62], P2 = [31, 19];
      const mx = (p) => flip ? [96 - p[0], p[1]] : p;
      const q = (t) => [0, 1].map((i) => (1 - t) ** 2 * P0[i] + 2 * (1 - t) * t * C1[i] + t * t * P2[i]);
      const dq = (t) => [0, 1].map((i) => 2 * (1 - t) * (C1[i] - P0[i]) + 2 * t * (P2[i] - C1[i]));
      let stem = "";
      for (let i = 0; i <= 20; i++) stem += `${i ? "L" : "M"}${xy(mx(q(i / 20)))}`;
      out.push(stem);
      for (let i = 0; i < 7; i++) {
        const t = 0.14 + i * 0.12, b = q(t), g = dq(t), len = Math.hypot(g[0], g[1]), u = [g[0] / len, g[1] / len];
        const ang = (i % 2 ? 1 : -1) * 0.78, dir = [u[0] * Math.cos(ang) - u[1] * Math.sin(ang), u[0] * Math.sin(ang) + u[1] * Math.cos(ang)];
        const L = 11.5 - i * 0.5, W = 3.4, mid = [b[0] + dir[0] * L / 2, b[1] + dir[1] * L / 2], nrm = [-dir[1], dir[0]];
        const tip = [b[0] + dir[0] * L, b[1] + dir[1] * L];
        out.push(`M${xy(mx(b))}Q${xy(mx([mid[0] + nrm[0] * W, mid[1] + nrm[1] * W]))} ${xy(mx(tip))}Q${xy(mx([mid[0] - nrm[0] * W, mid[1] - nrm[1] * W]))} ${xy(mx(b))}`);
      }
    };
    branch(false);
    branch(true);
    out.push("M40 84Q48 78 56 84M44 82L38 91M52 82L58 91");
    return out;
  };
  var BADGES = {
    key: { lines: [circD(30, 48, 15), polarD(30, 48, (t) => 8 + 2.2 * Math.sin(6 * t), 96), "M45 48H85", "M51 43V53", "M85 48V61H78V56M71 48V58"] },
    columns: { lines: ["M16 34L48 15L80 34Z", "M20 39H76", "M27 43V70M40 43V70M56 43V70M69 43V70", "M18 74H78M13 80H83"] },
    laurel: { lines: laurel() },
    shield: { lines: ["M48 13L78 23V47C78 66 65 78 48 85C31 78 18 66 18 47V23Z", "M48 21L71 29V47C71 61 61 71 48 77C35 71 25 61 25 47V29Z", "M34 52L48 41L62 52M34 60L48 49L62 60"] },
    ribbon: { lines: [starD(48, 40, 24, 20, 12), circD(48, 40, 13), "M39 59L32 86L40 80L46 88L47 63", "M57 59L64 86L56 80L50 88L49 63"] },
    check: { lines: [circD(48, 48, 27), "M35 49L44 58L62 38"], dots: [circD(48, 48, 37)] },
    rosette: { lines: [polarD(48, 48, (t) => 26 + 6 * Math.sin(8 * t), 240), polarD(48, 48, (t) => 17 + 4 * Math.sin(8 * t + Math.PI / 8), 200), circD(48, 48, 5)] }
  };
  var KIND_MARK = [
    [/licen[cs]|permit|regist/i, "key"],
    [/accredit|standard|regulat/i, "columns"],
    [/member|associat|guild|societ/i, "laurel"],
    [/insur|bond|guarant|warrant/i, "shield"],
    [/partner|affiliat|referr/i, "ribbon"],
    [/certif|train|educat|course|exam|qualif/i, "check"],
    [/award|recogn|prize|honou?r/i, "rosette"]
  ];
  var markOf = (c, i) => {
    const m = String(c.mark || "").trim().toLowerCase();
    if (MARKS.includes(m)) return m;
    for (const [re, mk] of KIND_MARK) if (re.test(String(c.kind || ""))) return mk;
    return MARKS[i % MARKS.length];
  };
  var flourishD = (seed, w, h) => {
    const rnd = (i) => {
      const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    const loops = 3 + seed % 3, pad = w * 0.05, span = w * 0.58;
    const a = span / (loops * 2 * Math.PI), bx = a * (1.25 + 0.35 * rnd(1)), by = h * (0.34 + 0.06 * rnd(2)), cy = h * 0.52, slant = 0.42;
    const pts = [], N = loops * 40, amp = Array.from({ length: loops + 1 }, (_, j) => 0.62 + 0.38 * rnd(10 + j));
    for (let i = 0; i <= N; i++) {
      const u = i / N * loops, j = Math.min(loops - 1, Math.floor(u)), f = u - j, ph = u * 2 * Math.PI;
      const env = (amp[j] * (1 - f) + amp[j + 1] * f) * (0.8 + 0.2 * Math.sin(Math.PI * i / N));
      const y = cy + by * env * Math.cos(ph);
      pts.push([pad + a * ph - bx * Math.sin(ph) + (cy - y) * slant, y]);
    }
    const [ex, ey] = pts[pts.length - 1], tx = w - pad, ty = h * (0.3 + 0.12 * rnd(3)), cx = ex + (tx - ex) * 0.35, cyy = h * 0.96;
    for (let i = 1; i <= 24; i++) {
      const u = i / 24;
      pts.push([(1 - u) ** 2 * ex + 2 * (1 - u) * u * cx + u * u * tx, (1 - u) ** 2 * ey + 2 * (1 - u) * u * cyy + u * u * ty]);
    }
    return pts.map((p, i) => `${i ? "L" : "M"}${xy(p)}`).join("");
  };
  var MEDAL = { teeth: teethD(36, 69, 76, 80), ring: circD(80, 80, 62), inner: circD(80, 80, 57) };
  var MINI = { teeth: teethD(24, 17, 21.5, 20), rose: polarD(20, 20, (t) => 11 + 2.6 * Math.sin(8 * t), 160), star: starD(20, 20, 4.6, 1.9, 8) };
  var WAVES = Array.from({ length: 9 }, (_, i) => {
    const y0 = (i + 0.5) * 184 / 9;
    let d = "";
    for (let x = -4; x <= 332; x += 4) d += `${x === -4 ? "M" : "L"}${x} ${f1(y0 + 4 * Math.sin(2 * Math.PI * (x / 48 + i / 9)))}`;
    return d;
  });
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Helvetica Neue", "Segoe UI", system-ui, -apple-system, Arial, sans-serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var css = `
:host{display:block}
.chapter{position:relative;overflow-x:clip;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(var(--pad,128px) * var(--dens,1)) var(--m,80px);
  border:0 solid;border-color:var(--paper) var(--ink) var(--muted) var(--line);outline:0 solid var(--ghost);caret-color:var(--seal);
  --ghT:color-mix(in srgb,var(--k-tx) 30%,transparent)}
.inner{position:relative;max-inline-size:1280px;margin-inline:auto}
.sr{position:absolute;left:-9999px;top:auto;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}

.topline{block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.ebrow{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:20px}
.eyebrow{margin:0;font:500 12px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-sl)}
.count{display:inline-flex;align-items:center;box-sizing:border-box;min-block-size:30px;max-inline-size:100%;margin:0;padding:5px 13px;border-radius:999px;border:1px solid var(--k-ln);
  font:500 12px/1.25 ${MONO};letter-spacing:.04em;color:var(--k-tx);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.hrow{margin-top:24px}
.head{padding:0 28px;margin-bottom:28px}
.narrow .head{padding:0;margin:20px 0 0}
.heading{margin:0;font:400 var(--fh,64px)/1.02 ${DISPLAY};letter-spacing:-.02em;color:var(--k-tx)}
.w{display:inline-block;vertical-align:top;max-inline-size:100%;overflow:clip;padding-block:.08em .14em;margin-block:-.08em -.14em}
.wi{display:inline-block;overflow-wrap:anywhere}
.intro{margin:18px 0 0;max-inline-size:520px;font:400 17px/1.55 ${BODY};color:var(--k-mu)}

.ledger{position:relative;display:grid;grid-template-columns:40% 60%;margin-top:28px;
  border:0 solid;border-color:var(--tint) var(--accent) var(--base) var(--text);outline:0 solid var(--subtle);caret-color:var(--rule)}
.rule{position:absolute;top:0;bottom:0;inline-size:1px;background:var(--k-ln);transform-origin:50% 0;pointer-events:none}
.rightcol{grid-column:2;grid-row:1;min-inline-size:0}
.sealcol{grid-column:1;grid-row:1}
.board{position:relative}
.r1{left:40%}.r2{left:50%}.r3{left:calc(100% - 1px)}
.mirror .ledger{grid-template-columns:60% 40%}
.mirror .rightcol{grid-column:1}
.mirror .sealcol{grid-column:2}
.mirror .r1{left:60%}.mirror .r3{left:0}
.sealcol{position:sticky;top:var(--stick,194px);align-self:start;padding-inline-end:48px;z-index:1;
  border:0 solid;border-color:var(--highlight) var(--surface) var(--paper) var(--paper)}
.mirror .sealcol{padding-inline:48px 0}
.free .sealcol{position:relative;top:auto}
.sealwrap{inline-size:var(--D,464px)}
.mirror .sealwrap{margin-inline-start:auto}
.sealbox{position:relative;inline-size:var(--D,464px);block-size:var(--D,464px)}
.layer{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;overflow:visible}
.ringL,.roseL{will-change:transform}
.seal-svg path,.seal-svg circle{fill:none;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}
.emb path,.emb circle{stroke:var(--k-gh)}
.ink path,.ink circle{stroke:var(--k-sl)}
.tth{stroke-width:1}
.thin{stroke-width:.75}
.tk{stroke-width:.5}
.rose path{stroke-width:.6}
.ua{stroke:var(--k-gh);stroke-width:.75}
.ia{stroke:var(--k-sl);stroke-width:1.25}
.sf{fill:var(--k-sl)!important;fill-opacity:.1;stroke:none;transition:fill-opacity .16s}
.st{fill:var(--k-sl)!important;stroke:none}
.rt{font:500 11px ${MONO};letter-spacing:.2em;text-transform:uppercase;fill:var(--k-sl);dominant-baseline:central;transition:fill .16s}
.sg.hot .sf{fill-opacity:.22}
.sg.hot .rt{fill:var(--k-tx)}
.disc{fill:var(--k-pg)!important;stroke:var(--k-sl);stroke-width:1}
.ink{opacity:1;transition:opacity .36s ease-out}
.emb{opacity:0;transition:opacity .36s ease-out}
.open .ink{opacity:0;transition-duration:.24s}
.open .emb{opacity:1;transition-duration:.24s}
.halo{position:absolute;inset:0;border-radius:50%;border:6px solid var(--k-sl);opacity:0;pointer-events:none}
.halo.pa{animation:tsHaloA .65s cubic-bezier(.2,.7,.3,1)}
.halo.pb{animation:tsHaloB .65s cubic-bezier(.2,.7,.3,1)}
@keyframes tsHaloA{from{opacity:.35;transform:scale(1)}to{opacity:0;transform:scale(1.14)}}
@keyframes tsHaloB{from{opacity:.35;transform:scale(1)}to{opacity:0;transform:scale(1.14)}}
.sealbox.pa{animation:tsPressA .42s}
.sealbox.pb{animation:tsPressB .42s}
@keyframes tsPressA{0%{transform:scale(1);animation-timing-function:cubic-bezier(.2,.7,.3,1)}28%{transform:scale(1.035);animation-timing-function:cubic-bezier(.3,1.4,.5,1)}100%{transform:scale(1)}}
@keyframes tsPressB{0%{transform:scale(1);animation-timing-function:cubic-bezier(.2,.7,.3,1)}28%{transform:scale(1.035);animation-timing-function:cubic-bezier(.3,1.4,.5,1)}100%{transform:scale(1)}}
.center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.dots{position:absolute;left:30%;top:30%;inline-size:40%;block-size:40%;border-radius:50%;border:1px dotted var(--k-gh);pointer-events:none}
.fig{position:relative;margin:0;font:500 var(--fz,78px)/.9 ${DISPLAY};font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:var(--k-tx);white-space:nowrap}
.fv{display:inline-block}
.fgh,.fct{position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none}
.fgh{text-align:center;color:var(--k-gh);opacity:0}
.fct{text-align:end;color:var(--k-tx);visibility:hidden}
.open .fv,.cnt .fv{clip-path:inset(0 0 100% 0)}
.open .fgh{opacity:1}
.cnt .fct{visibility:visible}
.cnt .fgh{opacity:0}
.flab{margin:8px 0 0;max-inline-size:calc(var(--D,464px) * .36);font:500 10.5px/1.35 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu)}
.cstar{inline-size:calc(var(--D,464px) * .16);block-size:calc(var(--D,464px) * .16)}
.cstar path{fill:none;stroke:var(--k-sl);stroke-width:1.5;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.cstar .fillstar{fill:var(--k-sl);stroke:none}
.note{margin:24px 0 0;max-inline-size:340px;font:400 14.5px/1.5 ${BODY};color:var(--k-mu)}
.ptr{position:absolute;top:calc(var(--D,464px) / 2 - 6px);left:var(--ptrX,468px);inline-size:10px;block-size:12px;background:var(--k-ac);
  clip-path:polygon(0 50%,100% 0,100% 100%);pointer-events:none}
.mirror .ptr{clip-path:polygon(100% 50%,0 0,0 100%)}
.pln{position:absolute;top:calc(var(--D,464px) / 2 - .5px);left:var(--plL,478px);right:var(--plR,0px);block-size:1px;background:var(--k-ac);transform-origin:0 50%;pointer-events:none}
.mirror .pln{transform-origin:100% 50%}
.free .ptr,.free .pln{display:none}

.creds{list-style:none;margin:0;padding:var(--L,48px) 0 0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.cr{align-self:start;padding:0 28px;min-inline-size:0}
.cr>article{position:relative}
.cline{block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.plate{position:relative;display:grid;place-items:center;margin-top:16px;aspect-ratio:328 / 184;border-radius:var(--rad,2px);background:var(--k-tn);overflow:hidden;will-change:transform}
.wave{position:absolute;left:0;top:0;inline-size:100%;block-size:100%}
.wave path{fill:none;stroke:var(--k-ln);stroke-width:.5;vector-effect:non-scaling-stroke}
.badge{position:relative;inline-size:min(48%,158px);aspect-ratio:1 / 1}
.badge svg{display:block;inline-size:100%;block-size:100%;overflow:visible}
.msv path{fill:none;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.mhi path{stroke:var(--k-pg);stroke-width:1.6}
.mlo path{stroke:var(--k-gh);stroke-width:1.2}
.mink path{stroke:var(--k-sl);stroke-width:1.5}
.mink .mdisc{fill:var(--k-sl);fill-opacity:.08;stroke:none}
.msv .dt{stroke-dasharray:0 7.5}
.bsv path{fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.bsv .bg path{stroke:var(--k-gh)}
.bsv .bi path{stroke:var(--k-sl)}
.bsv .dt{stroke-dasharray:0 7.5}
.cr.hot .badge{animation:tsWob .36s ease}
@keyframes tsWob{0%,100%{transform:none}45%{transform:rotate(-4deg)}}
.cmeta{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:20px 0 0;font:500 11px/1.3 ${MONO}}
.idx{color:var(--k-mu);font-variant-numeric:tabular-nums}
.kindw{display:flex;align-items:center;gap:6px;min-inline-size:0;color:var(--k-sl);transition:color .2s}
.kindw svg{flex:none;inline-size:12px;block-size:12px}
.kindw svg path{fill:none;stroke:currentColor;stroke-width:1;vector-effect:non-scaling-stroke}
.kind{letter-spacing:.14em;text-transform:uppercase;color:inherit;overflow-wrap:anywhere}
.kindw.off{color:var(--ghT)}
.yr{position:relative;margin:14px 0 0;font:500 var(--fy,72px)/.9 ${DISPLAY};letter-spacing:-.03em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.yv{position:relative;display:inline-block;color:var(--k-tx)}
.yg{position:absolute;left:0;top:0;color:var(--k-gh)}
.cn{margin:14px 0 0;font:500 21px/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.iss{margin:10px 0 0;font:400 15px/1.45 ${BODY};color:var(--k-mu)}
.num{margin:6px 0 0;font:500 12px/1.4 ${MONO};color:var(--k-mu);overflow-wrap:anywhere}
.vf{position:relative;display:inline-flex;align-items:center;gap:4px;min-block-size:24px;margin-top:14px;font:500 14px/1.3 ${BODY};color:var(--k-tx);
  text-decoration:none;border-bottom:1px solid var(--k-ac)}
.vf .arr{display:inline-block;transition:transform .16s}
.vf::after{content:"";position:absolute;left:0;right:0;bottom:-1px;block-size:1px;background:var(--k-ac);transform:scaleX(0);transform-origin:0 50%}
.vf:focus-visible,.cta:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}

.prom{position:absolute;left:0;right:0}
.prom>.plabel{position:absolute;inline-size:50%;padding:0 28px;margin:0}
.prows>.prow{position:absolute;inline-size:50%;padding-inline:28px}
.plabel{margin:0 0 20px;font:500 12px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-sl)}
.prows{list-style:none;margin:0;padding:0}
.prow{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:14px;row-gap:10px;align-items:center;padding-block:calc(22px * var(--dens,1)) calc(14px * var(--dens,1))}
.prow>.pl{position:absolute;left:28px;right:28px;top:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.mini{inline-size:40px;block-size:40px;overflow:visible}
.mini path{fill:none;stroke-width:1;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.mini .emb2 path{stroke:var(--k-gh)}
.mini .ink2 path{stroke:var(--k-sl)}
.pt{margin:0;font:400 24px/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.px{grid-column:1 / -1;margin:0;max-inline-size:56ch;font:400 16px/1.55 ${BODY};color:var(--k-mu)}
.fl{grid-column:1 / -1;justify-self:end;inline-size:140px;block-size:40px;overflow:visible}
.fl path,.sofl path{fill:none;stroke:var(--k-tx);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}

.coda{margin-top:36px}
.so{display:flex;flex-direction:column;align-items:flex-end;text-align:end;margin:0 0 48px}
.sofl{inline-size:240px;block-size:64px;margin-bottom:-10px;overflow:visible}
.son{position:relative;margin:0;font:500 18px/1.3 ${DISPLAY};color:var(--k-tx)}
.sor{margin:4px 0 0;font:400 14px/1.45 ${BODY};color:var(--k-mu)}
.ft{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-top:20px;border-top:1px solid var(--k-ln)}
.fn{margin:0;max-inline-size:60ch;font:500 11.5px/1.5 ${MONO};color:var(--k-mu)}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:48px;padding:0 26px;margin-inline-start:auto;
  border-radius:max(2px,var(--rad,2px));background:var(--k-ac);color:var(--k-oa);font:500 15px/1.2 ${BODY};text-decoration:none;text-align:center}
@media (hover:hover){
  .vf:hover::after{transform:scaleX(1);transition:transform .32s cubic-bezier(.2,.7,.3,1)}
  .vf:hover .arr{transform:translate(2px,-2px)}
}

.narrow .hrow,.narrow .hrow.solo{display:block}
.narrow .intro{margin-top:16px;font-size:16px}
.narrow .ledger{display:block;margin-top:calc(48px * var(--dens,1))}
.narrow .rule,.narrow .ptr,.narrow .pln{display:none}
.narrow .sealcol{position:relative;top:auto;padding:0}
.narrow .sealwrap{margin-inline:auto}
.narrow .note{text-align:center;margin-inline:auto}
.narrow .creds{display:flex;flex-direction:column;gap:40px;padding:calc(48px * var(--dens,1)) 0 0}
.narrow .cr{padding:0;align-self:stretch}
.narrow .plate{aspect-ratio:100 / 53}
.narrow .prom{position:static;margin-top:calc(64px * var(--dens,1))}
.narrow .prom>.plabel,.narrow .prows>.prow{position:relative;inline-size:auto;padding-inline:0}
.narrow .prow>.pl{left:0;right:0}
.narrow .fl{inline-size:120px;block-size:34px}
.narrow .pt{font-size:22px}
.narrow .ft{flex-direction:column;align-items:stretch}
.narrow .cta{margin-inline-start:0}
.still *,.still *::after{transition:none!important;animation:none!important}

.still .sealcol{position:relative;top:auto}

@media print{.chapter *{transition:none!important;animation:none!important}}
`;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = config.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = quality === "simplified";
    const editing = Boolean(ctx.editing);
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const dens = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 2, 0, 40);
    const showCounts = motion.showCounts !== false;
    const lang = document.documentElement.lang || void 0;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const text = (tag, cls2, path) => ctx.text(tag, cls2, path);
    const S = (tag, attrs = {}, cls2) => {
      const el = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (cls2) el.setAttribute("class", cls2);
      return el;
    };
    const hostW = () => host.getBoundingClientRect().width || root.getBoundingClientRect().width || innerWidth;
    const narrow = hostW() < 720;
    const mirror = Boolean(motion.mirror) && !narrow;
    const C = colourPlan(config.style || {}, palette);
    const fmt = (opts) => {
      try {
        return new Intl.NumberFormat(lang, opts);
      } catch {
        return new Intl.NumberFormat(void 0, opts);
      }
    };
    const idxFmt = fmt({ minimumIntegerDigits: 2, useGrouping: false });
    const creds = (Array.isArray(config.credentials) ? config.credentials : []).slice(0, MAX_CR).map((c, k) => ({ c: c || {}, k })).filter(({ c }) => filled(c.name));
    const proms = (Array.isArray(config.promises) ? config.promises : []).slice(0, MAX_PR).map((p, k) => ({ p: p || {}, k })).filter(({ p }) => filled(p.title));
    const n = creds.length;
    const chapter = make("section", "chapter");
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("mirror", mirror);
    chapter.classList.toggle("still", still);
    const vars = { "--k-pg": C.pg, "--k-tx": C.tx, "--k-mu": C.mu, "--k-ln": C.ln, "--k-gh": C.gh, "--k-sl": C.sl, "--k-tn": C.tn, "--k-ac": C.ac, "--k-oa": C.oa, "--dens": dens, "--rad": `${radius}px` };
    for (const [k, v] of Object.entries(vars)) chapter.style.setProperty(k, String(v));
    const inner = make("div", "inner");
    chapter.append(inner);
    root.append(chapter);
    const stash = (path) => {
      const box = hidden(make("span", "stash"));
      box.append(text("span", "", path));
      return box;
    };
    const topline = hidden(make("div", "topline"));
    inner.append(topline);
    const head = make("header", "head");
    head.dataset.actBlock = "intro";
    const realCount = creds.filter(({ c }) => isReal(c)).length;
    const plural = (() => {
      try {
        return new Intl.PluralRules(lang);
      } catch {
        return new Intl.PluralRules();
      }
    })();
    const countLine = (num) => {
      const other = String(config.counts?.other ?? "").trim(), one = String(config.counts?.one ?? "").trim();
      const t = plural.select(num) === "one" && one || other || one;
      return t ? fill(t, { n: fmt({}).format(num) }) : "";
    };
    const countStr = countLine(realCount);
    const hasEyebrow = filled(config.eyebrow), hasCount = showCounts && realCount > 0 && countStr !== "";
    if (hasEyebrow || hasCount) {
      const row = make("div", "ebrow");
      if (hasEyebrow) row.append(text("p", "eyebrow", "eyebrow"));
      if (hasCount) {
        const pill = make("p", "count");
        pill.append(hidden(make("span", "", countStr)));
        const own = filled(config.a11y?.count) && plural.select(realCount) !== "one";
        pill.append(make("span", "sr", own ? fill(config.a11y.count, { n: fmt({}).format(realCount) }) : countStr));
        row.append(pill);
      }
      head.append(row);
    }
    if (filled(config.a11y?.count)) head.append(stash("a11y.count"));
    for (const key of ["other", "one"]) if (filled(config.counts?.[key])) head.append(stash(`counts.${key}`));
    const hrow = make("div", "hrow");
    const h2 = ctx.mark(make("h2", "heading"), "heading");
    h2.id = "h";
    const words = [];
    const tokens = String(config.heading ?? "").match(/[⺀-鿿가-힯豈-﫿＀-￯]|[^\s⺀-鿿가-힯豈-﫿＀-￯]+|\s+/g) || [];
    for (const tok of tokens) {
      if (/^\s+$/.test(tok)) {
        h2.append(document.createTextNode(" "));
        continue;
      }
      const w = make("span", "w"), wi = make("span", "wi", tok);
      w.append(wi);
      h2.append(w);
      words.push({ w, wi, line: 0 });
    }
    hrow.append(h2);
    let introEl = null;
    if (filled(config.intro)) {
      introEl = text("p", "intro", "intro");
      hrow.append(introEl);
    } else hrow.classList.add("solo");
    head.append(hrow);
    chapter.setAttribute("aria-labelledby", "h");
    if (narrow) inner.append(head);
    const ledger = make("div", "ledger");
    const rightcol = make("div", "rightcol"), board = make("div", "board");
    if (!narrow) rightcol.append(head);
    rightcol.append(board);
    const rules = narrow ? [] : [["r1", ledger], ["r2", board], ["r3", board]].map(([c, box]) => {
      const r = hidden(make("div", `rule ${c}`));
      box.append(r);
      return r;
    });
    const sealcol = make("div", "sealcol");
    sealcol.dataset.actBlock = "seal-in";
    const sealwrap = make("div", "sealwrap");
    const sealbox = make("div", "sealbox");
    sealbox.dataset.actBlock = "sealed";
    const ringL = hidden(S("svg", { viewBox: "0 0 400 400", focusable: "false" }, "layer ringL seal-svg"));
    const embG = S("g", {}, "emb"), inkG = S("g", {}, "ink"), preG = S("g", {}, "pre");
    const tthE = S("path", { d: TEETH, pathLength: 1, "stroke-dasharray": "1 2", "stroke-dashoffset": 0 }, "tth");
    embG.append(tthE, S("circle", { cx: 200, cy: 200, r: 188 }, "thin"));
    const ticksE = S("path", { d: TICKS }, "tk");
    embG.append(ticksE);
    inkG.append(S("path", { d: TEETH }, "tth"), S("circle", { cx: 200, cy: 200, r: 188 }, "thin"), S("path", { d: TICKS }, "tk"));
    ringL.append(embG, inkG, preG);
    const defs = S("defs");
    ringL.append(defs);
    const base0 = mirror ? 270 : 90, stepDeg = n ? 360 / n : 360;
    const segs = creds.map(({ c }, i) => {
      const mid = base0 + i * stepDeg, hs = stepDeg / 2 - 2.5, a0 = mid - hs, a1 = mid + hs;
      const g = S("g", {}, "sg");
      const ghosts = S("g", {}, "ghosts");
      ghosts.append(S("path", { d: arcD(184, a0, a1) }, "ua"), S("path", { d: arcD(150, a0, a1) }, "ua"));
      const sf = S("path", { d: sectorD(150, 184, a0, a1) }, "sf");
      const ia = [S("path", { d: arcD(184, a0, a1), pathLength: 1, "stroke-dasharray": "1 2", "stroke-dashoffset": 0 }, "ia"), S("path", { d: arcD(150, a0, a1), pathLength: 1, "stroke-dasharray": "1 2", "stroke-dashoffset": 0 }, "ia")];
      g.append(ghosts, sf, ...ia);
      let rt = null;
      if (filled(c.kind)) {
        defs.append(S("path", { id: `rp${i}`, d: arcD(167, a0, a1) }));
        const arcLen = 167 * 2 * hs * Math.PI / 180, len = c.kind.trim().length;
        let fs = n >= 7 ? 9 : 11;
        if (len * fs * 0.82 > arcLen * 0.9) fs = 9;
        rt = S("text", { "font-size": fs }, "rt");
        rt.setAttribute("data-field-copy", `credentials.${creds[i].k}.kind`);
        const tp = S("textPath", { href: `#rp${i}`, startOffset: "50%", "text-anchor": "middle" });
        if (len * fs * 0.82 > arcLen * 0.9) {
          tp.setAttribute("textLength", String(f1(arcLen * 0.9)));
          tp.setAttribute("lengthAdjust", "spacingAndGlyphs");
        }
        tp.textContent = c.kind.trim();
        rt.append(tp);
        g.append(rt);
      }
      ringL.append(g);
      if (n > 1) {
        const p = P(167, mid + stepDeg / 2);
        preG.append(S("path", { d: starD(p[0], p[1], 3.2, 1, 4) }, "st"));
      }
      return { g, ghosts, sf, ia, rt };
    });
    if (n === 1) {
      const p = P(167, base0 + 180);
      preG.append(S("path", { d: starD(p[0], p[1], 3.2, 1, 4) }, "st"));
    }
    const roseL = hidden(S("svg", { viewBox: "0 0 400 400", focusable: "false" }, "layer roseL seal-svg rose"));
    const roseE = S("g", {}, "emb"), roseI = S("g", {}, "ink");
    for (const d of ROSE) {
      roseE.append(S("path", { d }));
      roseI.append(S("path", { d }));
    }
    roseL.append(roseE, roseI);
    const coreL = hidden(S("svg", { viewBox: "0 0 400 400", focusable: "false" }, "layer seal-svg"));
    coreL.append(S("circle", { cx: 200, cy: 200, r: 88 }, "disc"));
    const halo = hidden(make("div", "halo"));
    const center = make("div", "center");
    center.append(hidden(make("div", "dots")));
    const hasFigure = filled(config.figure);
    let fv = null, fct = null, figEl = null, counter = null;
    if (hasFigure) {
      figEl = make("p", "fig");
      fv = text("span", "fv", "figure");
      const fgh = hidden(make("span", "fgh", String(config.figure)));
      fgh.dataset.fieldCopy = "figure";
      fct = hidden(make("span", "fct"));
      figEl.append(fv, fgh, fct);
      center.append(figEl);
      if (filled(config.figureLabel)) center.append(text("p", "flab", "figureLabel"));
      const str = String(config.figure), m = /\d[\d,]*(?:\.\d+)?/.exec(str);
      if (m) {
        const token = m[0], dec = (token.split(".")[1] || "").length, to = parseFloat(token.replace(/,/g, ""));
        if (Number.isFinite(to)) {
          const yearish = /^\d{4}$/.test(token) && to >= 1800 && to <= 2100;
          counter = { pre: str.slice(0, m.index), post: str.slice(m.index + token.length), from: yearish ? to - 25 : 0, to, f: fmt({ minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: token.includes(",") }), last: "" };
        }
      }
    } else {
      const star = hidden(S("svg", { viewBox: "0 0 100 100", focusable: "false" }, "cstar"));
      star.append(S("path", { d: polarD(50, 50, (t) => 40 + 4 * Math.sin(16 * t), 240) }), S("path", { d: starD(50, 50, 30, 13, 8) }, "fillstar"), S("path", { d: circD(50, 50, 46) }));
      center.append(star);
    }
    sealbox.append(ringL, roseL, coreL, halo, center);
    sealwrap.append(sealbox);
    if (filled(config.sealNote)) sealwrap.append(text("p", "note", "sealNote"));
    sealcol.append(sealwrap);
    let ptr = null, pln = null;
    if (!narrow) {
      ptr = hidden(make("div", "ptr"));
      pln = hidden(make("div", "pln"));
      sealcol.append(ptr, pln);
    }
    const list = make("ol", "creds");
    if (!still) list.style.gridTemplateRows = `repeat(${Math.max(1, n)}, minmax(var(--p,324px), auto)) auto`;
    const badgeSvg = (mark, path, size) => {
      const def = BADGES[mark];
      const svg = S("svg", { viewBox: "0 0 96 96", focusable: "false" }, "bsv");
      const bg = S("g", {}, "bg"), bi = S("g", {}, "bi");
      for (const d of def.lines) {
        bg.append(S("path", { d }));
        bi.append(S("path", { d, pathLength: 1, "stroke-dasharray": "1 2", "stroke-dashoffset": 0 }, "dr"));
      }
      for (const d of def.dots || []) {
        bg.append(S("path", { d }, "dt"));
        bi.append(S("path", { d }, "dt dd"));
      }
      svg.append(bg, bi);
      if (path && size !== "mini") {
        const desc = S("desc");
        desc.textContent = String(readMark(path) ?? "");
        svg.prepend(desc);
      }
      return { svg, bi };
    };
    const readMark = (path) => path.split(".").reduce((o, k) => o?.[k], config);
    const medal = (mark, path) => {
      const def = BADGES[mark], sc = 0.9, off = 80 - 48 * sc;
      const svg = S("svg", { viewBox: "0 0 160 160", focusable: "false" }, "msv");
      if (path) {
        const desc = S("desc");
        desc.textContent = String(readMark(path) ?? "");
        svg.append(desc);
      }
      const layer = (cls2, ink2) => {
        const g = S("g", {}, cls2), a = ink2 ? { pathLength: 1, "stroke-dasharray": "1 2", "stroke-dashoffset": 0 } : {};
        for (const d of [MEDAL.teeth, MEDAL.ring, MEDAL.inner]) g.append(S("path", { d, ...a }, ink2 ? "dr" : ""));
        const ig = S("g", { transform: `translate(${f1(off)} ${f1(off)}) scale(${sc})` });
        for (const d of def.lines) ig.append(S("path", { d, ...a }, ink2 ? "dr" : ""));
        for (const d of def.dots || []) ig.append(S("path", { d }, ink2 ? "dt dd" : "dt"));
        g.append(ig);
        return g;
      };
      const hi = layer("mhi"), lo = layer("mlo"), ink = layer("mink", true);
      hi.setAttribute("transform", "translate(-0.8 -0.8)");
      lo.setAttribute("transform", "translate(0.8 0.8)");
      const disc = S("path", { d: circD(80, 80, 62) }, "mdisc");
      ink.prepend(disc);
      svg.append(hi, lo, ink);
      return { svg, ink, disc };
    };
    const cards = creds.map(({ c, k }, i) => {
      const li = make("li", "cr");
      li.dataset.actBlock = `credential-${k}`;
      const col = narrow ? i % 2 : i % 2;
      if (!narrow) {
        li.style.gridColumn = String(col + 1);
        li.style.gridRow = `${i + 1} / span 2`;
      }
      const art = make("article");
      const tid = `t${i}`;
      art.setAttribute("aria-labelledby", tid);
      const cline = hidden(make("div", "cline"));
      const plate = hidden(make("div", "plate"));
      const wave = S("svg", { viewBox: "0 0 328 184", preserveAspectRatio: "none", focusable: "false" }, "wave");
      for (const d of WAVES) wave.append(S("path", { d }));
      const mark = markOf(c, i);
      const badge = make("div", "badge");
      ctx.mark(badge, `credentials.${k}.mark`);
      const big = medal(mark, `credentials.${k}.mark`);
      badge.append(big.svg);
      plate.append(wave, badge);
      const ctext = make("div", "ctext");
      const meta = make("p", "cmeta");
      meta.append(hidden(make("span", "idx", idxFmt.format(i + 1))));
      let kindw = null;
      if (filled(c.kind)) {
        kindw = make("span", "kindw");
        const mini = badgeSvg(mark, null, "mini");
        hidden(mini.svg);
        kindw.append(mini.svg, text("span", "kind", `credentials.${k}.kind`));
        meta.append(kindw);
      }
      ctext.append(meta);
      let yv = null;
      if (filled(c.year)) {
        const yr = make("p", "yr");
        yv = text("span", "yv", `credentials.${k}.year`);
        const yg = hidden(make("span", "yg", String(c.year)));
        yg.dataset.fieldCopy = `credentials.${k}.year`;
        yr.append(yg, yv);
        ctext.append(yr);
      }
      const h3 = text("h3", "cn", `credentials.${k}.name`);
      h3.id = tid;
      ctext.append(h3);
      if (filled(c.issuer)) ctext.append(text("p", "iss", `credentials.${k}.issuer`));
      if (filled(c.number)) ctext.append(text("p", "num", `credentials.${k}.number`));
      const href = ctx.href ? ctx.href(`credentials.${k}.verify`) : "";
      if (href && filled(config.verifyText)) {
        const a = make("a", "vf");
        a.href = href;
        a.setAttribute("aria-describedby", tid);
        a.append(text("span", "", "verifyText"), hidden(make("span", "arr", "↗")));
        ctext.append(a);
      }
      art.append(cline, plate, ctext);
      li.append(art);
      list.append(li);
      const card = { li, k, i, col, cline, plate, ctext, drs: [...big.ink.querySelectorAll(".dr")], dds: [...big.ink.querySelectorAll(".dd")], disc: big.disc, kindw, yv, seg: segs[i] };
      if (!still) {
        scope.listen(li, "pointerenter", (ev) => {
          if (ev.pointerType === "mouse") hot(card, true);
        });
        scope.listen(li, "pointerleave", (ev) => {
          if (ev.pointerType === "mouse") hot(card, false);
        });
      }
      scope.listen(li, "focusin", () => hot(card, true));
      scope.listen(li, "focusout", () => hot(card, false));
      return card;
    });
    function hot(card, on) {
      card.seg?.g.classList.toggle("hot", on);
      if (on && !still) {
        card.li.classList.remove("hot");
        scope.frame(() => card.li.classList.add("hot"));
      } else card.li.classList.remove("hot");
    }
    board.append(list);
    if (narrow) ledger.append(sealcol, rightcol);
    else ledger.append(rightcol, sealcol);
    inner.append(ledger);
    const rows = [];
    let prom = null, plabel = null;
    if (proms.length) {
      prom = make("div", "prom");
      prom.dataset.actBlock = "promises";
      if (filled(config.promisesLabel)) {
        plabel = text("p", "plabel", "promisesLabel");
        prom.append(plabel);
      }
      const ol = make("ol", "prows");
      proms.forEach(({ p, k }, i) => {
        const li = make("li", "prow");
        const pl = hidden(make("div", "pl"));
        const mini = hidden(S("svg", { viewBox: "0 0 40 40", focusable: "false" }, "mini"));
        const e2 = S("g", {}, "emb2"), i2 = S("g", {}, "ink2");
        for (const d of [MINI.teeth, MINI.rose, MINI.star]) {
          e2.append(S("path", { d }));
          i2.append(S("path", { d }));
        }
        mini.append(e2, i2);
        const pt = text("h3", "pt", `promises.${k}.title`);
        const px = filled(p.text) ? text("p", "px", `promises.${k}.text`) : null;
        const fl = hidden(S("svg", { viewBox: narrow ? "0 0 120 34" : "0 0 140 40", focusable: "false" }, "fl"));
        const flp = S("path", { d: narrow ? flourishD(i + 2, 120, 34) : flourishD(i + 2, 140, 40), pathLength: 1, "stroke-dasharray": "1 2", "stroke-dashoffset": 0 });
        fl.append(flp);
        li.append(pl, mini, pt);
        if (px) li.append(px);
        li.append(fl);
        ol.append(li);
        rows.push({ li, pl, mini, i2, pt, px, flp });
      });
      prom.append(ol);
      board.append(prom);
    }
    const coda = make("div", "coda");
    coda.dataset.actBlock = "leave";
    let soEl = null, soPath = null;
    if (proms.length && filled(config.signoff?.name)) {
      soEl = make("div", "so");
      const svg = hidden(S("svg", { viewBox: "0 0 240 64", focusable: "false" }, "sofl"));
      soPath = S("path", { d: flourishD(7, 240, 64), pathLength: 1, "stroke-dasharray": "1 2", "stroke-dashoffset": 0 });
      svg.append(soPath);
      soEl.append(svg, text("p", "son", "signoff.name"));
      if (filled(config.signoff?.role)) soEl.append(text("p", "sor", "signoff.role"));
      coda.append(soEl);
    }
    const ft = make("div", "ft");
    if (filled(config.footnote)) ft.append(text("p", "fn", "footnote"));
    const ctaHref = ctx.href ? ctx.href("cta.link") : "";
    if (ctaHref && filled(config.cta?.text)) {
      const a = make("a", "cta");
      a.href = ctaHref;
      a.append(text("span", "", "cta.text"), hidden(make("span", "", "→")));
      ft.append(a);
    }
    coda.append(ft);
    inner.append(coda);
    const Rfull = n > 1 ? (mirror ? 1 : -1) * stepDeg * (n - 1) : 0;
    const roseFull = lite ? 0 : -0.35 * Rfull + 6;
    ringL.style.transform = Rfull ? `rotate(${r2(Rfull)}deg)` : "";
    roseL.style.transform = roseFull ? `rotate(${r2(roseFull)}deg)` : "";
    const caches = /* @__PURE__ */ new WeakMap();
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
    const attr = (name) => (el, v) => {
      el.setAttribute(name, v);
    };
    const cls = (name) => (el, v) => {
      el.classList.toggle(name, Boolean(v));
    };
    const dash = (el, c) => put(el, "do", c >= 1 ? "0" : String(r4(1.01 * (1 - c))), attr("stroke-dashoffset"));
    let vh = innerHeight, G = null, self = narrow, isLive = false;
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, (document.scrollingElement || document.documentElement).scrollHeight - innerHeight);
    function sizeVars() {
      vh = innerHeight;
      const W = hostW();
      const m = narrow ? 20 : clamp(W * 0.055, 20, 88);
      const cw = Math.min(1280, W - 2 * m);
      let D = narrow ? Math.min(0.86 * (W - 40), 320) : Math.min(0.34 * W, 470, cw * (mirror ? 0.4 : 0.4) - 48, vh - 260);
      D = Math.max(D, narrow ? 200 : 180);
      const stick = Math.max(88, (vh - D) / 2 - 24);
      let p = clamp(0.36 * vh, 260, 360) * dens;
      if (n > 1) p = Math.min(p, (proms.length ? 1.75 : 1.9) * vh / (n - 1));
      const pad = narrow ? 64 : clamp(W * 0.06, 64, 96);
      const fh = narrow ? 34 : clamp(W * 0.037, 36, 56);
      const fy = narrow ? 52 : clamp(W * 0.05, 52, 76);
      const chars = [...String(config.figure ?? "").trim()].reduce((w, ch) => w + (/[⺀-鿿가-힯豈-﫿＀-￯]/.test(ch) ? 1 : 0.58), 0);
      const fz = Math.min(D * 0.17, D * 0.46 / Math.max(1.16, chars));
      const colW = cw * 0.4;
      const v = {
        "--m": `${r2(m)}px`,
        "--D": `${r2(D)}px`,
        "--stick": `${r2(stick)}px`,
        "--p": `${r2(p)}px`,
        "--T": "0px",
        "--pad": `${r2(pad)}px`,
        "--fh": `${r2(fh)}px`,
        "--fy": `${r2(fy)}px`,
        "--fz": `${r2(fz)}px`,
        "--plL": "0px",
        "--plR": "0px"
      };
      if (!mirror) {
        v["--ptrX"] = `${r2(D / 2 + 0.495 * D + 6)}px`;
        v["--plL"] = `${r2(D / 2 + 0.495 * D + 16)}px`;
      } else {
        v["--ptrX"] = `${r2(colW - D / 2 - 0.495 * D - 16)}px`;
        v["--plR"] = `${r2(D / 2 + 0.495 * D + 16)}px`;
      }
      for (const [k, val] of Object.entries(v)) put(chapter, k, val, (el, x) => el.style.setProperty(k, x));
      const win = Math.min(0.24 * vh, 0.66 * p);
      const headH = narrow ? 0 : head.getBoundingClientRect().height + 28;
      const L = narrow ? 48 * dens : still ? 24 : Math.max(24, D / 2 + win / 2 + 8 - headH);
      put(chapter, "--L", `${r2(L)}px`, (el, x) => el.style.setProperty("--L", x));
      return { D, stick, p, win };
    }
    function layoutPromises() {
      if (narrow) return;
      const T = still ? 0 : (prom ? 0.1 : 0.25) * vh;
      if (!prom) {
        board.style.paddingBottom = `${r2(T)}px`;
        return;
      }
      const bt = board.getBoundingClientRect().top, credsB = list.getBoundingClientRect().bottom - bt;
      const colB = [0, 0];
      for (const cd of cards) colB[cd.col] = Math.max(colB[cd.col], cd.li.getBoundingClientRect().bottom - bt);
      if (!cards.length) colB[0] = colB[1] = credsB;
      const lastCol = n ? cards[n - 1].col : 0, gapY = 44 * dens, labelH = plabel ? plabel.getBoundingClientRect().height + 12 : 0;
      const heights = rows.map((rw) => rw.li.getBoundingClientRect().height), spots = [];
      let labelSpot = null;
      heights.forEach((h, j) => {
        const c = Math.abs(colB[0] - colB[1]) < 1 ? 1 - lastCol : colB[0] < colB[1] ? 0 : 1;
        const top = colB[c] + gapY + (j === 0 ? labelH : 0);
        if (j === 0 && plabel) labelSpot = { top: top - labelH, col: c };
        spots.push({ top, col: c });
        colB[c] = top + h;
      });
      const minTop = labelSpot ? labelSpot.top : spots[0].top, maxB = Math.max(...spots.map((sp, j) => sp.top + heights[j]));
      prom.style.top = `${r2(minTop)}px`;
      prom.style.height = `${r2(maxB - minTop)}px`;
      spots.forEach((sp, j) => {
        rows[j].li.style.top = `${r2(sp.top - minTop)}px`;
        rows[j].li.style.left = sp.col ? "50%" : "0px";
      });
      if (labelSpot) {
        plabel.style.top = `${r2(labelSpot.top - minTop)}px`;
        plabel.style.left = labelSpot.col ? "50%" : "0px";
      }
      board.style.paddingBottom = `${r2(Math.max(0, maxB - credsB) + T)}px`;
    }
    function measure() {
      const { D, stick, p, win } = sizeVars();
      layoutPromises();
      if (!narrow) {
        const blockH = sealcol.getBoundingClientRect().height;
        const free = blockH > vh - 120;
        chapter.classList.toggle("free", free);
        self = free;
      } else self = true;
      const y0 = window.scrollY;
      const lr = ledger.getBoundingClientRect();
      G = {
        D,
        stick,
        p,
        win,
        chapter: docTop(chapter),
        head: docTop(head),
        ledger: lr.top + y0,
        ledgerB: lr.bottom + y0,
        ledgerH: lr.height,
        boardT: docTop(board),
        boardH: board.getBoundingClientRect().height,
        blockH: sealcol.getBoundingClientRect().height,
        seal: self ? docTop(sealbox) : lr.top + y0,
        cards: cards.map((c) => docTop(c.li)),
        rows: rows.map((r) => docTop(r.li)),
        so: soEl ? docTop(soEl) : null,
        coda: docTop(coda),
        bottom: chapter.getBoundingClientRect().bottom + y0,
        maxS: maxScroll()
      };
      let lineTop = null, line = -1;
      const fs = parseFloat(getComputedStyle(h2).fontSize) || 40;
      for (const w of words) {
        const t = w.w.getBoundingClientRect().top;
        if (lineTop === null || t - lineTop > fs * 0.5) {
          line++;
          lineTop = t;
        }
        w.line = line;
      }
      const lineYp = stick + D / 2;
      G.yseal = self ? G.seal - 0.35 * vh : n ? G.cards[n - 1] - (lineYp - win / 2) : G.ledger - stick;
      G.sspan = 0.15 * vh;
      G.ysign = rows.map((_, j) => G.yseal + 0.02 * vh + j * 0.11 * vh);
      const ends = [G.head + 0.45 * vh - vh];
      if (self) ends.push(G.seal - 0.35 * vh, ...G.cards.map((t) => t - 0.45 * vh));
      else ends.push(G.yseal, ...G.cards.map((t) => t - 0.64 * vh));
      if (G.rows.length) ends.push(self ? G.rows[G.rows.length - 1] - 0.62 * vh : G.ysign[rows.length - 1] + G.sspan);
      if (G.so !== null) ends.push(G.so - 0.65 * vh);
      G.Yend = Math.max(...ends);
      G.Ystart = Math.max(0, G.chapter - vh);
      G.k = G.maxS < G.Yend - 1 ? G.maxS > G.Ystart + 1 ? (G.Yend - G.Ystart) / (G.maxS - G.Ystart) : Infinity : 1;
      return !still;
    }
    const virt = (Y) => G.k === 1 || Y <= G.Ystart ? Y : G.k === Infinity ? G.Yend : G.Ystart + (Y - G.Ystart) * G.k;
    const phys = (Yv) => G.k === 1 || Yv <= G.Ystart ? Yv : G.k === Infinity ? G.Ystart : G.Ystart + (Yv - G.Ystart) / G.k;
    let sealed = true, animateNext = false, count = "done", t0 = 0;
    function setSealed(on) {
      if (on === sealed) return;
      sealed = on;
      if (on) {
        sealbox.classList.remove("open");
        if (animateNext && !editing && !still) press();
      } else {
        sealbox.classList.add("open");
        stopCount();
      }
    }
    let flip = false;
    function press() {
      flip = !flip;
      const a = flip ? "pa" : "pb", b = flip ? "pb" : "pa";
      sealbox.classList.remove(b);
      sealbox.classList.add(a);
      if (!lite) {
        halo.classList.remove(b);
        halo.classList.add(a);
      }
      if (counter && !lite) {
        count = "run";
        t0 = performance.now();
        sealbox.classList.add("cnt");
        showCount(0);
        kick();
      }
    }
    function stopCount() {
      if (count === "run") {
        count = "done";
        sealbox.classList.remove("cnt");
        if (fct) fct.textContent = "";
        counter && (counter.last = "");
      }
    }
    function showCount(k) {
      const v = counter.from + (counter.to - counter.from) * k;
      const s = counter.pre + counter.f.format(v) + counter.post;
      if (s !== counter.last) {
        counter.last = s;
        fct.textContent = s;
      }
    }
    function tickCount(now) {
      if (count !== "run") return;
      const k = (now - t0 - COUNT_DELAY) / COUNT_MS;
      if (k >= 1) {
        stopCount();
        return;
      }
      showCount(k <= 0 ? 0 : 1 - (1 - k) ** 3);
    }
    function paint(Y) {
      const v = (doc) => doc - Y;
      const h = seg(vh - v(G.head), 0, 0.45 * vh);
      put(topline, "tf", h >= 1 ? "none" : `scaleX(${r4(h)})`, st("transform"));
      for (const w of words) {
        const u = outCubic(clamp(h * 1.6 - 0.18 * w.line));
        put(w.wi, "tf", u >= 1 ? "none" : `translate3d(0,${r2((1 - u) * 115)}%,0)`, st("transform"));
      }
      if (introEl) {
        const q = clamp(h * 1.4 - 0.3);
        put(introEl, "tf", q >= 1 ? "none" : `translate3d(0,${r2(16 * (1 - q))}px,0)`, st("transform"));
        put(introEl, "op", q >= 1 ? "" : String(r4(0.35 + 0.65 * q)), st("opacity"));
      }
      const lt = v(G.ledger);
      if (rules.length) {
        const g1 = clamp((0.75 * vh - lt) / Math.max(1, G.ledgerH)), g2 = clamp((0.75 * vh - v(G.boardT)) / Math.max(1, G.boardH));
        rules.forEach((r, j) => {
          const g = j ? g2 : g1;
          put(r, "tf", g >= 1 ? "none" : `scaleY(${r4(g)})`, st("transform"));
        });
      }
      let e, prog, sealedNow;
      const cs = new Array(n).fill(1), rs = new Array(n).fill(1);
      if (!self) {
        e = clamp((vh - lt) / Math.max(1, vh - G.stick));
        const bt = Math.min(Math.max(lt, G.stick), v(G.ledgerB) - G.blockH), lineY = bt + G.D / 2;
        for (let i = 0; i < n; i++) {
          const tk = v(G.cards[i]);
          cs[i] = clamp((lineY + G.win / 2 - tk) / G.win);
          rs[i] = clamp((lineY - G.win / 2 - tk) / Math.max(1, G.p - G.win));
        }
        sealedNow = n ? cs[n - 1] >= 1 : e >= 1;
        prog = clamp((G.stick - lt) / Math.max(1, G.ledgerH - G.blockH));
      } else {
        const top = v(G.seal);
        e = clamp((1.05 * vh - top) / (0.25 * vh));
        const q = clamp((0.95 * vh - top) / (0.6 * vh));
        for (let i = 0; i < n; i++) {
          const qs = q * n - i;
          cs[i] = clamp(qs / 0.7);
          rs[i] = i < n - 1 ? clamp((qs - 0.7) / 0.3) : 0;
        }
        sealedNow = q >= 1;
        prog = q;
      }
      let steps = 0;
      for (let i = 0; i < n - 1; i++) steps += smooth(rs[i]);
      const R = n > 1 ? (mirror ? 1 : -1) * stepDeg * steps : 0;
      put(ringL, "tf", R ? `rotate(${r2(R)}deg)` : "", st("transform"));
      const rose = lite ? 0 : -0.35 * R + 6 * prog;
      put(roseL, "tf", rose ? `rotate(${r2(rose)}deg)` : "", st("transform"));
      dash(tthE, e);
      put(ticksE, "op", e >= 1 ? "" : String(r4(e)), st("opacity"));
      put(preG, "op", e >= 1 ? "" : String(r4(e)), st("opacity"));
      if (ptr && !self) {
        const pe = seg(e, 0.7, 1);
        put(ptr, "tf", pe >= 1 ? "none" : `translate3d(${r2((mirror ? -16 : 16) * (1 - pe))}px,0,0)`, st("transform"));
        put(ptr, "op", pe >= 1 ? "" : String(r4(pe)), st("opacity"));
        put(pln, "tf", pe >= 1 ? "none" : `scaleX(${r4(pe)})`, st("transform"));
      }
      segs.forEach((s, i) => {
        const c = cs[i];
        put(s.ghosts, "op", e >= 1 ? "" : String(r4(e)), st("opacity"));
        for (const a of s.ia) dash(a, c);
        put(s.sf, "op", c >= 1 ? "" : String(r4(c)), st("opacity"));
        if (s.rt) put(s.rt, "op", c >= 1 ? "" : String(r4(0.22 + 0.78 * c)), st("opacity"));
      });
      for (const cd of cards) {
        const tk = v(G.cards[cd.i]);
        const t = easeOut(clamp((vh - tk) / ((self ? 0.3 : 0.36) * vh)));
        const cc = self ? clamp((0.75 * vh - tk) / (0.3 * vh)) : cs[cd.i];
        const sign = cd.col ? -1 : 1, ang = (narrow ? 4 : 7) * sign * (1 - t), dy = (narrow ? 32 : 56) * (1 - t);
        put(cd.plate, "tf", t >= 1 ? "none" : `translate3d(0,${r2(dy)}px,0) rotate(${r2(ang)}deg)`, st("transform"));
        put(cd.cline, "tf", t >= 1 ? "none" : `scaleX(${r4(t)})`, st("transform"));
        put(cd.ctext, "tf", t >= 1 ? "none" : `translate3d(0,${r2(24 * (1 - t))}px,0)`, st("transform"));
        if (cd.yv) put(cd.yv, "clip", cc >= 1 ? "none" : `inset(0px ${r2((1 - cc) * 100)}% 0px 0px)`, st("clipPath"));
        for (const p of cd.drs) dash(p, cc);
        for (const p of cd.dds) put(p, "op", cc >= 1 ? "" : String(r4(cc)), st("opacity"));
        put(cd.disc, "op", cc >= 1 ? "" : String(r4(cc)), st("opacity"));
        if (cd.kindw) put(cd.kindw, "off", cc < 0.5, cls("off"));
      }
      for (let i = 0; i < rows.length; i++) {
        const rw = rows[i], r = self ? clamp((0.92 * vh - v(G.rows[i])) / (0.3 * vh)) : clamp((Y - G.ysign[i]) / G.sspan);
        put(rw.pl, "tf", r >= 0.6 ? "none" : `scaleX(${r4(r / 0.6)})`, st("transform"));
        const o = r >= 0.75 ? "" : String(r4(0.28 + 0.72 * smooth(seg(r, 0.15, 0.75))));
        put(rw.pt, "op", o, st("opacity"));
        if (rw.px) put(rw.px, "op", o, st("opacity"));
        const u = clamp((r - 0.35) / 0.5);
        put(rw.mini, "tf", u >= 1 ? "none" : `rotate(${r2(-120 * (1 - u))}deg)`, st("transform"));
        put(rw.i2, "op", u >= 1 ? "" : String(r4(u)), st("opacity"));
        dash(rw.flp, clamp((r - 0.55) / 0.45));
      }
      if (soPath) dash(soPath, clamp((0.9 * vh - v(G.so)) / (0.25 * vh)));
      setSealed(sealedNow);
    }
    let target = 0, shown = 0, stopLoop = null, lastFrame = 0, paintedY = -1, lastEventAt = 0, farSnap = false;
    const near = (Y) => Y > G.chapter - 2 * vh && Y < G.coda + 2 * vh;
    const frame = (now, dt) => {
      lastFrame = performance.now();
      if (shown !== target) {
        shown = approach(shown, target, dt, HALF);
        if (Math.abs(shown - target) < 0.5) shown = target;
        animateNext = true;
        paint(virt(shown));
      }
      tickCount(lastFrame);
      if (shown === target && count !== "run") {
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
    function snap(y) {
      shown = target = y;
      paintedY = y;
      animateNext = false;
      paint(virt(y));
    }
    function schedule() {
      if (!isLive) return;
      const y = window.scrollY;
      paintedY = y;
      target = y;
      if (!near(y) && !near(shown)) {
        if (!farSnap) {
          snap(y);
          farSnap = true;
        }
        shown = y;
        return;
      }
      farSnap = false;
      if (editing || Math.abs(target - shown) > JUMP * vh) {
        animateNext = false;
        shown = target;
        paint(virt(shown));
        return;
      }
      if (shown !== target) kick();
    }
    function relayout() {
      const y = window.scrollY;
      isLive = measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (isLive) snap(window.scrollY);
    }
    isLive = measure();
    if (isLive) snap(window.scrollY);
    if (isLive) {
      scope.listen(window, "scroll", () => {
        lastEventAt = performance.now();
        schedule();
      }, { passive: true });
      let ticks = 0;
      const poll = () => {
        const now = performance.now(), y = window.scrollY;
        if (y !== paintedY && now - lastEventAt > 120) schedule();
        else if (stopLoop && now - lastFrame > STALL) {
          if (shown !== target) snap(target);
          stopCount();
          stopLoop?.();
          stopLoop = null;
        }
        if (count === "run" && now - t0 > COUNT_DELAY + COUNT_MS + 50) stopCount();
        if (++ticks % 4 === 0 && (Math.abs(docTop(chapter) - G.chapter) > 1 || Math.abs(maxScroll() - G.maxS) > 1)) relayout();
        scope.later(poll, POLL);
      };
      scope.later(poll, POLL);
    }
    scope.listen(window, "resize", () => {
      if (hostW() < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      if (Math.abs(innerHeight - vh) < 80 && Math.abs(hostW() - lastW) < 0.5 && narrow) return;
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
      if (scope.alive) relayout();
    });
    const clampY = (y) => Math.max(0, Math.min(maxScroll(), Math.round(y)));
    const idxOfK = (k) => cards.findIndex((c) => c.k === k);
    function posFor(key) {
      const lineYp = G.stick + G.D / 2;
      if (key === "intro") return Math.min(G.head - 0.2 * vh, (self ? G.seal - 0.5 * vh : G.ledger - G.stick) - 0.05 * vh);
      if (key === "seal-in") return self ? G.seal - 0.5 * vh : G.ledger - G.stick;
      let m = /^credential-(\d+)$/.exec(key);
      if (m) {
        const i = idxOfK(Number(m[1]));
        if (i < 0) return null;
        return self ? G.cards[i] - 0.25 * vh : G.cards[i] - (lineYp - G.win / 2);
      }
      if (key === "turning") {
        if (!n) return null;
        const i = Math.min(2, n - 1);
        return self ? G.cards[i] - 0.25 * vh : G.cards[i] - lineYp;
      }
      if (key === "sealed" || key === "pressed") {
        if (self) return G.seal - 0.3 * vh;
        return G.yseal + (rows.length ? 0.21 * vh : Math.max(0, Math.min(0.15 * vh, (G.ledgerB - G.blockH - G.stick - G.yseal) / 2)));
      }
      if (key === "promises" || key === "signed") return !rows.length ? null : self ? G.rows[rows.length - 1] - 0.58 * vh : G.ysign[rows.length - 1] + G.sspan + 0.03 * vh;
      if (key === "leave") return Math.max(Math.min(G.coda - 0.5 * vh, G.bottom - vh), (posFor("signed") ?? -Infinity) + 0.02 * vh);
      return null;
    }
    function stillPos(key) {
      const top = (el) => docTop(el) - 0.12 * vh;
      if (key === "intro") return top(head);
      if (key === "seal-in" || key === "sealed" || key === "pressed") return top(sealcol);
      let m = /^credential-(\d+)$/.exec(key);
      if (m) {
        const i = idxOfK(Number(m[1]));
        return i < 0 ? null : docTop(cards[i].li) - 0.25 * vh;
      }
      if (key === "turning") return n ? docTop(cards[Math.min(2, n - 1)].li) - 0.25 * vh : null;
      if (key === "promises" || key === "signed") return prom ? top(prom) : null;
      if (key === "leave") return docTop(coda) - 0.5 * vh;
      return null;
    }
    function settle(y) {
      stopCount();
      stopLoop?.();
      stopLoop = null;
      lastEventAt = performance.now();
      if (isLive) snap(y);
    }
    function locate(id) {
      const key = String(id);
      if (!G) return null;
      if (!isLive) {
        const raw2 = stillPos(key);
        return raw2 === null ? null : clampY(raw2);
      }
      const raw = posFor(key);
      if (raw === null) return null;
      const y = clampY(phys(raw));
      settle(y);
      return y;
    }
    const keyOfPath = (path) => {
      let m = /^credentials\.(\d+)\./.exec(path);
      if (m) return `credential-${m[1]}`;
      if (/^(figure|figureLabel|sealNote|a11y\.count)$/.test(path)) return "sealed";
      if (/^(promises\.|promisesLabel)/.test(path)) return "promises";
      if (/^(signoff\.|cta\.|footnote)/.test(path)) return "leave";
      if (path === "verifyText") {
        const c = cards.find((cd) => cd.li.querySelector(".vf"));
        return c ? `credential-${c.k}` : null;
      }
      return "intro";
    };
    const reveal = (path) => {
      const key = keyOfPath(String(path || ""));
      if (!key) return;
      const y = locate(key);
      if (y === null) return;
      window.scrollTo({ top: y, behavior: "instant" });
      if (isLive) settle(window.scrollY);
    };
    return { locate, reveal, refresh() {
      relayout();
    } };
  }

  // components/turning-seal-credential-ledger/src/index.js
  var defaults = {
    "eyebrow": "Why trust us",
    "heading": "Credentials you can look up, not just take our word for.",
    "intro": "Each credential is listed with the body that issued it, so you can check it yourself.",
    "figure": "25",
    "figureLabel": "Years in practice (sample)",
    "sealNote": "Sample note: every item below can be checked with the body that issued it.",
    "verifyText": "Check the public register",
    "promisesLabel": "Our promises",
    "signoff": {
      "name": "A. Sample, Principal",
      "role": "Signed for every client we take on"
    },
    "cta": {
      "text": "Book a consultation",
      "link": "#"
    },
    "footnote": "Sample credentials shown for layout. Replace them with your own before you publish.",
    "a11y": {
      "count": "{n} credentials listed"
    },
    "counts": {
      "other": "{n} credentials",
      "one": "{n} credential"
    },
    "credentials": [
      {
        "kind": "License",
        "mark": "key",
        "year": "2010",
        "name": "Sample: Licensed to practice by the state board",
        "issuer": "Issued by the state licensing board (sample)",
        "number": "No. 000-0000 (sample)",
        "verify": "#"
      },
      {
        "kind": "Insurance",
        "mark": "shield",
        "year": "",
        "name": "Sample: Insured for professional liability",
        "issuer": "Policy details on request (sample)",
        "number": "",
        "verify": ""
      },
      {
        "kind": "Membership",
        "mark": "laurel",
        "year": "2020",
        "name": "Sample: Member of the regional professional association",
        "issuer": "Listed in the member directory (sample)",
        "number": "Member No. 0000 (sample)",
        "verify": ""
      },
      {
        "kind": "Training",
        "mark": "check",
        "year": "",
        "name": "Sample: Completed continuing education every year",
        "issuer": "Course provider named here (sample)",
        "number": "",
        "verify": ""
      },
      {
        "kind": "Partner",
        "mark": "ribbon",
        "year": "",
        "name": "Sample: Approved partner of a named institution",
        "issuer": "For schools, agencies or referral partners (sample)",
        "number": "",
        "verify": ""
      }
    ],
    "promises": [
      {
        "title": "Sample: Fees agreed in writing",
        "text": "Sample: you see the full cost before any work starts, and it does not change without your say."
      },
      {
        "title": "Sample: One advisor for your file",
        "text": "Sample: the person you meet first stays with you until the work is done."
      },
      {
        "title": "Sample: Plain answers",
        "text": "Sample: we explain what we found and what we suggest in words you can act on."
      }
    ],
    "style": {
      "paper": "#f1ece2",
      "ink": "#1d2521",
      "muted": "#5b605a",
      "line": "#cfc7b8",
      "ghost": "#afa797",
      "seal": "#b23a26",
      "tint": "#e7e0d2",
      "accent": "#1f5a4a",
      "base": "#f7f4ee",
      "text": "#1c1f24",
      "subtle": "#5a5f68",
      "rule": "#dcd7cd",
      "highlight": "#9b3d2b",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 2,
      "mirror": false,
      "showCounts": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-turning-seal-credential-ledger",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 28 }, { "path": "heading", "maxLength": 80, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "figure", "maxLength": 9 }, { "path": "figureLabel", "maxLength": 32 }, { "path": "sealNote", "maxLength": 120 }, { "path": "verifyText", "maxLength": 32 }, { "path": "promisesLabel", "maxLength": 28 }, { "path": "signoff.name", "maxLength": 40 }, { "path": "signoff.role", "maxLength": 48 }, { "path": "cta.text", "maxLength": 28 }, { "path": "footnote", "maxLength": 140 }, { "path": "a11y.count", "maxLength": 40 }, { "path": "counts.other", "maxLength": 28 }, { "path": "counts.one", "maxLength": 28 }, { "path": "credentials.0.kind", "maxLength": 16 }, { "path": "credentials.0.mark", "maxLength": 12 }, { "path": "credentials.0.year", "maxLength": 9 }, { "path": "credentials.0.name", "maxLength": 90, "required": true }, { "path": "credentials.0.issuer", "maxLength": 80 }, { "path": "credentials.0.number", "maxLength": 32 }, { "path": "credentials.1.kind", "maxLength": 16 }, { "path": "credentials.1.mark", "maxLength": 12 }, { "path": "credentials.1.year", "maxLength": 9 }, { "path": "credentials.1.name", "maxLength": 90, "required": true }, { "path": "credentials.1.issuer", "maxLength": 80 }, { "path": "credentials.1.number", "maxLength": 32 }, { "path": "credentials.2.kind", "maxLength": 16 }, { "path": "credentials.2.mark", "maxLength": 12 }, { "path": "credentials.2.year", "maxLength": 9 }, { "path": "credentials.2.name", "maxLength": 90, "required": true }, { "path": "credentials.2.issuer", "maxLength": 80 }, { "path": "credentials.2.number", "maxLength": 32 }, { "path": "credentials.3.kind", "maxLength": 16 }, { "path": "credentials.3.mark", "maxLength": 12 }, { "path": "credentials.3.year", "maxLength": 9 }, { "path": "credentials.3.name", "maxLength": 90, "required": true }, { "path": "credentials.3.issuer", "maxLength": 80 }, { "path": "credentials.3.number", "maxLength": 32 }, { "path": "credentials.4.kind", "maxLength": 16 }, { "path": "credentials.4.mark", "maxLength": 12 }, { "path": "credentials.4.year", "maxLength": 9 }, { "path": "credentials.4.name", "maxLength": 90, "required": true }, { "path": "credentials.4.issuer", "maxLength": 80 }, { "path": "credentials.4.number", "maxLength": 32 }, { "path": "promises.0.title", "maxLength": 48 }, { "path": "promises.0.text", "maxLength": 220 }, { "path": "promises.1.title", "maxLength": 48 }, { "path": "promises.1.text", "maxLength": 220 }, { "path": "promises.2.title", "maxLength": 48 }, { "path": "promises.2.text", "maxLength": 220 }],
    links: [{ "path": "credentials.0.verify", "maxLength": 300 }, { "path": "credentials.1.verify", "maxLength": 300 }, { "path": "credentials.2.verify", "maxLength": 300 }, { "path": "credentials.3.verify", "maxLength": 300 }, { "path": "credentials.4.verify", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
