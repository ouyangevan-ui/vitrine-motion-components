/*! pencilled-hour-slot-request · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var PencilledHourSlotRequest = (() => {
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

  // components/pencilled-hour-slot-request/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/pencilled-hour-slot-request/src/runtime/scope.js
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

  // components/pencilled-hour-slot-request/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/pencilled-hour-slot-request/src/runtime/media.js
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

  // components/pencilled-hour-slot-request/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/pencilled-hour-slot-request/src/runtime/form.js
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

  // components/pencilled-hour-slot-request/src/runtime/element.js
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

  // components/pencilled-hour-slot-request/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/pencilled-hour-slot-request/src/effect.js
  var SPANS = [["head", 0.142, 0.389], ["book", 0.389, 1.059], ["small-print", 1.059, 1.246]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { idle: ["book", 0.5], filled: ["book", 0.55], sent: ["book", 0.6], failed: ["book", 0.6], download: ["book", 0.5] };
  var DEMO_NOTE = "Preview — this form does not send.";
  var SAMPLE = { day: "2027-03-13", at: "19:30", party: "4", service: "", name: "Mara Quinn", email: "mara@example.com" };
  var EARLIEST = 7 * 60;
  var LATEST = 22 * 60 + 30;
  var STEP = 15;
  var RISE_MS = 360;
  var RISE_STEP = 70;
  var LINE_MS = 420;
  var CELL_MS = 300;
  var CELL_STEP = 50;
  var SHEET_MS = 560;
  var HOUR_STEP = 24;
  var MARGIN_MS = 420;
  var DAY_MS = 220;
  var SLIDE_MS = 320;
  var SCRIB_MS = 360;
  var TALLY_MS = 60;
  var TALLY_STEP = 40;
  var SWAP_MS = 200;
  var RING1_MS = 520;
  var RING2_MS = 180;
  var LIFT_MS = 160;
  var PIN_MS = 240;
  var STATUS_MS = 240;
  var WOBBLE_MS = 320;
  var ERASE_MS = 240;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var RISE_EASE = "cubic-bezier(.2,.7,.2,1)";
  var LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
  var SLIDE_EASE = "cubic-bezier(.3,.7,.2,1)";
  var RING_EASE = "cubic-bezier(.25,.65,.3,1)";
  var DEF = {
    ground: "#efe7d6",
    field: "#fbf7ee",
    sheet: "#fdfaf3",
    ink: "#1f1c18",
    muted: "#625a4e",
    line: "#d9cfbb",
    line2: "#94876f",
    graphite: "#55555c",
    accent: "#a93f26",
    onAccent: "#fdfaf3",
    danger: "#a3201a",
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
    let pg = get(theme ? "base" : "ground");
    const same = !theme && rgbOf(style.ground) && lower(style.ground) === lower(style.accent);
    if (same) pg = luminance(get("ink")) < 0.18 ? mixRgb(WHITE, get("accent"), 0.88) : mixRgb(BLACK, get("accent"), 0.8);
    let tx;
    if (theme) tx = lift(get("text"), pg, 7);
    else {
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text"), get("base")]), pg, 7);
    }
    const lightPg = luminance(pg) > 0.18;
    const f0 = get("field");
    const fd = within(f0, pg, 1, 1.6) && contrast(f0, tx) >= 5 && sameSide(f0, tx, pg) ? f0 : lightPg ? mixRgb(WHITE, pg, 0.55) : mixRgb(tx, pg, 0.06);
    const s0 = get("sheet");
    const sh = within(s0, fd, 1, 1.35) && within(s0, pg, 1, 1.8) && contrast(s0, tx) >= 5 ? s0 : lightPg ? mixRgb(WHITE, fd, 0.3) : mixRgb(pg, fd, 0.35);
    const grounds = [pg, fd, sh];
    tx = liftAll(tx, grounds, 7);
    const m0 = get(theme ? "subtle" : "muted");
    let mu = okAll(m0, grounds, 4.5) && sameSide(m0, pg, tx) && contrast(m0, pg) < contrast(tx, pg) ? m0 : mixRgb(tx, pg, 0.62);
    mu = liftAll(mu, grounds, 4.5);
    const l0 = get(theme ? "rule" : "line");
    const ln = within(l0, pg, 1.05, 2.6) && within(l0, sh, 1.05, 2.8) && sameSide(l0, sh, tx) ? l0 : mixRgb(tx, pg, 0.14);
    const q0 = get("line2");
    let l2 = !theme && within(q0, fd, 3, 5.5) && sameSide(q0, fd, tx) ? q0 : mixRgb(tx, pg, 0.42);
    l2 = liftAll(l2, [fd, sh], 3);
    const g0 = get("graphite");
    let gr = !theme && contrast(g0, sh) >= 3 && sameSide(g0, sh, tx) ? g0 : mixRgb(tx, sh, 0.7);
    gr = lift(gr, sh, 3);
    let a0 = get(theme ? "highlight" : "accent");
    if (contrast(a0, pg) < 1.5) a0 = lift(a0, pg, 3);
    const ac = liftAll(a0, [pg, sh], 4.5);
    const ea = okAll(ac, grounds, 4.5) ? ac : okAll(liftAll(ac, grounds, 4.5), grounds, 4.5) ? liftAll(ac, grounds, 4.5) : tx;
    const o0 = get("onAccent");
    const oa = !theme && !same && contrast(o0, ac) >= 4.5 ? o0 : lift(best(ac, [sh, tx]), ac, 4.5);
    let sw = mixRgb(tx, ac, 0.16);
    if (contrast(oa, sw) < 4.5) sw = mixRgb(pg, ac, 0.16);
    if (contrast(oa, sw) < 4.5) sw = ac;
    const d0 = rgbOf(style.danger);
    const custom = d0 && lower(style.danger) !== DEF.danger && lower(style.danger) !== lower(style.highlight) && lower(style.danger) !== lower(style.accent);
    const dg = liftAll(custom ? d0 : theme || same ? rgbOf(lightPg ? "#b3261e" : "#ff8a73") : get("danger"), [pg, fd], 4.5);
    return {
      pg: hexOf(pg),
      fd: hexOf(fd),
      sh: hexOf(sh),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      l2: hexOf(l2),
      gr: hexOf(gr),
      ac: hexOf(ac),
      ea: hexOf(ea),
      oa: hexOf(oa),
      sw: hexOf(sw),
      dg: hexOf(dg),
      scheme: lightPg ? "light" : "dark"
    };
  }
  var PENCIL = '<svg class="pic" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 13l.9-3.3 7.4-7.4a1.4 1.4 0 0 1 2 0l.4.4a1.4 1.4 0 0 1 0 2l-7.4 7.4L3 13z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M10 3.6l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  var FOLLOW = '<svg viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path d="M4.2 13.8l1-3.6 8-8a1.5 1.5 0 0 1 2.1 0l.5.5a1.5 1.5 0 0 1 0 2.1l-8 8-3.6 1z" fill="var(--k-sh)" stroke="var(--k-tx)" stroke-width="1.3" stroke-linejoin="round"/><path d="M1.6 16.4l2.6-2.6 1-3.6 2.6 2.6-3.6 1z" fill="var(--k-ac)"/></svg>';
  var CHEV = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var V = (s) => `.chapter[data-view="${s}"]`;
  var HATCH = "repeating-linear-gradient(-55deg,var(--k-gr) 0 1.2px,transparent 1.2px 6px)";
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--ground);border-left-color:var(--field);border-right-color:var(--sheet);border-bottom-color:var(--ink)}
.wrap{position:relative;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);grid-template-rows:auto 1fr auto;align-items:start;column-gap:clamp(40px,6cqi,96px);max-inline-size:1180px;margin:0 auto;
  border:0 solid var(--muted);border-left-color:var(--line);border-right-color:var(--line2);border-bottom-color:var(--graphite)}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none;font-size:1px;line-height:1px}
.snap,.snap *{transition:none!important}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}


.head{grid-column:1;grid-row:1;min-inline-size:0;margin-bottom:40px;border:0 solid var(--accent);border-left-color:var(--on-accent);border-right-color:var(--danger);border-bottom-color:var(--base)}
.eyebrow{margin:0 0 14px;font:500 12px/1.3 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:16ch;font:400 clamp(36px,3.4cqi,54px)/1.08 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.heading .w{display:inline-block}
.intro{margin:18px 0 0;max-inline-size:46ch;font:400 17px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.book{grid-column:1;grid-row:2;min-inline-size:0}
.fm{position:relative;margin:0;display:block}
.fm[hidden]{display:none!important}
.grp{position:relative;margin:0;padding:0;border:0;min-inline-size:0}
.grp+.grp,.sheet+.grp{margin-top:calc(32px * var(--k-d))}
.gl{position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-ln);transform-origin:left center}
.leg{float:left;inline-size:100%;margin:0;padding:12px 0 calc(16px * var(--k-d));font:500 11px/1.3 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.leg>span{display:inline-block;max-inline-size:100%}
.cells{clear:both;display:grid;grid-template-columns:var(--cols,1fr 1fr);align-items:start;gap:calc(20px * var(--k-d)) 20px}
.c{position:relative;min-inline-size:0;display:flex;flex-direction:column}
.c.wide{grid-column:1 / -1}
.fl{display:block;margin-bottom:8px;font:500 12px/1.35 ${BODY};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere;transition:color .16s ease}
.req{margin-left:3px;color:var(--k-ea)}
.cw{position:relative;min-inline-size:0}
.ctl{display:block;box-sizing:border-box;inline-size:100%;block-size:48px;margin:0;padding:0 14px;border:1px solid var(--k-l2);border-radius:var(--k-r);background-color:var(--k-fd);box-shadow:none;
  font:400 17px/1.3 ${BODY};color:var(--k-tx);caret-color:var(--k-ac);accent-color:var(--k-ac);min-inline-size:0;text-overflow:ellipsis;transition:border-color .16s ease,color .2s ease}
.ctl.big{block-size:52px;font:400 21px/1.2 ${DISPLAY}}
.root .ctl:focus{outline:none;border-color:var(--k-ac)}
.root .ctl:focus-visible{outline:2px solid var(--k-ac);outline-offset:2px;border-color:var(--k-ac)}
.ctl::placeholder{color:var(--k-mu);opacity:1}
.ctl:-webkit-autofill{-webkit-box-shadow:0 0 0 40px var(--k-fd) inset;box-shadow:0 0 0 40px var(--k-fd) inset;-webkit-text-fill-color:var(--k-tx)}
.ctl::-webkit-datetime-edit{padding:0}
.num{text-align:center;padding:0 46px;-moz-appearance:textfield;appearance:textfield}
.num::-webkit-inner-spin-button,.num::-webkit-outer-spin-button{-webkit-appearance:none;appearance:none;margin:0}
.pm{position:absolute;top:50%;display:block;-webkit-user-select:none;user-select:none;inline-size:32px;block-size:32px;margin:-16px 0 0;padding:0;border:0;border-radius:50%;background:transparent;color:var(--k-mu);
  font:400 22px/32px ${BODY};text-align:center;cursor:pointer;transition:background-color .16s ease,color .16s ease}
.pm.dn{left:10px}.pm.up{right:10px}
.pm.lim{color:var(--k-l2);cursor:default}
.sel{-webkit-appearance:none;appearance:none;padding-right:36px;cursor:pointer}
.sel.ph{color:var(--k-mu)}
.sel option{color:var(--k-tx);background-color:var(--k-fd)}
.chev{position:absolute;right:14px;top:50%;inline-size:12px;block-size:12px;margin-top:-6px;color:var(--k-mu);pointer-events:none;transition:transform .2s ${RISE_EASE}}
.c:focus-within .chev{transform:rotate(180deg)}
.ta{block-size:auto;min-block-size:calc(3lh + 24px);max-block-size:calc(8lh + 24px);padding:12px 14px;line-height:1.6;resize:none;overflow-y:auto;text-overflow:clip}
@supports (field-sizing:content){.ta{field-sizing:content}}
.ue{position:absolute;inset:0;box-sizing:border-box;border:2px solid var(--k-dg);border-radius:var(--k-r);pointer-events:none;clip-path:inset(0 100% 0 0);transition:clip-path .16s ease}
.c.bad .ue{clip-path:inset(0);transition-duration:.24s}
.c.bad .fl{color:var(--k-dg)}
.hint{margin:6px 0 0;font:400 13px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.subm{margin-top:calc(28px * var(--k-d))}
.srow{display:flex;align-items:center;flex-wrap:wrap;gap:10px 18px}
.send{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;block-size:52px;padding:0 28px;margin:0;border:0;border-radius:var(--k-r);
  background:var(--k-ac);color:var(--k-oa);font:500 15px/1.2 ${BODY};cursor:pointer;overflow:hidden;white-space:nowrap;max-inline-size:100%;transition:transform .12s ease}
.send:active{transform:scale(.98)}
.send:disabled{cursor:progress}
.sweep{position:absolute;inset:0;background:var(--k-sw);clip-path:inset(0 100% 0 0);transition:clip-path .22s ${LINE_EASE};pointer-events:none}
.bwin{position:relative;display:inline-grid;overflow:hidden;padding:2px 0;min-inline-size:0}
.lab,.lab-old{grid-area:1/1;display:block;overflow:hidden;text-overflow:ellipsis}
.bic{position:relative;display:inline-flex;flex:none;inline-size:16px;block-size:16px}
.pic{inline-size:16px;block-size:16px;transform-origin:20% 80%;transition:transform .2s ${RISE_EASE}}
@media (hover:hover){
  .chapter:not(.lite) .send:not(:disabled):hover .sweep{clip-path:inset(0)}
  .send:not(:disabled):hover .pic{transform:rotate(-12deg)}
  .pm:not(.lim):hover{background-color:var(--k-ln)}
  a.flink:hover,a.big:hover{background-size:100% 1px,100% 1px}
  a.big:hover{background-size:100% 2px,100% 2px}
}
.root a:focus-visible,.root .send:focus-visible{outline:2px solid var(--k-ac);outline-offset:2px}
.rnote{margin:0;min-inline-size:0;font:400 13px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.stx{position:relative;margin:14px 0 0;padding-left:22px;min-block-size:1.45em;font:500 15px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.stx::before,.stx::after{content:"";position:absolute;display:none;box-sizing:border-box}
.stx::before{left:0;top:calc(.725em - 8px);inline-size:16px;block-size:16px;border-radius:50%;font:700 11px/13px ${BODY};text-align:center;color:var(--k-dg)}
.stx:empty::before,.stx:empty::after{display:none!important}
${V("sending")} .ctl{color:var(--k-mu)}
.chapter:not(.still)${V("sending").slice(8)} .pic{animation:ps-wob .6s ease-in-out infinite alternate}
${V("sent")} .stx::before{display:block;background:var(--k-ac)}
${V("sent")} .stx::after{display:block;left:5px;top:calc(.725em - 4px);inline-size:7px;block-size:4px;border-left:2px solid var(--k-oa);border-bottom:2px solid var(--k-oa);transform:rotate(-45deg)}
${V("failed")} .stx{color:var(--k-dg)}
${V("failed")} .stx::before{display:block;content:"!";border:1.5px solid var(--k-dg);color:var(--k-dg)}
${V("preview")} .stx::before{display:block;content:"i";border:1.5px dashed var(--k-mu);color:var(--k-mu);font-family:${DISPLAY};font-style:italic}
@keyframes ps-wob{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}


.sheet{--lx:46px;position:relative;grid-column:2;grid-row:1 / span 2;align-self:start;display:flex;flex-direction:column;min-inline-size:0;box-sizing:border-box;
  padding:28px 28px 20px;background:var(--k-sh);border:1px solid var(--k-ln);border-radius:var(--k-r);transform:rotate(var(--k-tilt));transform-origin:50% 0;
  box-shadow:0 22px 44px -34px rgba(31,28,24,.55);-webkit-user-select:none;user-select:none}
.slab{margin:0;font:500 11px/1.4 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.sdw{position:relative;margin-top:6px;overflow:hidden;font:400 clamp(26px,2.2cqi,34px)/1.15 ${DISPLAY};color:var(--k-tx);padding-bottom:3px}
.sdv{display:block;overflow-wrap:anywhere}
.sde{display:inline-block;max-inline-size:100%;color:var(--k-mu);border-bottom:1.5px dotted var(--k-l2);overflow-wrap:anywhere}
.sde.gone{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);border:0;white-space:nowrap}
.sdw .old{position:absolute;left:0;right:0;top:0}
.shr{block-size:1px;margin:18px 0 12px;background:var(--k-ln)}
.hwin{position:relative}
.hin{position:relative;block-size:calc(var(--rows) * var(--rowh));border-bottom:1px solid var(--k-ln);cursor:pointer;touch-action:manipulation}
.chapter.dl .hin{cursor:default}
.lines{position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--rowh) / 2 - .5px),var(--k-ln) calc(var(--rowh) / 2 - .5px),var(--k-ln) calc(var(--rowh) / 2 + .5px),transparent calc(var(--rowh) / 2 + .5px),transparent var(--rowh)) calc(var(--lx) + 3px) 0 / 8px 100% no-repeat,
    repeating-linear-gradient(to bottom,var(--k-ln) 0,var(--k-ln) 1px,transparent 1px,transparent var(--rowh))}
.mline{position:absolute;left:var(--lx);top:-12px;bottom:-1px;inline-size:3px;background:var(--k-ac);transform-origin:center top;pointer-events:none}
.hl{position:absolute;left:0;inline-size:calc(var(--lx) - 7px);text-align:right;font:500 12px/1.2 ${BODY};color:var(--k-mu);white-space:nowrap;pointer-events:none}
.slot{position:absolute;left:calc(var(--lx) + 9px);right:0;top:0;block-size:var(--h,60px);pointer-events:none}
.slot.off{display:none}
.sbody{position:absolute;inset:0;transform-origin:0 0}
.hwrap{position:absolute;inset:0;overflow:hidden;border-radius:3px;background:var(--k-sh);box-shadow:inset 0 0 0 1px var(--k-gr)}
.hatch{position:absolute;inset:-12px;background:${HATCH}}
.chapter:not(.still):not(.lite)${V("sending").slice(8)} .hatch{animation:ps-scrib 1.2s linear infinite}
@keyframes ps-scrib{to{transform:translate(-4.915px,-3.441px)}}
.sinfo{position:absolute;left:10px;top:8px;right:10px;display:flex;align-items:center;gap:10px;white-space:nowrap;min-inline-size:0}
.slot.edge .sinfo{top:3px;left:24px}
.pl{display:inline-flex;align-items:center;gap:6px;min-inline-size:0;padding:1px 6px;border-radius:2px;background:var(--k-sh)}
.stime{font:400 20px/1.1 ${DISPLAY};color:var(--k-tx);flex:none}
.slot.edge .stime{font-size:17px}
.sfor{font:500 12px/1.2 ${BODY};color:var(--k-mu)}
.tally{display:block;flex:none;block-size:14px;overflow:visible}
.tally line{stroke:var(--k-gr);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0}
.many{font:400 18px/1.1 ${DISPLAY};color:var(--k-tx)}
.ssw{position:relative;display:block;overflow:hidden;min-inline-size:0;padding:1px 0}
.ssv{display:block;font:500 13px/1.3 ${BODY};color:var(--k-tx);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ssw .old{position:absolute;left:0;right:0;top:1px}
.tri{position:absolute;left:8px;inline-size:0;block-size:0;border-left:5px solid transparent;border-right:5px solid transparent}
.slot.above .tri{top:9px;border-bottom:7px solid var(--k-gr)}
.slot.below .tri{top:11px;border-top:7px solid var(--k-gr)}
.slot:not(.edge) .tri{display:none}
.ghost{position:absolute;left:calc(var(--lx) + 9px);right:0;top:0;display:none;box-sizing:border-box;border:1px dashed var(--k-l2);border-radius:3px;pointer-events:none}
.ghost.on{display:block}
.gt{position:absolute;left:8px;top:5px;font:500 11px/1.2 ${BODY};color:var(--k-mu)}
.ring{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;overflow:visible;pointer-events:none;display:none}
.ring.on{display:block}
.ring path{fill:none;stroke:var(--k-ac);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}
.pin{position:absolute;margin:0;font:italic 400 17px/1.3 ${DISPLAY};color:var(--k-ea);white-space:nowrap;pointer-events:none}
.pencil{position:absolute;left:0;top:0;inline-size:18px;block-size:18px;pointer-events:none;offset-anchor:2px 16px;offset-rotate:0deg}
.pencil svg{display:block;inline-size:18px;block-size:18px}
.snote{margin:20px 0 0;font:400 13px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.fine{grid-column:1 / -1;grid-row:3;display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:12px 32px;margin-top:48px;padding-top:16px;
  border-top:1px solid var(--k-ln);min-block-size:1px;
  border-left:0 solid var(--text);border-right:0 solid var(--subtle);border-bottom:0 solid var(--rule);outline:0 solid var(--highlight)}
.ftext{margin:0;min-inline-size:0;max-inline-size:70ch;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.flink{display:inline-flex;align-items:baseline;gap:6px;min-inline-size:0;max-inline-size:100%;padding-top:3px;margin-top:-3px;font:500 14px/1.5 ${BODY};color:var(--k-tx);text-decoration:none;
  background:linear-gradient(var(--k-tx),var(--k-tx)) 0 100%/0% 1px no-repeat,linear-gradient(var(--k-l2),var(--k-l2)) 0 100%/100% 1px no-repeat;transition:background-size .2s ${LINE_EASE}}
.flink span{overflow-wrap:anywhere}


.dlv{display:block;border-top:1px solid var(--k-ln);padding-top:24px}
.dlead{margin:0;max-inline-size:30ch;font:400 clamp(24px,2.4cqi,32px)/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.dlinks{display:grid;justify-items:start;gap:10px;margin-top:22px}
.big{display:inline-block;max-inline-size:100%;font:400 clamp(22px,2cqi,28px)/1.3 ${DISPLAY};color:var(--k-tx);text-decoration:none;overflow-wrap:anywhere;padding-bottom:2px;
  background:linear-gradient(var(--k-tx),var(--k-tx)) 0 100%/0% 2px no-repeat;transition:background-size .2s ${LINE_EASE}}
.big.mail{color:var(--k-ea);background:linear-gradient(var(--k-ac),var(--k-ac)) 0 100%/100% 2px no-repeat}
.dnote{margin:20px 0 0;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.narrow.chapter{padding-inline:16px}
.narrow .wrap{grid-template-columns:minmax(0,1fr);grid-template-rows:none}
.narrow .heading{font-size:32px}
.narrow .intro{font-size:16px}
.narrow .ctl.big{font-size:19px}
.narrow .pm{inline-size:36px;block-size:36px;margin-top:-18px;line-height:36px}
.narrow .num{padding:0 50px}
.narrow .sheet{grid-column:auto;grid-row:auto;transform:none;margin-top:calc(28px * var(--k-d));padding:20px 20px 16px;--lx:44px}
.narrow .book .sheet{margin-top:28px}
.narrow .hwin{box-sizing:border-box;block-size:calc(5 * var(--rowh) + 17px);padding-block:8px;margin-block:-8px;overflow:hidden}
.narrow .slot,.narrow .ghost{right:8px}
.narrow .hin{will-change:transform}
.narrow .srow{flex-direction:column;align-items:stretch}
.narrow .send{inline-size:100%}
.narrow .big,.narrow .dlead{font-size:22px}
.narrow .fine{flex-direction:column}


.pending .rz,.pending.rz{clip-path:inset(0 0 100% 0)}
.chapter:not(.lite) .pending .gl{transform:scaleX(0)}
.chapter:not(.lite) .pending .cw{clip-path:inset(0 100% 0 0)}
.sheet.pend{clip-path:inset(0 0 100% 0)}
`;
  var filledText = (value) => String(value ?? "").trim().length > 0;
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var SVGNS = "http://www.w3.org/2000/svg";
  var pad2 = (n) => String(n).padStart(2, "0");
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 4, 0, 14);
    const tilt = clamp(Number.isFinite(Number(motion.tilt)) ? Number(motion.tilt) : 0.6, -2, 2);
    const hhmm = (v) => {
      const m = /^\s*(\d{1,2}):(\d{2})\s*$/.exec(String(v ?? ""));
      if (!m) return null;
      const h = Number(m[1]), mi = Number(m[2]);
      return h < 24 && mi < 60 ? h * 60 + mi : null;
    };
    const slotFrom = hhmm(readAt(config, "slots.start")), slotTo = hhmm(readAt(config, "slots.end"));
    const timed = slotFrom !== null && slotTo !== null && slotTo >= slotFrom;
    const knobFirst = Math.round(clamp(Number.isFinite(Number(motion.firstHour)) ? Number(motion.firstHour) : 11, 7, 14));
    const knobLast = Math.max(knobFirst + 4, Math.round(clamp(Number.isFinite(Number(motion.lastHour)) ? Number(motion.lastHour) : 22, 15, 23)));
    const openHour = timed ? Math.floor(slotFrom / 60) : knobFirst, closeHour = timed ? Math.floor(slotTo / 60) : knobLast;
    const firstHour = timed ? Math.min(openHour, 19) : knobFirst;
    const lastHour = timed ? Math.max(firstHour + 4, closeHour) : knobLast;
    const slotMinutes = Math.round(clamp(Number.isFinite(Number(motion.slotMinutes)) ? Number(motion.slotMinutes) : 90, 30, 180) / 15) * 15;
    const askParty = motion.askParty !== false, askService = motion.askService === true, showPhone = motion.showPhone === true;
    const hostW = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = hostW < 720;
    const rowH = narrow ? 36 : 40;
    const rows = lastHour - firstHour + 1, gridH = rows * rowH, winRows = 5;
    const fineHover = typeof matchMedia === "function" && matchMedia("(pointer: fine)").matches;
    const formApi = ctx.form && typeof ctx.form.attach === "function" ? ctx.form : null;
    const realDownload = formApi?.mode === "download";
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `ps${++uid}`;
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
    const lang = String(host.closest?.("[lang]")?.getAttribute("lang") || document.documentElement.lang || "en");
    const en = /^en\b/i.test(lang) || !lang;
    let clock = null;
    try {
      clock = new Intl.DateTimeFormat(lang, { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
    } catch {
    }
    const intlTime = (m) => clock ? clock.format(new Date(Date.UTC(2024, 0, 1, Math.floor(m / 60), m % 60))) : `${pad2(Math.floor(m / 60))}:${pad2(m % 60)}`;
    const hourText = (h) => en ? `${(h + 11) % 12 + 1} ${h % 24 < 12 ? "am" : "pm"}` : intlTime(h * 60);
    const timeText = (m) => {
      const h = Math.floor(m / 60), mm = m % 60;
      return en ? `${(h + 11) % 12 + 1}:${pad2(mm)} ${h < 12 ? "am" : "pm"}` : intlTime(m);
    };
    const dayText = (v) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || ""));
      if (!m) return "";
      const date = /* @__PURE__ */ new Date(`${v}T00:00:00Z`);
      if (Number.isNaN(date.getTime()) || date.getUTCDate() !== Number(m[3])) return "";
      try {
        if (en) {
          const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).formatToParts(date).map((p) => [p.type, p.value]));
          return `${parts.weekday}, ${parts.day} ${parts.month}`;
        }
        return new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(date);
      } catch {
        return v;
      }
    };
    const minutesOf = (v) => {
      const m = /^(\d{2}):(\d{2})/.exec(String(v || ""));
      if (!m) return null;
      const t = Number(m[1]) * 60 + Number(m[2]);
      return t >= 0 && t < 1440 ? t : null;
    };
    const chapter = make("section", "chapter");
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite]]) chapter.classList.toggle(cls, on);
    chapter.dataset.palette = palette;
    chapter.dataset.view = "idle";
    const vars = { "--k-r": `${radius}px`, "--k-d": String(density), "--k-tilt": `${tilt}deg` };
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
    const book = make("div", "book");
    book.dataset.actBlock = "book";
    const fm = make("form", "fm");
    fm.setAttribute("aria-labelledby", heading.id);
    const optionKeys = Array.from({ length: 8 }, (_, k) => k).filter((k) => filled(`form.services.${k}`));
    const serviceOn = askService && optionKeys.length > 0;
    const ctrls = [];
    const cellsDrawn = [];
    const lines = [];
    const bookRisers = [];
    let ta = null;
    function cell(d) {
      const c = make("div", d.wide ? "c wide" : "c");
      c.dataset.name = d.name;
      const cid = `${id}-${d.name}`;
      const lab2 = make("label", "fl");
      lab2.htmlFor = cid;
      lab2.append(ctx.text("span", "flt", `form.labels.${d.name}`));
      if (d.req) lab2.append(hide(make("span", "req", "*")));
      let el;
      const cw = make("div", "cw");
      if (d.type === "textarea") {
        el = make("textarea", "ctl ta");
        el.rows = 3;
        ta = el;
      } else if (d.type === "select") {
        el = make("select", "ctl big sel ph");
        const option = (textValue, value) => {
          const o = make("option");
          o.label = textValue;
          o.value = value;
          return o;
        };
        el.append(option(val("form.serviceHint").trim() || "—", ""));
        for (const k of optionKeys) {
          const t = val(`form.services.${k}`).trim();
          el.append(option(t, t));
        }
      } else {
        el = make("input", d.big ? "ctl big" : "ctl");
        el.type = d.type;
      }
      el.id = cid;
      el.name = d.name;
      if (d.req) el.required = true;
      if (d.max) el.maxLength = d.max;
      if (d.auto) el.autocomplete = d.auto;
      if (d.type === "time") {
        el.min = "07:00";
        el.max = "22:30";
        el.step = "900";
      }
      if (d.type === "number") {
        el.classList.add("num");
        el.min = "1";
        el.max = "20";
        el.step = "1";
        el.inputMode = "numeric";
      }
      if (["text", "email", "textarea"].includes(d.type) && filled(`form.hints.${d.name}`)) el.placeholder = val(`form.hints.${d.name}`);
      cw.append(el);
      if (d.type === "select") cw.insertAdjacentHTML("beforeend", CHEV);
      let dn = null, up = null;
      if (d.type === "number") {
        dn = hide(make("span", "pm dn", "−"));
        up = hide(make("span", "pm up", "+"));
        for (const b of [dn, up]) cw.append(b);
      }
      cw.append(hide(make("span", "ue")));
      c.append(lab2, cw);
      if (d.hint && filled(`form.hints.${d.name}`)) {
        const h = ctx.text("p", "hint", `form.hints.${d.name}`);
        h.id = `${id}-${d.name}-h`;
        el.setAttribute("aria-describedby", h.id);
        c.append(h);
      }
      cellsDrawn.push(cw);
      bookRisers.push(lab2);
      ctrls.push({ ...d, c, el, dn, up });
      return c;
    }
    function group(path, cellsList, cols) {
      const fs = make("fieldset", "grp");
      const gl = hide(make("span", "gl"));
      lines.push(gl);
      const leg = make("legend", "leg");
      if (filled(path)) leg.append(rz(ctx.text("span", "", path)));
      if (leg.firstChild) bookRisers.push(leg.firstChild);
      const box = make("div", "cells");
      box.style.setProperty("--cols", cols);
      for (const c of cellsList) box.append(c);
      fs.append(gl, leg, box);
      return fs;
    }
    const whenCells = [cell({ name: "day", type: "date", req: true, big: true, hint: true }), cell({ name: "at", type: "time", req: true, big: true, hint: true })];
    if (askParty) whenCells.push(cell({ name: "party", type: "number", req: true, big: true, hint: true }));
    if (serviceOn) whenCells.push(cell({ name: "service", type: "select", req: false, wide: askParty }));
    const third = askParty || serviceOn;
    if (narrow) {
      whenCells[0].classList.add("wide");
      if (!third) whenCells[1].classList.add("wide");
    }
    const whenCols = narrow ? "minmax(0,1fr) minmax(0,1fr)" : third ? "minmax(0,1.2fr) minmax(0,1fr) minmax(0,.9fr)" : "minmax(0,1fr) minmax(0,1fr)";
    const grpWhen = group("form.groupWhen", whenCells, whenCols);
    const whoCells = [cell({ name: "name", type: "text", req: true, max: 100, auto: "name" }), cell({ name: "email", type: "email", req: true, max: 254, auto: "email" })];
    if (showPhone) whoCells.push(cell({ name: "phone", type: "tel", req: false, max: 40, auto: "tel" }));
    whoCells.push(cell({ name: "message", type: "textarea", req: false, max: 2e3, wide: true }));
    const grpWho = group("form.groupWho", whoCells, narrow ? "minmax(0,1fr)" : "minmax(0,1fr) minmax(0,1fr)");
    const subm = rz(make("div", "subm"));
    const srow = make("div", "srow");
    const btn = make("button", "send");
    btn.type = "submit";
    const sweep = hide(make("span", "sweep"));
    const bic = hide(make("span", "bic"));
    bic.innerHTML = PENCIL;
    const bwin = make("span", "bwin");
    const lab = make("span", "lab");
    bwin.append(lab);
    btn.append(sweep, bic, bwin);
    srow.append(btn);
    if (filled("form.requiredNote")) srow.append(ctx.text("p", "rnote", "form.requiredNote"));
    const stx = make("p", "stx");
    stx.dataset.formStatus = "";
    stx.setAttribute("role", "status");
    stx.setAttribute("aria-live", "polite");
    subm.append(srow, stx);
    fm.style.colorScheme = plan.scheme;
    book.append(fm);
    wrap.append(book);
    const sheet = hide(make("div", "sheet"));
    sheet.style.setProperty("--rows", String(rows));
    sheet.style.setProperty("--rowh", `${rowH}px`);
    if (filled("sheet.label")) sheet.append(ctx.text("p", "slab", "sheet.label"));
    const sdw = make("div", "sdw");
    const sde = ctx.text("span", "sde", "sheet.emptyDay");
    if (!filled("sheet.emptyDay")) sde.textContent = " ";
    sdw.append(sde);
    sheet.append(sdw, make("div", "shr"));
    const hwin = make("div", "hwin");
    const hin = make("div", "hin");
    const linesEl = make("span", "lines");
    const mline = make("span", "mline");
    hin.append(linesEl, mline);
    for (let i = 0; i < rows; i++) {
      const h = firstHour + i;
      const l = make("span", "hl", timed && h >= openHour && h <= closeHour ? hourText(h) : "");
      l.style.top = `${i * rowH + 5}px`;
      hin.append(l);
    }
    const ghost = make("div", "ghost");
    const gt = make("span", "gt");
    ghost.append(gt);
    const slot = make("div", "slot off");
    const sbody = make("div", "sbody");
    const hwrap = make("div", "hwrap");
    hwrap.append(make("span", "hatch"));
    const tri = make("span", "tri");
    const sinfo = make("div", "sinfo");
    sbody.append(hwrap, tri, sinfo);
    slot.append(sbody);
    const ring = document.createElementNS(SVGNS, "svg");
    ring.setAttribute("class", "ring");
    ring.setAttribute("focusable", "false");
    const p1 = document.createElementNS(SVGNS, "path"), p2 = document.createElementNS(SVGNS, "path");
    for (const p of [p1, p2]) {
      p.setAttribute("pathLength", "1");
      ring.append(p);
    }
    hin.append(ghost, slot, ring);
    hwin.append(hin);
    sheet.append(hwin);
    if (filled("sheet.note")) sheet.append(ctx.text("p", "snote", "sheet.note"));
    fm.append(grpWhen);
    if (narrow) fm.append(sheet);
    else wrap.append(sheet);
    fm.append(grpWho, subm);
    const fine = make("div", "fine");
    fine.dataset.actBlock = "small-print";
    const fineRisers = [];
    if (filled("fine.text")) {
      const t = rz(ctx.text("p", "ftext", "fine.text"));
      fine.append(t);
      fineRisers.push(t);
    }
    if (filled("fine.linkText")) {
      const href = ctx.href("fine.link");
      const a = make(href ? "a" : "span", "flink");
      if (href) a.href = href;
      a.append(ctx.text("span", "", "fine.linkText"), hide(make("span", "arr", "→")));
      const box = rz(make("div", "fbox"));
      box.append(a);
      fine.append(box);
      fineRisers.push(box);
    }
    wrap.append(fine);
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
        book.append(dlv);
        if (narrow) book.append(sheet);
      } else {
        dlv?.remove();
        if (narrow) fm.insertBefore(sheet, grpWho);
      }
      hideGhost();
      paintAll(EMPTY_SRC(), false);
      syncTpl();
    }
    const tplBox = hide(make("div", "tpl"));
    chapter.append(tplBox);
    const tplSpans = /* @__PURE__ */ new Map();
    const DYN = ["form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "download.lead", "download.email", "download.phone", "download.note", "sheet.forLabel", "sheet.pencilled"];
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
    const ctrlNamed = (name) => ctrls.find((c) => c.name === name) || null;
    const valueOf = (name) => String(ctrlNamed(name)?.el.value ?? "").trim();
    const EMPTY_SRC = () => ({ day: "", at: "", party: "", service: "" });
    const readControls = () => ({ day: valueOf("day"), at: valueOf("at"), party: askParty ? valueOf("party") : "", service: serviceOn ? valueOf("service") : "" });
    const shown = { day: null, t: null, top: 0, h: 0, kind: "", party: 0, service: "", off: 0 };
    function paintDay(day, animated) {
      const textNow = dayText(day);
      if (shown.day === textNow) return;
      const first = shown.day === null;
      shown.day = textNow;
      const old = sdw.querySelector(".sdv:not(.old)") || (sde.classList.contains("gone") ? null : sde);
      let next;
      if (textNow) {
        next = make("span", "sdv", textNow);
        sdw.append(next);
        sde.classList.add("gone");
      } else {
        sde.classList.remove("gone");
        next = sde;
      }
      if (old && old !== next && old !== sde) old.classList.add("old");
      if (animated && !first && !still && old) {
        if (old !== sde) animate(old, [{ transform: "none" }, { transform: "translateY(-110%)" }], DAY_MS, 0, { fill: "forwards", done: () => old.remove() });
        animate(next, [{ transform: "translateY(110%)" }, { transform: "none" }], DAY_MS, 0);
      } else if (old && old !== sde) old.remove();
    }
    function placeOf(t) {
      if (t < firstHour * 60) return { top: 0, h: 28, kind: "above" };
      if (t >= (lastHour + 1) * 60) return { top: gridH - 28, h: 28, kind: "below" };
      let top = (t - firstHour * 60) / 60 * rowH;
      let h = Math.max(30, slotMinutes * rowH / 60);
      if (top + h > gridH) h = Math.max(30, gridH - top);
      if (top + h > gridH) top = gridH - h;
      return { top, h, kind: "" };
    }
    function tallySvg(n) {
      const svg = document.createElementNS(SVGNS, "svg");
      svg.setAttribute("class", "tally");
      const groups = Math.ceil(n / 5), w = Math.max(1, groups * 26 - 4);
      svg.setAttribute("viewBox", `0 0 ${w} 14`);
      svg.setAttribute("width", String(w));
      svg.setAttribute("height", "14");
      for (let i = 0; i < n; i++) {
        const g = Math.floor(i / 5), k = i % 5, x = g * 26;
        const l = document.createElementNS(SVGNS, "line");
        const [x1, y1, x2, y2] = k < 4 ? [x + 2 + k * 5, 1.5, x + 2 + k * 5, 12.5] : [x - 1, 11, x + 20, 3];
        for (const [a, v] of [["x1", x1], ["y1", y1], ["x2", x2], ["y2", y2]]) l.setAttribute(a, String(v));
        l.setAttribute("pathLength", "1");
        svg.append(l);
      }
      return svg;
    }
    let forBox = null, tallyHolder = null, serviceWin = null, timeEl = null;
    function buildInfo() {
      sinfo.replaceChildren();
      timeEl = make("span", "pl stime");
      sinfo.append(timeEl);
      forBox = null;
      tallyHolder = null;
      serviceWin = null;
      if (askParty) {
        forBox = make("span", "pl");
        if (filled("sheet.forLabel")) forBox.append(ctx.text("span", "sfor", "sheet.forLabel"));
        tallyHolder = make("span", "th");
        tallyHolder.style.display = "inline-flex";
        forBox.append(tallyHolder);
      } else if (serviceOn) {
        const plate = make("span", "pl");
        plate.style.maxInlineSize = "100%";
        serviceWin = make("span", "ssw");
        plate.append(serviceWin);
      }
    }
    function paintParty(n, animated) {
      if (!tallyHolder) return;
      const a = shown.party, b = n;
      shown.party = b;
      if (b > 0 && !forBox.isConnected) sinfo.append(forBox);
      if (b <= 0) forBox.remove();
      if (a === b && tallyHolder.firstChild) return;
      const render = (k) => tallyHolder.replaceChildren(k <= 0 ? "" : k > 10 ? make("span", "many", `× ${k}`) : tallySvg(k));
      const can = animated && !still && a <= 10 && b <= 10 && a > 0 && b > 0 && tallyHolder.querySelector("svg");
      if (!can || b > a) {
        render(b);
        if (animated && !still && b <= 10 && b > Math.max(0, a)) {
          const ls2 = [...tallyHolder.querySelectorAll("line")];
          const from = a > 10 ? 0 : Math.max(0, a);
          ls2.slice(from).forEach((l, i) => animate(l, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], TALLY_MS, i * TALLY_STEP, { easing: "linear" }));
        }
        return;
      }
      const ls = [...tallyHolder.querySelectorAll("line")].slice(b).reverse();
      ls.forEach((l, i) => animate(l, [{ strokeDashoffset: 0 }, { strokeDashoffset: 1 }], TALLY_MS, i * TALLY_STEP, {
        easing: "linear",
        fill: "forwards",
        done: i === ls.length - 1 ? () => {
          if (shown.party === b) render(b);
        } : void 0
      }));
    }
    function paintService(name, animated) {
      if (!serviceWin) return;
      if (shown.service === name && serviceWin.firstChild) return;
      shown.service = name;
      const plate = serviceWin.parentNode;
      if (name && !plate.isConnected) sinfo.append(plate);
      if (!name) plate.remove();
      const old = serviceWin.querySelector(".ssv:not(.old)");
      const next = make("span", "ssv", name);
      serviceWin.append(next);
      if (old && animated && !still) {
        old.classList.add("old");
        animate(old, [{ transform: "none" }, { transform: "translateY(-120%)" }], SWAP_MS, 0, { fill: "forwards", done: () => old.remove() });
        animate(next, [{ transform: "translateY(120%)" }, { transform: "none" }], SWAP_MS, 0);
      } else old?.remove();
    }
    let offY = 0;
    function windowTo(centre, animated) {
      if (!narrow) return;
      const winH = winRows * rowH;
      const next = centre == null ? 0 : clamp(centre - winH / 2, 0, Math.max(0, gridH - winH));
      if (Math.abs(next - offY) < 0.5) return;
      const from = offY;
      offY = next;
      hin.style.transform = `translateY(${-next}px)`;
      if (animated && !still) animate(hin, [{ transform: `translateY(${-from}px)` }, { transform: `translateY(${-next}px)` }], SLIDE_MS, 0, { easing: SLIDE_EASE });
    }
    function paintSlot(src, animated) {
      const t = dlOn ? null : minutesOf(src.at);
      if (t === null) {
        if (shown.t !== null) {
          slot.classList.add("off");
          sinfo.replaceChildren();
          forBox = tallyHolder = serviceWin = timeEl = null;
          shown.party = 0;
          shown.service = "";
        }
        shown.t = null;
        windowTo(null, animated);
        return;
      }
      const pos = placeOf(t);
      const wasOff = shown.t === null;
      if (wasOff) buildInfo();
      slot.classList.remove("off");
      slot.classList.toggle("edge", Boolean(pos.kind));
      slot.classList.toggle("above", pos.kind === "above");
      slot.classList.toggle("below", pos.kind === "below");
      slot.style.setProperty("--h", `${pos.h}px`);
      const fromTop = shown.top;
      slot.style.transform = `translateY(${pos.top}px)`;
      if (animated && !still) {
        if (wasOff) animate(hwrap, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], SCRIB_MS, 0, { easing: "cubic-bezier(.4,.1,.3,1)" });
        else if (Math.abs(fromTop - pos.top) > 0.5) animate(slot, [{ transform: `translateY(${fromTop}px)` }, { transform: `translateY(${pos.top}px)` }], SLIDE_MS, 0, { easing: SLIDE_EASE });
      }
      shown.t = t;
      shown.top = pos.top;
      shown.h = pos.h;
      shown.kind = pos.kind;
      timeEl.textContent = timeText(t);
      const n = Number.parseInt(src.party, 10);
      paintParty(Number.isFinite(n) && n >= 1 && String(n) === String(src.party).trim() ? Math.min(n, 999) : 0, animated && !wasOff);
      paintService(String(src.service || ""), animated && !wasOff);
      windowTo(pos.top + pos.h / 2, animated);
    }
    function paintAll(src, animated) {
      paintDay(dlOn ? "" : src.day, animated);
      paintSlot(src, animated);
      syncTpl();
    }
    let ringOn = false, pin = null, pencil = null;
    const canFollow = typeof CSS !== "undefined" && CSS.supports?.("offset-path", 'path("M0 0L1 1")');
    function ringPaths() {
      const x0 = slot.offsetLeft - 6, x1 = slot.offsetLeft + slot.offsetWidth + 6, y0 = shown.top - 6, y1 = shown.top + shown.h + 6;
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      const d1 = `M ${x0 + 14} ${y0 + 0.5} Q ${mx} ${y0 - 2.5} ${x1 - 9} ${y0 + 1.5} Q ${x1 + 1.5} ${y0 + 1} ${x1 - 0.5} ${y0 + 10} Q ${x1 + 2.5} ${my} ${x1 + 1} ${y1 - 9} Q ${x1 + 0.5} ${y1 + 1.5} ${x1 - 10} ${y1 - 0.5} Q ${mx} ${y1 + 3} ${x0 + 9} ${y1 + 1.5} Q ${x0 - 1.5} ${y1 + 0.5} ${x0 + 0.5} ${y1 - 10} Q ${x0 - 3} ${my} ${x0 - 1.5} ${y0 + 11} Q ${x0 - 0.5} ${y0 - 1.5} ${x0 + 12} ${y0 - 0.5}`;
      const d2 = `M ${x0 + 3} ${y0 + 7} Q ${x0 + 4} ${y0 - 2.5} ${x0 + 34} ${y0 - 2}`;
      return { d1, d2, x0, x1, y0, y1 };
    }
    function drawRing(animated) {
      if (shown.t === null) return;
      ringOn = true;
      const g = ringPaths();
      p1.setAttribute("d", g.d1);
      p2.setAttribute("d", g.d2);
      ring.classList.add("on");
      pin?.remove();
      if (filled("sheet.pencilled")) {
        pin = ctx.text("p", "pin", "sheet.pencilled");
        const visibleBottom = narrow ? offY + winRows * rowH : gridH;
        const below = g.y1 + 8 + 24 <= visibleBottom;
        pin.style.right = `${hin.clientWidth - g.x1}px`;
        pin.style.top = below ? `${g.y1 + 8}px` : `${g.y0 - 8 - 23}px`;
        hin.append(pin);
      }
      syncTpl();
      if (!animated || still) return;
      animate(p1, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], RING1_MS, 0, { easing: RING_EASE });
      animate(p2, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], RING2_MS, RING1_MS, { easing: "cubic-bezier(.3,.5,.4,1)" });
      if (canFollow && !lite) {
        pencil?.remove();
        pencil = hide(make("span", "pencil"));
        pencil.innerHTML = FOLLOW;
        pencil.style.offsetPath = `path("${g.d1}")`;
        hin.append(pencil);
        const me = pencil;
        animate(me, [{ offsetDistance: "0%" }, { offsetDistance: "100%" }], RING1_MS, 0, { easing: RING_EASE, fill: "both" });
        animate(
          me,
          [{ transform: "none", clipPath: "inset(0 0 0 0)" }, { transform: "translate(12px,-12px)", clipPath: "inset(0 0 100% 0)" }],
          LIFT_MS,
          RING1_MS + RING2_MS - 40,
          { easing: "ease-in", fill: "forwards", done: () => {
            me.remove();
            if (pencil === me) pencil = null;
          } }
        );
      }
      if (pin) rise(pin, RING1_MS + RING2_MS - 20, ".7em", PIN_MS);
    }
    function eraseRing(animated) {
      if (!ringOn) return;
      ringOn = false;
      pencil?.remove();
      pencil = null;
      const p = pin;
      pin = null;
      const anims = [];
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        for (const a of anims) {
          try {
            a?.cancel();
          } catch {
          }
        }
        if (!ringOn) ring.classList.remove("on");
        p?.remove();
        syncTpl();
      };
      if (!animated || still) {
        end();
        return;
      }
      for (const path of [p2, p1]) anims.push(animate(path, [{ strokeDashoffset: 0 }, { strokeDashoffset: -1 }], ERASE_MS, 0, { easing: "ease-in", fill: "forwards", done: path === p1 ? () => scope.later(end, 0) : void 0 }));
      if (p) anims.push(animate(p, [{ clipPath: "inset(-.2em)" }, { clipPath: "inset(-.2em 100% -.2em -.2em)" }], ERASE_MS, 0, { fill: "forwards" }));
    }
    const wobble = () => animate(sbody, [{ transform: "none" }, { transform: "rotate(-1.2deg)" }, { transform: "rotate(1deg)" }, { transform: "rotate(-.6deg)" }, { transform: "none" }], WOBBLE_MS, 0, { easing: "ease-in-out", fill: "none" });
    const pick = (clientY) => {
      const r = hin.getBoundingClientRect();
      const y = clamp(clientY - r.top, 0, gridH - 1);
      const t = Math.round((firstHour * 60 + y / rowH * 60) / STEP) * STEP;
      return clamp(t, EARLIEST, LATEST);
    };
    function hideGhost() {
      ghost.classList.remove("on");
    }
    scope.listen(hin, "pointerdown", (event) => {
      if (dlOn || event.button !== void 0 && event.button !== 0) return;
      const at = ctrlNamed("at")?.el;
      if (!at || at.disabled) return;
      event.preventDefault();
      if (look) clearLook();
      const t = pick(event.clientY);
      at.value = `${pad2(Math.floor(t / 60))}:${pad2(t % 60)}`;
      at.dispatchEvent(new Event("input", { bubbles: true }));
      at.dispatchEvent(new Event("change", { bubbles: true }));
      hideGhost();
      try {
        at.focus({ preventScroll: true });
      } catch {
        at.focus();
      }
    });
    if (fineHover && !narrow && !lite && !still) {
      scope.listen(hin, "pointermove", (event) => {
        if (dlOn || event.pointerType === "touch") return;
        const t = pick(event.clientY), pos = placeOf(t);
        ghost.style.transform = `translateY(${pos.top}px)`;
        ghost.style.height = `${pos.h}px`;
        gt.textContent = timeText(t);
        ghost.classList.add("on");
      });
      scope.listen(hin, "pointerleave", hideGhost);
    }
    const partyCtl = ctrlNamed("party");
    function limits() {
      if (!partyCtl) return;
      const n = Number.parseInt(partyCtl.el.value, 10);
      partyCtl.dn.classList.toggle("lim", !Number.isFinite(n) || n <= 1);
      partyCtl.up.classList.toggle("lim", Number.isFinite(n) && n >= 20);
    }
    if (partyCtl) {
      for (const [b, dir] of [[partyCtl.dn, -1], [partyCtl.up, 1]]) {
        scope.listen(b, "pointerdown", (event) => event.preventDefault());
        scope.listen(b, "click", (event) => {
          event.preventDefault();
          const el = partyCtl.el, n = Number.parseInt(el.value, 10);
          const next = Number.isFinite(n) ? clamp(n + dir, 1, 20) : 1;
          if (String(next) === el.value) return;
          el.value = String(next);
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
          try {
            el.focus({ preventScroll: true });
          } catch {
          }
        });
      }
    }
    const autoGrow = !(typeof CSS !== "undefined" && CSS.supports?.("field-sizing", "content"));
    function grow() {
      if (!ta || !autoGrow) return;
      ta.style.height = "auto";
      const lh = parseFloat(getComputedStyle(ta).lineHeight) || 27;
      ta.style.height = `${Math.min(Math.max(ta.scrollHeight + 2, lh * 3 + 26), lh * 8 + 26)}px`;
    }
    function evaluate() {
      for (const c of ctrls) if (c.type === "select") c.el.classList.toggle("ph", !c.el.value);
      limits();
    }
    const sourceNow = () => viewOf() === "sent" ? look ? SAMPLE : record : readControls();
    const onEdit = (event) => {
      if (event.target === ta) grow();
      evaluate();
      paintAll(sourceNow(), true);
    };
    scope.listen(fm, "input", onEdit);
    scope.listen(fm, "change", onEdit);
    scope.listen(fm, "reset", () => scope.later(() => {
      if (ta && autoGrow) ta.style.height = "";
      evaluate();
      paintAll(sourceNow(), false);
    }, 0));
    let look = null, savedText = "", sampled = false, lastView = null;
    let record = EMPTY_SRC();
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
      const textNow = val(path).trim() || (key === "sending" ? "…" : val("form.submit"));
      if (animated && !still && lab.dataset.key) {
        const old = hide(make("span", "lab-old", lab.textContent));
        bwin.append(old);
        animate(old, [{ transform: "none" }, { transform: "translateY(-130%)" }], SWAP_MS, 0, { fill: "forwards", done: () => old.remove() });
        animate(lab, [{ transform: "translateY(130%)" }, { transform: "none" }], SWAP_MS, 0);
      }
      lab.textContent = textNow;
      lab.dataset.key = key;
      ctx.mark(lab, path);
    };
    function syncView(animated) {
      const v = viewOf();
      if (v === "download") setDownload(true);
      chapter.dataset.view = v;
      if (v === "sending" && lastView !== "sending" && !look) record = readControls();
      const anim = animated && lastView !== null;
      paintAll(sourceNow(), anim);
      const wantRing = v === "sent" && !dlOn;
      if (wantRing && !ringOn) drawRing(anim);
      else if (!wantRing && ringOn) eraseRing(anim);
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
    const riseStatus = () => {
      if (stx.textContent.trim()) rise(stx, 0, ".6em", STATUS_MS);
    };
    const markBad = (fields) => {
      for (const c of ctrls) c.c.classList.toggle("bad", Boolean(fields && typeof fields === "object" && fields[c.name]));
    };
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
        riseStatus();
        markBad(null);
      } else if (state === "failed") {
        markBad(detail.fields);
        wobble();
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
        stx.textContent = val("form.demoNote").trim() || DEMO_NOTE;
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
    function fillSample() {
      sampled = true;
      for (const c of ctrls) {
        if (c.type === "select") c.el.selectedIndex = c.el.options.length > 1 ? 1 : 0;
        else if (SAMPLE[c.name] !== void 0 && SAMPLE[c.name] !== "") c.el.value = SAMPLE[c.name];
      }
      grow();
      evaluate();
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
      markBad(null);
      syncView(false);
      evaluate();
      markStatus();
      syncTpl();
    }
    function applyLook(key) {
      clearLook();
      if (!key || key === "idle") return;
      snap();
      if (key === "filled") {
        fillSample();
        paintAll(readControls(), false);
      } else if (key === "download") {
        setDownload(true);
        if (!fm.hidden) {
          fm.hidden = true;
          hidByLook = true;
        }
      } else {
        if (key === "failed") fillSample();
        look = key;
        savedText = stx.textContent;
        stx.textContent = key === "sent" ? val("form.sent") : key === "failed" ? val("form.failed") : key === "preview" ? val("form.demoNote").trim() || DEMO_NOTE : "";
        syncView(false);
      }
      markStatus();
      syncTpl();
    }
    const lineIndex = (els) => {
      const tops = [...new Set(els.map((w) => Math.round(w.offsetTop)))].sort((a, b) => a - b);
      return (w) => tops.indexOf(Math.round(w.offsetTop));
    };
    function playSheet(delay = 0) {
      sheet.classList.remove("pend");
      const from = narrow ? "translateY(20px)" : `rotate(${tilt - 2}deg) translateY(20px)`, to = narrow ? "none" : `rotate(${tilt}deg)`;
      animate(sheet, [{ transform: from }, { transform: to }], SHEET_MS, delay, { easing: SLIDE_EASE });
      animate(sheet, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], 300, delay, { easing: LINE_EASE });
      if (lite) return;
      animate(linesEl, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], rows * HOUR_STEP, delay + 220, { easing: `steps(${rows}, end)` });
      animate(mline, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], MARGIN_MS, delay + 200, { easing: LINE_EASE });
    }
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
      if (!narrow) playSheet(delay + 60);
    }
    function playBook(delay = 0) {
      if (!lite) lines.forEach((u, i) => animate(u, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], LINE_MS, delay + i * 260, { easing: LINE_EASE }));
      bookRisers.forEach((el, i) => rise(el, delay + 40 + i * 40, ".7em", 300));
      if (!lite) cellsDrawn.forEach((cw, i) => animate(cw, [{ clipPath: "inset(-3px 100% -3px -3px)" }, { clipPath: "inset(-3px -3px -3px -3px)" }], CELL_MS, delay + 120 + i * CELL_STEP, { easing: LINE_EASE }));
      rise(subm, delay + 120 + cellsDrawn.length * CELL_STEP, ".6em", 320);
      if (narrow) playSheet(delay + 200);
    }
    function playFine(delay = 0) {
      fineRisers.forEach((el, i) => rise(el, delay + i * RISE_STEP));
    }
    const entries = [{ key: "head", el: head, play: playHead, extra: narrow ? null : sheet }, { key: "book", el: book, play: playBook, extra: narrow ? sheet : null }, { key: "fine", el: fine, play: playFine }];
    function playEntry(entry, instant) {
      entry.state = "done";
      memo.add(entry.key);
      entry.el.classList.remove("pending");
      entry.extra?.classList.remove("pend");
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
          entry.extra?.classList.add("pend");
        } else playEntry(entry, true);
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
        hideGhost();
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
      if (ringOn) {
        const g = ringPaths();
        p1.setAttribute("d", g.d1);
        p2.setAttribute("d", g.d2);
        if (pin) pin.style.right = `${hin.clientWidth - g.x1}px`;
      }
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
          relayout();
        }
      });
      watch.observe(chapter);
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
    syncView(false);
    snap();
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(head) - 0.25 * vh;
      else if (key === "small-print") y = docTop(fine) - 0.55 * vh;
      else {
        const top = docTop(book), h = book.offsetHeight;
        y = h <= vh * 0.92 ? top + h / 2 - 0.5 * vh : top - 0.04 * vh;
        if (!dlOn && !narrow && ["filled", "sent", "failed"].includes(key)) y = Math.max(y, docTop(subm) + subm.offsetHeight - 0.9 * vh);
        if (narrow && !dlOn && ["filled", "sent"].includes(key)) y = docTop(sheet) - 0.12 * vh;
        if (narrow && !dlOn && key === "failed") y = docTop(subm) + subm.offsetHeight - 0.85 * vh;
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
      const map = { "form.sent": "sent", "sheet.pencilled": "sent", "sheet.forLabel": "filled", "form.failed": "failed", "form.sending": "sending", "form.demoNote": "preview" };
      const lk = map[key] || (/^download\./.test(key) ? "download" : null);
      applyLook(lk);
      finishAll();
      let y;
      if (lk) y = posFor(lk === "download" ? "download" : lk === "filled" ? "filled" : "sent");
      else if (/^(form|sheet)\./.test(key)) y = posFor("book");
      else if (/^fine\./.test(key)) y = posFor("small-print");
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

  // components/pencilled-hour-slot-request/src/index.js
  var defaults = {
    "eyebrow": "Book a table",
    "heading": "Ask us for a table",
    "intro": "Choose a day, a time and how many of you. It's a request — we check the book and confirm by email, usually the same day.",
    "sheet": {
      "label": "Day sheet",
      "emptyDay": "Pick a day",
      "forLabel": "for",
      "pencilled": "pencilled in",
      "note": "Pencil, not ink — nothing is booked until we write back."
    },
    "fine": {
      "text": "Tables are held for 15 minutes. For groups over 12, please call.",
      "linkText": "See tonight's menu",
      "link": "#"
    },
    "download": {
      "lead": "To ask for a table, write or call with the day, the time and how many of you.",
      "email": "tables@brindlewick.example",
      "emailLink": "",
      "phone": "(613) 555-0172",
      "phoneLink": "",
      "note": "We reply the same day."
    },
    "form": {
      "groupWhen": "When",
      "groupWho": "You",
      "labels": {
        "day": "Day",
        "at": "Time",
        "party": "Party size",
        "service": "Service",
        "name": "Name",
        "email": "Email",
        "phone": "Phone",
        "message": "Anything we should know?"
      },
      "hints": {
        "day": "Up to four months ahead",
        "at": "We seat 11:30 am – 9:30 pm",
        "party": "Over 12? Tell us below.",
        "name": "",
        "email": "name@example.com",
        "message": "Allergies, a high chair, a birthday…"
      },
      "serviceHint": "Choose one",
      "services": {
        "0": "Cut & finish",
        "1": "Colour",
        "2": "Beard trim",
        "3": "Consultation",
        "4": "",
        "5": "",
        "6": "",
        "7": ""
      },
      "requiredNote": "* Required",
      "submit": "Request this time",
      "sending": "Sending",
      "sent": "Thank you — your request is pencilled in. We'll confirm by email, usually the same day.",
      "failed": "Sorry, that didn't go through. Please try again, or call us on (613) 555-0172.",
      "demoNote": "Preview — this form does not send."
    },
    "slots": {
      "start": "11:00",
      "end": "22:00"
    },
    "style": {
      "ground": "#efe7d6",
      "field": "#fbf7ee",
      "sheet": "#fdfaf3",
      "ink": "#1f1c18",
      "muted": "#625a4e",
      "line": "#d9cfbb",
      "line2": "#94876f",
      "graphite": "#55555c",
      "accent": "#a93f26",
      "onAccent": "#fdfaf3",
      "danger": "#a3201a",
      "base": "#f6f3ee",
      "text": "#1f1c1a",
      "subtle": "#5f5853",
      "rule": "#ddd5cc",
      "highlight": "#9a4a2a"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 4,
      "tilt": 0.6,
      "firstHour": 11,
      "lastHour": 22,
      "slotMinutes": 90,
      "askParty": true,
      "askService": false,
      "showPhone": false
    },
    "font": {
      "display": "",
      "body": ""
    }
  };
  var extras = { "textPaths": ["eyebrow", "heading", "intro", "form.groupWhen", "form.groupWho", "form.labels.day", "form.labels.at", "form.labels.party", "form.labels.service", "form.labels.name", "form.labels.email", "form.labels.phone", "form.labels.message", "form.hints.day", "form.hints.at", "form.hints.party", "form.hints.name", "form.hints.email", "form.hints.message", "form.serviceHint", "form.services.0", "form.services.1", "form.services.2", "form.services.3", "form.services.4", "form.services.5", "form.services.6", "form.services.7", "form.requiredNote", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "sheet.label", "sheet.emptyDay", "sheet.forLabel", "sheet.pencilled", "sheet.note", "fine.text", "fine.linkText", "download.lead", "download.email", "download.phone", "download.note", "slots.start", "slots.end"] };
  var { tagName, mount } = defineElement({
    tag: "vt-pencilled-hour-slot-request",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "form.groupWhen", "maxLength": 20 }, { "path": "form.groupWho", "maxLength": 20 }, { "path": "form.labels.day", "maxLength": 32, "required": true }, { "path": "form.labels.at", "maxLength": 32, "required": true }, { "path": "form.labels.party", "maxLength": 32, "required": true }, { "path": "form.labels.service", "maxLength": 32, "required": true }, { "path": "form.labels.name", "maxLength": 32, "required": true }, { "path": "form.labels.email", "maxLength": 32, "required": true }, { "path": "form.labels.phone", "maxLength": 32, "required": true }, { "path": "form.labels.message", "maxLength": 32, "required": true }, { "path": "form.hints.day", "maxLength": 60 }, { "path": "form.hints.at", "maxLength": 60 }, { "path": "form.hints.party", "maxLength": 60 }, { "path": "form.hints.name", "maxLength": 40 }, { "path": "form.hints.email", "maxLength": 40 }, { "path": "form.hints.message", "maxLength": 40 }, { "path": "form.serviceHint", "maxLength": 24 }, { "path": "form.services.0", "maxLength": 40 }, { "path": "form.services.1", "maxLength": 40 }, { "path": "form.services.2", "maxLength": 40 }, { "path": "form.services.3", "maxLength": 40 }, { "path": "form.services.4", "maxLength": 40 }, { "path": "form.services.5", "maxLength": 40 }, { "path": "form.services.6", "maxLength": 40 }, { "path": "form.services.7", "maxLength": 40 }, { "path": "form.requiredNote", "maxLength": 40 }, { "path": "form.submit", "maxLength": 24, "required": true }, { "path": "form.sending", "maxLength": 20 }, { "path": "form.sent", "maxLength": 160, "required": true }, { "path": "form.failed", "maxLength": 160, "required": true }, { "path": "form.demoNote", "maxLength": 80 }, { "path": "sheet.label", "maxLength": 20 }, { "path": "sheet.emptyDay", "maxLength": 24 }, { "path": "sheet.forLabel", "maxLength": 8 }, { "path": "sheet.pencilled", "maxLength": 20 }, { "path": "sheet.note", "maxLength": 110 }, { "path": "fine.text", "maxLength": 160 }, { "path": "fine.linkText", "maxLength": 26 }, { "path": "download.lead", "maxLength": 140 }, { "path": "download.email", "maxLength": 60 }, { "path": "download.phone", "maxLength": 24 }, { "path": "download.note", "maxLength": 100 }, { "path": "slots.start", "maxLength": 5 }, { "path": "slots.end", "maxLength": 5 }],
    links: [{ "path": "fine.link", "maxLength": 600 }, { "path": "download.emailLink", "maxLength": 600 }, { "path": "download.phoneLink", "maxLength": 600 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 14 }, { "path": "motion.tilt", "type": "range", "min": -2, "max": 2 }, { "path": "motion.firstHour", "type": "range", "min": 7, "max": 14 }, { "path": "motion.lastHour", "type": "range", "min": 15, "max": 23 }, { "path": "motion.slotMinutes", "type": "range", "min": 30, "max": 180 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
