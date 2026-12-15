/*! lift-tier-cards-rolling-price · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var LiftTierCardsRollingPrice = (() => {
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

  // components/lift-tier-cards-rolling-price/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/lift-tier-cards-rolling-price/src/runtime/scope.js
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

  // components/lift-tier-cards-rolling-price/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/lift-tier-cards-rolling-price/src/runtime/media.js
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

  // components/lift-tier-cards-rolling-price/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/lift-tier-cards-rolling-price/src/runtime/form.js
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

  // components/lift-tier-cards-rolling-price/src/runtime/element.js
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

  // components/lift-tier-cards-rolling-price/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/lift-tier-cards-rolling-price/src/effect.js
  var MAX_TIERS = 4;
  var FEATURES = 8;
  var SPANS = [["head", 0, 0.6], ["cards", 0.6, 1.25], ["leave", 1.25, 2.12]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { cards: ["cards", 0.6], alt: ["cards", 0.6], hover: ["cards", 0.6] };
  var ROLL_MS = 520;
  var ROLL_DIGIT = 35;
  var ROLL_CARD = 60;
  var SWAP_MS = 380;
  var SUB_MS = 300;
  var SUB_DELAY = 80;
  var BUMP_MS = 240;
  var HEAD_MS = 500;
  var HEAD_PX = 14;
  var HEAD_STEP = 40;
  var CARD_MS = 480;
  var CARD_PX = 12;
  var CARD_STEP = 80;
  var FEAT_MS = 400;
  var FEAT_LEAD = 40;
  var FEAT_STEP = 30;
  var TICK_MS = 240;
  var TICK_LEAD = 100;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var ROLL_EASE = "cubic-bezier(.2,.8,.2,1)";
  var RISE_EASE = "cubic-bezier(.2,.7,.2,1)";
  var DEF = {
    paper: "#0e0f12",
    card: "#16181d",
    cardHi: "#1e2128",
    ink: "#f3f2ee",
    muted: "#a5a8b1",
    line: "#2a2d35",
    line2: "#41454f",
    accent: "#f2b84b",
    base: "#f6f4ef",
    surface: "#ffffff",
    text: "#16171b",
    subtle: "#5c5f68",
    rule: "#dedad2",
    highlight: "#b5770f"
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
  var lift2 = (colour, a, b, min) => lift(lift(colour, a, min), b, min);
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, cd, ch, tx, tp, mu, ln, l2, ac, sb, rest = "none";
    if (palette === "theme") {
      pg = get("base");
      const text = get("text");
      cd = get("surface");
      if (!within(cd, pg, 1.02, 1.8)) cd = luminance(pg) > luminance(text) ? mixRgb(WHITE, pg, 0.55) : mixRgb(text, pg, 0.05);
      if (contrast(cd, pg) < 1.02) cd = mixRgb(text, pg, 0.05);
      tx = lift(text, cd, 7);
      tp = lift(text, pg, 7);
      const subtle = get("subtle");
      mu = contrast(subtle, cd) >= 4.5 && contrast(subtle, cd) < contrast(tx, cd) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, cd, 1.08, 2.6) && sameSide(rule, cd, tx) ? rule : mixRgb(tx, cd, 0.14);
      l2 = mixRgb(tx, cd, 0.28);
      ac = lift(get("highlight"), cd, 3);
      ch = mixRgb(ac, cd, 0.07);
      if (luminance(pg) > 0.3) rest = "0 1px 0 rgb(0 0 0 / .03), 0 12px 32px -22px rgb(0 0 0 / .28)";
      sb = ac;
      let fg = best(sb, [tx, pg]);
      if (contrast(fg, sb) < 4.5) {
        const to = luminance(fg) > luminance(sb) ? BLACK : WHITE;
        let lo = 0, hi = 1;
        for (let i = 0; i < 14; i++) {
          const mid = (lo + hi) / 2;
          if (contrast(fg, mixRgb(to, sb, mid)) >= 4.5) hi = mid;
          else lo = mid;
        }
        sb = mixRgb(to, sb, hi);
        fg = best(sb, [tx, pg]);
      }
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      cd = get("card");
      if (contrast(cd, pg) < 1.03) cd = mixRgb(best(pg, [ink, base, text]), pg, 0.05);
      tx = lift(best(cd, [ink, base, text]), cd, 7);
      tp = lift(best(pg, [ink, base, text]), pg, 7);
      const hi = get("cardHi");
      ch = within(hi, cd, 1.02, 1.6) && contrast(tx, hi) >= 7 ? hi : mixRgb(tx, cd, 0.06);
      const muted = get("muted");
      mu = contrast(muted, cd) >= 4.5 && contrast(muted, cd) < contrast(tx, cd) && sameSide(muted, cd, tx) ? muted : mixRgb(tx, cd, 0.62);
      const line = get("line"), line2 = get("line2");
      ln = within(line, cd, 1.12, 2.6) && sameSide(line, cd, tx) ? line : mixRgb(tx, cd, 0.12);
      l2 = within(line2, cd, 1.5, 4.5) && sameSide(line2, cd, tx) ? line2 : mixRgb(tx, cd, 0.26);
      ac = lift(get("accent"), cd, 3);
      sb = tx;
    }
    tx = lift(tx, ch, 7);
    mu = lift2(mu, cd, ch, 4.5);
    ac = lift(ac, ch, 3);
    const mp = lift(mu, pg, 4.5);
    const sf = lift(best(sb, [pg, cd, tx]), sb, 4.5);
    let oa = best(ac, [tx, pg]);
    if (contrast(oa, ac) < 4.5) oa = away(ac);
    const tf = lift(best(tx, [pg, cd]), tx, 4.5);
    return {
      pg: hexOf(pg),
      cd: hexOf(cd),
      ch: hexOf(ch),
      tx: hexOf(tx),
      tp: hexOf(tp),
      mu: hexOf(mu),
      mp: hexOf(mp),
      ln: hexOf(ln),
      l2: hexOf(l2),
      ac: hexOf(ac),
      oa: hexOf(oa),
      sb: hexOf(sb),
      sf: hexOf(sf),
      tf: hexOf(tf),
      rest
    };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Helvetica Neue", "Segoe UI", Arial, sans-serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tp);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--card);border-right-color:var(--card-hi);border-bottom-color:var(--ink)}
.wrap{max-inline-size:1240px;margin:0 auto;border:0 solid var(--muted);border-left-color:var(--line);border-right-color:var(--line2);border-bottom-color:var(--accent)}
.head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px 48px;
  border:0 solid var(--base);border-left-color:var(--surface);border-right-color:var(--text);border-bottom-color:var(--subtle)}
.hl{flex:1 1 auto;min-inline-size:0;max-inline-size:800px}
.hr{flex:0 1 min(420px,36%);min-inline-size:0;display:flex;flex-direction:column;align-items:flex-start}
.eyebrow{margin:0 0 12px;font:500 12px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mp);overflow-wrap:anywhere}
.heading{margin:0;font:500 clamp(34px,3.6cqi,52px)/1.04 ${DISPLAY};letter-spacing:-.02em;color:var(--k-tp);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:0;font:400 17px/1.5 ${BODY};color:var(--k-mp);overflow-wrap:anywhere}
.bill{display:flex;flex-wrap:wrap;align-items:center;gap:8px;max-inline-size:100%}
.intro+.bill{margin-top:18px}
.tog{position:relative;display:inline-flex;align-items:stretch;max-inline-size:100%;min-block-size:40px;padding:4px;box-sizing:border-box;
  border:1px solid var(--k-ln);border-radius:999px;background:var(--k-cd)}
.thumb{position:absolute;left:0;top:0;border-radius:999px;background:var(--k-tx);pointer-events:none;
  transition:transform .28s ${ROLL_EASE},inline-size .28s ${ROLL_EASE},block-size .28s ${ROLL_EASE}}
.opt{position:relative;z-index:1;flex:0 1 auto;min-inline-size:0;display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 6px;
  min-block-size:30px;padding:4px 16px;box-sizing:border-box;border-radius:999px;font:500 14px/1.2 ${BODY};text-align:center;color:var(--k-mu);
  cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;overflow-wrap:anywhere;transition:color .2s}
.opt:hover{color:var(--k-tx)}
.opt[aria-checked="true"]{color:var(--k-tf)}
.opt:focus-visible{outline:2px solid var(--k-ac);outline-offset:2px}
.save,.badge{display:inline-block;flex:none;max-inline-size:100%;box-sizing:border-box;padding:3px 8px;border-radius:999px;background:var(--k-ac);color:var(--k-oa);
  font:500 10.5px/1.3 ${MONO};letter-spacing:.06em;text-transform:uppercase;overflow-wrap:anywhere}
.row{display:grid;column-gap:calc(20px * var(--k-d));row-gap:0;margin-top:calc(56px * var(--k-d));justify-content:center}
.tier{position:relative;display:grid;grid-template-rows:subgrid;row-gap:0;min-inline-size:0;padding:calc(28px * var(--k-d));
  border-radius:var(--k-r);transition:transform .26s ${RISE_EASE};-webkit-tap-highlight-color:transparent}
.glow,.face{position:absolute;inset:0;border-radius:var(--k-r);pointer-events:none}
.glow{box-shadow:0 18px 40px -24px rgb(0 0 0 / .5);opacity:0;transition:opacity .26s ${RISE_EASE}}
.face{box-sizing:border-box;background:var(--k-cd);border:1px solid var(--k-ln);overflow:hidden;box-shadow:var(--k-rest);transition:border-color .26s}
.edge{position:absolute;left:0;right:0;top:0;block-size:2px;background:var(--k-ac);transform:scaleX(0);transform-origin:100% 50%;transition:transform .32s ${RISE_EASE}}
.tier>.rz,.tier>.feats{position:relative;z-index:1;min-inline-size:0}
.tier.feat .face{background:var(--k-ch);border-color:var(--k-fb)}
.tier.feat .edge{transform:scaleX(1)}
.tier.on .face{border-color:var(--k-l2)}
.tier.feat.on .face{border-color:var(--k-fb)}
.lift .tier.on{transform:translateY(-6px)}
.lift .tier.on .glow{opacity:1}
.lift .tier.on .edge{transform:scaleX(1);transform-origin:0 50%}
.tier.press{transform:scale(.99);transition-duration:.12s}
.rn{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px}
.name{margin:0;min-inline-size:0;font:600 17px/1.3 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.blurb{margin:8px 0 0;min-block-size:2.9em;font:400 14.5px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.rp{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:6px;margin-top:22px}
.pw{position:relative;display:inline-block;max-inline-size:100%;font:600 var(--k-pf)/1.1 ${DISPLAY};letter-spacing:-.02em;
  font-variant-numeric:tabular-nums;font-kerning:none;color:var(--k-tx);white-space:nowrap}
.pv{display:inline-block}
.per{position:relative;display:inline-block;max-inline-size:100%;font:400 14px/1.3 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.nobl .blurb,.nonote .note{min-block-size:0;margin:0}
.note{position:relative;margin:4px 0 0;min-block-size:1.4em;font:400 13px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.nt{display:block}
.alt{margin:8px 0 0;font:400 13px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.alt .al{font-weight:600;color:var(--k-tx)}
.rolling>.pv,.rolling>.pd,.rolling>.nt{color:transparent}
.ov{position:absolute;left:0;top:0;pointer-events:none;color:var(--k-tx)}
.per>.ov,.note>.ov{color:var(--k-mu)}
.ov.dg{display:flex;white-space:pre}
.oc,.win,.dd{display:block;block-size:1.1em;line-height:1.1em}
.win{overflow:hidden}
.strip{display:block}
.dd{text-align:center}
.ov.sl{display:grid;overflow:hidden;block-size:100%}
.ov.sl.np{min-inline-size:100%;white-space:nowrap}
.ov.sl.wr{inline-size:100%}
.sa{grid-area:1/1;display:block}
.rc{margin-top:22px}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;min-block-size:44px;padding:8px 16px;box-sizing:border-box;
  border:1px solid var(--k-l2);border-radius:min(var(--k-r),22px);background:transparent;color:var(--k-tx);
  font:500 14.5px/1.3 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transition:background-color .18s}
.btn svg,.fc svg{flex:none;inline-size:14px;block-size:14px;transition:transform .18s}
a.btn:hover{background:var(--k-ch)}
a.btn:hover svg,a.fc:hover svg{transform:translateX(3px)}
.feat .btn{background:var(--k-sb);border-color:var(--k-sb);color:var(--k-sf)}
.feat a.btn:hover{background:color-mix(in oklab,var(--k-sb) 88%,var(--k-ac))}
.btn:focus-visible,.fc:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.rule{block-size:1px;margin:24px 0;background:var(--k-ln)}
.feats{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.fi{display:flex;align-items:flex-start;gap:10px;font:400 14.5px/1.4 ${BODY};color:var(--k-tx)}
.fi.no{color:var(--k-mu)}
.fi svg{flex:none;inline-size:16px;block-size:16px;margin-top:calc((1.4em - 16px) / 2)}
.fi .ck{fill:none;stroke:var(--k-ac);stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}
.fi .dh{fill:none;stroke:var(--k-l2);stroke-width:1.75;stroke-linecap:round}
.ft{min-inline-size:0;overflow-wrap:anywhere}

.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.stash *{font-size:0!important;line-height:0!important}
.meter{position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;font:600 var(--k-pb)/1.1 ${DISPLAY};letter-spacing:-.02em;
  font-variant-numeric:tabular-nums;font-kerning:none;white-space:pre}
.meter.pm{font:400 14px/1.3 ${BODY};letter-spacing:0}
.foot{display:flex;align-items:center;justify-content:space-between;gap:16px 32px;margin-top:calc(36px * var(--k-d));
  border:0 solid var(--rule);border-left-color:var(--highlight)}
.fn{margin:0;max-inline-size:680px;font:400 13px/1.5 ${BODY};color:var(--k-mp);overflow-wrap:anywhere}
.fc{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-block-size:40px;max-inline-size:100%;padding:6px 18px;box-sizing:border-box;
  border:1px solid var(--k-l2);border-radius:999px;color:var(--k-tp);font:500 14px/1.3 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .18s}
a.fc:hover{background:var(--k-cd)}
.lower{border:0 solid var(--rule);border-left-color:var(--highlight)}
.pending .rz,.pending .fi{opacity:0}
.pending .ck{stroke-dashoffset:1}
.lite .pending .rz,.lite .pending .fi{opacity:1}
.lite .pending .ck{stroke-dashoffset:0}
.lite .tier.pending{transform:translateY(${CARD_PX}px)}
.still *,.snap *{transition:none!important}
.narrow.chapter{padding-inline:20px}
.narrow .head{flex-direction:column;align-items:stretch;gap:0}
.narrow .hl{max-inline-size:none}
.narrow .heading{font-size:30px;line-height:1.08}
.narrow .hr{flex:none;inline-size:100%;margin-top:16px;align-items:stretch}
.narrow .bill{flex-wrap:nowrap}
.narrow .intro{font-size:15px}
.narrow .tog{display:flex;inline-size:100%}
.narrow .opt{flex:1 1 0;padding:4px 8px}
.narrow .row{margin-top:calc(40px * var(--k-d))}
.narrow .foot{flex-direction:column;align-items:stretch}
.narrow .fc{display:flex}
@supports not (grid-template-rows:subgrid){
  .tier{display:flex;flex-direction:column}
  .blurb{min-block-size:2.9em}
  .rc{margin-top:auto;padding-top:22px}
}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var TICK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path class="ck" pathLength="1" d="M3.2 8.4 6.6 11.6 12.8 4.6"/></svg>';
  var DASH = '<svg viewBox="0 0 16 16" aria-hidden="true"><path class="dh" d="M4.5 8h7"/></svg>';
  var KEYS = ["price", "period", "note"];
  var filled = (value) => String(value ?? "").trim().length > 0;
  var str = (value) => String(value ?? "");
  var shapeOf = (s) => s.replace(/[0-9]/g, "#");
  var uid = 0;
  function setup(ctx) {
    const { host, root, config, scope, make, mark } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 14, 0, 40);
    const liftOn = motion.lift !== false && !still;
    const tiersAll = (Array.isArray(config.tiers) ? config.tiers : []).slice(0, MAX_TIERS);
    const tierIdx = tiersAll.map((_, k) => k).filter((k) => filled(tiersAll[k]?.name));
    const tiersIn = tierIdx.map((k) => tiersAll[k]);
    const P = (k) => tierIdx[k] ?? k;
    const billingOn = motion.billing !== false && tiersIn.some((t) => filled(t?.priceB));
    const n = tiersIn.length;
    const featuredAt = (() => {
      const f = Number(motion.featured);
      return Number.isInteger(f) && f >= 1 && f <= n ? f - 1 : -1;
    })();
    const hasB = (k) => billingOn && filled(tiersIn[k]?.priceB);
    const anyB = tiersIn.some((_, k) => hasB(k));
    let side = billingOn && motion.billingStart === "b" ? "b" : "a";
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const id = `lt${++uid}`;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("lift", liftOn);
    chapter.classList.toggle("nobl", !tiersIn.some((t) => filled(t?.blurb)));
    chapter.classList.toggle("nonote", !tiersIn.some((t) => filled(t?.note) || filled(t?.noteB)));
    const vars = {
      "--k-pg": plan.pg,
      "--k-cd": plan.cd,
      "--k-ch": plan.ch,
      "--k-tx": plan.tx,
      "--k-tp": plan.tp,
      "--k-mu": plan.mu,
      "--k-mp": plan.mp,
      "--k-ln": plan.ln,
      "--k-l2": plan.l2,
      "--k-ac": plan.ac,
      "--k-oa": plan.oa,
      "--k-sb": plan.sb,
      "--k-sf": plan.sf,
      "--k-tf": plan.tf,
      "--k-rest": plan.rest,
      "--k-fb": `color-mix(in oklab, ${plan.ac} 45%, ${plan.ln})`,
      "--k-d": String(density),
      "--k-r": `${radius}px`,
      "--k-pf": "54px",
      "--k-pb": "54px"
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    wrap.append(head);
    const headItems = [];
    const hl = make("div", "hl");
    head.append(hl);
    if (filled(config.eyebrow)) {
      const el = ctx.text("p", "eyebrow rz", "eyebrow");
      hl.append(el);
      headItems.push(el);
    }
    const heading = ctx.text("h2", "heading rz", "heading");
    heading.id = `${id}-h`;
    hl.append(heading);
    headItems.push(heading);
    let tog = null, thumb = null, saveEl = null;
    const opts = {};
    if (filled(config.intro) || billingOn) {
      const hr = make("div", "hr");
      head.append(hr);
      if (filled(config.intro)) {
        const el = ctx.text("p", "intro rz", "intro");
        hr.append(el);
        headItems.push(el);
      }
      if (billingOn) {
        const bill = make("div", "bill rz");
        hr.append(bill);
        headItems.push(bill);
        tog = make("div", "tog");
        tog.setAttribute("role", "radiogroup");
        if (filled(config.a11y?.billing)) tog.setAttribute("aria-label", String(config.a11y.billing).trim());
        thumb = make("span", "thumb");
        thumb.setAttribute("aria-hidden", "true");
        tog.append(thumb);
        for (const key of ["a", "b"]) {
          const opt = make("div", "opt");
          opt.setAttribute("role", "radio");
          opt.dataset.side = key;
          opt.append(ctx.text("span", "ol", key === "a" ? "billing.labelA" : "billing.labelB"));
          tog.append(opt);
          opts[key] = opt;
        }
        bill.append(tog);
        if (filled(config.billing?.saveNote)) {
          saveEl = ctx.text("span", "save", "billing.saveNote");
          if (narrow) opts.b.append(saveEl);
          else bill.append(saveEl);
        }
      }
    }
    const live = make("p", "sr-only");
    const a11y = (key) => String(config.a11y?.[key] ?? "").trim();
    const keepA11y = make("span", "stash");
    keepA11y.setAttribute("aria-hidden", "true");
    for (const key of ["billing", "showing", "no"]) if (a11y(key)) keepA11y.append(mark(make("span", "", a11y(key)), `a11y.${key}`));
    live.setAttribute("aria-live", "polite");
    chapter.append(live);
    if (keepA11y.childElementCount) chapter.append(keepA11y);
    const lower = make("div", "lower");
    lower.dataset.actBlock = "leave";
    wrap.append(lower);
    const row = make("div", "row");
    row.dataset.actBlock = "cards";
    lower.append(row);
    const meter = make("span", "meter"), pmeter = make("span", "meter pm");
    meter.setAttribute("aria-hidden", "true");
    pmeter.setAttribute("aria-hidden", "true");
    chapter.append(meter, pmeter);
    const withAlt = still && anyB;
    const ROWS = withAlt ? 8 : 7;
    const tiers = tiersIn.map((tier, k) => {
      const el = make("article", "tier");
      if (k === featuredAt) el.classList.add("feat");
      el.setAttribute("aria-labelledby", `${id}-t${k}`);
      const glow = make("span", "glow");
      glow.setAttribute("aria-hidden", "true");
      const face = make("span", "face");
      face.setAttribute("aria-hidden", "true");
      face.append(make("span", "edge"));
      el.append(glow, face);
      const rz = [];
      const rn = make("div", "rn rz");
      const name = ctx.text("h3", "name", `tiers.${P(k)}.name`);
      name.id = `${id}-t${k}`;
      rn.append(name);
      if (k === featuredAt && filled(config.featuredBadge)) rn.append(ctx.text("span", "badge", "featuredBadge"));
      const blurb = ctx.text("p", "blurb rz", `tiers.${P(k)}.blurb`);
      const rp = make("div", "rp rz");
      const pw = make("span", "pw"), pv = make("span", "pv");
      pw.append(pv);
      const per = make("span", "per"), pd = make("span", "pd");
      per.append(pd);
      rp.append(pw, per);
      const note = make("p", "note rz"), nt = make("span", "nt");
      note.append(nt);
      el.append(rn, blurb, rp, note);
      rz.push(rn, blurb, rp, note);
      let alt = null;
      if (withAlt) {
        alt = make("p", "alt rz");
        el.append(alt);
        rz.push(alt);
      }
      const rc = make("div", "rc rz");
      const href = ctx.href(`tiers.${P(k)}.cta.link`);
      if (filled(tier.cta?.text)) {
        const btn = make(href ? "a" : "span", "btn");
        if (href) btn.setAttribute("href", href);
        btn.append(ctx.text("span", "bt", `tiers.${P(k)}.cta.text`));
        btn.insertAdjacentHTML("beforeend", ARROW);
        rc.append(btn);
      }
      const rule = make("div", "rule rz");
      rule.setAttribute("aria-hidden", "true");
      el.append(rc, rule);
      rz.push(rc, rule);
      const feats = make("ul", "feats");
      const fis = [];
      const list = tier.features && typeof tier.features === "object" ? tier.features : {};
      for (let j = 0; j < FEATURES; j++) {
        const raw = str(list[j]).trim();
        if (!raw) continue;
        const no = raw.startsWith("-");
        const words = no ? raw.replace(/^-\s*/, "") : raw;
        if (!words) continue;
        const li = make("li", no ? "fi no" : "fi");
        li.insertAdjacentHTML("beforeend", no ? DASH : TICK);
        if (no && a11y("no")) li.append(make("span", "sr-only", `${a11y("no")}: `));
        li.append(mark(make("span", "ft", words), `tiers.${P(k)}.features.${j}`));
        feats.append(li);
        fis.push(li);
      }
      el.append(feats);
      const stash = make("span", "stash");
      stash.setAttribute("aria-hidden", "true");
      el.append(stash);
      row.append(el);
      return {
        k,
        el,
        face,
        rz,
        fis,
        pw,
        pv,
        per,
        pd,
        note,
        nt,
        alt,
        stash,
        hovered: false,
        focused: false,
        pinned: false,
        shown: { price: "", period: "", note: "" }
      };
    });
    const valueOf = (k, key, s) => str(tiersIn[k]?.[s === "b" && hasB(k) ? key + "B" : key]);
    const pathOf = (k, key, s) => `tiers.${P(k)}.${s === "b" && hasB(k) ? key + "B" : key}`;
    const holderOf = (t, key) => key === "price" ? t.pw : key === "period" ? t.per : t.note;
    const plainOf = (t, key) => key === "price" ? t.pv : key === "period" ? t.pd : t.nt;
    const labelOf = (s) => str(s === "b" ? config.billing?.labelB : config.billing?.labelA);
    function paint(t, s) {
      const { k } = t;
      for (const key of KEYS) {
        const el = plainOf(t, key), value = valueOf(k, key, s);
        el.textContent = value;
        el.dataset.field = pathOf(k, key, s);
        t.shown[key] = value;
      }
      const other = s === "b" ? "a" : "b";
      const otherKeys = KEYS.filter((key) => {
        const p = pathOf(k, key, other);
        return p !== pathOf(k, key, s) && filled(tiersIn[k]?.[p.split(".").pop()]);
      });
      if (t.alt) {
        t.alt.replaceChildren();
        if (hasB(k)) {
          const lab = make("span", "al", labelOf(other));
          lab.dataset.fieldCopy = other === "b" ? "billing.labelB" : "billing.labelA";
          lab.setAttribute("aria-hidden", "true");
          t.alt.append(make("span", "sr-only", `${labelOf(other)}: `), lab, document.createTextNode(" "));
          otherKeys.forEach((key, i) => {
            if (i && key === "note") t.alt.append(document.createTextNode(" · "));
            else if (i) t.alt.append(document.createTextNode(" "));
            t.alt.append(mark(make("span", "av", valueOf(k, key, other)), pathOf(k, key, other)));
          });
        }
      }
      t.stash.replaceChildren();
      const stashKeys = t.alt ? [] : otherKeys;
      const unused = motion.billing !== false && !hasB(k) ? ["periodB", "noteB"].filter((key) => filled(tiersIn[k]?.[key])) : [];
      for (const key of stashKeys) t.stash.append(mark(make("span", "", valueOf(k, key, other)), pathOf(k, key, other)));
      for (const key of unused) t.stash.append(mark(make("span", "", str(tiersIn[k][key])), `tiers.${P(k)}.${key}`));
    }
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null, roll = null;
    const busy = () => running.size > 0 || Boolean(roll);
    const startLoop = () => {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop((time) => {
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
    const track = (anim) => {
      running.add(anim);
      anim.onfinish = anim.oncancel = () => running.delete(anim);
      return anim;
    };
    const animate = (el, frames, duration, delay, easing = RISE_EASE, fill = "backwards") => track(el.animate(frames, { duration, delay, easing, fill }));
    function finishRoll() {
      if (!roll) return;
      const { holders, overlays, timer } = roll;
      roll = null;
      timer?.();
      for (const ov of overlays) ov.remove();
      for (const holder of holders) holder.classList.remove("rolling");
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
      finishRoll();
    }
    function digitRoll(t, from, to, delay) {
      const ov = make("span", "ov dg");
      ov.setAttribute("aria-hidden", "true");
      const next = [...to], prev = [...from];
      let rank = next.filter((c) => /[0-9]/.test(c)).length;
      next.forEach((c, i) => {
        if (!/[0-9]/.test(c)) {
          ov.append(make("span", "oc", c));
          return;
        }
        rank--;
        if (c === prev[i]) {
          ov.append(make("span", "oc", c));
          return;
        }
        const win = make("span", "win"), strip = make("span", "strip");
        for (let d = 0; d < 10; d++) strip.append(make("span", "dd", String(d)));
        win.append(strip);
        ov.append(win);
        animate(
          strip,
          [{ transform: `translateY(${-Number(prev[i]) * 1.1}em)` }, { transform: `translateY(${-Number(c) * 1.1}em)` }],
          ROLL_MS,
          delay + rank * ROLL_DIGIT,
          ROLL_EASE,
          "both"
        );
      });
      return { ov, end: delay + ROLL_MS + Math.max(0, next.filter((c) => /[0-9]/.test(c)).length - 1) * ROLL_DIGIT };
    }
    function slide(kind, from, to, duration, delay) {
      const ov = make("span", kind === "note" ? "ov sl wr" : "ov sl np");
      ov.setAttribute("aria-hidden", "true");
      const a = make("span", "sa", from), b = make("span", "sa", to);
      ov.append(a, b);
      animate(a, [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], duration, delay, ROLL_EASE, "both");
      animate(b, [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], duration, delay, ROLL_EASE, "both");
      return { ov, end: delay + duration };
    }
    function setThumb() {
      if (!tog || !thumb) return;
      const opt = opts[side];
      thumb.style.inlineSize = `${opt.offsetWidth}px`;
      thumb.style.blockSize = `${opt.offsetHeight}px`;
      thumb.style.transform = `translate(${opt.offsetLeft}px, ${opt.offsetTop}px)`;
    }
    function syncToggle() {
      if (!tog) return;
      for (const key of ["a", "b"]) {
        opts[key].setAttribute("aria-checked", String(key === side));
        opts[key].tabIndex = key === side ? 0 : -1;
      }
      setThumb();
    }
    const snap = () => {
      chapter.classList.add("snap");
      void chapter.offsetHeight;
      scope.later(() => chapter.classList.remove("snap"), 0);
    };
    function setBilling(next, how = "instant") {
      if (!billingOn) next = "a";
      finishRoll();
      const from = tiers.map((t) => ({ ...t.shown }));
      const changed = next !== side;
      side = next;
      tiers.forEach((t) => paint(t, side));
      if (changed && how === "roll") live.textContent = a11y("showing") ? a11y("showing").replace(/{label}/g, labelOf(side)) : labelOf(side);
      if (how === "instant" || still || !changed) {
        syncToggle();
        fitPrices();
        if (how === "instant" && !still) snap();
        return;
      }
      syncToggle();
      fitPrices();
      const overlays = [], holders = [];
      let end = 0;
      tiers.forEach((t, k) => {
        const delay = k * ROLL_CARD;
        for (const key of KEYS) {
          const a = from[k][key], b = t.shown[key];
          if (a === b) continue;
          let step;
          if (key === "price") step = !lite && a.length === b.length && shapeOf(a) === shapeOf(b) ? digitRoll(t, a, b, delay) : slide("price", a, b, SWAP_MS, delay);
          else step = slide(key, a, b, SUB_MS, delay + SUB_DELAY);
          const holder = holderOf(t, key);
          holder.classList.add("rolling");
          holder.append(step.ov);
          overlays.push(step.ov);
          holders.push(holder);
          end = Math.max(end, step.end);
        }
      });
      if (saveEl && side === "b") animate(saveEl, [{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }], BUMP_MS, 0, "ease-out", "none");
      if (overlays.length) {
        roll = { overlays, holders, timer: null };
        roll.timer = scope.later(finishRoll, end + 40);
        startLoop();
      }
    }
    if (tog) {
      for (const key of ["a", "b"]) scope.listen(opts[key], "click", () => {
        unpin();
        setBilling(key, "roll");
      });
      scope.listen(tog, "keydown", (e) => {
        const keys = { ArrowRight: "b", ArrowDown: "b", ArrowLeft: "a", ArrowUp: "a" };
        let next = keys[e.key];
        if (!next && (e.key === " " || e.key === "Enter")) next = e.target?.dataset?.side;
        if (!next) return;
        e.preventDefault();
        unpin();
        if (next !== side) setBilling(next, "roll");
        opts[side].focus();
      });
    }
    const syncOn = (t) => t.el.classList.toggle("on", t.hovered || t.focused || t.pinned);
    let pinY = null;
    function unpin() {
      if (pinY === null) return;
      pinY = null;
      for (const t of tiers) {
        t.pinned = false;
        syncOn(t);
      }
    }
    for (const t of tiers) {
      scope.listen(t.el, "pointerenter", (e) => {
        if (e.pointerType === "touch") return;
        unpin();
        t.hovered = true;
        syncOn(t);
      });
      scope.listen(t.el, "pointerleave", (e) => {
        t.el.classList.remove("press");
        if (e.pointerType === "touch") return;
        t.hovered = false;
        syncOn(t);
      });
      scope.listen(t.el, "pointerdown", (e) => {
        if (e.pointerType === "touch" && !still) t.el.classList.add("press");
      });
      scope.listen(t.el, "pointerup", () => t.el.classList.remove("press"));
      scope.listen(t.el, "pointercancel", () => t.el.classList.remove("press"));
      scope.listen(t.el, "focusin", () => {
        t.focused = true;
        syncOn(t);
      });
      scope.listen(t.el, "focusout", () => {
        t.focused = false;
        syncOn(t);
      });
    }
    const hasNote = filled(config.footnote), hasCta = filled(config.footerCta?.text);
    if (hasNote || hasCta) {
      const foot = make("div", "foot");
      if (hasNote) foot.append(ctx.text("p", "fn", "footnote"));
      else foot.append(make("span"));
      if (hasCta) {
        const href = ctx.href("footerCta.link");
        const fc = make(href ? "a" : "span", "fc");
        if (href) fc.setAttribute("href", href);
        fc.append(ctx.text("span", "fct", "footerCta.text"));
        fc.insertAdjacentHTML("beforeend", ARROW);
        foot.append(fc);
      }
      lower.append(foot);
    }
    let lastW = -1, cols = 1;
    function fitPrices() {
      if (!tiers.length) return;
      const W = chapter.clientWidth || window.innerWidth;
      const base = narrow ? 40 : clamp(W * 0.034, 40, 54);
      chapter.style.setProperty("--k-pb", `${base}px`);
      let scale = 1;
      for (const t of tiers) {
        const cs = getComputedStyle(t.el);
        const inner = t.el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        if (!(inner > 0)) continue;
        for (const s of billingOn && hasB(t.k) ? ["a", "b"] : ["a"]) {
          meter.textContent = valueOf(t.k, "price", s);
          pmeter.textContent = valueOf(t.k, "period", s);
          const w = meter.getBoundingClientRect().width, pw = filled(pmeter.textContent) ? pmeter.getBoundingClientRect().width + 6 : 0;
          if (w > 0) scale = Math.min(scale, (inner - 1) / w, Math.max(0.78, (inner - 1 - pw) / w));
        }
      }
      chapter.style.setProperty("--k-pf", `${Math.max(24, Math.floor(base * Math.min(1, scale)))}px`);
    }
    function layout() {
      const W = chapter.clientWidth || window.innerWidth;
      lastW = W;
      chapter.style.setProperty("--k-r", `${Math.round(radius * clamp(W / 1024, 0.6, 1) * 10) / 10}px`);
      const cw = row.clientWidth || W;
      let template;
      if (narrow || cw < 880 || n < 2) {
        cols = 1;
        template = "minmax(0, 560px)";
      } else if (n === 2) {
        cols = 2;
        template = "repeat(2, minmax(0, 400px))";
      } else if (n === 3) {
        cols = 3;
        template = "repeat(3, minmax(0, 1fr))";
      } else if (cw >= 1160) {
        cols = 4;
        template = "repeat(4, minmax(0, 1fr))";
      } else {
        cols = 2;
        template = "repeat(2, minmax(0, 1fr))";
      }
      row.style.gridTemplateColumns = template;
      const vrows = Math.ceil(n / cols), gap = Math.round((cols === 1 ? 14 : 20) * density);
      const tracks = [];
      for (let v = 0; v < vrows; v++) {
        if (v) tracks.push(`${gap}px`);
        tracks.push(`repeat(${ROWS}, auto)`);
      }
      row.style.gridTemplateRows = tracks.join(" ");
      tiers.forEach((t, k) => {
        const v = Math.floor(k / cols), c = k % cols;
        t.el.style.gridRow = `${1 + v * (ROWS + 1)} / span ${ROWS}`;
        t.el.style.gridColumn = String(c + 1);
      });
      fitPrices();
      setThumb();
    }
    const blocks = [{ kind: "head", trigger: head, parts: [head], state: "done" }];
    if (narrow) tiers.forEach((t) => blocks.push({ kind: "cards", trigger: t.el, parts: [t], state: "done" }));
    else if (tiers.length) blocks.push({ kind: "cards", trigger: row, parts: tiers, state: "done" });
    const partEl = (p) => p.el || p;
    function play(block, instant) {
      block.state = "done";
      for (const p of block.parts) partEl(p).classList.remove("pending");
      if (instant || still) return;
      startLoop();
      if (block.kind === "head") {
        if (lite) return;
        headItems.forEach((el, i) => animate(el, [{ opacity: 0, transform: `translateY(${HEAD_PX}px)` }, { opacity: 1, transform: "none" }], HEAD_MS, i * HEAD_STEP));
        return;
      }
      block.parts.forEach((t, k) => {
        const delay = k * CARD_STEP;
        if (lite) {
          animate(t.el, [{ transform: `translateY(${CARD_PX}px)` }, { transform: "none" }], CARD_MS, delay);
          return;
        }
        for (const el of t.rz) animate(el, [{ opacity: 0, transform: `translateY(${CARD_PX}px)` }, { opacity: 1, transform: "none" }], CARD_MS, delay);
        t.fis.forEach((li, j) => {
          const at = delay + FEAT_LEAD + j * FEAT_STEP;
          animate(li, [{ opacity: 0, transform: `translateY(${CARD_PX}px)` }, { opacity: 1, transform: "none" }], FEAT_MS, at);
          const ck = li.querySelector(".ck");
          if (ck) animate(ck, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], TICK_MS, at + TICK_LEAD, "ease-out");
        });
      });
    }
    function prime() {
      if (still) return;
      const vh = window.innerHeight;
      for (const block of blocks) {
        const r = block.trigger.getBoundingClientRect();
        if (r.top >= vh) {
          block.state = "pending";
          for (const p of block.parts) partEl(p).classList.add("pending");
        } else if (r.bottom > 0) play(block, false);
      }
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const block of blocks) {
        if (block.state !== "pending") continue;
        const r = block.trigger.getBoundingClientRect();
        if (r.bottom <= 0) play(block, true);
        else if (vh - r.top >= 0.2 * Math.min(r.height, vh)) play(block, instant);
      }
    }
    function settleAll() {
      for (const block of blocks) if (block.state === "pending") play(block, true);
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
        if (pinY !== null && Math.abs(y - pinY) > 40) unpin();
      }, { passive: true });
      const poll = () => {
        const now = performance.now(), y = window.scrollY;
        if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
          prevY = eventY = y;
          triggers(true);
          finishAll();
        } else if (busy() && now - lastFrame > STALL) finishAll();
        if (pinY !== null && Math.abs(y - pinY) > 40) unpin();
        scope.later(poll, POLL);
      };
      scope.later(poll, POLL);
    } else {
      scope.listen(window, "scroll", () => {
        if (pinY !== null && Math.abs(window.scrollY - pinY) > 40) unpin();
      }, { passive: true });
    }
    const relayout = () => {
      const y = window.scrollY;
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
    };
    scope.listen(window, "resize", () => {
      if ((host.getBoundingClientRect().width || window.innerWidth) < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth === lastW) return;
        if ((host.getBoundingClientRect().width || window.innerWidth) < 720 !== narrow) {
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
    tiers.forEach((t) => paint(t, side));
    syncToggle();
    layout();
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const centre = (el, pad = 24) => {
      const vh = window.innerHeight, h = el.offsetHeight;
      return docTop(el) - (h < vh - 2 * pad ? (vh - h) / 2 : pad);
    };
    const hoverTarget = () => featuredAt >= 0 ? featuredAt + 1 < n ? featuredAt + 1 : featuredAt - 1 : n > 1 ? 1 : 0;
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(head) - (head.offsetHeight < 0.7 * vh ? 0.22 * vh : 24);
      else if (key === "leave") y = docTop(chapter) + chapter.offsetHeight - 0.55 * vh;
      else if (key === "hover" && cols === 1 && tiers[hoverTarget()]) y = centre(tiers[hoverTarget()].el);
      else y = centre(row);
      return Math.min(maxScroll(), Math.max(0, y));
    }
    function locate(id2) {
      const key = String(id2);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      settleAll();
      unpin();
      for (const t of tiers) {
        t.hovered = false;
        t.focused = t.el.matches(":focus-within");
        syncOn(t);
      }
      const start = billingOn && motion.billingStart === "b" ? "b" : "a";
      setBilling(key === "alt" && anyB ? "b" : start, "instant");
      const y = posFor(key);
      if (key === "hover" && tiers.length) {
        const t = tiers[hoverTarget()];
        t.pinned = true;
        syncOn(t);
        snap();
        pinY = y;
      }
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      let y = null;
      const m = /^tiers\.(\d+)\.(\w+)/.exec(key);
      const at = m ? tierIdx.indexOf(Number(m[1])) : -1;
      if (m && tiers[at]) {
        settleAll();
        unpin();
        const field = m[2];
        if (/B$/.test(field) && hasB(at)) setBilling("b", "instant");
        else if (["price", "period", "note"].includes(field)) setBilling("a", "instant");
        y = Math.min(maxScroll(), Math.max(0, centre(tiers[at].el)));
      } else if (/^featuredBadge/.test(key) && featuredAt >= 0) {
        settleAll();
        y = Math.min(maxScroll(), Math.max(0, centre(tiers[featuredAt].el)));
      } else if (/^(footnote|footerCta)/.test(key)) y = locate("leave");
      else y = locate("head");
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
      }
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/lift-tier-cards-rolling-price/src/index.js
  var defaults = {
    "eyebrow": "Membership",
    "heading": "Pick a desk that fits your week",
    "intro": "Every plan includes fast Wi-Fi, good coffee and a quiet corner when you need one.",
    "billing": {
      "labelA": "Monthly",
      "labelB": "Yearly",
      "saveNote": "2 months free"
    },
    "featuredBadge": "Most chosen",
    "tiers": [
      {
        "name": "Flex",
        "blurb": "Drop in a few days a month, at any open desk.",
        "price": "$49",
        "period": "/ month",
        "note": "Billed monthly",
        "priceB": "$41",
        "periodB": "/ month",
        "noteB": "$490 billed yearly",
        "features": {
          "0": "8 day passes a month",
          "1": "2 hours of meeting rooms",
          "2": "Kitchen and coffee bar",
          "3": "-Mail handling",
          "4": "-24/7 access",
          "5": "",
          "6": "",
          "7": ""
        },
        "cta": {
          "text": "Start with Flex",
          "link": "#"
        }
      },
      {
        "name": "Resident",
        "blurb": "Your own desk and locker, every weekday.",
        "price": "$189",
        "period": "/ month",
        "note": "Billed monthly",
        "priceB": "$158",
        "periodB": "/ month",
        "noteB": "$1,890 billed yearly",
        "features": {
          "0": "Dedicated desk and locker",
          "1": "10 hours of meeting rooms",
          "2": "Mail and package handling",
          "3": "24/7 access",
          "4": "2 guest passes a month",
          "5": "-Private room",
          "6": "",
          "7": ""
        },
        "cta": {
          "text": "Become a resident",
          "link": "#"
        }
      },
      {
        "name": "Studio",
        "blurb": "A lockable room for a team of two to six.",
        "price": "From $640",
        "period": "/ month",
        "note": "Priced by room",
        "priceB": "From $533",
        "periodB": "/ month",
        "noteB": "Billed yearly, priced by room",
        "features": {
          "0": "Private room for 2–6",
          "1": "Unlimited meeting rooms",
          "2": "A team address for mail",
          "3": "24/7 access",
          "4": "Guest passes for clients",
          "5": "",
          "6": "",
          "7": ""
        },
        "cta": {
          "text": "Book a tour",
          "link": "#"
        }
      }
    ],
    "footnote": "Prices in USD, before local sales tax. Monthly plans can be cancelled any time.",
    "footerCta": {
      "text": "Compare all plans",
      "link": "#"
    },
    "a11y": {
      "billing": "Billing period",
      "showing": "Showing {label} prices",
      "no": "Not included"
    },
    "style": {
      "paper": "#0e0f12",
      "card": "#16181d",
      "cardHi": "#1e2128",
      "ink": "#f3f2ee",
      "muted": "#a5a8b1",
      "line": "#2a2d35",
      "line2": "#41454f",
      "accent": "#f2b84b",
      "base": "#f6f4ef",
      "surface": "#ffffff",
      "text": "#16171b",
      "subtle": "#5c5f68",
      "rule": "#dedad2",
      "highlight": "#b5770f"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 14,
      "billing": true,
      "billingStart": "a",
      "featured": "2",
      "lift": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-lift-tier-cards-rolling-price",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 56, "required": true }, { "path": "intro", "maxLength": 140 }, { "path": "billing.labelA", "maxLength": 14, "required": true }, { "path": "billing.labelB", "maxLength": 14, "required": true }, { "path": "billing.saveNote", "maxLength": 16 }, { "path": "featuredBadge", "maxLength": 18 }, { "path": "tiers.0.name", "maxLength": 22, "required": true }, { "path": "tiers.0.blurb", "maxLength": 90 }, { "path": "tiers.0.price", "maxLength": 14, "required": true }, { "path": "tiers.0.period", "maxLength": 24 }, { "path": "tiers.0.note", "maxLength": 44 }, { "path": "tiers.0.priceB", "maxLength": 14 }, { "path": "tiers.0.periodB", "maxLength": 24 }, { "path": "tiers.0.noteB", "maxLength": 44 }, { "path": "tiers.0.features.0", "maxLength": 52 }, { "path": "tiers.0.features.1", "maxLength": 52 }, { "path": "tiers.0.features.2", "maxLength": 52 }, { "path": "tiers.0.features.3", "maxLength": 52 }, { "path": "tiers.0.features.4", "maxLength": 52 }, { "path": "tiers.0.features.5", "maxLength": 52 }, { "path": "tiers.0.features.6", "maxLength": 52 }, { "path": "tiers.0.features.7", "maxLength": 52 }, { "path": "tiers.0.cta.text", "maxLength": 22 }, { "path": "tiers.1.name", "maxLength": 22, "required": true }, { "path": "tiers.1.blurb", "maxLength": 90 }, { "path": "tiers.1.price", "maxLength": 14, "required": true }, { "path": "tiers.1.period", "maxLength": 24 }, { "path": "tiers.1.note", "maxLength": 44 }, { "path": "tiers.1.priceB", "maxLength": 14 }, { "path": "tiers.1.periodB", "maxLength": 24 }, { "path": "tiers.1.noteB", "maxLength": 44 }, { "path": "tiers.1.features.0", "maxLength": 52 }, { "path": "tiers.1.features.1", "maxLength": 52 }, { "path": "tiers.1.features.2", "maxLength": 52 }, { "path": "tiers.1.features.3", "maxLength": 52 }, { "path": "tiers.1.features.4", "maxLength": 52 }, { "path": "tiers.1.features.5", "maxLength": 52 }, { "path": "tiers.1.features.6", "maxLength": 52 }, { "path": "tiers.1.features.7", "maxLength": 52 }, { "path": "tiers.1.cta.text", "maxLength": 22 }, { "path": "tiers.2.name", "maxLength": 22, "required": true }, { "path": "tiers.2.blurb", "maxLength": 90 }, { "path": "tiers.2.price", "maxLength": 14, "required": true }, { "path": "tiers.2.period", "maxLength": 24 }, { "path": "tiers.2.note", "maxLength": 44 }, { "path": "tiers.2.priceB", "maxLength": 14 }, { "path": "tiers.2.periodB", "maxLength": 24 }, { "path": "tiers.2.noteB", "maxLength": 44 }, { "path": "tiers.2.features.0", "maxLength": 52 }, { "path": "tiers.2.features.1", "maxLength": 52 }, { "path": "tiers.2.features.2", "maxLength": 52 }, { "path": "tiers.2.features.3", "maxLength": 52 }, { "path": "tiers.2.features.4", "maxLength": 52 }, { "path": "tiers.2.features.5", "maxLength": 52 }, { "path": "tiers.2.features.6", "maxLength": 52 }, { "path": "tiers.2.features.7", "maxLength": 52 }, { "path": "tiers.2.cta.text", "maxLength": 22 }, { "path": "footnote", "maxLength": 110 }, { "path": "footerCta.text", "maxLength": 24 }, { "path": "a11y.billing", "maxLength": 32 }, { "path": "a11y.showing", "maxLength": 48 }, { "path": "a11y.no", "maxLength": 24 }],
    links: [{ "path": "tiers.0.cta.link", "maxLength": 300 }, { "path": "tiers.1.cta.link", "maxLength": 300 }, { "path": "tiers.2.cta.link", "maxLength": 300 }, { "path": "footerCta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
