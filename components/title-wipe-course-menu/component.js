/*! title-wipe-course-menu · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TitleWipeCourseMenu = (() => {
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

  // components/title-wipe-course-menu/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/title-wipe-course-menu/src/runtime/scope.js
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

  // components/title-wipe-course-menu/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/title-wipe-course-menu/src/runtime/media.js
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

  // components/title-wipe-course-menu/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/title-wipe-course-menu/src/runtime/form.js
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

  // components/title-wipe-course-menu/src/runtime/element.js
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

  // components/title-wipe-course-menu/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/title-wipe-course-menu/src/effect.js
  var SECTIONS = 4;
  var MAX_ITEMS = 10;
  var SPANS = [["head", 0, 0.59], ["section-1", 0.59, 1.07], ["section-2", 1.07, 1.69], ["section-3", 1.69, 2.3], ["section-4", 2.3, 3.03], ["leave", 3.03, 3.37]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { menu: ["section-1", 0.5], "dish-hover": ["section-1", 0.4], "index-stuck": ["section-3", 0.3] };
  var WIPE_MS = 760;
  var NIB_FADE = 200;
  var KICK_AT = 120;
  var KICK_MS = 360;
  var KICK_PX = 6;
  var NOTE_AT = 0.7;
  var NOTE_MS = 300;
  var DISH_AT = 0.5;
  var DISH_STEP = 50;
  var DISH_SPREAD = 600;
  var NAME_MS = 420;
  var LEAD_AT = 0.6;
  var LEAD_MS = 380;
  var PRICE_MS = 220;
  var PRICE_PX = 4;
  var DESC_MS = 320;
  var ORN_MS = 200;
  var ORN_STEP = 60;
  var ORN_LEAD = 180;
  var ORDER_STEP = 220;
  var LITE_MS = 400;
  var LITE_PX = 8;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var STICK = 96;
  var READ_LINE = 0.4;
  var SHOW_AT = 0.2;
  var WIPE_EASE = "cubic-bezier(.65,0,.25,1)";
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var DRAW_EASE = "cubic-bezier(.15,.75,.25,1)";
  var HIDE = "inset(-0.3em calc(100% + 0.2em) -0.3em -0.2em)";
  var SHOW = "inset(-0.3em -0.2em -0.3em -0.2em)";
  var DEF = {
    paper: "#eef0e8",
    ink: "#23271f",
    muted: "#5b6152",
    line: "#c8ccbc",
    line2: "#9aa08a",
    accent: "#5c6a2e",
    base: "#f7f6f2",
    text: "#1c1d1b",
    subtle: "#5d605a",
    rule: "#dcdad3",
    highlight: "#8a5a2b"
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
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, l2, acc;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.16);
      l2 = mixRgb(tx, pg, 0.38);
      acc = get("highlight");
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line"), line2 = get("line2");
      ln = within(line, pg, 1.1, 2.4) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.16);
      l2 = within(line2, pg, 1.5, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.38);
      acc = get("accent");
    }
    mu = lift(mu, pg, 4.5);
    const ac = lift(acc, pg, 3);
    const ea = lift(acc, pg, 4.5);
    const bf = lift(best(tx, [pg, palette === "theme" ? get("base") : get("paper")]), tx, 4.5);
    const hb = lift(best(ac, [pg, tx]), ac, 4.5);
    return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ln: hexOf(ln), l2: hexOf(l2), ac: hexOf(ac), ea: hexOf(ea), bf: hexOf(bf), hb: hexOf(hb) };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var css = `
.root{container-type:inline-size}
.root :focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};text-align:center;
  padding:calc(clamp(80px,10cqi,136px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.chapter.narrow{padding-inline:20px}
.wrap{max-inline-size:1120px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--base);border-bottom-color:var(--text)}
.head{max-inline-size:720px;margin:0 auto;border:0 solid var(--subtle);border-left-color:var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--rule)}
.eyebrow{margin:0 0 16px;font:500 12px/1.4 ${BODY};letter-spacing:.22em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.wipe{position:relative;inline-size:fit-content;max-inline-size:100%;margin-inline:auto}
.wipe.hw{font-size:clamp(48px,6cqi,92px)}
.wipe.sw{font-size:clamp(44px,5.4cqi,84px)}
.narrow .wipe.hw{font-size:44px}
.narrow .wipe.sw{font-size:40px}
.heading,.stitle{margin:0;padding-block:.04em;font:italic 400 1em/1 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.stitle:focus{outline:none}
.nib{position:absolute;left:0;top:50%;inline-size:1px;block-size:1.1em;margin-top:-.55em;background:var(--k-ac);opacity:0;pointer-events:none}
.still .nib{display:none}
.intro{margin:20px auto 0;max-inline-size:52ch;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .intro{font-size:16px}
.menu{position:relative}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.idx{position:sticky;top:${STICK}px;z-index:3;margin-top:calc(48px * var(--k-d));padding:16px 0;background:var(--k-pg)}
.nostick .idx{position:relative;top:auto}
.idx ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:2px}
.idx li{display:flex;align-items:center;margin:0;padding:0}
.tb{display:inline-flex;align-items:center;gap:8px;margin:0;padding:6px 0;border:0;background:none;cursor:pointer;
  font:500 13px/1.3 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu);transition:color .2s;-webkit-tap-highlight-color:transparent}
.tb:hover{color:var(--k-tx)}
.tb.cur{color:var(--k-tx)}
.dot{flex:none;inline-size:5px;block-size:5px;border-radius:50%;background:var(--k-ac);transform:scale(0);transition:transform .22s ${EASE}}
.tb.cur .dot{transform:none}
.tn{overflow-wrap:anywhere}
.sep{margin:0 18px;color:var(--k-l2);font:500 13px/1 ${BODY}}
.sep.off{visibility:hidden}
.narrow .tb{min-block-size:44px;padding:0}
.narrow .sep{margin:0 12px}
.bl,.pr{position:absolute;left:0;right:0;bottom:0;block-size:1px;pointer-events:none}
.bl{background:var(--k-ln)}
.pr{background:var(--k-ac);transform:scaleX(0);transform-origin:left center}
.sec{position:relative}
.sec.first{margin-top:calc(88px * var(--k-d))}
.orn{display:flex;justify-content:center;align-items:center;gap:10px;block-size:calc(120px * var(--k-d))}
.orn i{display:block;inline-size:3px;block-size:3px;border-radius:50%;background:var(--k-l2)}
.kicker{margin:0 0 14px;font:500 12px/1.4 ${BODY};letter-spacing:.24em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.snote{margin:16px auto 0;max-inline-size:48ch;font:italic 400 17px/1.5 ${DISPLAY};color:var(--k-mu);overflow-wrap:anywhere}
.dw{margin-top:calc(48px * var(--k-d));container-type:inline-size}
.dishes{list-style:none;margin:0 auto;padding:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:80px;text-align:left}
.single .dishes,.narrow .dishes{grid-template-columns:minmax(0,1fr);max-inline-size:620px}
.narrow .dishes{max-inline-size:none}
@container (max-width: 859.98px){.dishes{grid-template-columns:minmax(0,1fr)}}
.dish{margin:0;padding:calc(14px * var(--k-d)) 0;min-inline-size:0}
.l1{display:grid;grid-template-columns:minmax(0,max-content) minmax(16px,1fr) auto;align-items:baseline;column-gap:10px}
.l1.np{grid-template-columns:minmax(0,1fr)}
.nm{min-inline-size:0;font:500 15px/1.4 ${BODY};letter-spacing:.08em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.name{padding-bottom:3px;background:linear-gradient(var(--k-ac),var(--k-ac)) left bottom / 0% 1px no-repeat;transition:background-size .32s ${EASE}}
.tags{position:relative;top:-1px;margin-left:8px;font:500 10.5px/1 ${MONO};letter-spacing:.12em;word-spacing:.45em;text-transform:uppercase;color:var(--k-ea);white-space:nowrap}
.desc .tags{top:0;margin-left:0;font-style:normal}
.lead{position:relative;align-self:baseline;min-inline-size:16px;font:500 15px/1.4 ${BODY}}
.lr{position:absolute;left:0;right:0;top:calc(50% + .6em);block-size:0;border-top:1px solid var(--k-ln);transform-origin:left center;transition:border-color .22s}
.price{font:500 15px/1.4 ${BODY};letter-spacing:.02em;font-variant-numeric:tabular-nums;color:var(--k-tx);white-space:nowrap;text-align:right}
.desc{margin:4px 0 0;max-inline-size:46ch;font:italic 400 16px/1.45 ${DISPLAY};color:var(--k-mu);overflow-wrap:anywhere;transition:color .22s}
.narrow .desc{font-size:15px}
.dsep{margin:0 .5em;color:var(--k-l2);font-style:normal}
.hv .dish:hover .desc,.hv .dish:focus-within .desc,.dish.hov .desc{color:var(--k-tx)}
.hv .dish:hover .name,.hv .dish:focus-within .name,.dish.hov .name{background-size:100% 1px}
.hv .dish:hover .lr,.hv .dish:focus-within .lr,.dish.hov .lr{border-color:var(--k-l2)}
.lite .name{background:none}
.foot{max-inline-size:640px;margin:calc(104px * var(--k-d)) auto 0}
.foot .orn{block-size:auto;margin-bottom:28px}
.legend{margin:0;font:500 11px/1.7 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.fnote{margin:14px auto 0;font:italic 400 16px/1.5 ${DISPLAY};color:var(--k-mu);overflow-wrap:anywhere}
.btns{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:16px 28px;margin-top:32px}
.cta{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:48px;padding:12px 28px;box-sizing:border-box;
  border-radius:var(--k-r);background:var(--k-tx);color:var(--k-bf);font:500 14px/1.2 ${BODY};letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:color .26s}
.cta .fill{position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--k-ac);clip-path:inset(0 100% 0 0);transition:clip-path .26s ${EASE};pointer-events:none}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .26s ${EASE}}
a.cta:hover,a.cta:focus-visible{color:var(--k-hb)}
a.cta:hover .fill,a.cta:focus-visible .fill{clip-path:inset(0)}
a.cta:hover svg,a.cta:focus-visible svg{transform:translateX(3px)}
.cta2{display:inline-block;padding:4px 0;font:500 14px/1.2 ${BODY};letter-spacing:.12em;text-transform:uppercase;color:var(--k-tx);text-decoration:none;
  background:linear-gradient(var(--k-ac),var(--k-ac)) left bottom / 100% 1px no-repeat}
a.cta2:hover,a.cta2:focus-visible{animation:twcm-redraw .4s ${EASE}}
@keyframes twcm-redraw{from{background-size:0% 1px}to{background-size:100% 1px}}
.narrow .btns{flex-direction:column;align-items:stretch}
.narrow .cta{inline-size:100%}
.narrow .cta2{align-self:center}
.pend .wt{clip-path:${HIDE}}
.pend .ft{opacity:0}
.pend .lr{transform:scaleX(0)}
.pend .orn i{transform:scale(0)}
.pendl{opacity:0}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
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
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 32, 0, 32);
    const single = motion.layout === "single";
    const indexOn = motion.index !== false;
    const stickyOn = motion.sticky !== false && !still;
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 760;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `tw${++uid}`;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["single", single], ["hv", hoverable]]) chapter.classList.toggle(cls, on);
    const vars = {
      "--k-pg": plan.pg,
      "--k-tx": plan.tx,
      "--k-mu": plan.mu,
      "--k-ln": plan.ln,
      "--k-l2": plan.l2,
      "--k-ac": plan.ac,
      "--k-ea": plan.ea,
      "--k-bf": plan.bf,
      "--k-hb": plan.hb,
      "--k-d": String(density),
      "--k-r": `${radius}px`
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const stash = (path) => {
      const box = hidden(make("span", "stash"));
      box.append(ctx.text("span", "", path));
      return box;
    };
    if (filled(config.a11y?.sections)) chapter.append(stash("a11y.sections"));
    const nibOf = () => hidden(make("span", "nib"));
    const ornament = () => {
      const o = hidden(make("div", "orn"));
      for (let i = 0; i < 3; i++) o.append(make("i"));
      return o;
    };
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const headPart = { el: head, kicker: null, note: null };
    if (filled(config.eyebrow)) {
      headPart.kicker = ctx.text("p", "eyebrow ft", "eyebrow");
      head.append(headPart.kicker);
    }
    headPart.wipe = make("div", "wipe hw");
    headPart.title = ctx.text("h2", "heading wt", "heading");
    headPart.title.id = `${id}-h`;
    headPart.nib = nibOf();
    headPart.wipe.append(headPart.title, headPart.nib);
    head.append(headPart.wipe);
    if (filled(config.intro)) {
      headPart.note = ctx.text("p", "intro ft", "intro");
      head.append(headPart.note);
    }
    const menu = make("div", "menu");
    const secOk = (k) => {
      const s = config.sections?.[k] || {};
      return filled(s.title) && (Array.isArray(s.items) ? s.items : []).some((d) => filled(d?.name));
    };
    const anySec = Array.from({ length: SECTIONS }, (_, k) => secOk(k)).some(Boolean);
    const secs = [];
    for (let k = 0; k < SECTIONS; k++) {
      const s = config.sections?.[k] || {};
      if (!secOk(k) && (anySec || k > 0)) continue;
      const el = make("section", "sec");
      el.dataset.actBlock = `section-${k + 1}`;
      el.setAttribute("aria-labelledby", `${id}-s${k}`);
      const sec = { k, el, orn: null, kicker: null, note: null, dishes: [] };
      if (!secs.length) el.classList.add("first");
      else {
        sec.orn = ornament();
        el.append(sec.orn);
      }
      sec.head = make("div", "shead");
      if (filled(s.kicker)) {
        sec.kicker = ctx.text("p", "kicker ft", `sections.${k}.kicker`);
        sec.head.append(sec.kicker);
      }
      sec.wipe = make("div", "wipe sw");
      sec.title = ctx.text("h3", "stitle wt", `sections.${k}.title`);
      sec.title.id = `${id}-s${k}`;
      sec.title.tabIndex = -1;
      sec.nib = nibOf();
      sec.wipe.append(sec.title, sec.nib);
      sec.head.append(sec.wipe);
      if (filled(s.note)) {
        sec.note = ctx.text("p", "snote ft", `sections.${k}.note`);
        sec.head.append(sec.note);
      }
      el.append(sec.head);
      const dw = make("div", "dw");
      const list = make("ul", "dishes");
      const items = Array.isArray(s.items) ? s.items.slice(0, MAX_ITEMS) : [];
      items.forEach((item, n) => {
        const base = `sections.${k}.items.${n}`;
        const li = make("li", "dish");
        const l1 = make("div", "l1");
        const nm = make("div", "nm wt");
        const d = { n, li, nm, lr: null, price: null, desc: null };
        nm.append(ctx.text("span", "name", `${base}.name`));
        const hasTags = filled(item?.tags), hasDesc = filled(item?.desc);
        if (hasTags && !narrow) nm.append(ctx.text("span", "tags", `${base}.tags`));
        l1.append(nm);
        if (filled(item?.price)) {
          const lead = hidden(make("span", "lead"));
          lead.textContent = " ";
          d.lr = make("span", "lr");
          lead.append(d.lr);
          d.price = ctx.text("span", "price ft", `${base}.price`);
          l1.append(lead, d.price);
        } else l1.classList.add("np");
        li.append(l1);
        if (hasDesc || hasTags && narrow) {
          d.desc = make("p", "desc ft");
          if (hasTags && narrow) {
            d.desc.append(ctx.text("span", "tags", `${base}.tags`));
            if (hasDesc) {
              const dot = hidden(make("span", "dsep"));
              dot.textContent = "·";
              d.desc.append(dot);
            }
          }
          if (hasDesc) d.desc.append(ctx.text("span", "dt", `${base}.desc`));
          li.append(d.desc);
        }
        list.append(li);
        sec.dishes.push(d);
      });
      dw.append(list);
      el.append(dw);
      secs.push(sec);
    }
    let idx = null, pr = null;
    const navButtons = [];
    if (indexOn && secs.length > 1) {
      idx = make("div", "idx");
      const nav = make("nav");
      if (filled(config.a11y?.sections)) nav.setAttribute("aria-label", String(config.a11y.sections).trim());
      const ul = make("ul");
      secs.forEach((sec, i) => {
        const li = make("li");
        const btn = make("button", "tb");
        btn.type = "button";
        btn.setAttribute("aria-labelledby", sec.title.id);
        const tn = hidden(make("span", "tn", String(config.sections[sec.k].title ?? "")));
        tn.dataset.fieldCopy = `sections.${sec.k}.title`;
        btn.append(hidden(make("span", "dot")), tn);
        li.append(btn);
        if (i < secs.length - 1) {
          const sep = hidden(make("span", "sep"));
          sep.textContent = "·";
          li.append(sep);
        }
        ul.append(li);
        sec.btn = btn;
        sec.li = li;
        navButtons.push(btn);
        scope.listen(btn, "click", () => goTo(sec));
      });
      nav.append(ul);
      idx.append(nav, hidden(make("span", "bl")));
      if (!narrow && !still) {
        pr = hidden(make("span", "pr"));
        idx.append(pr);
      }
      menu.append(idx);
    }
    for (const sec of secs) menu.append(sec.el);
    if (secs[0] && !idx) secs[0].el.classList.add("first");
    const foot = make("footer", "foot");
    foot.dataset.actBlock = "leave";
    foot.append(ornament());
    if (filled(config.legend)) foot.append(ctx.text("p", "legend", "legend"));
    if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
    const btns = make("div", "btns");
    for (const [key, cls] of [["cta", "cta"], ["cta2", "cta2"]]) {
      if (!filled(config[key]?.text)) continue;
      const href = ctx.href(`${key}.link`);
      const el = make(href ? "a" : "span", cls);
      if (href) el.href = href;
      if (cls === "cta") el.append(hidden(make("span", "fill")));
      el.append(ctx.text("span", "bt", `${key}.text`));
      if (cls === "cta") el.insertAdjacentHTML("beforeend", ARROW);
      btns.append(el);
    }
    if (btns.childElementCount) foot.append(btns);
    wrap.append(head, menu, foot);
    const running = /* @__PURE__ */ new Set();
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
    function animate(el, frames, duration, delay = 0, easing = EASE) {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: "backwards" });
      running.add(anim);
      scope.animation(anim);
      const end = () => running.delete(anim);
      anim.addEventListener("finish", end);
      anim.addEventListener("cancel", end);
      startLoop();
      return anim;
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
    }
    function playTitle(part, at) {
      const fs = parseFloat(getComputedStyle(part.wipe).fontSize) || 60, w = part.wipe.offsetWidth;
      animate(part.title, [{ clipPath: HIDE }, { clipPath: SHOW }], WIPE_MS, at, WIPE_EASE);
      const x0 = -0.2 * fs, x1 = w + 0.2 * fs;
      animate(part.nib, [
        { transform: `translateX(${x0}px)`, opacity: 1, easing: WIPE_EASE },
        { transform: `translateX(${x1}px)`, opacity: 1, offset: WIPE_MS / (WIPE_MS + NIB_FADE), easing: "linear" },
        { transform: `translateX(${x1}px)`, opacity: 0 }
      ], WIPE_MS + NIB_FADE, at, "linear");
      if (part.kicker) animate(part.kicker, [{ opacity: 0, transform: `translateY(${KICK_PX}px)` }, { opacity: 1, transform: "none" }], KICK_MS, at + KICK_AT, EASE);
      if (part.note) animate(part.note, [{ opacity: 0 }, { opacity: 1 }], NOTE_MS, at + WIPE_MS * NOTE_AT, "ease-out");
    }
    function playDish(d, at) {
      animate(d.nm, [{ clipPath: HIDE }, { clipPath: SHOW }], NAME_MS, at, WIPE_EASE);
      if (d.lr) {
        const drawAt = at + NAME_MS * LEAD_AT;
        animate(d.lr, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], LEAD_MS, drawAt, DRAW_EASE);
        animate(d.price, [{ opacity: 0, transform: `translateX(${PRICE_PX}px)` }, { opacity: 1, transform: "none" }], PRICE_MS, drawAt + LEAD_MS, EASE);
      }
      if (d.desc) animate(d.desc, [{ opacity: 0 }, { opacity: 1 }], DESC_MS, at + NAME_MS, "ease-out");
    }
    function playSection(sec, instant, order) {
      if (instant || still) return;
      const base = order * ORDER_STEP;
      if (lite) {
        animate(sec.el, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, base, EASE);
        return;
      }
      let t0 = base;
      if (sec.orn) {
        const dots = [...sec.orn.children];
        [[1, 0], [0, 1], [2, 1]].forEach(([i, step2]) => animate(dots[i], [{ transform: "scale(0)" }, { transform: "none" }], ORN_MS, base + step2 * ORN_STEP, EASE));
        t0 += ORN_LEAD;
      }
      playTitle(sec, t0);
      const n = sec.dishes.length, step = n > 1 ? Math.min(DISH_STEP, DISH_SPREAD / (n - 1)) : 0;
      sec.dishes.forEach((d, i) => playDish(d, t0 + WIPE_MS * DISH_AT + i * step));
    }
    function playHead(instant) {
      if (instant || still) return;
      if (lite) {
        animate(head, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
        return;
      }
      playTitle(headPart, 0);
    }
    const pendClass = lite ? "pendl" : "pend";
    const entries = [{ key: "head", el: head, play: (instant) => playHead(instant) }];
    for (const sec of secs) entries.push({ key: `s${sec.k}`, el: sec.el, play: (instant, order) => playSection(sec, instant, order) });
    for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
    const pendingAny = () => entries.some((entry) => entry.state === "pending");
    function begin(entry, instant, order = 0) {
      entry.state = "done";
      memo.add(entry.key);
      entry.el.classList.remove(pendClass);
      entry.play(instant, order);
    }
    function prime() {
      if (still) {
        for (const entry of entries) {
          entry.state = "done";
          memo.add(entry.key);
        }
        return;
      }
      const vh = window.innerHeight;
      let order = 0;
      for (const entry of entries) {
        if (entry.state === "done") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          entry.el.classList.add(pendClass);
        } else if (r.bottom > 0) begin(entry, false, order++);
        else {
          entry.state = "done";
          memo.add(entry.key);
        }
      }
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      let order = 0;
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.bottom <= 0) begin(entry, true);
        else if (vh - r.top >= SHOW_AT * Math.min(r.height, vh)) begin(entry, instant, order++);
      }
    }
    function settleEntries() {
      for (const entry of entries) if (entry.state === "pending") begin(entry, true);
    }
    function settleAll() {
      settleEntries();
      finishAll();
    }
    let current = null, sticky = false;
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const barH = () => idx ? idx.offsetHeight : 0;
    function track(force = false) {
      if (!secs.length) return;
      const line = window.innerHeight * READ_LINE;
      let next = secs[0];
      for (const sec of secs) {
        if (sec.head.getBoundingClientRect().top <= line) next = sec;
        else break;
      }
      if (next !== current || force) {
        current = next;
        for (const sec of secs) {
          if (!sec.btn) continue;
          const on = sec === current;
          sec.btn.classList.toggle("cur", on);
          if (on) sec.btn.setAttribute("aria-current", "true");
          else sec.btn.removeAttribute("aria-current");
        }
      }
      if (pr) {
        const a = docTop(secs[0].head), b = docTop(foot);
        const readAt = window.scrollY + window.innerHeight * READ_LINE;
        const p = b > a ? clamp((readAt - a) / (b - a), 0, 1) : 0;
        pr.style.transform = `scaleX(${p.toFixed(4)})`;
      }
    }
    const gapAbove = () => sticky ? STICK + barH() + 24 : STICK + 24;
    function goTo(sec) {
      const y = Math.min(maxScroll(), Math.max(0, docTop(sec.head) - gapAbove()));
      window.scrollTo({ top: y, behavior: still ? "instant" : "smooth" });
      let done = false;
      const land = () => {
        if (done || !scope.alive) return;
        done = true;
        off();
        sec.title.focus({ preventScroll: true });
      };
      const off = scope.listen(window, "scrollend", land);
      scope.later(land, still || Math.abs(window.scrollY - y) < 2 ? 0 : 1e3);
    }
    function markSeps() {
      if (!idx) return;
      secs.forEach((sec, i) => {
        const sep = sec.li.querySelector(".sep");
        if (!sep) return;
        const next = secs[i + 1]?.li;
        sep.classList.toggle("off", Boolean(next) && next.offsetTop > sec.li.offsetTop + 2);
      });
    }
    function layout() {
      sticky = Boolean(idx) && !narrow && stickyOn && window.innerHeight >= 520 && barH() <= window.innerHeight - STICK - 24;
      chapter.classList.toggle("nostick", !sticky);
      markSeps();
      track(true);
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), queued = false;
    const queueTrack = () => {
      if (queued) return;
      queued = true;
      scope.frame(() => {
        queued = false;
        track();
      });
    };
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
      queueTrack();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        if (!still) {
          triggers(true);
          finishAll();
        }
        track();
      } else if (busy() && now - lastFrame > STALL) finishAll();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      const y = window.scrollY;
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
    };
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 760;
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
        }
        relayout();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    lastW = chapter.clientWidth;
    layout();
    prime();
    const secOf = (k) => secs.find((sec) => sec.k === k) || null;
    const clearHover = () => {
      for (const sec of secs) for (const d of sec.dishes) d.li.classList.remove("hov");
    };
    function posFor(key) {
      const vh = window.innerHeight;
      const sm = /^section-(\d)$/.exec(key);
      let y;
      if (key === "head") y = docTop(chapter);
      else if (sm) y = docTop(secOf(Number(sm[1]) - 1).head) - (sticky ? STICK + barH() + 24 : 0.12 * vh);
      else if (key === "menu") y = docTop(headPart.wipe) - 0.08 * vh;
      else if (key === "dish-hover") {
        const d = secs[0]?.dishes[0];
        y = d ? docTop(d.li) - 0.4 * vh : docTop(secs[0].head);
      } else if (key === "index-stuck") y = docTop(secOf(2).head) - 0.25 * vh;
      else if (key === "leave") y = docTop(foot) - 0.3 * vh;
      else y = docTop(chapter);
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      const sm = /^section-(\d)$/.exec(act);
      if (sm && !secOf(Number(sm[1]) - 1)) return null;
      settleAll();
      clearHover();
      if (key === "dish-hover") secs[0]?.dishes[0]?.li.classList.add("hov");
      const y = posFor(key);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      let y = null;
      const im = /^sections\.(\d+)\.items\.(\d+)/.exec(key);
      const sm = /^sections\.(\d+)\./.exec(key);
      if (im && secOf(Number(im[1]))) {
        const sec = secOf(Number(im[1])), d = sec.dishes[Number(im[2])];
        settleAll();
        clearHover();
        if (d) {
          d.li.classList.add("hov");
          const vh = window.innerHeight;
          y = Math.min(maxScroll(), Math.max(0, docTop(d.li) + d.li.offsetHeight / 2 - vh / 2));
        } else y = locate(`section-${sec.k + 1}`);
      } else if (sm && secOf(Number(sm[1]))) y = locate(`section-${Number(sm[1]) + 1}`);
      else if (/^(legend|footnote|cta|cta2)(\.|$)/.test(key)) y = locate("leave");
      else y = locate("head");
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        track(true);
      }
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/title-wipe-course-menu/src/index.js
  var defaults = {
    "eyebrow": "All day · 7am – 3pm",
    "heading": "What we’re baking",
    "intro": "Everything is made here each morning. Ask at the counter if you’d like something changed.",
    "sections": [
      {
        "title": "Breakfast",
        "kicker": "Until 11:30 on weekdays",
        "note": "Swap in gluten-free toast for 2.",
        "items": [
          {
            "name": "Soft scrambled eggs",
            "desc": "Chives, crème fraîche, toasted sourdough",
            "price": "13",
            "tags": "V"
          },
          {
            "name": "Buckwheat pancakes",
            "desc": "Roasted pear, whipped ricotta, maple",
            "price": "14",
            "tags": "V"
          },
          {
            "name": "Bacon & egg bun",
            "desc": "Fried egg, smoked bacon, cheddar, tomato jam",
            "price": "12",
            "tags": ""
          },
          {
            "name": "Green shakshuka",
            "desc": "Spinach, leeks, two eggs, feta, flatbread",
            "price": "15",
            "tags": "V"
          },
          {
            "name": "Overnight oats",
            "desc": "Oat milk, chia, berries, toasted coconut",
            "price": "9",
            "tags": "VG GF"
          },
          {
            "name": "Smoked trout toast",
            "desc": "Rye, cucumber, dill, pickled shallot",
            "price": "16",
            "tags": ""
          }
        ]
      },
      {
        "title": "Pastries",
        "kicker": "Out of the oven at 7",
        "note": "Baked in small batches, so favourites go fast.",
        "items": [
          {
            "name": "Butter croissant",
            "desc": "Laminated over three days",
            "price": "4.50",
            "tags": "V"
          },
          {
            "name": "Almond croissant",
            "desc": "Frangipane, flaked almonds, icing sugar",
            "price": "5.75",
            "tags": "V N"
          },
          {
            "name": "Pain au chocolat",
            "desc": "Two batons of dark chocolate",
            "price": "5",
            "tags": "V"
          },
          {
            "name": "Cardamom bun",
            "desc": "Brown sugar, orange zest, pearl sugar",
            "price": "5.25",
            "tags": "V"
          },
          {
            "name": "Morning bun",
            "desc": "Cinnamon, orange, sugar crust",
            "price": "5",
            "tags": "V"
          },
          {
            "name": "Fruit galette",
            "desc": "Fruit of the week, almond cream, rough puff",
            "price": "6.50",
            "tags": "V N"
          }
        ]
      },
      {
        "title": "Savoury",
        "kicker": "From 11:30",
        "note": "Pies and tarts come out fresh at lunchtime.",
        "items": [
          {
            "name": "Chicken & leek pie",
            "desc": "Thyme, flaky pastry, side salad",
            "price": "16",
            "tags": ""
          },
          {
            "name": "Roast squash salad",
            "desc": "Farro, labneh, dukkah, soft herbs",
            "price": "14",
            "tags": "V N"
          },
          {
            "name": "Cheddar & onion scone",
            "desc": "Whipped butter, apple chutney",
            "price": "6",
            "tags": "V"
          },
          {
            "name": "Tomato & ricotta tart",
            "desc": "Basil, olive oil, rough puff",
            "price": "13",
            "tags": "V"
          },
          {
            "name": "Turkey club",
            "desc": "Bacon, gem lettuce, aioli, toasted rye",
            "price": "15",
            "tags": ""
          }
        ]
      },
      {
        "title": "Drinks",
        "kicker": "All day",
        "note": "Oat and almond milk at no extra cost.",
        "items": [
          {
            "name": "Espresso",
            "desc": "Single origin, changes monthly",
            "price": "3.50",
            "tags": "VG"
          },
          {
            "name": "Flat white",
            "desc": "Whole, oat or almond milk",
            "price": "5",
            "tags": "V"
          },
          {
            "name": "Chai",
            "desc": "Spiced in-house, steamed milk",
            "price": "5.50",
            "tags": "V"
          },
          {
            "name": "Hot chocolate",
            "desc": "70% dark chocolate, whipped cream",
            "price": "5.50",
            "tags": "V"
          },
          {
            "name": "Fresh orange juice",
            "desc": "Squeezed to order",
            "price": "6",
            "tags": "VG GF"
          },
          {
            "name": "Loose-leaf tea",
            "desc": "Breakfast, Earl Grey, mint or green",
            "price": "4",
            "tags": "VG GF"
          }
        ]
      }
    ],
    "legend": "V vegetarian · VG vegan · GF gluten-free · N contains nuts",
    "footnote": "Our kitchen handles nuts, gluten and dairy. Please tell us about any allergy when you order.",
    "cta": {
      "text": "Order for pickup",
      "link": "#"
    },
    "cta2": {
      "text": "Find us",
      "link": "#"
    },
    "a11y": {
      "sections": "Menu sections"
    },
    "style": {
      "paper": "#eef0e8",
      "ink": "#23271f",
      "muted": "#5b6152",
      "line": "#c8ccbc",
      "line2": "#9aa08a",
      "accent": "#5c6a2e",
      "base": "#f7f6f2",
      "text": "#1c1d1b",
      "subtle": "#5d605a",
      "rule": "#dcdad3",
      "highlight": "#8a5a2b"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 32,
      "layout": "two",
      "index": true,
      "sticky": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-title-wipe-course-menu",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 40, "required": true }, { "path": "intro", "maxLength": 160 }, { "path": "sections.0.kicker", "maxLength": 32 }, { "path": "sections.0.title", "maxLength": 24 }, { "path": "sections.0.note", "maxLength": 100 }, { "path": "sections.0.items.0.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.0.tags", "maxLength": 14 }, { "path": "sections.0.items.0.price", "maxLength": 14 }, { "path": "sections.0.items.0.desc", "maxLength": 120 }, { "path": "sections.0.items.1.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.1.tags", "maxLength": 14 }, { "path": "sections.0.items.1.price", "maxLength": 14 }, { "path": "sections.0.items.1.desc", "maxLength": 120 }, { "path": "sections.0.items.2.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.2.tags", "maxLength": 14 }, { "path": "sections.0.items.2.price", "maxLength": 14 }, { "path": "sections.0.items.2.desc", "maxLength": 120 }, { "path": "sections.0.items.3.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.3.tags", "maxLength": 14 }, { "path": "sections.0.items.3.price", "maxLength": 14 }, { "path": "sections.0.items.3.desc", "maxLength": 120 }, { "path": "sections.0.items.4.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.4.tags", "maxLength": 14 }, { "path": "sections.0.items.4.price", "maxLength": 14 }, { "path": "sections.0.items.4.desc", "maxLength": 120 }, { "path": "sections.0.items.5.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.5.tags", "maxLength": 14 }, { "path": "sections.0.items.5.price", "maxLength": 14 }, { "path": "sections.0.items.5.desc", "maxLength": 120 }, { "path": "sections.1.kicker", "maxLength": 32 }, { "path": "sections.1.title", "maxLength": 24 }, { "path": "sections.1.note", "maxLength": 100 }, { "path": "sections.1.items.0.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.0.tags", "maxLength": 14 }, { "path": "sections.1.items.0.price", "maxLength": 14 }, { "path": "sections.1.items.0.desc", "maxLength": 120 }, { "path": "sections.1.items.1.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.1.tags", "maxLength": 14 }, { "path": "sections.1.items.1.price", "maxLength": 14 }, { "path": "sections.1.items.1.desc", "maxLength": 120 }, { "path": "sections.1.items.2.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.2.tags", "maxLength": 14 }, { "path": "sections.1.items.2.price", "maxLength": 14 }, { "path": "sections.1.items.2.desc", "maxLength": 120 }, { "path": "sections.1.items.3.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.3.tags", "maxLength": 14 }, { "path": "sections.1.items.3.price", "maxLength": 14 }, { "path": "sections.1.items.3.desc", "maxLength": 120 }, { "path": "sections.1.items.4.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.4.tags", "maxLength": 14 }, { "path": "sections.1.items.4.price", "maxLength": 14 }, { "path": "sections.1.items.4.desc", "maxLength": 120 }, { "path": "sections.1.items.5.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.5.tags", "maxLength": 14 }, { "path": "sections.1.items.5.price", "maxLength": 14 }, { "path": "sections.1.items.5.desc", "maxLength": 120 }, { "path": "sections.2.kicker", "maxLength": 32 }, { "path": "sections.2.title", "maxLength": 24 }, { "path": "sections.2.note", "maxLength": 100 }, { "path": "sections.2.items.0.name", "maxLength": 40, "required": true }, { "path": "sections.2.items.0.tags", "maxLength": 14 }, { "path": "sections.2.items.0.price", "maxLength": 14 }, { "path": "sections.2.items.0.desc", "maxLength": 120 }, { "path": "sections.2.items.1.name", "maxLength": 40, "required": true }, { "path": "sections.2.items.1.tags", "maxLength": 14 }, { "path": "sections.2.items.1.price", "maxLength": 14 }, { "path": "sections.2.items.1.desc", "maxLength": 120 }, { "path": "sections.2.items.2.name", "maxLength": 40, "required": true }, { "path": "sections.2.items.2.tags", "maxLength": 14 }, { "path": "sections.2.items.2.price", "maxLength": 14 }, { "path": "sections.2.items.2.desc", "maxLength": 120 }, { "path": "sections.2.items.3.name", "maxLength": 40, "required": true }, { "path": "sections.2.items.3.tags", "maxLength": 14 }, { "path": "sections.2.items.3.price", "maxLength": 14 }, { "path": "sections.2.items.3.desc", "maxLength": 120 }, { "path": "sections.2.items.4.name", "maxLength": 40, "required": true }, { "path": "sections.2.items.4.tags", "maxLength": 14 }, { "path": "sections.2.items.4.price", "maxLength": 14 }, { "path": "sections.2.items.4.desc", "maxLength": 120 }, { "path": "sections.3.kicker", "maxLength": 32 }, { "path": "sections.3.title", "maxLength": 24 }, { "path": "sections.3.note", "maxLength": 100 }, { "path": "sections.3.items.0.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.0.tags", "maxLength": 14 }, { "path": "sections.3.items.0.price", "maxLength": 14 }, { "path": "sections.3.items.0.desc", "maxLength": 120 }, { "path": "sections.3.items.1.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.1.tags", "maxLength": 14 }, { "path": "sections.3.items.1.price", "maxLength": 14 }, { "path": "sections.3.items.1.desc", "maxLength": 120 }, { "path": "sections.3.items.2.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.2.tags", "maxLength": 14 }, { "path": "sections.3.items.2.price", "maxLength": 14 }, { "path": "sections.3.items.2.desc", "maxLength": 120 }, { "path": "sections.3.items.3.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.3.tags", "maxLength": 14 }, { "path": "sections.3.items.3.price", "maxLength": 14 }, { "path": "sections.3.items.3.desc", "maxLength": 120 }, { "path": "sections.3.items.4.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.4.tags", "maxLength": 14 }, { "path": "sections.3.items.4.price", "maxLength": 14 }, { "path": "sections.3.items.4.desc", "maxLength": 120 }, { "path": "sections.3.items.5.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.5.tags", "maxLength": 14 }, { "path": "sections.3.items.5.price", "maxLength": 14 }, { "path": "sections.3.items.5.desc", "maxLength": 120 }, { "path": "legend", "maxLength": 120 }, { "path": "footnote", "maxLength": 160 }, { "path": "cta.text", "maxLength": 24 }, { "path": "cta2.text", "maxLength": 24 }, { "path": "a11y.sections", "maxLength": 32 }],
    links: [{ "path": "cta.link", "maxLength": 300 }, { "path": "cta2.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 32 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
