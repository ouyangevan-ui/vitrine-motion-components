/*! folding-stub-booking-request · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var FoldingStubBookingRequest = (() => {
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

  // components/folding-stub-booking-request/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/folding-stub-booking-request/src/runtime/scope.js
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

  // components/folding-stub-booking-request/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/folding-stub-booking-request/src/runtime/media.js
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

  // components/folding-stub-booking-request/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/folding-stub-booking-request/src/runtime/form.js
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

  // components/folding-stub-booking-request/src/runtime/element.js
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

  // components/folding-stub-booking-request/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/folding-stub-booking-request/src/effect.js
  var SPANS = [["head", 0.142, 0.419], ["card", 0.419, 1.167], ["notes", 1.167, 1.386]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { idle: ["card", 0.5], filled: ["card", 0.55], sent: ["card", 0.6], failed: ["card", 0.6], download: ["card", 0.5] };
  var SAMPLE = { name: "Mara Quinn", email: "mara@example.com", date: "Sat 14 Dec, evening", guests: "6", occasion: "Birthday" };
  var RISE_MS = 360;
  var RISE_STEP = 70;
  var CARD_MS = 520;
  var RULE_MS = 420;
  var LINE_MS = 380;
  var LINE_STEP = 40;
  var HOLE_MS = 18;
  var SWAP_MS = 200;
  var ECHO_WAIT = 250;
  var FOLD_MS = 560;
  var UNFOLD_MS = 420;
  var CHECK_MS = 320;
  var NUDGE_MS = 300;
  var STATUS_MS = 240;
  var TEAR_STEP = 40;
  var TEAR_HOLD = 6;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var RISE_EASE = "cubic-bezier(.2,.7,.2,1)";
  var LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
  var FOLD_IN = "cubic-bezier(.55,.05,.85,.5)";
  var FOLD_OUT = "cubic-bezier(.3,.7,.2,1)";
  var DEF = {
    ground: "#f4ece6",
    surface: "#fffaf5",
    tint: "#f3e2d8",
    ink: "#33252a",
    muted: "#74615f",
    line: "#e3d2c8",
    line2: "#a87d74",
    accent: "#8c3b3f",
    danger: "#b3261e",
    base: "#f6f3ee",
    text: "#1f1c1a",
    subtle: "#5f5853",
    rule: "#ddd5cc",
    highlight: "#9a4a2a"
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
  var hexOf = (rgb) => "#" + rgb.map((v) => clamp(v, 0, 255).toString(16).padStart(2, "0")).join("");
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
  var liftAll = (colour, list, min) => list.reduce((c, bg) => lift(c, bg, min), colour);
  var okAll = (colour, list, min) => list.every((bg) => contrast(colour, bg) >= min);
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  var lower = (v) => String(v ?? "").trim().toLowerCase();
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const theme = palette === "theme";
    const pg = get(theme ? "base" : "ground");
    let tx;
    if (theme) tx = lift(get("text"), pg, 7);
    else {
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text"), get("base")]), pg, 7);
    }
    const lightPg = luminance(pg) > 0.18;
    const s0 = get("surface");
    const sf = within(s0, pg, 1, 1.6) && contrast(s0, tx) >= 5 ? s0 : lightPg ? mixRgb(WHITE, pg, 0.6) : mixRgb(tx, pg, 0.05);
    let a0 = get(theme ? "highlight" : "accent");
    if (contrast(a0, pg) < 1.5) a0 = lift(a0, pg, 3);
    const t0 = get("tint");
    const tn = !theme && within(t0, sf, 1.03, 1.7) && within(t0, pg, 1, 1.7) && contrast(t0, tx) >= 5 ? t0 : mixRgb(a0, sf, 0.1);
    const grounds = [pg, sf, tn];
    tx = liftAll(tx, grounds, 7);
    const m0 = get(theme ? "subtle" : "muted");
    let mu = okAll(m0, grounds, 4.5) && sameSide(m0, pg, tx) && contrast(m0, pg) < contrast(tx, pg) ? m0 : mixRgb(tx, pg, 0.62);
    mu = liftAll(mu, grounds, 4.5);
    const l0 = get(theme ? "rule" : "line");
    const ln = within(l0, pg, 1.05, 2.6) && within(l0, sf, 1.05, 2.8) && sameSide(l0, sf, tx) ? l0 : mixRgb(tx, pg, 0.14);
    const q0 = get("line2");
    let l2 = !theme && within(q0, sf, 3, 5.5) && sameSide(q0, sf, tx) ? q0 : mixRgb(tx, pg, 0.42);
    l2 = liftAll(l2, [sf, tn], 3);
    const ac = liftAll(a0, [sf, tn], 4.5);
    const ea = okAll(ac, grounds, 4.5) ? ac : okAll(lift(ac, pg, 4.5), grounds, 4.5) ? lift(ac, pg, 4.5) : tx;
    const oa = lift(best(ac, [sf, tx]), ac, 4.5);
    let sw = mixRgb(tx, ac, 0.18);
    if (contrast(oa, sw) < 4.5) sw = mixRgb(pg, ac, 0.18);
    if (contrast(oa, sw) < 4.5) sw = ac;
    const fw = mixRgb(ac, sf, 0.06);
    const darkCard = luminance(sf) < 0.18;
    const d0 = rgbOf(style.danger);
    const custom = d0 && lower(style.danger) !== DEF.danger && lower(style.danger) !== lower(style.highlight) && lower(style.danger) !== lower(style.accent);
    const dg = liftAll(custom ? d0 : rgbOf(darkCard ? "#ff8a73" : "#b3261e"), [sf, tn], 4.5);
    return {
      pg: hexOf(pg),
      sf: hexOf(sf),
      tn: hexOf(tn),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      l2: hexOf(l2),
      ac: hexOf(ac),
      ea: hexOf(ea),
      oa: hexOf(oa),
      sw: hexOf(sw),
      fw: hexOf(fw),
      dg: hexOf(dg),
      scheme: darkCard ? "dark" : "light"
    };
  }
  var ARROW = '<svg class="arw" viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path d="M2 9h13M10.5 4.5 15 9l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ARR_SM = '<svg class="ar" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var NE = '<svg class="ar ne" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3.2 8.8 8.6 3.4M4.4 3.2h4.4v4.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CHEV = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var TICK = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path pathLength="1" d="M3.8 8.4l2.7 2.7 5.6-6.1" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BCHECK = '<svg class="bchk" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle pathLength="1" cx="12" cy="12" r="10.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path pathLength="1" d="M7.4 12.4l3.1 3.1 6.1-6.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var V = (s) => `.chapter[data-view="${s}"]`;
  var HOLE = (c) => `radial-gradient(circle at 50% 7px,${c} 3px,var(--k-ln) 3.4px,var(--k-ln) 3.9px,transparent 4.3px)`;
  var HOLE_X = (c) => `radial-gradient(circle at 7px 50%,${c} 3px,var(--k-ln) 3.4px,var(--k-ln) 3.9px,transparent 4.3px)`;
  var MASK = "radial-gradient(circle at var(--nx) 0,#0000 7px,#000 7.6px) 0 0/100% 51% no-repeat,radial-gradient(circle at var(--nx) 100%,#0000 7px,#000 7.6px) 0 100%/100% 51% no-repeat";
  var MASK_N = "radial-gradient(circle at 0 var(--ny),#0000 7px,#000 7.6px) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% var(--ny),#0000 7px,#000 7.6px) 100% 0/51% 100% no-repeat";
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--ground);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.wrap{position:relative;max-inline-size:1120px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--danger);border-bottom-color:var(--surface)}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none;font-size:1px;line-height:1px}
.snap,.snap *{transition:none!important}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}


.head{display:flex;flex-direction:column;align-items:center;text-align:center;border:0 solid var(--tint);border-left-color:var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle)}
.eyebrow{margin:0 0 14px;font:500 12px/1.3 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere;max-inline-size:100%}
.heading{margin:0;max-inline-size:22ch;font:400 clamp(34px,3.2cqi,50px)/1.1 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.heading .w{display:inline-block}
.intro{margin:16px 0 0;max-inline-size:54ch;font:400 17px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.card{--nx:50%;--ny:50%;position:relative;display:grid;grid-template-columns:minmax(0,1fr) 28px clamp(240px,22cqi,300px);margin-top:48px;
  background:var(--k-sf);border:1px solid var(--k-ln);border-bottom-width:2px;border-radius:var(--k-r);-webkit-mask:${MASK};mask:${MASK}}
.main{min-inline-size:0;padding:clamp(28px,3.4cqi,52px)}
.chead{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:6px 24px}
.ctitle{margin:0;min-inline-size:0;font:400 26px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.cref{margin:0;min-inline-size:0;font:500 12px/1.4 ${BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere;text-align:right}
.crule{block-size:1px;margin:14px 0 28px;background:var(--k-ln);transform-origin:left center}
.fm{position:relative;margin:0}
.fm[hidden]{display:none!important}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:calc(26px * var(--k-d)) 32px}
.f{position:relative;min-inline-size:0;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:12px;align-items:end}
.f.solo{grid-column:1 / -1}
.f.tall{grid-column:1 / -1;grid-template-columns:minmax(0,1fr);row-gap:8px}
.fl{display:block;max-inline-size:11.5em;padding-bottom:11px;font:500 12px/1.35 ${BODY};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere;transition:color .16s ease}
.f.tall .fl{max-inline-size:none;padding-bottom:0}
.req{margin-left:3px;color:var(--k-ea)}
.cw{position:relative;min-inline-size:0}
.ctl{display:block;inline-size:100%;block-size:40px;margin:0;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;
  font:400 19px/1.3 ${DISPLAY};color:var(--k-tx);caret-color:var(--k-ac);-webkit-appearance:none;appearance:none;text-overflow:ellipsis;transition:box-shadow .2s ease,color .2s ease}
.root .ctl:focus-visible,.root .ctl:focus{outline:none}
.ctl:focus{box-shadow:inset 0 0 0 9999px var(--k-fw)}
.ctl::placeholder{color:var(--k-mu);opacity:1}
.ctl:-webkit-autofill{-webkit-box-shadow:0 0 0 40px var(--k-sf) inset;box-shadow:0 0 0 40px var(--k-sf) inset;-webkit-text-fill-color:var(--k-tx)}
.sel{padding-right:26px;cursor:pointer}
.sel.ph{color:var(--k-mu)}
.sel option{color:var(--k-tx);background-color:var(--k-sf)}
.chev{position:absolute;right:2px;top:50%;inline-size:12px;block-size:12px;margin-top:-6px;color:var(--k-mu);pointer-events:none;transition:transform .2s ${RISE_EASE}}
.f:focus-within .chev{transform:rotate(180deg)}
.ta{block-size:auto;min-block-size:calc(3lh);max-block-size:calc(8lh);padding:0;line-height:1.7;resize:none;overflow-y:auto;text-overflow:clip;
  background-image:radial-gradient(circle at 1.5px calc(1.7em - 1.5px),var(--k-l2) 1px,transparent 1.45px);background-size:6px 1.7em;background-attachment:local}
@supports (field-sizing:content){.ta{field-sizing:content}}
.uline,.ufill,.ufocus,.uerr{position:absolute;left:0;right:0;bottom:0;pointer-events:none;transform-origin:left center}
.uline{block-size:0;border-bottom:1.5px dotted var(--k-l2);transition:border-color .2s ease}
.ufill{block-size:1px;background:var(--k-tx);transform:scaleX(0);transition:transform .2s ${LINE_EASE}}
.f.has .ufill{transform:scaleX(1)}
.f.has .uline{border-bottom-color:transparent}
.ufocus,.uerr{block-size:2px;transform:scaleX(0);transition:transform .2s ${LINE_EASE}}
.ufocus{background:var(--k-ac)}
.uerr{background:var(--k-dg);transition-duration:.16s}
.f:focus-within .ufocus{transform:scaleX(1);transition-duration:.26s}
.f:focus-within .fl{color:var(--k-ea)}
.f.bad .uerr{transform:scaleX(1);transition-duration:.24s}
.f.bad .fl,.f.bad:focus-within .fl{color:var(--k-dg)}
.hint{grid-column:1 / -1;margin:6px 0 0;font:400 13px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cons{grid-column:1 / -1;display:flex;align-items:flex-start;flex-wrap:wrap;gap:6px 10px}
.cbx{position:relative;flex:none;inline-size:16px;block-size:16px;margin-top:3px}
.cin{position:absolute;left:-5px;top:-5px;inline-size:26px;block-size:26px;margin:0;opacity:0;cursor:pointer}
.cbox{position:absolute;inset:0;border:1.5px solid var(--k-l2);border-radius:2px;box-sizing:border-box;pointer-events:none;transition:background-color .18s ease,border-color .18s ease}
.cbox svg{position:absolute;left:-1.5px;top:-1.5px;inline-size:16px;block-size:16px;stroke:var(--k-sf)}
.cbox path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .18s ${LINE_EASE}}
.cin:checked+.cbox{background:var(--k-ac);border-color:var(--k-ac)}
.cin:checked+.cbox path{stroke-dashoffset:0}
.root .cin:focus-visible{outline:none}
.cin:focus-visible+.cbox{outline:2px solid var(--k-ac);outline-offset:3px}
.cl{flex:1 1 220px;min-inline-size:0;font:400 15px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;cursor:pointer}
.tlink{display:inline-flex;align-items:center;gap:6px;max-inline-size:100%;margin-left:26px;font:500 13px/1.45 ${BODY};color:var(--k-tx);text-decoration:none;
  background:linear-gradient(var(--k-tx),var(--k-tx)) 0 100%/0% 1px no-repeat,linear-gradient(var(--k-l2),var(--k-l2)) 0 100%/100% 1px no-repeat;transition:background-size .2s ${LINE_EASE};
  
  padding-block:3px;margin-block:-3px;background-origin:content-box;background-clip:content-box}
.tl{overflow-wrap:anywhere}
.ar{flex:none;inline-size:12px;block-size:12px;transition:transform .2s ${RISE_EASE}}


.subm{margin-top:calc(32px * var(--k-d))}
.srow{display:flex;align-items:center;flex-wrap:wrap;gap:10px 16px}
.send{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;block-size:50px;padding:0 26px;margin:0;border:0;border-radius:var(--k-r);
  background:var(--k-ac);color:var(--k-oa);font:500 14px/1.2 ${BODY};letter-spacing:.14em;text-transform:uppercase;cursor:pointer;overflow:hidden;white-space:nowrap;
  max-inline-size:100%;transition:transform .12s ease}
.send:active{transform:scale(.98)}
.send:disabled{cursor:progress}
.sweep{position:absolute;inset:0;background:var(--k-sw);clip-path:inset(100% 0 0 0);transition:clip-path .22s ${LINE_EASE};pointer-events:none}
.bwin{position:relative;display:inline-grid;overflow:hidden;padding:2px 0;min-inline-size:0}
.lab,.lab-old{grid-area:1/1;display:block;overflow:hidden;text-overflow:ellipsis}
.bic{position:relative;display:inline-flex;align-items:center;justify-content:center;inline-size:18px;block-size:18px;flex:none}
.arw{inline-size:18px;block-size:18px;transition:transform .2s ${RISE_EASE}}
.dots{display:none;gap:3px;align-items:center}
.dots i{display:block;inline-size:4px;block-size:4px;border-radius:50%;background:currentColor}
@media (hover:hover){
  .chapter:not(.lite) .send:not(:disabled):hover .sweep{clip-path:inset(0)}
  .send:not(:disabled):hover .arw{transform:translateX(4px)}
  a.tlink:hover{background-size:100% 1px,100% 1px}
  a.tlink:hover .ne{transform:translate(2px,-2px)}
  a.cta:hover{background:var(--k-tx);color:var(--k-sf)}
  a.cta:hover .ar{transform:translateX(3px)}
  a.big:hover{background-size:100% 2px}
}
.root a:focus-visible,.root .send:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.rnote{margin:0;min-inline-size:0;font:400 13px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.stx{position:relative;margin:14px 0 0;padding-left:22px;min-block-size:1.45em;font:500 15px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.stx::before,.stx::after{content:"";position:absolute;display:none;box-sizing:border-box}
.stx::before{left:0;top:calc(.725em - 8px);inline-size:16px;block-size:16px;border-radius:50%;font:700 11px/13px ${BODY};text-align:center;color:var(--k-dg)}
.stx:empty::before,.stx:empty::after{display:none!important}
${V("sending")} .arw{display:none}
${V("sending")} .dots{display:inline-flex}
${V("sending")} .dots i{animation:fs-hop .72s ease-in-out infinite}
${V("sending")} .dots i:nth-child(2){animation-delay:.12s}
${V("sending")} .dots i:nth-child(3){animation-delay:.24s}
${V("sending")} .ctl,${V("sending")} .cl{color:var(--k-mu)}
${V("sent")} .stx::before{display:block;background:var(--k-ac)}
${V("sent")} .stx::after{display:block;left:5px;top:calc(.725em - 4px);inline-size:7px;block-size:4px;border-left:2px solid var(--k-oa);border-bottom:2px solid var(--k-oa);transform:rotate(-45deg)}
${V("failed")} .stx{color:var(--k-dg)}
${V("failed")} .stx::before{display:block;content:"!";border:1.5px solid var(--k-dg);color:var(--k-dg)}
${V("preview")} .stx::before{display:block;content:"i";border:1.5px dashed var(--k-mu);color:var(--k-mu);font-family:${DISPLAY};font-style:italic}
@keyframes fs-hop{0%,60%,100%{transform:none}30%{transform:translateY(-4px)}}


.perf{position:relative;min-inline-size:0}
.holes,.tear{position:absolute;left:0;right:0;top:var(--ht,10px);block-size:var(--hh,0px);background:${HOLE("var(--k-pg)")} 0 0/100% 14px repeat-y}
.tear{background-image:${HOLE("var(--k-ac)")};clip-path:inset(0 0 100% 0)}
.chapter:not(.still):not(.lite)${V("sending").slice(8)} .tear{animation:fs-tear var(--tms,1.2s) steps(var(--tn,30),end) infinite}
@keyframes fs-tear{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 var(--tend,-20%) 0)}}
@keyframes fs-tearx{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 var(--tend,-20%) 0 0)}}


.stub{position:relative;display:grid;min-inline-size:0;perspective:1200px;border-radius:0 calc(var(--k-r) - 1px) calc(var(--k-r) - 1px) 0}
.face{grid-area:1/1;position:relative;display:flex;flex-direction:column;min-inline-size:0;box-sizing:border-box;padding:32px 28px;background:var(--k-tn);
  border-radius:inherit;transform-origin:left center}
.back{clip-path:inset(50%)}
${V("sent")} .front{clip-path:inset(50%)}
${V("sent")} .back{clip-path:none}
.edge{position:absolute;left:0;top:0;bottom:0;inline-size:4px;background:var(--k-ln);transform:scaleX(0);transform-origin:left center;pointer-events:none;z-index:1}
.stitle{margin:0;font:500 11px/1.4 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.srows{display:grid;gap:16px;margin-top:20px}
.sr{min-inline-size:0}
.slab{display:block;font:500 11px/1.4 ${BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.svw{position:relative;margin-top:4px;min-block-size:1.25em;font:400 22px/1.25 ${DISPLAY};color:var(--k-tx);overflow:hidden}
.sv,.sv-old{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}
.sv-old{position:absolute;left:0;right:0;top:0}
.sdash{display:block;inline-size:40px;block-size:calc(.625em + 1px);border-bottom:1.5px dotted var(--k-l2)}
.sdash.sv-old{position:absolute;top:0;left:0}
.snote,.bnote{margin:auto 0 0;padding-top:24px;font:400 13px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.btop{display:flex;align-items:center;gap:12px}
.btitle{margin:0;min-inline-size:0;font:400 28px/1.15 ${DISPLAY};color:var(--k-ea);overflow-wrap:anywhere}
.bchk{flex:none;inline-size:22px;block-size:22px;color:var(--k-ac)}
.bchk circle,.bchk path{stroke-dasharray:1;stroke-dashoffset:0}
.blines{display:grid;gap:6px;margin-top:16px}
.bl{display:block;font:400 20px/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.bk{display:block;margin-bottom:2px;font:500 11px/1.4 ${BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu)}


.notes{display:grid;grid-template-columns:repeat(var(--nc,3),minmax(0,1fr)) auto;align-items:start;gap:20px 32px;margin-top:36px;
  border:0 solid var(--rule);border-left-color:var(--highlight)}
.notes.nocta{grid-template-columns:repeat(var(--nc,3),minmax(0,1fr))}
.nt{margin:0;font:500 13px/1.4 ${BODY};letter-spacing:.12em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.nx{margin:6px 0 0;font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.nt+.nx{margin-top:6px}
.nx:first-child{margin-top:0}
.ctab{align-self:center;min-inline-size:0}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:44px;box-sizing:border-box;padding:8px 20px;border:1px solid var(--k-tx);border-radius:var(--k-r);
  color:var(--k-tx);background:transparent;text-decoration:none;font:500 14px/1.3 ${BODY};text-align:center;overflow-wrap:anywhere;max-inline-size:100%;
  transition:background-color .2s ease,color .2s ease}
.cta .ar{inline-size:14px;block-size:14px}


.dlv{display:block}
.dlead{margin:0;max-inline-size:28ch;font:400 clamp(24px,2.4cqi,34px)/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.dlinks{display:grid;justify-items:start;gap:12px;margin-top:24px}
.big{display:inline-block;max-inline-size:100%;font:400 clamp(22px,2cqi,30px)/1.3 ${DISPLAY};color:var(--k-tx);text-decoration:none;overflow-wrap:anywhere;
  background:linear-gradient(var(--k-tx),var(--k-tx)) 0 100%/0% 2px no-repeat;transition:background-size .2s ${LINE_EASE}}
.big.mail{color:var(--k-ea);background-image:linear-gradient(var(--k-ac),var(--k-ac));background-size:100% 2px;padding-bottom:2px}
.dnote{margin:20px 0 0;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.narrow.chapter{padding-inline:20px}
.narrow .head{align-items:flex-start;text-align:left}
.narrow .heading{font-size:30px}
.narrow .intro{font-size:16px}
.narrow .card{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 28px auto;-webkit-mask:${MASK_N};mask:${MASK_N}}
.narrow .main{padding:20px}
.narrow .chead{flex-direction:column;align-items:flex-start}
.narrow .cref{text-align:left}
.narrow .grid{grid-template-columns:minmax(0,1fr)}
.narrow .f{grid-template-columns:minmax(0,1fr);row-gap:4px}
.narrow .fl{max-inline-size:none;padding-bottom:0}
.narrow .holes,.narrow .tear{top:0;bottom:0;left:var(--ht,10px);right:auto;inline-size:var(--hh,0px);block-size:auto;background:${HOLE_X("var(--k-pg)")} 0 0/14px 100% repeat-x}
.narrow .tear{background-image:${HOLE_X("var(--k-ac)")};clip-path:inset(0 100% 0 0)}
.chapter.narrow:not(.still):not(.lite)${V("sending").slice(8)} .tear{animation-name:fs-tearx}
.narrow .stub{border-radius:0 0 calc(var(--k-r) - 1px) calc(var(--k-r) - 1px)}
.narrow .face{padding:20px 24px;transform-origin:center top}
.narrow .srows{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 16px}
.narrow .edge{left:0;right:0;top:0;bottom:auto;inline-size:auto;block-size:4px;transform:scaleY(0);transform-origin:center top}
.narrow .srow{flex-direction:column;align-items:stretch}
.narrow .send{inline-size:100%}
.narrow .notes,.narrow .notes.nocta{grid-template-columns:minmax(0,1fr)}
.narrow .cta{display:flex;inline-size:100%}
.narrow .big{font-size:22px}
.narrow .dlead{font-size:22px}


.pending .rz,.pending.rz{clip-path:inset(0 0 100% 0)}
.card.pending{clip-path:inset(0 0 100% 0)}
.chapter:not(.lite) .pending .crule,.chapter:not(.lite) .pending .uline{transform:scaleX(0)}
.chapter:not(.lite) .pending .holes{clip-path:inset(0 0 100% 0)}
.chapter.narrow:not(.lite) .pending .holes{clip-path:inset(0 100% 0 0)}
`;
  var filledText = (value) => String(value ?? "").trim().length > 0;
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 2, 0, 16);
    const hostW = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = hostW < 720;
    const showOccasion = motion.showOccasion !== false, showPhone = motion.showPhone !== false, showConsent = motion.showConsent === true;
    const formApi = ctx.form && typeof ctx.form.attach === "function" ? ctx.form : null;
    const realDownload = formApi?.mode === "download";
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `fs${++uid}`;
    const val = (path) => String(readAt(config, path) ?? "");
    const filled = (path) => filledText(readAt(config, path));
    const plan = colourPlan(config.style, palette);
    const hide = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const rz = (el) => {
      el.classList.add("rz");
      return el;
    };
    const chapter = make("section", "chapter");
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite]]) chapter.classList.toggle(cls, on);
    chapter.dataset.palette = palette;
    chapter.dataset.view = "idle";
    const vars = { "--k-r": `${radius}px`, "--k-d": String(density) };
    for (const [key, value] of Object.entries(plan)) if (key !== "scheme") vars[`--k-${key}`] = value;
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    chapter.style.colorScheme = plan.scheme;
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const headRisers = [];
    if (filled("eyebrow")) {
      const e = rz(ctx.text("p", "eyebrow", "eyebrow"));
      head.append(e);
      headRisers.push(e);
    }
    const heading = make("h2", "heading");
    heading.id = `${id}-h`;
    ctx.mark(heading, "heading");
    const words = [];
    for (const part of val("heading").split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        heading.append(document.createTextNode(" "));
        continue;
      }
      const w = rz(make("span", "w", part));
      words.push(w);
      heading.append(w);
    }
    head.append(heading);
    let introEl = null;
    if (filled("intro")) {
      introEl = rz(ctx.text("p", "intro", "intro"));
      head.append(introEl);
    }
    wrap.append(head);
    const card = make("div", "card");
    card.dataset.actBlock = "card";
    const main = make("div", "main");
    const chead = make("div", "chead");
    const cardRisers = [];
    if (filled("card.title")) {
      const t = rz(ctx.text("h3", "ctitle", "card.title"));
      chead.append(t);
      cardRisers.push(t);
    }
    if (filled("card.ref")) {
      const r = rz(ctx.text("p", "cref", "card.ref"));
      chead.append(r);
      cardRisers.push(r);
    }
    const crule = hide(make("div", "crule"));
    main.append(chead, crule);
    const fm = make("form", "fm");
    fm.setAttribute("aria-labelledby", heading.id);
    fm.noValidate = false;
    const optionKeys = (prefix, n) => Array.from({ length: n }, (_, k) => k).filter((k) => filled(`${prefix}.${k}`));
    const guestKeys = optionKeys("form.guests", 10), occasionKeys = optionKeys("form.occasions", 6);
    const occOn = showOccasion && occasionKeys.length > 0;
    const defs = [
      { name: "name", type: "text", req: true, max: 100, auto: "name" },
      { name: "email", type: "email", req: true, max: 254, auto: "email" },
      { name: "date", type: "text", req: true, max: 80 },
      { name: "guests", type: "select", req: true, hint: "form.guestsHint", keys: guestKeys, prefix: "form.guests" },
      occOn && { name: "occasion", type: "select", req: false, hint: "form.occasionHint", keys: occasionKeys, prefix: "form.occasions" },
      showPhone && { name: "phone", type: "tel", req: false, max: 40, auto: "tel" },
      { name: "message", type: "textarea", req: false, max: 2e3 }
    ].filter(Boolean);
    const grid = make("div", "grid");
    const ctrls = [];
    const lines = [];
    let ta = null;
    for (const d of defs) {
      const f = make("div", d.type === "textarea" ? "f tall" : "f");
      f.dataset.name = d.name;
      const cid = `${id}-${d.name}`;
      const lab2 = make("label", "fl");
      lab2.htmlFor = cid;
      lab2.append(ctx.text("span", "flt", `form.labels.${d.name}`));
      if (d.req) lab2.append(hide(make("span", "req", "*")));
      let el;
      if (d.type === "textarea") {
        el = make("textarea", "ctl ta");
        el.rows = 3;
        ta = el;
      } else if (d.type === "select") {
        el = make("select", "ctl sel ph");
        const option = (text, value) => {
          const o = make("option");
          o.label = text;
          o.value = value;
          return o;
        };
        el.append(option(val(d.hint).trim() || "—", ""));
        for (const k of d.keys) {
          const text = val(`${d.prefix}.${k}`).trim();
          el.append(option(text, text));
        }
      } else {
        el = make("input", "ctl");
        el.type = d.type;
      }
      el.id = cid;
      el.name = d.name;
      if (d.req) el.required = true;
      if (d.max) el.maxLength = d.max;
      if (d.auto) el.autocomplete = d.auto;
      if (d.type === "text" && d.name !== "date" || d.type === "email" || d.type === "textarea") {
        if (filled(`form.hints.${d.name}`)) el.placeholder = val(`form.hints.${d.name}`);
      }
      const cw = make("div", "cw");
      cw.append(el);
      if (d.type === "select") cw.insertAdjacentHTML("beforeend", CHEV);
      const marks = d.type === "textarea" ? ["ufocus", "uerr"] : ["uline", "ufill", "ufocus", "uerr"];
      for (const cls of marks) {
        const u = hide(make("span", cls));
        cw.append(u);
        if (cls === "uline") lines.push(u);
      }
      f.append(lab2, cw);
      if (d.name === "date" && filled("form.hints.date")) {
        const h = ctx.text("p", "hint", "form.hints.date");
        h.id = `${id}-dh`;
        el.setAttribute("aria-describedby", h.id);
        f.append(h);
      }
      ctrls.push({ ...d, f, el });
      grid.append(f);
    }
    if (showConsent) {
      const row = make("div", "cons");
      const box = make("span", "cbx");
      const cin = make("input", "cin");
      cin.type = "checkbox";
      cin.id = `${id}-consent`;
      cin.name = "consent";
      const cbox = hide(make("span", "cbox"));
      cbox.innerHTML = TICK;
      box.append(cin, cbox);
      const cl = make("label", "cl");
      cl.htmlFor = cin.id;
      cl.append(ctx.text("span", "", "form.labels.consent"));
      row.append(box, cl);
      if (filled("form.consentLinkText")) {
        const href = ctx.href("form.consentLink");
        const a = make(href ? "a" : "span", "tlink");
        if (href) a.href = href;
        a.append(ctx.text("span", "tl", "form.consentLinkText"));
        a.insertAdjacentHTML("beforeend", NE);
        row.append(a);
      }
      grid.append(row);
    }
    const msgCell = ctrls.find((c) => c.name === "message")?.f;
    const consRow = grid.querySelector(".cons");
    if (msgCell && consRow) grid.insertBefore(msgCell, consRow);
    fm.append(grid);
    const subm = make("div", "subm");
    const srow = make("div", "srow");
    const btn = make("button", "send");
    btn.type = "submit";
    const sweep = hide(make("span", "sweep"));
    const bwin = make("span", "bwin");
    const lab = make("span", "lab");
    bwin.append(lab);
    const bic = hide(make("span", "bic"));
    bic.innerHTML = ARROW + '<span class="dots"><i></i><i></i><i></i></span>';
    btn.append(sweep, bwin, bic);
    srow.append(btn);
    if (filled("form.requiredNote")) srow.append(ctx.text("p", "rnote", "form.requiredNote"));
    const stx = make("p", "stx");
    stx.dataset.formStatus = "";
    stx.setAttribute("role", "status");
    stx.setAttribute("aria-live", "polite");
    subm.append(srow, stx);
    fm.append(subm);
    fm.style.colorScheme = plan.scheme;
    main.append(fm);
    const perf = hide(make("div", "perf"));
    const holes = make("span", "holes"), tear = make("span", "tear");
    perf.append(holes, tear);
    const stub = hide(make("div", "stub"));
    const front = make("div", "face front"), back = make("div", "face back");
    const edge = make("span", "edge");
    const stubRisers = [];
    if (filled("stub.title")) {
      const t = rz(ctx.text("p", "stitle", "stub.title"));
      front.append(t);
      stubRisers.push(t);
    }
    const srows = make("div", "srows");
    const echo = /* @__PURE__ */ new Map();
    const ECHO = [["for", "name"], ["date", "date"], ["party", "guests"], occOn && ["occasion", "occasion"]].filter(Boolean);
    for (const [key, name] of ECHO) {
      const row = rz(make("div", "sr"));
      row.append(ctx.text("span", "slab", `stub.labels.${key}`));
      const win = make("div", "svw");
      win.append(make("span", "sdash"));
      row.append(win);
      srows.append(row);
      stubRisers.push(row);
      echo.set(name, { win, text: "", timer: null });
    }
    front.append(srows);
    if (filled("stub.note")) {
      const n = rz(ctx.text("p", "snote", "stub.note"));
      front.append(n);
      stubRisers.push(n);
    }
    const blines = make("div", "blines");
    const bl1 = make("span", "bl"), bl2 = make("span", "bl");
    blines.append(bl1, bl2);
    let backTimer = null;
    const buildBack = () => {
      backTimer?.();
      backTimer = null;
      if (back.firstChild) return;
      const btop = make("div", "btop");
      btop.append(ctx.text("p", "btitle", "stub.backTitle"));
      btop.insertAdjacentHTML("beforeend", BCHECK);
      back.append(btop, blines);
      if (filled("stub.backNote")) back.append(ctx.text("p", "bnote", "stub.backNote"));
    };
    const clearBack = (after) => {
      backTimer?.();
      backTimer = null;
      const go = () => {
        backTimer = null;
        if (face === "front") {
          back.replaceChildren();
          syncTpl();
        }
      };
      if (after) backTimer = scope.later(go, after);
      else go();
    };
    stub.append(front, back, edge);
    card.append(main, perf, stub);
    wrap.append(card);
    const notes = make("div", "notes");
    notes.dataset.actBlock = "notes";
    const noteRisers = [];
    let nc = 0;
    for (const k of [0, 1, 2]) {
      if (!filled(`notes.${k}.title`) && !filled(`notes.${k}.text`)) continue;
      const cell = rz(make("div", "note"));
      if (filled(`notes.${k}.title`)) cell.append(ctx.text("p", "nt", `notes.${k}.title`));
      if (filled(`notes.${k}.text`)) cell.append(ctx.text("p", "nx", `notes.${k}.text`));
      notes.append(cell);
      noteRisers.push(cell);
      nc++;
    }
    notes.style.setProperty("--nc", String(Math.max(1, nc)));
    if (filled("cta.text")) {
      const href = ctx.href("cta.link");
      const a = make(href ? "a" : "span", "cta");
      if (href) a.href = href;
      a.append(ctx.text("span", "ct", "cta.text"));
      a.insertAdjacentHTML("beforeend", ARR_SM);
      const box = rz(make("div", "ctab"));
      box.append(a);
      notes.append(box);
      noteRisers.push(box);
    } else notes.classList.add("nocta");
    wrap.append(notes);
    let dlv = null, dlOn = false, hidByLook = false;
    const telOf = () => {
      const digits = val("download.phone").replace(/[^\d+]/g, "");
      return digits ? `tel:${digits}` : "";
    };
    const mailOf = () => {
      const mail = val("download.email").trim();
      return /^[^\s<>"']+@[^\s<>"']+$/.test(mail) ? `mailto:${mail}` : "";
    };
    const bigLink = (textPath, linkPath, auto, cls) => {
      const href = ctx.href(linkPath) || auto;
      const el = make(href ? "a" : "span", cls);
      if (href) el.href = href;
      if (textPath === "download.email") for (const piece of val(textPath).split(/(?<=@)|(?=\.)/)) {
        if (el.firstChild) el.append(make("wbr"));
        el.append(piece);
      }
      else el.textContent = val(textPath);
      return ctx.mark(el, textPath);
    };
    const buildDl = () => {
      const box = make("div", "dlv");
      if (filled("download.lead")) box.append(ctx.text("p", "dlead", "download.lead"));
      const links = make("div", "dlinks");
      if (filled("download.email")) links.append(bigLink("download.email", "download.emailLink", mailOf(), "big mail"));
      if (filled("download.phone")) links.append(bigLink("download.phone", "download.phoneLink", telOf(), "big tel"));
      if (links.firstChild) box.append(links);
      if (filled("download.note")) box.append(ctx.text("p", "dnote", "download.note"));
      return box;
    };
    function setDownload(on) {
      if (on === dlOn) return;
      dlOn = on;
      chapter.classList.toggle("dl", on);
      if (on) root.dataset.mode = "download";
      else delete root.dataset.mode;
      if (on) {
        dlv = dlv || buildDl();
        main.append(dlv);
        for (const name of echo.keys()) setEcho(name, "", false);
      } else dlv?.remove();
      syncTpl();
      layoutPerf();
    }
    const tplBox = hide(make("div", "tpl"));
    chapter.append(tplBox);
    const tplSpans = /* @__PURE__ */ new Map();
    const DYN = ["form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "download.lead", "download.email", "download.phone", "download.note", "stub.backTitle", "stub.backNote"];
    const liveMark = (path, except) => [...chapter.querySelectorAll(`[data-field="${CSS.escape(path)}"]`)].some((n) => n !== except && !tplBox.contains(n));
    function syncTpl() {
      for (const [path, span] of tplSpans) {
        if (liveMark(path, span)) {
          span.removeAttribute("data-field");
          span.setAttribute("data-field-copy", path);
        } else {
          span.removeAttribute("data-field-copy");
          span.dataset.field = path;
        }
      }
    }
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0;
    const startLoop = () => {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        lastFrame = performance.now();
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    };
    scope.add(() => {
      for (const anim of [...running]) anim.cancel();
      running.clear();
    });
    function animate(el, frames, duration, delay = 0, { easing = RISE_EASE, fill = "backwards", done } = {}) {
      if (!el || still) {
        done?.();
        return null;
      }
      const anim = el.animate(frames, { duration, delay, easing, fill });
      running.add(anim);
      startLoop();
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        running.delete(anim);
        done?.(anim);
      };
      anim.onfinish = end;
      anim.oncancel = end;
      return anim;
    }
    const rise = (el, delay, dist = ".8em", ms = RISE_MS) => animate(el, [
      { transform: `translateY(${dist})`, clipPath: `inset(-.15em -.2em ${dist} -.2em)` },
      { transform: "none", clipPath: "inset(-.15em -.2em -.15em -.2em)" }
    ], ms, delay);
    const draw = (el, delay, ms = RULE_MS) => lite ? null : animate(el, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], ms, delay, { easing: LINE_EASE });
    function finishAll() {
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
    }
    const snap = () => {
      chapter.classList.add("snap");
      void chapter.offsetHeight;
      scope.later(() => chapter.classList.remove("snap"), 0);
    };
    let holeCount = 0;
    function layoutPerf() {
      const c = card.getBoundingClientRect(), p = perf.getBoundingClientRect();
      const len = narrow ? p.width : p.height;
      if (!(len > 0)) return;
      holeCount = Math.max(1, Math.floor((len - 20) / 14));
      const span = holeCount * 14, off = Math.round((len - span) / 2);
      for (const el of [holes, tear]) {
        el.style.setProperty("--ht", `${off}px`);
        el.style.setProperty("--hh", `${span}px`);
      }
      tear.style.setProperty("--tn", String(holeCount + TEAR_HOLD));
      tear.style.setProperty("--tend", `${(-100 * TEAR_HOLD / holeCount).toFixed(3)}%`);
      tear.style.setProperty("--tms", `${(holeCount + TEAR_HOLD) * TEAR_STEP}ms`);
      if (narrow) card.style.setProperty("--ny", `${(p.top - c.top + p.height / 2).toFixed(1)}px`);
      else card.style.setProperty("--nx", `${(p.left - c.left + p.width / 2).toFixed(1)}px`);
    }
    const ctrlNamed = (name) => ctrls.find((c) => c.name === name) || null;
    const valueOf = (name) => String(ctrlNamed(name)?.el.value ?? "").trim();
    function setEcho(name, text, animated) {
      const item = echo.get(name);
      if (!item) return;
      if (item.timer) {
        item.timer();
        item.timer = null;
      }
      if (item.text === text) return;
      const win = item.win;
      const old = win.querySelector(".sv,.sdash");
      item.text = text;
      const next = text ? make("span", "sv", text) : make("span", "sdash");
      win.classList.toggle("has", Boolean(text));
      if (animated && !still && old) {
        for (const leftover of win.querySelectorAll(".sv-old")) leftover.remove();
        old.classList.add("sv-old");
        animate(old, [{ transform: "none" }, { transform: "translateY(-110%)" }], SWAP_MS, 0, { fill: "forwards", done: () => old.remove() });
        win.append(next);
        animate(next, [{ transform: "translateY(110%)" }, { transform: "none" }], SWAP_MS, 0);
      } else {
        old?.remove();
        win.append(next);
      }
    }
    function echoAll(animated) {
      for (const name of echo.keys()) setEcho(name, dlOn ? "" : valueOf(name), animated);
    }
    const queueEcho = (name) => {
      const item = echo.get(name);
      if (!item) return;
      if (item.timer) item.timer();
      if (still) {
        setEcho(name, valueOf(name), false);
        return;
      }
      item.timer = scope.later(() => {
        item.timer = null;
        setEcho(name, valueOf(name), true);
      }, ECHO_WAIT);
    };
    const autoGrow = !(typeof CSS !== "undefined" && CSS.supports?.("field-sizing", "content"));
    function grow() {
      if (!ta || !autoGrow) return;
      ta.style.height = "auto";
      const lh = parseFloat(getComputedStyle(ta).lineHeight) || 32;
      ta.style.height = `${Math.min(Math.max(ta.scrollHeight + 2, lh * 3), lh * 8)}px`;
    }
    function evaluate() {
      for (const c of ctrls) {
        const v = String(c.el.value || "").trim();
        if (c.type === "select") c.el.classList.toggle("ph", !c.el.value);
        c.f.classList.toggle("has", v.length > 0);
      }
    }
    const ctrlOf = (target) => ctrls.find((c) => c.el === target) || null;
    scope.listen(fm, "input", (event) => {
      const c = ctrlOf(event.target);
      if (event.target === ta) grow();
      evaluate();
      if (c) queueEcho(c.name);
    });
    scope.listen(fm, "change", (event) => {
      const c = ctrlOf(event.target);
      evaluate();
      if (c) queueEcho(c.name);
    });
    let echoTimer = null;
    const echoSoon = () => {
      echoTimer?.();
      echoTimer = null;
      if (face === "back" && !still) echoTimer = scope.later(() => {
        echoTimer = null;
        echoAll(false);
      }, FOLD_MS + 40);
      else echoAll(false);
    };
    scope.listen(fm, "reset", () => scope.later(() => {
      if (ta && autoGrow) ta.style.height = "";
      evaluate();
      echoSoon();
    }, 0));
    let look = null, savedText = "", sampled = false, face = "front", lastView = null;
    let record = { date: "", guests: "" };
    const viewOf = () => look || fm.dataset.formState || "idle";
    function markStatus() {
      const text = stx.textContent.trim();
      const path = !text ? null : text === val("form.sent").trim() ? "form.sent" : text === val("form.failed").trim() ? "form.failed" : text === val("form.demoNote").trim() ? "form.demoNote" : null;
      if (path) stx.dataset.field = path;
      else stx.removeAttribute("data-field");
    }
    const setLabel = (key, animated) => {
      if (lab.dataset.key === key) return;
      const path = `form.${key}`;
      const text = val(path).trim() || (key === "sending" ? "…" : val("form.submit"));
      if (animated && !still && lab.dataset.key) {
        const old = hide(make("span", "lab-old", lab.textContent));
        bwin.append(old);
        animate(old, [{ transform: "none" }, { transform: "translateY(-130%)" }], SWAP_MS, 0, { fill: "forwards", done: () => old.remove() });
        animate(lab, [{ transform: "translateY(130%)" }, { transform: "none" }], SWAP_MS, 0);
      }
      lab.textContent = text;
      lab.dataset.key = key;
      ctx.mark(lab, path);
    };
    function fillBack(rec) {
      bl1.replaceChildren(rec.date ? document.createTextNode(rec.date) : make("span", "sdash"));
      const k = make("span", "bk", val("stub.labels.party"));
      k.setAttribute("data-field-copy", "stub.labels.party");
      bl2.replaceChildren(...filled("stub.labels.party") ? [k] : [], rec.guests ? document.createTextNode(rec.guests) : make("span", "sdash"));
    }
    function flip(toBack, animated) {
      face = toBack ? "back" : "front";
      if (!toBack) clearBack(animated && !still ? UNFOLD_MS + 40 : 0);
      if (!animated || still) return;
      const axis = narrow ? "rotateX" : "rotateY", deg = narrow ? -90 : 90;
      const total = toBack ? FOLD_MS : UNFOLD_MS, half = total / 2;
      const out = toBack ? front : back, inn = toBack ? back : front;
      animate(out, [{ transform: `perspective(1200px) ${axis}(0deg)`, clipPath: "none" }, { transform: `perspective(1200px) ${axis}(${deg}deg)`, clipPath: "none" }], half, 0, { easing: FOLD_IN, fill: "none" });
      animate(inn, [{ transform: `perspective(1200px) ${axis}(${deg}deg)`, clipPath: "none" }, { transform: `perspective(1200px) ${axis}(0deg)`, clipPath: "none" }], half, half, { easing: FOLD_OUT });
      const sc = narrow ? "scaleY" : "scaleX";
      animate(edge, [{ transform: `${sc}(0)` }, { transform: `${sc}(1)`, offset: 0.5 }, { transform: `${sc}(0)` }], total, 0, { easing: "ease-in-out", fill: "none" });
      if (!toBack) return;
      for (const part of stub.querySelectorAll(".bchk circle,.bchk path")) animate(part, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], CHECK_MS, total, { easing: LINE_EASE });
      rise(bl1, total + 40, ".7em", 280);
      rise(bl2, total + 120, ".7em", 280);
    }
    const nudge = () => {
      const t = narrow ? "translateY" : "translateX";
      animate(stub, [{ transform: "none" }, { transform: `${t}(-4px)` }, { transform: "none" }, { transform: `${t}(-4px)` }, { transform: "none" }], NUDGE_MS, 0, { easing: "ease-in-out", fill: "none" });
    };
    const riseStatus = () => {
      if (stx.textContent.trim()) rise(stx, 0, ".6em", STATUS_MS);
    };
    const markBad = (fields) => {
      for (const c of ctrls) c.f.classList.toggle("bad", Boolean(fields && typeof fields === "object" && fields[c.name]));
    };
    function syncView(animated) {
      const v = viewOf();
      if (v === "download") setDownload(true);
      chapter.dataset.view = v;
      if (v === "sending" && lastView !== "sending" && !look) record = { date: valueOf("date"), guests: valueOf("guests") };
      const wantBack = v === "sent";
      if (wantBack) buildBack();
      if (wantBack) fillBack(look ? { date: SAMPLE.date, guests: SAMPLE.guests } : record);
      if (wantBack !== (face === "back")) flip(wantBack, animated && lastView !== null);
      setLabel(v === "sending" ? "sending" : "submit", animated && (v === "sending" || lastView === "sending"));
      lastView = v;
      markStatus();
      syncTpl();
    }
    if (typeof MutationObserver === "function") {
      const watch = new MutationObserver(() => {
        if (!look) syncView(true);
      });
      watch.observe(fm, { attributes: true, attributeFilter: ["data-form-state", "hidden"] });
      scope.observe(watch);
    }
    function onState(state, detail = {}) {
      if (look) clearLook();
      if (state === "download") {
        setDownload(true);
        syncView(false);
        return;
      }
      syncView(true);
      if (state === "sent") {
        evaluate();
        echoSoon();
        riseStatus();
        markBad(null);
      } else if (state === "failed") {
        markBad(detail.fields);
        nudge();
        riseStatus();
      } else if (state === "preview") {
        riseStatus();
        markBad(null);
      } else if (state === "idle") markBad(null);
      markStatus();
      syncTpl();
    }
    scope.listen(fm, "vitrine-form", (event) => onState(String(event.detail?.state || fm.dataset.formState || "idle"), event.detail || {}));
    function previewOnly() {
      fm.dataset.formState = "idle";
      const onSubmit = (event) => {
        event.preventDefault();
        if (!fm.checkValidity()) {
          fm.reportValidity();
          return;
        }
        stx.textContent = val("form.demoNote").trim();
        fm.dataset.formState = "preview";
        onState("preview", { reason: "preview" });
      };
      const onInput = () => {
        if (!["preview", "sent", "failed"].includes(fm.dataset.formState)) return;
        stx.textContent = "";
        fm.dataset.formState = "idle";
        onState("idle");
      };
      fm.addEventListener("submit", onSubmit);
      fm.addEventListener("input", onInput);
      fm.addEventListener("change", onInput);
      return () => {
        fm.removeEventListener("submit", onSubmit);
        fm.removeEventListener("input", onInput);
        fm.removeEventListener("change", onInput);
        delete fm.dataset.formState;
      };
    }
    function clearLook() {
      if (sampled) {
        sampled = false;
        for (const c of ctrls) {
          if (c.type === "select") c.el.selectedIndex = 0;
          else c.el.value = "";
        }
        if (ta && autoGrow) ta.style.height = "";
      }
      if (hidByLook) {
        hidByLook = false;
        fm.hidden = false;
      }
      if (dlOn && !realDownload && fm.dataset.formState !== "download") setDownload(false);
      if (look) {
        look = null;
        stx.textContent = savedText;
      }
      syncView(false);
      evaluate();
      echoAll(false);
      markStatus();
      syncTpl();
    }
    function applyLook(key) {
      clearLook();
      if (!key || key === "idle") return;
      snap();
      if (key === "filled") {
        sampled = true;
        for (const c of ctrls) {
          if (c.type === "select") {
            const i = [...c.el.options].findIndex((o) => o.value === SAMPLE[c.name]);
            c.el.selectedIndex = i > 0 ? i : c.el.options.length > 1 ? Math.min(c.name === "guests" ? 6 : 2, c.el.options.length - 1) : 0;
          } else if (SAMPLE[c.name]) c.el.value = SAMPLE[c.name];
        }
        grow();
        evaluate();
        echoAll(false);
      } else if (key === "download") {
        setDownload(true);
        if (!fm.hidden) {
          fm.hidden = true;
          hidByLook = true;
        }
      } else {
        look = key;
        savedText = stx.textContent;
        stx.textContent = key === "sent" ? val("form.sent") : key === "failed" ? val("form.failed") : key === "preview" ? val("form.demoNote").trim() : "";
        syncView(false);
      }
      markStatus();
      syncTpl();
    }
    const lineIndex = (els) => {
      const tops = [...new Set(els.map((w) => Math.round(w.offsetTop)))].sort((a, b) => a - b);
      return (w) => tops.indexOf(Math.round(w.offsetTop));
    };
    function playHead(delay = 0) {
      let t = delay;
      for (const el of headRisers) {
        rise(el, t);
        t += RISE_STEP;
      }
      const line = lineIndex(words);
      let count = 0;
      for (const w of words) {
        const i = line(w);
        count = Math.max(count, i + 1);
        rise(w, t + i * RISE_STEP);
      }
      t += Math.max(1, count) * RISE_STEP;
      if (introEl) rise(introEl, t);
    }
    function playCard(delay = 0) {
      animate(card, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], CARD_MS, delay, { easing: LINE_EASE });
      cardRisers.forEach((el, i) => rise(el, delay + 80 + i * RISE_STEP));
      draw(crule, delay + 140);
      if (!dlOn) lines.forEach((u, i) => draw(u, delay + 220 + i * LINE_STEP, LINE_MS));
      if (!lite) {
        const n = Math.max(1, holeCount), from = narrow ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)";
        animate(holes, [{ clipPath: from }, { clipPath: "inset(0 0 0 0)" }], n * HOLE_MS, delay + 160, { easing: `steps(${n}, end)` });
      }
      stubRisers.forEach((el, i) => rise(el, delay + 300 + i * RISE_STEP));
    }
    function playNotes(delay = 0) {
      noteRisers.forEach((el, i) => rise(el, delay + i * RISE_STEP));
    }
    const entries = [{ key: "head", el: head, play: playHead }, { key: "card", el: card, play: playCard }, { key: "notes", el: notes, play: playNotes }];
    function playEntry(entry, instant) {
      entry.state = "done";
      memo.add(entry.key);
      entry.el.classList.remove("pending");
      if (instant || still) return;
      entry.play(0);
    }
    function prime() {
      for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
      if (still) {
        for (const entry of entries) {
          entry.state = "done";
          memo.add(entry.key);
        }
        return;
      }
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state === "done") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          entry.el.classList.add("pending");
        } else if (r.bottom > 0) playEntry(entry, false);
        else playEntry(entry, true);
      }
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.bottom <= 0) playEntry(entry, true);
        else if (vh - r.top >= 0.2 * Math.min(r.height, vh)) playEntry(entry, instant);
      }
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") playEntry(entry, true);
      finishAll();
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    if (!still) {
      scope.listen(window, "scroll", () => {
        const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
        prevY = eventY = y;
        lastEventAt = performance.now();
        if (jump) {
          triggers(true);
          finishAll();
        } else triggers(false);
      }, { passive: true });
      const poll = () => {
        const now = performance.now(), y = window.scrollY;
        if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
          prevY = eventY = y;
          triggers(true);
          finishAll();
        } else if (busy() && now - lastFrame > STALL) finishAll();
        scope.later(poll, POLL);
      };
      scope.later(poll, POLL);
    }
    const relayout = () => {
      const y = window.scrollY;
      grow();
      layoutPerf();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
    };
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    scope.listen(window, "resize", () => {
      if (widthNow() < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      let lastW = chapter.clientWidth;
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          if (widthNow() < 720 !== narrow) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
        }
        layoutPerf();
      });
      watch.observe(chapter);
      watch.observe(card);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    setLabel("submit", false);
    if (realDownload) setDownload(true);
    for (const path of [.../* @__PURE__ */ new Set([...ctx.textPaths || [], ...DYN])]) {
      if (!filled(path) || !DYN.includes(path) && liveMark(path, null)) continue;
      const span = make("span", "", val(path));
      span.dataset.field = path;
      tplBox.append(span);
      tplSpans.set(path, span);
    }
    let detach = null;
    if (formApi) {
      try {
        detach = formApi.attach(fm, { sent: val("form.sent"), failed: val("form.failed") });
      } catch {
        detach = null;
      }
    }
    if (typeof detach !== "function") detach = previewOnly();
    scope.add(() => {
      try {
        detach?.();
      } catch {
      }
    });
    evaluate();
    layoutPerf();
    syncView(false);
    snap();
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(head) - 0.25 * vh;
      else if (key === "notes") y = docTop(notes) - 0.55 * vh;
      else {
        const top = docTop(card), h = card.offsetHeight;
        y = h <= vh * 0.92 ? top + h / 2 - 0.5 * vh : top - 0.04 * vh;
        if (["filled", "sent", "failed"].includes(key) && !dlOn) y = Math.max(y, docTop(subm) + subm.offsetHeight - 0.9 * vh);
        if (key === "sent" && narrow) y = Math.max(y, docTop(stub) + Math.min(stub.offsetHeight, vh * 0.8) - 0.92 * vh);
      }
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      settleAll();
      applyLook(preview ? key : null);
      finishAll();
      const y = posFor(key);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      settleAll();
      const map = { "form.sent": "sent", "stub.backTitle": "sent", "stub.backNote": "sent", "form.failed": "failed", "form.sending": "sending", "form.demoNote": "preview" };
      const lk = map[key] || (/^download\./.test(key) ? "download" : null);
      applyLook(lk);
      finishAll();
      let y;
      if (lk) y = posFor(lk === "download" ? "download" : "sent");
      else if (/^(form|card|stub)\./.test(key)) y = posFor("card");
      else if (/^(notes|cta)\./.test(key)) y = posFor("notes");
      else y = posFor("head");
      y = Math.min(maxScroll(), Math.max(0, y));
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      return true;
    };
    return { reveal, locate, refresh() {
      relayout();
    } };
  }

  // components/folding-stub-booking-request/src/index.js
  var defaults = {
    "eyebrow": "Private dining",
    "heading": "Tell us about your evening",
    "intro": "Birthdays, long lunches, rehearsal dinners — send a request and we'll write back within a day to confirm.",
    "card": {
      "title": "Reservation request",
      "ref": "Supper room · Up to 24"
    },
    "stub": {
      "title": "Your request",
      "labels": {
        "for": "For",
        "date": "Date",
        "party": "Party",
        "occasion": "Occasion"
      },
      "note": "Nothing is booked until we write back — usually within a day.",
      "backTitle": "Received",
      "backNote": "Watch your inbox — we'll reply to confirm."
    },
    "notes": {
      "0": {
        "title": "Groups over 12",
        "text": "Call us and we'll plan the room together."
      },
      "1": {
        "title": "Set menus",
        "text": "Three courses or a sharing feast, sent with our reply."
      },
      "2": {
        "title": "Deposit",
        "text": "Only for exclusive hire of the whole room."
      }
    },
    "cta": {
      "text": "See the supper room",
      "link": "#"
    },
    "download": {
      "lead": "To book, write to us with the date, how many of you, and the occasion.",
      "email": "tables@pellandthistle.example",
      "emailLink": "",
      "phone": "(705) 555-0148",
      "phoneLink": "",
      "note": "We reply within a day."
    },
    "form": {
      "labels": {
        "name": "Name",
        "email": "Email",
        "date": "Preferred date",
        "guests": "Guests",
        "occasion": "Occasion",
        "phone": "Phone",
        "message": "Anything else?",
        "consent": "You may contact me about this request."
      },
      "hints": {
        "date": "e.g. Sat 14 Dec, evening — say if you're flexible",
        "name": "",
        "email": "name@example.com",
        "message": "Allergies, a cake, a speech…"
      },
      "guestsHint": "How many?",
      "guests": {
        "0": "1",
        "1": "2",
        "2": "3",
        "3": "4",
        "4": "5",
        "5": "6",
        "6": "7",
        "7": "8",
        "8": "9–12",
        "9": "13 or more"
      },
      "occasionHint": "Choose one",
      "occasions": {
        "0": "Dinner",
        "1": "Birthday",
        "2": "Anniversary",
        "3": "Work dinner",
        "4": "Rehearsal dinner",
        "5": "Something else"
      },
      "consentLinkText": "Privacy",
      "consentLink": "#",
      "requiredNote": "* Required",
      "submit": "Send request",
      "sending": "Sending",
      "sent": "Thank you — your request is with us. We'll write back within a day to confirm.",
      "failed": "Sorry, that didn't go through. Please try again, or call us on (705) 555-0148.",
      "demoNote": "Preview — this form does not send."
    },
    "style": {
      "ground": "#f4ece6",
      "surface": "#fffaf5",
      "tint": "#f3e2d8",
      "ink": "#33252a",
      "muted": "#74615f",
      "line": "#e3d2c8",
      "line2": "#a87d74",
      "accent": "#8c3b3f",
      "danger": "#b3261e",
      "base": "#f6f3ee",
      "text": "#1f1c1a",
      "subtle": "#5f5853",
      "rule": "#ddd5cc",
      "highlight": "#9a4a2a"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 2,
      "showOccasion": true,
      "showPhone": true,
      "showConsent": false
    },
    "font": {
      "display": "",
      "body": ""
    }
  };
  var extras = { "textPaths": ["eyebrow", "heading", "intro", "card.title", "card.ref", "stub.title", "stub.labels.for", "stub.labels.date", "stub.labels.party", "stub.labels.occasion", "stub.note", "stub.backTitle", "stub.backNote", "notes.0.title", "notes.0.text", "notes.1.title", "notes.1.text", "notes.2.title", "notes.2.text", "cta.text", "download.lead", "download.email", "download.phone", "download.note", "form.labels.name", "form.labels.email", "form.labels.date", "form.labels.guests", "form.labels.occasion", "form.labels.phone", "form.labels.message", "form.labels.consent", "form.hints.date", "form.hints.name", "form.hints.email", "form.hints.message", "form.guestsHint", "form.guests.0", "form.guests.1", "form.guests.2", "form.guests.3", "form.guests.4", "form.guests.5", "form.guests.6", "form.guests.7", "form.guests.8", "form.guests.9", "form.occasionHint", "form.occasions.0", "form.occasions.1", "form.occasions.2", "form.occasions.3", "form.occasions.4", "form.occasions.5", "form.consentLinkText", "form.requiredNote", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote"] };
  var { tagName, mount } = defineElement({
    tag: "vt-folding-stub-booking-request",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 70, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "card.title", "maxLength": 40 }, { "path": "card.ref", "maxLength": 40 }, { "path": "stub.title", "maxLength": 24 }, { "path": "stub.labels.for", "maxLength": 16 }, { "path": "stub.labels.date", "maxLength": 16 }, { "path": "stub.labels.party", "maxLength": 16 }, { "path": "stub.labels.occasion", "maxLength": 16 }, { "path": "stub.note", "maxLength": 120 }, { "path": "stub.backTitle", "maxLength": 24 }, { "path": "stub.backNote", "maxLength": 100 }, { "path": "notes.0.title", "maxLength": 32 }, { "path": "notes.0.text", "maxLength": 120 }, { "path": "notes.1.title", "maxLength": 32 }, { "path": "notes.1.text", "maxLength": 120 }, { "path": "notes.2.title", "maxLength": 32 }, { "path": "notes.2.text", "maxLength": 120 }, { "path": "cta.text", "maxLength": 26 }, { "path": "download.lead", "maxLength": 140 }, { "path": "download.email", "maxLength": 60 }, { "path": "download.phone", "maxLength": 24 }, { "path": "download.note", "maxLength": 100 }, { "path": "form.labels.name", "maxLength": 32, "required": true }, { "path": "form.labels.email", "maxLength": 32, "required": true }, { "path": "form.labels.date", "maxLength": 32, "required": true }, { "path": "form.labels.guests", "maxLength": 32, "required": true }, { "path": "form.labels.occasion", "maxLength": 32, "required": true }, { "path": "form.labels.phone", "maxLength": 32, "required": true }, { "path": "form.labels.message", "maxLength": 32, "required": true }, { "path": "form.labels.consent", "maxLength": 80, "required": true }, { "path": "form.hints.date", "maxLength": 80 }, { "path": "form.hints.name", "maxLength": 40 }, { "path": "form.hints.email", "maxLength": 40 }, { "path": "form.hints.message", "maxLength": 40 }, { "path": "form.guestsHint", "maxLength": 24 }, { "path": "form.guests.0", "maxLength": 24 }, { "path": "form.guests.1", "maxLength": 24 }, { "path": "form.guests.2", "maxLength": 24 }, { "path": "form.guests.3", "maxLength": 24 }, { "path": "form.guests.4", "maxLength": 24 }, { "path": "form.guests.5", "maxLength": 24 }, { "path": "form.guests.6", "maxLength": 24 }, { "path": "form.guests.7", "maxLength": 24 }, { "path": "form.guests.8", "maxLength": 24 }, { "path": "form.guests.9", "maxLength": 24 }, { "path": "form.occasionHint", "maxLength": 24 }, { "path": "form.occasions.0", "maxLength": 40 }, { "path": "form.occasions.1", "maxLength": 40 }, { "path": "form.occasions.2", "maxLength": 40 }, { "path": "form.occasions.3", "maxLength": 40 }, { "path": "form.occasions.4", "maxLength": 40 }, { "path": "form.occasions.5", "maxLength": 40 }, { "path": "form.consentLinkText", "maxLength": 24 }, { "path": "form.requiredNote", "maxLength": 40 }, { "path": "form.submit", "maxLength": 24, "required": true }, { "path": "form.sending", "maxLength": 20 }, { "path": "form.sent", "maxLength": 160, "required": true }, { "path": "form.failed", "maxLength": 160, "required": true }, { "path": "form.demoNote", "maxLength": 80 }],
    links: [{ "path": "cta.link", "maxLength": 600 }, { "path": "form.consentLink", "maxLength": 600 }, { "path": "download.emailLink", "maxLength": 600 }, { "path": "download.phoneLink", "maxLength": 600 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 16 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
