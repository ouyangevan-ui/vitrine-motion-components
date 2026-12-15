/*! dossier-fold-credential-profiles · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var DossierFoldCredentialProfiles = (() => {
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

  // components/dossier-fold-credential-profiles/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/dossier-fold-credential-profiles/src/runtime/scope.js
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

  // components/dossier-fold-credential-profiles/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/dossier-fold-credential-profiles/src/runtime/media.js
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

  // components/dossier-fold-credential-profiles/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/dossier-fold-credential-profiles/src/runtime/form.js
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

  // components/dossier-fold-credential-profiles/src/runtime/element.js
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

  // components/dossier-fold-credential-profiles/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/dossier-fold-credential-profiles/src/effect.js
  var MAX_PEOPLE = 12;
  var SLOTS = 4;
  var GROUP_SLOTS = 3;
  var SPANS = [["head", 0.14, 0.55], ["people", 0.55, 1.87], ["foot", 1.87, 2.22]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { roster: ["people", 0.04], clip: ["people", 0.01], open: ["people", 0.1], groups: ["people", 0.04], peek: ["people", 0.05] };
  var R_TOP = [0, 0.62];
  var R_PULL = [0.5, 0.75];
  var R_HEAD = [0.05, 0.55];
  var R_DIV = [0.05, 0.4];
  var R_FOOT = [0, 0.3];
  var DUO_LAG = 0.04;
  var PULL_EASE = "cubic-bezier(.25,.6,.3,1)";
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var DEF = {
    paper: "#efe9dc",
    ink: "#1d2433",
    muted: "#565d6b",
    line: "#d8d0bf",
    line2: "#a8987a",
    card: "#fffcf5",
    folder: "#d6bb8b",
    sheet: "#f6eedc",
    chip: "#ece5d3",
    clip: "#7d8594",
    seal: "#2a4a7c",
    accent: "#2e5a4b",
    onAccent: "#ffffff",
    base: "#f6f3ec",
    text: "#1f2430",
    subtle: "#5c6270",
    rule: "#d9d3c6",
    highlight: "#3d5a80",
    surface: "#fffdf8"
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
  var turn = (rgb, deg, satDrop = 0) => {
    const [h, s, l] = hsl(rgb);
    return fromHsl([(h + deg + 360) % 360, clamp(s * (1 - satDrop), 0, 1), l]);
  };
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  function embossOn(sc) {
    const darkCard = luminance(sc) < 0.25;
    let e1 = darkCard ? lift(mixRgb(WHITE, sc, 0.5), sc, 3.2) : mixRgb(WHITE, sc, 0.85);
    let e2 = darkCard ? mixRgb(BLACK, sc, 0.7) : lift(mixRgb(BLACK, sc, 0.55), sc, 4);
    for (let i = 0; i < 8 && contrast(e1, e2) < 3.5; i++) {
      e1 = mixRgb(WHITE, e1, 0.25);
      e2 = mixRgb(BLACK, e2, 0.2);
    }
    return { e1, e2, e3: mixRgb(WHITE, sc, darkCard ? 0.16 : 0.13), e4: mixRgb(BLACK, sc, 0.06) };
  }
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, l2, cd, fd, sh, cp, cl, se, acc, oa0;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const darkBase = luminance(pg) < 0.18;
      mu = mixRgb(tx, pg, 0.42);
      ln = mixRgb(tx, pg, 0.14);
      l2 = mixRgb(tx, pg, 0.32);
      cd = darkBase ? mixRgb(WHITE, pg, 0.06) : mixRgb(WHITE, pg, 0.6);
      acc = get("highlight");
      if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
      fd = mixRgb(turn(acc, 30, 0.4), pg, darkBase ? 0.32 : 0.45);
      sh = mixRgb(fd, cd, 0.25);
      cp = mixRgb(tx, cd, 0.07);
      cl = mixRgb(tx, pg, 0.55);
      se = darkBase ? mixRgb(WHITE, acc, 0.35) : mixRgb(BLACK, acc, 0.25);
      oa0 = best(acc, [tx, pg]);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      mu = get("muted");
      ln = get("line");
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.14);
      l2 = get("line2");
      if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.34);
      cd = get("card");
      fd = get("folder");
      sh = get("sheet");
      cp = get("chip");
      cl = get("clip");
      se = get("seal");
      acc = get("accent");
      oa0 = get("onAccent");
    }
    const dark = luminance(pg) < 0.18;
    if (dist(fd, pg) < 28) fd = mixRgb(BLACK, fd, 0.14);
    if (dist(cd, pg) < 8) cd = !dark ? mixRgb(WHITE, pg, 0.6) : mixRgb(WHITE, pg, 0.08);
    if (dist(sh, cd) < 5) sh = mixRgb(fd, cd, 0.25);
    if (dist(cp, cd) < 5) cp = mixRgb(tx, cd, 0.07);
    const flatAcc = dist(acc, pg) < 28;
    mu = lift(mu, pg, 4.5);
    const oa = flatAcc ? tx : best(acc, [oa0, tx, pg]);
    const ac = flatAcc || contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
    const ct = lift(best(cd, [tx, pg]), cd, 7);
    const pk = dark ? mixRgb(BLACK, fd, 0.16) : mixRgb(tx, fd, 0.07);
    const sc = mixRgb(fd, cd, 0.35);
    const dv = mixRgb(pg, fd, 0.3);
    const sealOn = lift(se, fd, 3);
    const sk = lift(se, cd, 4.5);
    const out = {
      pg,
      tx,
      mu,
      ln,
      l2,
      cd,
      ct,
      cm: lift(mu, cd, 4.5),
      fd,
      ft: lift(best(fd, [tx, pg]), fd, 7),
      fm: lift(best(fd, [mu, tx, pg]), fd, 4.5),
      pk,
      sc,
      dv,
      dt: lift(best(dv, [tx, pg]), dv, 7),
      dm: lift(best(dv, [mu, tx, pg]), dv, 4.5),
      sh,
      st: lift(best(sh, [tx, pg]), sh, 7),
      cp,
      kt: lift(best(cp, [tx, pg]), cp, 7),
      cl,
      se: sealOn,
      sk,
      sw: mixRgb(sk, cd, 0.06),
      ...embossOn(sc),
      ac,
      ca: lift(ac, cd, 4.5),
      oa,
      ah: mixRgb(tx, ac, 0.15)
    };
    if (!flatAcc && contrast(oa, out.ah) < 4.5) out.ah = ac;
    const hex = Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
    hex.sg = `rgb(${sk.join(" ")} / .3)`;
    return { colours: hex, flatAcc, dark };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var RAW = [
    "paper",
    "ink",
    "muted",
    "line",
    "line2",
    "card",
    "folder",
    "sheet",
    "chip",
    "clip",
    "seal",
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
  var RAW_CSS = [[".chapter", 0], [".wrap", 7], [".people", 14]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
  var INK_MASK = "radial-gradient(circle at 50% 50%,#0000 0 .7px,#000 1.15px) 0 0/5px 4px,radial-gradient(circle at 50% 50%,#0000 0 .55px,#000 .95px) 2px 1px/7px 6px,linear-gradient(103deg,#000 0 34%,#000b 48%,#000 61%,#000d 82%,#000)";
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px);overflow-x:clip;
  --tw:220px;--th:34px;--wt:46px;--ws:24px;--dpt:36px;--dpx:40px;--dpb:56px;--pkh:56px;--pkb:36px;--cut:2px;--nw:120px;--nd:18px;--fb:8px}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px;--tw:150px;--th:28px;--wt:20px;--ws:8px;--dpt:16px;--dpx:16px;--dpb:36px;--pkh:36px;--pkb:16px;--cut:8px;--nw:72px;--nd:12px;--fb:4px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.wrap{max-inline-size:1200px;margin:0 auto}
.mk{position:absolute;left:0;top:0;inline-size:1px;block-size:1px;pointer-events:none}
.mk.m2{top:auto;bottom:var(--pkh)}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}

.head{position:relative}
.hl{max-inline-size:min(100%,820px)}
.eb{display:inline-flex;align-items:center;min-block-size:32px;max-inline-size:100%;margin:0 0 18px;padding:7px 16px 6px;border-radius:8px 8px 0 0;background-color:var(--k-fd);
  color:var(--k-ft);font:500 12px/1.35 ${MONO};letter-spacing:.16em;text-transform:uppercase;overflow-wrap:anywhere}
.hd{margin:0;font:400 clamp(44px,5cqi,76px)/1.02 ${DISPLAY};letter-spacing:-.012em;color:var(--k-tx);overflow-wrap:anywhere}
.in{margin:18px 0 0;max-inline-size:600px;font:400 18px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.bar{display:block;block-size:6px;margin-top:28px;border-radius:3px;background-color:var(--k-fd);transform-origin:0 50%}
.narrow .hd{font-size:clamp(34px,9.5cqi,44px);line-height:1.06}
.narrow .in{font-size:16px}

.people{position:relative;margin-top:calc(64px * var(--k-d))}
.grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);row-gap:calc(64px * var(--k-d));align-items:start}
.grid.duo{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px;row-gap:calc(40px * var(--k-d))}
.grid+.grid,.grid+.dvd{margin-top:calc(64px * var(--k-d))}
.narrow .grid{row-gap:calc(36px * var(--k-d))}
.env{position:relative;min-inline-size:0}
.duo .env{--tw:170px;--wt:22px;--ws:14px;--dpt:20px;--dpx:20px;--dpb:40px;--pkh:40px;--pkb:20px;--cut:8px;--nw:84px;--nd:12px;--fb:5px}
.ev{position:relative;padding:var(--th) 0 var(--pkb)}
.bk{position:absolute;left:0;right:0;top:var(--th);bottom:0;z-index:0;border-radius:0 var(--k-r) var(--k-r) var(--k-r);background-color:var(--k-fd);
  background-image:radial-gradient(rgb(60 40 10 / .045) .7px,#0000 1.2px),radial-gradient(rgb(60 40 10 / .03) .9px,#0000 1.5px),linear-gradient(170deg,rgb(255 255 255 / .07),#0000 40%,rgb(0 0 0 / .03));background-size:9px 7px,13px 17px,100% 100%;background-position:0 0,5px 3px,0 0;
  box-shadow:0 1px 0 rgb(0 0 0 / .05),0 22px 34px -26px rgb(40 25 5 / .5)}
.dark .bk{box-shadow:0 1px 0 rgb(0 0 0 / .3),0 22px 34px -22px rgb(0 0 0 / .7)}
.tab{position:absolute;left:0;top:0;z-index:0;inline-size:max-content;min-inline-size:var(--tw);max-inline-size:62%;block-size:calc(var(--th) + 10px);display:flex;align-items:flex-start;gap:12px;padding:9px 16px 0;
  border-radius:8px 8px 0 0;background-color:var(--k-fd);color:var(--k-ft);white-space:nowrap;pointer-events:none;transition:translate 220ms ease}
.tno{flex:none;font:500 12px/16px ${MONO};letter-spacing:.06em}
.tnm{min-inline-size:0;overflow:hidden;text-overflow:ellipsis;font:600 14px/16px ${BODY}}
.narrow .tab{padding-top:7px;gap:10px}
.narrow .tnm{font-size:13px}
.tie{position:absolute;top:var(--th);right:-22px;z-index:4;inline-size:80px;block-size:190px;overflow:visible;pointer-events:none}
.tie .ts{fill:none;stroke:var(--k-l2);stroke-width:1.5;stroke-linecap:round;stroke-dasharray:101 101;stroke-dashoffset:0}
.tie .tk{fill:var(--k-l2)}
.tie .tb{fill:var(--k-fd);stroke:var(--k-l2);stroke-width:1.5}
.tie .tc{fill:var(--k-l2)}
.tie .tbg{transform-box:fill-box;transform-origin:50% 50%;transition:rotate 320ms ${EASE}}
.narrow .tie{right:-14px;inline-size:64px;block-size:152px}
.well{position:relative;z-index:2;margin:var(--wt) var(--ws) 0;clip-path:inset(-170px -170px var(--cut) -170px)}
.doc{position:relative;padding:var(--dpt) var(--dpx) var(--dpb);border-radius:3px;background-color:var(--k-cd);color:var(--k-ct);transform-origin:50% 100%;
  box-shadow:0 1px 0 var(--k-ln),0 0 0 1px rgb(0 0 0 / .025),0 10px 24px -18px rgb(0 0 0 / .3)}
.dark .doc{box-shadow:0 1px 0 var(--k-ln),0 10px 24px -14px rgb(0 0 0 / .5)}
.pk{position:absolute;left:0;right:0;bottom:0;z-index:3;block-size:var(--pkh);border-radius:0 0 var(--k-r) var(--k-r);pointer-events:none;
  background-color:var(--k-pk);background-image:linear-gradient(rgb(0 0 0 / .07),#0000 9px);box-shadow:inset 0 1px 0 var(--k-l2);
  -webkit-mask:radial-gradient(calc(var(--nw) / 2) var(--nd) at 50% 0,#0000 calc(100% - .6px),#000 100%);mask:radial-gradient(calc(var(--nw) / 2) var(--nd) at 50% 0,#0000 calc(100% - .6px),#000 100%)}
.nt{position:absolute;left:50%;top:0;inline-size:var(--nw);block-size:calc(var(--nd) + 1px);translate:-50% 0;z-index:3;overflow:visible;pointer-events:none}
.nt path{fill:none;stroke:var(--k-l2);stroke-width:1}
.chapter.nofolder,.chapter.nofolder .env{--th:0px;--wt:0px;--ws:0px;--pkb:0px;--pkh:20px;--cut:20px}
.nofolder .ev::after{content:"";position:absolute;left:0;right:0;bottom:20px;z-index:3;block-size:1px;background-color:var(--k-l2)}

.dg{position:relative;display:grid;grid-template-columns:clamp(180px,29%,300px) minmax(0,1fr);grid-template-rows:auto auto auto auto 1fr;column-gap:clamp(28px,4.5%,48px);align-items:start;
  grid-template-areas:"pf id" "pf st" "pf fo" "pf bi" "pf me"}
.main,.side{display:contents}
.idb{grid-area:id;min-inline-size:0}
.stack{grid-area:pf}
.stamps{grid-area:st}
.fo{grid-area:fo;min-inline-size:0}
.bio{grid-area:bi;min-inline-size:0}
.meta{grid-area:me}
.nm{margin:0;font:400 clamp(32px,3cqi,48px)/1.05 ${DISPLAY};letter-spacing:-.01em;color:var(--k-ct);overflow-wrap:anywhere}
.ro{margin:8px 0 0;font:500 17px/1.4 ${BODY};color:var(--k-cm);overflow-wrap:anywhere}
.stamps{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.stp{position:relative;display:inline-block;max-inline-size:100%;padding:6px 12px 5px;color:var(--k-sk);font:600 12px/1.35 ${MONO};letter-spacing:.08em;text-transform:uppercase;
  overflow-wrap:anywhere;transform:rotate(var(--a))}
.stp>.stt{position:relative;z-index:1}
.stp>.rm{position:absolute;inset:0;border:1.5px solid var(--k-sk);border-radius:3px;background-color:var(--k-sw);-webkit-mask:${INK_MASK};mask:${INK_MASK};
  -webkit-mask-composite:source-in;mask-composite:intersect}
.stp>.hl{position:absolute;inset:-1px;border-radius:4px;box-shadow:0 0 0 3px var(--k-sg);opacity:0;pointer-events:none}
.still .stp>.hl{opacity:.45}
.fo{margin-top:20px}
.mh{margin:0 0 8px;font:500 11px/1.35 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-cm);overflow-wrap:anywhere}
.chips{position:relative;display:flex;flex-wrap:wrap;gap:6px}
.chip{position:relative;display:inline-flex;align-items:center;min-block-size:28px;max-inline-size:100%;padding:4px 12px 4px 15px;border-radius:4px;
  background-color:var(--k-cp);color:var(--k-kt);font:500 13px/1.3 ${BODY};overflow-wrap:anywhere}
.chip::before{content:"";position:absolute;left:0;top:0;bottom:0;inline-size:3px;border-radius:4px 0 0 4px;background-color:var(--k-ac)}

.bio{margin-top:22px}
.sw{display:grid;grid-template-rows:1fr;transition:grid-template-rows 240ms ${EASE}}
.sw>div,.shw>div{min-block-size:0;overflow:hidden}
.sum{margin:0;font:400 16px/1.65 ${BODY};color:var(--k-ct);overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;
  transition:clip-path 240ms ${EASE}}
.edge{display:block;block-size:4px;margin:6px 8px 0;border-radius:0 0 3px 3px;background-color:var(--k-sh)}
.shw{display:grid;grid-template-rows:0fr;perspective:900px;transition:grid-template-rows 520ms cubic-bezier(.3,.8,.2,1)}
.leaf{position:relative;padding:16px 18px;border-top:1px dashed var(--k-l2);border-radius:4px;background-color:var(--k-sh);transform-origin:50% 0;transform:rotateX(-78deg);
  box-shadow:0 -6px 12px -8px var(--k-l2);transition:transform 520ms cubic-bezier(.3,.8,.2,1),box-shadow 520ms ease}
.bt{margin:0;font:400 16px/1.65 ${BODY};color:var(--k-st);overflow-wrap:anywhere;white-space:pre-line;clip-path:inset(0 0 100% 0);transition:clip-path 520ms cubic-bezier(.3,.8,.2,1)}
.open .sw{grid-template-rows:0fr}
.open .sum{clip-path:inset(0 0 100% 0)}
.open .shw,.flat .shw{grid-template-rows:1fr}
.open .leaf,.flat .leaf{transform:none;box-shadow:0 0 0 0 var(--k-l2)}
.open .bt,.flat .bt{clip-path:inset(0 0 -4px 0)}
.flat .leaf{transition:none}
.lite .leaf{transform:none}
.rb{display:inline-flex;align-items:center;gap:8px;min-block-size:44px;margin:4px 0 0;padding:4px 0;border:0;background:none;color:var(--k-ct);font:600 15px/1.3 ${BODY};cursor:pointer;text-align:left}
.rb svg{flex:none;inline-size:18px;block-size:18px;overflow:visible}
.rb .i1{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linejoin:round}
.rb .i2{fill:var(--k-sh);stroke:currentColor;stroke-width:1.4;stroke-linejoin:round;transform-box:fill-box;transform-origin:50% 0;transform:scaleY(.3);transition:transform 300ms ${EASE}}
.open .rb .i2{transform:none}
.rb .lb{display:inline-block;white-space:nowrap;overflow:hidden;vertical-align:bottom}
.rb .lc,.open .rb .lr{max-inline-size:0;font-size:0;clip-path:inset(0 100% 0 0)}
.open .rb .lc{max-inline-size:none;font-size:inherit;clip-path:none}
.rb:hover .lb{text-decoration:underline 1px;text-decoration-color:var(--k-ct);text-underline-offset:4px}

.stack{position:relative;inline-size:100%;aspect-ratio:4/5;touch-action:manipulation}
.face,.under{position:absolute;inset:0;padding:var(--fb);border-radius:4px;background-color:var(--k-cd)}
.face{z-index:2;transform:rotate(-1.5deg);box-shadow:0 0 0 1px var(--k-ln),0 6px 14px -8px rgb(0 0 0 / .35)}
.under{z-index:0;transform:translate(18px,12px) rotate(5deg);background-color:var(--k-sh);box-shadow:0 0 0 1px var(--k-ln),0 4px 10px -7px rgb(0 0 0 / .3)}
.narrow .under{transform:translate(8px,6px) rotate(5deg)}
.duo .under{transform:translate(11px,8px) rotate(5deg)}
.face>.slot,.face>.ph0{position:absolute;inset:var(--fb);border-radius:2px;background-color:var(--k-sc)}
.face>.slot>img{object-position:50% 30%}
.skw{position:absolute;inset:var(--fb);overflow:hidden;border-radius:2px;background-color:var(--k-sh)}
.skw>img{display:block;inline-size:100%;block-size:100%;object-fit:cover;filter:grayscale(1) contrast(1.9) brightness(1.08)}
.skw>.skh{position:absolute;inset:0;background-image:repeating-linear-gradient(45deg,var(--k-tx) 0 1px,#0000 1px 4px);mix-blend-mode:multiply;opacity:.26}
.skw>.skp{position:absolute;inset:0;background-color:var(--k-sh);mix-blend-mode:screen;opacity:.38}
.dark .skw>.skh{background-image:repeating-linear-gradient(45deg,var(--k-mu) 0 1px,#0000 1px 4px);mix-blend-mode:screen}
.dark .skw>.skp{mix-blend-mode:multiply}
.clip{position:absolute;left:18px;top:-24px;z-index:5;inline-size:18px;block-size:52px;overflow:visible;transform:rotate(-4deg);transform-origin:50% 100%;pointer-events:none;transition:rotate 280ms ${EASE}}
.clip path{fill:none;stroke:var(--k-cl);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.duo .clip{left:11px;top:-17px;block-size:40px;inline-size:14px}
.narrow .clip{left:8px;top:-13px;block-size:32px;inline-size:12px}

.seal{position:absolute;inset:var(--fb);z-index:3;pointer-events:none;container-type:inline-size}
.seal>.sl{position:absolute;left:9%;top:calc(50% - 41cqi);inline-size:82%;aspect-ratio:1;transform-origin:50% 50%}
.sl>svg{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible}
.sl>.rp{visibility:hidden}
.sl::before{content:"";position:absolute;inset:.5%;border-radius:50%;box-shadow:3px 4px 9px rgb(0 0 0 / .28),-2px -2px 6px rgb(255 255 255 / .65)}
.dark .sl::before{box-shadow:2px 3px 8px rgb(0 0 0 / .6),-1px -1px 5px rgb(255 255 255 / .14)}
.sl>.lo{transform:translate(1.8px,2.1px);transition:translate 420ms cubic-bezier(.3,.8,.2,1)}
.sl>.hi{transform:translate(-1.5px,-1.5px);transition:translate 420ms cubic-bezier(.3,.8,.2,1)}
.sl .e{fill:none;stroke-width:2.4}
.sl .et{stroke-width:1.5}
.sl .rt{font:600 8.4px/1 ${MONO};letter-spacing:.5px}
.sl .ini{font:400 60px/1 ${DISPLAY};text-anchor:middle;dominant-baseline:central}
.sl>.lo .e{stroke:var(--k-e2)}
.sl>.lo .ef,.sl>.lo .rt,.sl>.lo .ini{fill:var(--k-e2)}
.sl>.hi .e{stroke:var(--k-e1)}
.sl>.hi .ef,.sl>.hi .rt,.sl>.hi .ini{fill:var(--k-e1)}
.sl>.fc .e{stroke:var(--k-e3)}
.sl>.fc .rt,.sl>.fc .ini{fill:var(--k-e3)}
.sl>.sns{position:absolute;left:1%;top:1%;inline-size:98%;aspect-ratio:1;border-radius:50%;overflow:hidden;pointer-events:none}
.sn{position:absolute;top:-30%;bottom:-30%;left:0;inline-size:22%;background:linear-gradient(90deg,#fff0,rgb(255 255 255 / .55),#fff0);rotate:24deg;transform:translateX(230%);opacity:.4;transition:translate 760ms cubic-bezier(.4,0,.3,1)}
.dark .sn{background:linear-gradient(90deg,#fff0,rgb(255 255 255 / .3),#fff0)}

@keyframes dfFaceOut{0%{translate:0 0;rotate:0deg;z-index:2}50%{translate:-38% 1%;rotate:-7deg;z-index:2}50.1%{z-index:0}100%{translate:var(--ux) var(--uy);rotate:6.5deg;z-index:0}}
@keyframes dfFaceIn{0%{translate:var(--ux) var(--uy);rotate:6.5deg;z-index:0}50%{translate:-38% 1%;rotate:-7deg;z-index:0}50.1%{z-index:2}100%{translate:0 0;rotate:0deg;z-index:2}}
@keyframes dfUnderOut{0%{translate:0 0;rotate:0deg;z-index:0}50%{translate:4% 1%;rotate:-1deg;z-index:0}50.1%{z-index:3}100%{translate:calc(var(--ux) * -1) calc(var(--uy) * -1);rotate:-5deg;z-index:3}}
@keyframes dfUnderIn{0%{translate:calc(var(--ux) * -1) calc(var(--uy) * -1);rotate:-5deg;z-index:3}50%{translate:4% 1%;rotate:-1deg;z-index:3}50.1%{z-index:0}100%{translate:0 0;rotate:0deg;z-index:0}}
.stack{--ux:18px;--uy:12px}
.duo .stack{--ux:11px;--uy:8px}
.narrow .stack{--ux:8px;--uy:6px}
.stack.pk1 .face.has{animation:dfFaceOut 440ms cubic-bezier(.3,.8,.2,1) both}
.stack.pk0 .face.has{animation:dfFaceIn 440ms cubic-bezier(.3,.8,.2,1) both}
.stack.pk1 .under{animation:dfUnderOut 440ms cubic-bezier(.3,.8,.2,1) both}
.stack.pk0 .under{animation:dfUnderIn 440ms cubic-bezier(.3,.8,.2,1) both}
.stack.pk1 .clip{rotate:-14deg}
.stack.pk1 .sl>.lo{translate:-3.6px -4.2px}
.stack.pk1 .sl>.hi{translate:3px 3px}
.stack.pk1 .sn{translate:-720% 0}
.stack.pk1 .face:not(.has){rotate:1.5deg;transition:rotate 420ms cubic-bezier(.3,.8,.2,1)}
.still .stack *,.still .tab,.still .tbg{transition:none!important;animation-duration:1ms!important}

.hv .env:hover .tab,.hv .env:focus-within .tab{translate:0 -2px}
.hv .env:hover .tbg,.hv .env:focus-within .tbg{rotate:20deg}
.meta{display:flex;flex-direction:row;flex-wrap:wrap;gap:18px 56px;margin-top:26px;min-inline-size:0}
.mb{min-inline-size:0;flex:0 1 auto}
.lg{margin:0;font:400 15px/1.45 ${BODY};color:var(--k-ct);overflow-wrap:anywhere}
.cl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}
.lk{display:inline-flex;align-items:flex-start;gap:8px;max-inline-size:100%;min-block-size:28px;padding:3px 0;font:400 15px/1.4 ${BODY};color:var(--k-ct);text-decoration:none}
.lk svg{flex:none;inline-size:14px;block-size:14px;margin-top:3px;fill:var(--k-cm)}
.lk .lt,.lk .ep{min-inline-size:0;overflow-wrap:break-word;text-decoration:underline 1px;text-decoration-color:var(--k-l2);text-underline-offset:4px}

.lk .ed,.lk .ep{display:inline-block;max-inline-size:100%;vertical-align:top}
a.lk:hover{color:var(--k-ca)}
a.lk:hover .lt,a.lk:hover .ep{text-decoration-color:var(--k-ca)}

.duo .doc{container-type:inline-size}
.duo .dg{grid-template-columns:128px minmax(0,1fr);grid-template-rows:auto auto auto 1fr auto auto;column-gap:20px;grid-template-areas:"pf id" "pf st" "pf fo" "pf ." "bi bi" "me me"}
@container (max-width: 430px){.duo .dg{grid-template-columns:104px minmax(0,1fr);column-gap:16px;grid-template-rows:none;grid-template-areas:"pf id" "st st" "fo fo" "bi bi" "me me"}.duo .idb{align-self:center}}
.narrow .dg{grid-template-columns:96px minmax(0,1fr);column-gap:14px;grid-template-rows:none;grid-template-areas:"pf id" "st st" "fo fo" "bi bi" "me me"}
.narrow .idb{align-self:center}
.duo .nm{font-size:25px;line-height:1.08}
.narrow .nm{font-size:23px;line-height:1.08}
.duo .ro,.narrow .ro{font-size:14px;margin-top:4px}
.duo .stamps,.narrow .stamps{margin-top:12px;gap:6px}
.duo .stp,.narrow .stp{font-size:10.5px;padding:4px 9px 3px;letter-spacing:.06em}
.duo .fo,.narrow .fo{margin-top:12px}
.duo .mh,.narrow .mh{margin-bottom:5px;font-size:10px}
.duo .chips,.narrow .chips{gap:5px}
.duo .chip,.narrow .chip{min-block-size:25px;padding:2px 9px 2px 12px;font-size:12.5px}
.duo .bio,.narrow .bio{margin-top:14px}
.duo .sum,.narrow .sum{font-size:15px;line-height:1.6;-webkit-line-clamp:2}
.duo .bt,.narrow .bt{font-size:15px;line-height:1.6}
.duo .rb,.narrow .rb{min-block-size:34px;font-size:14px}
.duo .meta,.narrow .meta{gap:8px 24px;margin-top:10px}
.duo .cl,.narrow .cl{flex-direction:row;flex-wrap:wrap;gap:0 16px}
.duo .lg,.duo .lk,.narrow .lg,.narrow .lk{font-size:14px}
.duo .lk,.narrow .lk{min-block-size:28px;align-items:center}
.duo .lk svg,.narrow .lk svg{margin-top:0}

.dvd{position:relative;margin:0 0 calc(30px * var(--k-d));padding-top:34px}
.lists>.dvd:first-child{margin-top:0}
.dvp{position:relative;block-size:64px;border-radius:0 var(--k-r) var(--k-r) var(--k-r);background-color:var(--k-dv);box-shadow:inset 0 -1px 0 var(--k-l2)}
.dtab{position:absolute;left:0;bottom:100%;display:inline-flex;align-items:baseline;gap:10px;max-inline-size:84%;min-block-size:34px;margin:0;padding:8px 18px 4px;
  border-radius:8px 8px 0 0;background-color:var(--k-dv);color:var(--k-dt);font:600 15px/1.3 ${BODY};transform-origin:0 100%}
.dtab .gn{min-inline-size:0;overflow-wrap:anywhere}
.dtab .gc{flex:none;font:500 12px/1 ${MONO};color:var(--k-dm)}

.foot{position:relative;display:flex;flex-direction:column;align-items:flex-start;margin-top:calc(88px * var(--k-d))}
.fn{margin:0;max-inline-size:640px;font:400 clamp(22px,2cqi,30px)/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.cta{display:inline-flex;align-items:center;gap:12px;min-block-size:52px;max-inline-size:100%;padding:10px 28px 10px 18px;margin-top:20px;border-radius:4px;background-color:var(--k-ac);
  color:var(--k-oa);font:600 15px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere;transform-origin:0 50%;transition:background-color 160ms ease,translate 80ms ease}
.cta:first-child{margin-top:0}
.cta .hole{flex:none;inline-size:8px;block-size:8px;border-radius:50%;background-color:var(--k-pg);box-shadow:inset 0 1px 1px rgb(0 0 0 / .25)}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform 200ms ease}
.flatacc .cta{border:1.5px solid var(--k-tx)}
a.cta:hover{background-color:var(--k-ah)}
a.cta:hover svg{transform:translateX(4px)}
a.cta:active{translate:0 1px}
.narrow .fn{font-size:20px}
.narrow .cta{align-self:stretch;justify-content:center}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9.2M7.6 3.2 11.4 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICONS = {
    email: '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M1 3h12v8.5H1zm1.4 1.2v.3L7 7.7l4.6-3.2v-.3zm9.2 1.7L7 9.1 2.4 5.9v4.4h9.2z"/></svg>',
    phone: '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M3.2 1.2 5.4 1l1.1 3-1.5 1.1c.7 1.5 1.9 2.7 3.4 3.4L9.5 7l3 1.1-.2 2.2c-.1.9-.8 1.6-1.7 1.6C5.7 11.9 2.1 8.3 2.1 3.4c0-.9.3-1.9 1.1-2.2z"/></svg>',
    page: '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 6.3h7.4L6.6 3.5l1-1L12.1 7l-4.5 4.5-1-1 2.8-2.8H2z"/></svg>'
  };
  var CLIP_SVG = '<svg class="clip" viewBox="0 0 16 46" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M10.5 15v21.5a2.5 2.5 0 0 1-5 0V8a4.5 4.5 0 0 1 9 0v30a6.5 6.5 0 0 1-13 0V14"/></svg>';
  var PAGE_ICON = '<svg viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path class="i1" d="M2 4.5h5l1.4 1.5H16v9.5H2z"/><path class="i2" d="M4 3h8.5l1.5 1.5V13H4z"/></svg>';
  var TIE_SVG = '<svg class="tie" viewBox="0 0 80 190" aria-hidden="true" focusable="false"><path class="ts" pathLength="100" d="M38 23A10 10 0 1 1 37.4 19.6C46 15 55 18 61 30C69 47 63 86 68 116C71 136 65 150 67 166"/><circle class="tk" cx="67" cy="168.5" r="2.4"/><g class="tbg"><circle class="tb" cx="28" cy="23" r="7"/><circle class="tc" cx="28" cy="23" r="3.2"/></g></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var trim = (value) => String(value ?? "").trim();
  var esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  var hash = (s) => {
    let h = 2166136261;
    for (const ch of String(s)) {
      h ^= ch.codePointAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };
  var f1 = (v) => v.toFixed(1);
  function breakEmail(el, make) {
    const text = el.textContent, at = text.lastIndexOf("@");
    const dotted = (part) => part.split(/(?=\.)/).filter(Boolean).map((piece) => make("span", "ep", piece));
    if (at < 1) {
      el.replaceChildren(...dotted(text));
      return;
    }
    const domain = make("span", "ed");
    domain.append(...dotted(text.slice(at + 1)));
    el.replaceChildren(...dotted(text.slice(0, at + 1)), domain);
  }
  function initialsOf(name) {
    return trim(name).split(/\s+/).filter(Boolean).slice(0, 2).map((w) => Array.from(w).find((ch) => /\p{L}|\p{N}/u.test(ch)) || "").join("");
  }
  function sealParts(name, num) {
    const h = hash(trim(name));
    const teeth = 44 + h % 4 * 4, phase = (h >>> 4) % 997 / 997 * (360 / teeth), waves = 17 + (h >>> 9) % 9, wavePhase = (h >>> 13) % 360 * Math.PI / 180;
    return { h, teeth, phase, waves, wavePhase, ring: `${trim(name).toLocaleUpperCase()} · ${num} · `, initials: initialsOf(name) };
  }
  function sealSvg(name, num, id) {
    const p = sealParts(name, num);
    let teeth = "";
    for (let i = 0; i < p.teeth * 2; i++) {
      const a = (p.phase + i * 180 / p.teeth - 90) * Math.PI / 180, r = i % 2 ? 93.5 : 99;
      teeth += (i ? "L" : "M") + f1(100 + r * Math.cos(a)) + " " + f1(100 + r * Math.sin(a));
    }
    teeth += "Z";
    const wave = (r, amp, shift) => {
      const steps = p.waves * 10;
      let d = "";
      for (let i = 0; i <= steps; i++) {
        const t = i / steps * Math.PI * 2, rr = r + amp * Math.sin(p.waves * t + p.wavePhase + shift);
        d += (i ? "L" : "M") + f1(100 + rr * Math.cos(t)) + " " + f1(100 + rr * Math.sin(t));
      }
      return d + "Z";
    };
    const reps = Math.max(1, Math.round(66 / Math.max(8, Array.from(p.ring).length)));
    const ring = esc(p.ring.repeat(reps));
    const ini = esc(p.initials);
    const fs = Array.from(p.initials).length > 1 ? 62 : 74;
    const layer = (cls, face) => `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true" focusable="false">` + (face ? `<defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--k-sc)"/><stop offset="1" stop-color="var(--k-e4)"/></linearGradient></defs>` : "") + `<path class="ef" d="${teeth}"${face ? ` fill="url(#${id}g)"` : ""}/><circle class="e" cx="100" cy="100" r="88"/><path class="e et" d="${wave(80.5, 2.4, 0)}"/><path class="e et" d="${wave(80.5, 2.4, Math.PI)}"/><circle class="e" cx="100" cy="100" r="72"/><circle class="e" cx="100" cy="100" r="52"/><text class="rt"><textPath href="#${id}r" textLength="384" lengthAdjust="spacingAndGlyphs">${ring}</textPath></text><text class="ini" x="100" y="101" font-size="${fs}">${ini}</text></svg>`;
    const ringPath = `<svg class="rp" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><path id="${id}r" d="M100 38.5a61.5 61.5 0 1 1 0 123a61.5 61.5 0 1 1 0-123"/></svg>`;
    return `<span class="seal" aria-hidden="true"><span class="sl">${ringPath}${layer("lo")}${layer("hi")}${layer("fc", true)}<span class="sns"><i class="sn"></i></span></span></span>`;
  }
  var uid = 0;
  var hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
  function groupIndex(value, names) {
    const s = trim(value);
    if (!s) return -1;
    const i = /^[1-3]$/.test(s) ? Number(s) - 1 : names.findIndex((n) => n && n.toLowerCase() === s.toLowerCase());
    return i >= 0 && names[i] ? i : -1;
  }
  function chipParts(raw) {
    const out = [], parts = raw.split(",");
    let shown = 0, tail = "";
    parts.forEach((part, i) => {
      const sep = i < parts.length - 1 ? "," : "";
      const word = part.trim();
      if (shown >= 5 || !word) {
        tail += part + sep;
        return;
      }
      const at = part.indexOf(word);
      if (tail || at > 0) out.push({ sr: tail + part.slice(0, at) });
      out.push({ chip: word });
      shown++;
      tail = part.slice(at + word.length) + sep;
    });
    if (tail) out.push({ sr: tail });
    return out;
  }
  function stampParts(raw) {
    const out = [], parts = String(raw).split("·");
    let tail = "";
    parts.forEach((part, i) => {
      const sep = i < parts.length - 1 ? "·" : "";
      const word = part.trim();
      if (!word) {
        tail += part + sep;
        return;
      }
      const at = part.indexOf(word);
      if (tail || at > 0) out.push({ sr: tail + part.slice(0, at) });
      out.push({ stamp: word });
      tail = part.slice(at + word.length) + sep;
    });
    if (tail) out.push({ sr: tail });
    return out;
  }
  var up = (node) => node?.parentElement || node?.parentNode?.host || null;
  var kf = (rows) => rows.map(([offset, style, easing]) => ({ offset, ...style, ...easing ? { easing } : {} }));
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 10, 0, 20);
    const groupsWanted = motion.groups === true;
    const oneCol = String(motion.columns) === "1";
    const folderOn = motion.folder !== false;
    const width0 = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = width0 < 720;
    const wrapWidth = (w) => Math.min(1200, w - 2 * clamp(w * 0.06, 16, 96));
    const id = `df${++uid}`;
    const lang = (host.closest?.("[lang]")?.getAttribute("lang") || document.documentElement.lang || "en").trim() || "en";
    const safeIntl = (fn2, fallback) => {
      try {
        return fn2();
      } catch {
        return fallback;
      }
    };
    const numFmt = safeIntl(() => new Intl.NumberFormat(lang, { minimumIntegerDigits: 2, useGrouping: false }), new Intl.NumberFormat("en", { minimumIntegerDigits: 2 }));
    const countFmt = safeIntl(() => new Intl.NumberFormat(lang), new Intl.NumberFormat("en"));
    const plural = safeIntl(() => new Intl.PluralRules(lang), new Intl.PluralRules("en"));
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
    const marker = () => hidden(make("i", "mk"));
    const { colours, flatAcc, dark } = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const touch = typeof window.matchMedia === "function" && !window.matchMedia("(hover: hover)").matches;
    const hoverable = !narrow && !touch;
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable && !still], ["flatacc", flatAcc], ["dark", dark], ["nofolder", !folderOn]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(colours)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const names = Array.from({ length: GROUP_SLOTS }, (_, n) => trim(config.groups?.[n]?.name));
    const list = (Array.isArray(config.people) ? config.people : []).slice(0, MAX_PEOPLE).map((p) => p && typeof p === "object" ? p : {});
    const people = list.map((p, k) => ({ k, p, gi: groupIndex(p.group, names) })).filter((x) => filled(x.p.name));
    const members = (g) => people.filter((x) => x.gi === g);
    const groupsAvail = names.map((n, g) => n && members(g).length ? g : -1).filter((g) => g >= 0);
    const duoWanted = !narrow && !oneCol && people.length > 3;
    const duoFor = (w) => duoWanted && wrapWidth(w) >= 900;
    let duo = duoFor(width0);
    const marked = /* @__PURE__ */ new Set();
    const shared = (tag, cls, path) => {
      if (!marked.has(path)) {
        marked.add(path);
        return ctx.text(tag, cls, path);
      }
      const el = make(tag, cls);
      const text = String(config[path] ?? "");
      const copy2 = hidden(make("span", "", text));
      copy2.dataset.fieldCopy = path;
      el.append(srOnly(text), copy2);
      return el;
    };
    const countText = (n) => {
      const path = plural.select(n) === "one" ? "countOne" : "countMany";
      const tpl = trim(config[path]), num = countFmt.format(n);
      return { path, text: !tpl ? num : tpl.includes("{n}") ? tpl.split("{n}").join(num) : `${num} ${tpl}` };
    };
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const headMk = marker();
    const hl = make("div", "hl");
    let eb = null;
    if (filled(config.eyebrow)) {
      eb = ctx.text("p", "eb", "eyebrow");
      hl.append(eb);
    }
    const hd = ctx.text("h2", "hd", "heading");
    hd.id = `${id}-h`;
    hl.append(hd);
    if (filled(config.intro)) hl.append(ctx.text("p", "in", "intro"));
    const bar = hidden(make("i", "bar"));
    head.append(headMk, hl, bar);
    wrap.append(head);
    const peopleBox = make("div", "people");
    peopleBox.dataset.actBlock = "people";
    const listBox = make("div", "lists");
    peopleBox.append(listBox);
    wrap.append(peopleBox);
    const envs = people.map((x, i) => buildEnv(x, i));
    const byK = new Map(envs.map((c) => [c.k, c]));
    const dividers = /* @__PURE__ */ new Map(), lists = /* @__PURE__ */ new Map(), gStash = /* @__PURE__ */ new Map();
    const nameEls = names.map((n, g) => n ? ctx.text("span", "gn", `groups.${g}.name`) : null);
    const makeDivider = (key, count, labelEl) => {
      const dvd = make("div", "dvd");
      const mk = marker();
      const dvp = make("div", "dvp");
      const tab = make("p", "dtab");
      tab.id = `${id}-g${key}`;
      if (labelEl) tab.append(labelEl);
      const ct = countText(count);
      const gc = hidden(make("span", "gc", ct.text));
      gc.dataset.fieldCopy = ct.path;
      tab.append(gc, srOnly(ct.text));
      dvp.append(tab);
      dvd.append(mk, dvp);
      return { el: dvd, mk, plate: dvp, tab };
    };
    for (const g of groupsAvail) {
      dividers.set(g, makeDivider(g, members(g).length, null));
      const ul = make("ul", "grid");
      ul.setAttribute("aria-labelledby", `${id}-g${g}`);
      lists.set(g, ul);
    }
    names.forEach((n, g) => {
      if (n) {
        const box = hidden(make("span", "stash"));
        gStash.set(g, box);
        peopleBox.append(box);
      }
    });
    const loose = people.filter((x) => x.gi < 0);
    const othersEl = filled(config.othersLabel) ? ctx.text("span", "gn", "othersLabel") : null;
    const othersStash = othersEl ? hidden(make("span", "stash")) : null;
    if (othersStash) peopleBox.append(othersStash);
    const othersDiv = othersEl && loose.length ? makeDivider("x", loose.length, null) : null;
    for (const path of ["countOne", "countMany"]) if (filled(config[path])) peopleBox.append(stash(path));
    const flatList = make("ul", "grid");
    flatList.setAttribute("aria-labelledby", `${id}-h`);
    const looseList = make("ul", "grid");
    if (othersDiv) looseList.setAttribute("aria-labelledby", `${id}-gx`);
    let isGrouped = false;
    function arrange(grouped) {
      isGrouped = Boolean(grouped) && groupsAvail.length > 0;
      chapter.classList.toggle("grouped", isGrouped);
      const parts = [];
      for (const ul of [flatList, looseList, ...lists.values()]) ul.classList.toggle("duo", duo);
      if (!isGrouped) {
        flatList.replaceChildren(...envs.map((c) => c.el));
        parts.push(flatList);
      } else {
        for (const g of groupsAvail) {
          const ul = lists.get(g);
          ul.replaceChildren(...members(g).map((x) => byK.get(x.k).el));
          parts.push(dividers.get(g).el, ul);
        }
        looseList.replaceChildren(...loose.map((x) => byK.get(x.k).el));
        if (loose.length) {
          if (othersDiv) parts.push(othersDiv.el);
          parts.push(looseList);
        }
      }
      listBox.replaceChildren(...parts);
      nameEls.forEach((el, g) => {
        if (!el) return;
        if (isGrouped && dividers.has(g)) {
          el.removeAttribute("aria-hidden");
          dividers.get(g).tab.prepend(el);
        } else gStash.get(g).append(el);
      });
      if (othersEl) {
        if (isGrouped && othersDiv) othersDiv.tab.prepend(othersEl);
        else othersStash.append(othersEl);
      }
      lanes();
    }
    function lanes() {
      for (const c of envs) {
        c.lag = 0;
        c.first = false;
      }
      const firstUl = listBox.querySelector(".grid");
      if (firstUl) [...firstUl.children].slice(0, duo ? 2 : 1).forEach((li) => {
        const c = byK.get(Number(li.dataset.k));
        if (c) c.first = true;
      });
      if (!duo) return;
      for (const ul of listBox.querySelectorAll(".grid")) [...ul.children].forEach((li, i) => {
        const c = byK.get(Number(li.dataset.k));
        if (c && i % 2) c.lag = DUO_LAG;
      });
    }
    const foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    const footMk = marker();
    foot.append(footMk);
    let fn = null, cta = null;
    if (filled(config.footnote)) {
      fn = ctx.text("p", "fn", "footnote");
      foot.append(fn);
    }
    if (filled(config.cta?.text)) {
      const href = ctx.href("cta.link");
      cta = make(href ? "a" : "span", "cta");
      if (href) cta.href = href;
      cta.append(hidden(make("i", "hole")), ctx.text("span", "", "cta.text"));
      cta.insertAdjacentHTML("beforeend", ARROW);
      foot.append(cta);
    }
    wrap.append(foot);
    function buildEnv(x, index) {
      const { k, p } = x;
      const base = `people.${k}`;
      const name = trim(p.name);
      const num = numFmt.format(index + 1);
      const el = make("li", "env");
      el.dataset.k = String(k);
      const mk = marker(), mk2 = marker();
      mk2.classList.add("m2");
      const ev = make("div", "ev");
      const parts = { k, x, el, mk, mk2, ev, name, lag: 0 };
      if (folderOn) {
        const bk = hidden(make("i", "bk"));
        const tab = hidden(make("span", "tab"));
        const tnm = make("span", "tnm", name);
        tnm.dataset.fieldCopy = `${base}.name`;
        tab.append(make("span", "tno", num), tnm);
        ev.append(bk, tab);
        ev.insertAdjacentHTML("beforeend", TIE_SVG);
        parts.tab = tab;
        parts.tie = ev.querySelector(".tie .ts");
      }
      const well = make("div", "well");
      const doc = make("article", "doc");
      doc.setAttribute("aria-labelledby", `${id}-n${k}`);
      const dg = make("div", "dg");
      const main = make("div", "main"), side = make("div", "side");
      const idb = make("div", "idb");
      const nm = ctx.text("h3", "nm", `${base}.name`);
      nm.id = `${id}-n${k}`;
      idb.append(nm);
      if (filled(p.role)) idb.append(ctx.text("p", "ro", `${base}.role`));
      main.append(idb);
      const stamps = [];
      if (filled(p.credentials)) {
        const box = make("div", "stamps");
        box.dataset.field = `${base}.credentials`;
        let i = 0;
        for (const part of stampParts(String(p.credentials))) {
          if (part.sr !== void 0) {
            box.append(srOnly(part.sr));
            continue;
          }
          const stp = make("span", "stp");
          const angle = i % 2 ? 1.4 : -1.2;
          stp.style.setProperty("--a", `${angle}deg`);
          const rim = hidden(make("i", "rm")), halo = hidden(make("i", "hl"));
          stp.append(rim, halo, make("span", "stt", part.stamp));
          box.append(stp);
          stamps.push({ el: stp, rim, halo, angle });
          i++;
        }
        main.append(box);
      }
      const chips = [];
      if (filled(p.focus)) {
        const fo = make("div", "fo");
        if (filled(config.focusLabel)) fo.append(shared("p", "mh", "focusLabel"));
        const box = make("div", "chips");
        box.dataset.field = `${base}.focus`;
        for (const part of chipParts(String(p.focus))) {
          if (part.sr !== void 0) box.append(srOnly(part.sr));
          else {
            const chip = make("span", "chip", part.chip);
            box.append(chip);
            chips.push(chip);
          }
        }
        fo.append(box);
        main.append(fo);
      }
      let bio = null, sw = null, sum = null, shw = null, bt = null, btn = null, lr = null, lc = null;
      if (filled(p.bio)) {
        bio = make("div", "bio");
        shw = make("div", "shw");
        shw.id = `${id}-b${k}`;
        const shi = make("div");
        const leaf = make("div", "leaf");
        bt = ctx.text("p", "bt", `${base}.bio`);
        leaf.append(bt);
        shi.append(leaf);
        shw.append(shi);
        if (still) bio.classList.add("flat");
        else {
          sw = make("div", "sw");
          const swi = make("div");
          sum = hidden(make("p", "sum", String(p.bio)));
          sum.dataset.fieldCopy = `${base}.bio`;
          swi.append(sum, hidden(make("i", "edge")));
          sw.append(swi);
          btn = make("button", "rb");
          btn.type = "button";
          btn.setAttribute("aria-expanded", "false");
          btn.setAttribute("aria-controls", shw.id);
          btn.insertAdjacentHTML("afterbegin", PAGE_ICON);
          lr = make("span", "lb lr", String(config.readLabel ?? ""));
          lc = make("span", "lb lc", String(config.closeLabel ?? ""));
          lr.id = `${id}-r${k}`;
          lc.id = `${id}-c${k}`;
          btn.append(lr, lc);
          bio.append(sw);
        }
        bio.append(shw);
        if (btn) bio.append(btn);
        main.append(bio);
      }
      main.append(stash(`${base}.group`));
      const stack = make("div", "stack");
      const face = make("div", "face");
      let under = null, photo = null, seal = null;
      const entry = k < SLOTS && p.media && typeof p.media === "object" ? p.media : null;
      if (entry) {
        const box = ctx.slot(`${base}.media`, { className: "ph" });
        const img = box.querySelector("img, video");
        if (hasImg(entry)) {
          photo = img;
          face.classList.add("has");
          if (img && img.localName === "img" && !filled(entry.alt)) img.alt = name;
          under = hidden(make("div", "under"));
          const skw = make("span", "skw");
          if (img && img.localName === "img" && img.getAttribute("src")) {
            const ski = make("img");
            ski.alt = "";
            ski.decoding = "async";
            ski.draggable = false;
            ski.src = img.getAttribute("src");
            ski.style.objectPosition = img.style.objectPosition;
            skw.append(ski);
          }
          skw.append(make("i", "skh"), make("i", "skp"));
          under.append(skw);
        } else {
          box.classList.add("empty");
          if (img && img.localName === "img") img.alt = "";
        }
        face.append(box);
      } else face.append(hidden(make("span", "ph0")));
      if (!photo) {
        face.insertAdjacentHTML("beforeend", sealSvg(name, num, `${id}-s${k}`));
        seal = face.querySelector(".seal");
      }
      if (under) stack.append(under);
      stack.append(face);
      stack.insertAdjacentHTML("beforeend", CLIP_SVG);
      side.append(stack);
      const blocks = [];
      if (filled(p.languages)) {
        const mb = make("div", "mb");
        if (filled(config.languagesLabel)) mb.append(shared("p", "mh", "languagesLabel"));
        mb.append(ctx.text("p", "lg", `${base}.languages`));
        blocks.push(mb);
      }
      const contacts = [];
      if (filled(p.email)) {
        const e = trim(p.email);
        contacts.push(["email", `${base}.email`, /^[^\s@<>()"]+@[^\s@<>()"]+\.[^\s@<>()"]+$/.test(e) ? `mailto:${e}` : ""]);
      }
      if (filled(p.phone)) {
        const digits = trim(p.phone).replace(/[^\d+]/g, "");
        contacts.push(["phone", `${base}.phone`, digits.replace(/\D/g, "").length >= 3 ? `tel:${digits}` : ""]);
      }
      if (filled(p.page?.text)) contacts.push(["page", `${base}.page.text`, ctx.href(`${base}.page.link`) || ""]);
      if (contacts.length) {
        const mb = make("div", "mb");
        if (filled(config.contactLabel)) mb.append(shared("p", "mh", "contactLabel"));
        const ul = make("ul", "cl");
        for (const [kind, path, href] of contacts) {
          const li = make("li");
          const lk = make(href ? "a" : "span", "lk");
          if (href) lk.href = href;
          lk.insertAdjacentHTML("afterbegin", ICONS[kind]);
          const lt = ctx.text("span", "lt", path);
          if (kind === "email") breakEmail(lt, make);
          lk.append(lt);
          li.append(lk);
          ul.append(li);
        }
        mb.append(ul);
        blocks.push(mb);
      }
      if (blocks.length) {
        const meta = make("div", "meta");
        meta.append(...blocks);
        side.append(meta);
      }
      dg.append(main, side);
      doc.append(dg);
      well.append(doc);
      ev.append(well);
      if (folderOn) {
        const pk = hidden(make("i", "pk"));
        pk.insertAdjacentHTML("beforeend", '<svg class="nt" viewBox="0 0 120 19" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 .5A60 18 0 0 0 120 .5" vector-effect="non-scaling-stroke"/></svg>');
        ev.append(pk);
      }
      el.append(mk, mk2, ev);
      Object.assign(parts, { well, doc, stack, face, under, photo, seal, clip: stack.querySelector(".clip"), stamps, chips, fh: main.querySelector(".fo>.mh"), bio, sw, sum, shw, bt, btn, lr, lc, nmId: nm.id, open: false });
      if (seal) {
        parts.sl = seal.querySelector(".sl");
        parts.lo = seal.querySelector(".lo");
        parts.hi = seal.querySelector(".hi");
        parts.sn = seal.querySelector(".sn");
      }
      if (btn) scope.listen(btn, "click", () => setOpen(parts, !parts.open));
      if (hoverable) {
        scope.listen(stack, "pointerenter", () => peek(parts, true));
        scope.listen(stack, "pointerleave", () => {
          if (!el.matches(":focus-within")) peek(parts, false);
        });
      } else scope.listen(stack, "click", () => peek(parts, !parts.peeked));
      scope.listen(el, "focusin", (event) => {
        if (event.target.matches?.(":focus-visible")) peek(parts, true);
      });
      scope.listen(el, "focusout", () => scope.later(() => {
        if (!el.matches(":focus-within") && !(hoverable && stack.matches(":hover"))) peek(parts, false);
      }, 0));
      return parts;
    }
    function peek(c, on) {
      if (Boolean(c.peeked) === on) return;
      c.peeked = on;
      c.stack.classList.toggle("pk1", on);
      c.stack.classList.toggle("pk0", !on);
      c.pkOff?.();
      c.pkOff = on ? null : scope.later(() => {
        if (!c.peeked) c.stack.classList.remove("pk0");
      }, 520);
    }
    const snapDo = (el, fn2) => {
      el.style.setProperty("transition", "none");
      for (const n of el.querySelectorAll(".sw,.sum,.shw,.leaf,.bt,.i2")) n.style.transition = "none";
      fn2();
      void el.offsetHeight;
      for (const n of el.querySelectorAll(".sw,.sum,.shw,.leaf,.bt,.i2")) n.style.transition = "";
      el.style.removeProperty("transition");
    };
    const labelBy = (c) => `${(c.open ? c.lc : c.lr).id} ${c.nmId}`;
    function setOpen(c, on, instant = false) {
      if (!c.btn) return;
      if (c.open === on && !instant) return;
      c.open = on;
      const apply = () => {
        c.el.classList.toggle("open", on);
        c.btn.setAttribute("aria-expanded", String(on));
        c.btn.setAttribute("aria-labelledby", labelBy(c));
      };
      if (instant || still) {
        snapDo(c.el, apply);
        return;
      }
      apply();
      const lab = on ? c.lc : c.lr;
      if (typeof lab.animate === "function") scope.animation(lab.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], { duration: 200, easing: EASE }));
      if (!on) scope.later(() => {
        if (c.open || !c.btn.isConnected) return;
        const r = c.btn.getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) c.btn.scrollIntoView({ block: "nearest" });
      }, 540);
    }
    const lineH = () => 16 * 1.65;
    function longNow(c) {
      if (!c.bt) return false;
      if (c.sum && c.sum.isConnected) return c.sum.scrollHeight > c.sum.clientHeight + 2;
      return c.bt.getBoundingClientRect().height > 3 * lineH() + 2;
    }
    let longSet = "";
    function classify() {
      for (const c of envs) {
        if (!c.btn || longNow(c)) continue;
        c.sw.remove();
        c.btn.remove();
        c.sw = c.sum = c.btn = c.lr = c.lc = null;
        c.bio.classList.add("flat");
      }
      const withBtn = envs.filter((c) => c.btn);
      withBtn.forEach((c, i) => {
        for (const [el, path] of [[c.lr, "readLabel"], [c.lc, "closeLabel"]]) {
          if (i === 0) {
            el.dataset.field = path;
            el.removeAttribute("aria-hidden");
          } else {
            el.dataset.fieldCopy = path;
            el.setAttribute("aria-hidden", "true");
          }
        }
        c.btn.setAttribute("aria-labelledby", labelBy(c));
      });
      if (!withBtn.length) {
        for (const path of ["readLabel", "closeLabel"]) if (filled(config[path])) peopleBox.append(stash(path));
      }
      for (const path of ["focusLabel", "languagesLabel", "contactLabel"]) if (filled(config[path]) && !marked.has(path)) peopleBox.append(stash(path));
      longSet = envs.map((c) => c.bt ? c.btn ? "L" : "S" : "-").join("");
    }
    arrange(groupsWanted);
    classify();
    const tracks = [];
    const track = (mk, range, layers) => {
      tracks.push({ mk, base: [...range], range: [...range], layers, anims: [], q: -1, pos: 0 });
    };
    const rangeText = (v) => `cover ${(v * 100).toFixed(2)}%`;
    function fitRanges() {
      const box = mode === "js" ? scroller : firstBox();
      const V = (box ? box.clientHeight : window.innerHeight) || 1;
      const max = box ? box.scrollHeight - box.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      const st = box ? box.scrollTop : window.scrollY, top0 = box ? box.getBoundingClientRect().top : 0;
      for (const t of tracks) {
        const pos = t.mk.getBoundingClientRect().top - top0 + st;
        const atMax = (V - (pos - Math.max(0, max))) / (V + 1);
        let [a, b] = t.base;
        if (atMax < b) {
          b = Math.max(0.02, atMax - 0.01);
          a = Math.max(0, Math.min(a, b - 0.08));
        }
        if (a === t.range[0] && b === t.range[1]) continue;
        t.range = [a, b];
        t.q = -1;
        if (mode === "native") for (const anim of t.anims) {
          anim.rangeStart = rangeText(a);
          anim.rangeEnd = rangeText(b);
        }
      }
    }
    function envLayers(c) {
      const T = [], P = [], n = narrow;
      if (folderOn && !n) T.push([c.ev, kf([[0, { transform: "translateY(36px)" }, "cubic-bezier(.3,.55,.4,1)"], [1, { transform: "translateY(0px)" }]])]);
      if (c.tab) T.push([c.tab, kf([[0, { transform: "translateY(6px)" }], [0.2, { transform: "translateY(0px)" }], [1, { transform: "translateY(0px)" }]])]);
      if (c.tie && !n) T.push([c.tie, kf([[0, { strokeDashoffset: 101 }], [0.2, { strokeDashoffset: 0 }], [1, { strokeDashoffset: 0 }]])]);
      const pull = (n ? 26 : 34) * (c.first ? 0.42 : 1), tilt = (n ? -0.8 : -1.2) * (c.first ? 0.5 : 1);
      P.push([c.doc, kf([[0, { transform: `translateY(${pull}%) rotate(${tilt}deg)` }, PULL_EASE], [1, { transform: "translateY(0%) rotate(0deg)" }]])]);
      if (!n) P.push([c.stack, kf([[0, { transform: "translateY(14px)" }], [1, { transform: "translateY(0px)" }]])]);
      if (c.photo) {
        const dx = n ? -30 : -36, r0 = n ? -6 : -7;
        T.push([c.face, kf([[0, { transform: `translateX(${dx}%) rotate(${r0}deg)` }], [0.48, { transform: `translateX(${dx}%) rotate(${r0}deg)` }, "cubic-bezier(.3,.7,.25,1)"], [0.8, { transform: "translateX(0%) rotate(-1.5deg)" }], [1, { transform: "translateX(0%) rotate(-1.5deg)" }]])]);
      } else if (c.sl) {
        T.push([c.sl, kf([[0, { transform: "scale(1.035)" }], [0.58, { transform: "scale(1.035)" }, "cubic-bezier(.6,0,.9,.6)"], [0.64, { transform: "scale(.972)" }, "cubic-bezier(.2,.8,.3,1)"], [0.72, { transform: "scale(1)" }], [1, { transform: "scale(1)" }]])]);
        for (const [el, x, y] of [[c.lo, 1.8, 2.1], [c.hi, -1.5, -1.5]]) {
          const faint = `translate(${(x * 0.3).toFixed(2)}px, ${(y * 0.3).toFixed(2)}px)`, full = `translate(${x}px, ${y}px)`;
          T.push([el, kf([[0, { opacity: 0.6, transform: faint }], [0.58, { opacity: 0.6, transform: faint }, "cubic-bezier(.2,.8,.3,1)"], [0.7, { opacity: 1, transform: full }], [1, { opacity: 1, transform: full }]])]);
        }
        T.push([c.face, kf([[0, { transform: "translateY(0px) rotate(-1.5deg)" }], [0.61, { transform: "translateY(0px) rotate(-1.5deg)" }], [0.645, { transform: "translateY(2.5px) rotate(-1.5deg)" }], [0.72, { transform: "translateY(0px) rotate(-1.5deg)" }], [1, { transform: "translateY(0px) rotate(-1.5deg)" }]])]);
        T.push([c.sn, kf([[0, { transform: "translateX(-160%)", opacity: 1 }], [0.66, { transform: "translateX(-160%)", opacity: 1 }, "cubic-bezier(.4,0,.4,1)"], [0.9, { transform: "translateX(300%)", opacity: 0.85 }, "ease-out"], [0.98, { transform: "translateX(230%)", opacity: 0.4 }], [1, { transform: "translateX(230%)", opacity: 0.4 }]])]);
      }
      T.push([c.clip, kf([[0, { transform: "translateY(-4px) rotate(-24deg)" }], [0.78, { transform: "translateY(-4px) rotate(-24deg)" }, "cubic-bezier(.5,0,.8,.5)"], [0.83, { transform: "translateY(0px) rotate(3deg)" }], [0.86, { transform: "translateY(0px) rotate(-4deg)" }], [1, { transform: "translateY(0px) rotate(-4deg)" }]])]);
      const S = c.stamps.length, step = S > 1 ? Math.min(0.05, 0.12 / (S - 1)) : 0, dur = 0.06;
      c.stamps.forEach((st, i) => {
        const a = st.angle, t0 = Math.min(0.82 + step * i, 1 - dur), hit = t0 + 0.7 * dur, end = t0 + dur;
        const lifted = n ? `translateY(-4px) scale(1.1) rotate(${a}deg)` : `translateY(-9px) scale(1.12) rotate(${a + 4}deg)`;
        T.push([st.el, kf([[0, { transform: lifted }], [t0, { transform: lifted }, "cubic-bezier(.5,0,.9,.4)"], [hit, { transform: `translateY(0px) scale(.965) rotate(${a}deg)` }], [end, { transform: `translateY(0px) scale(1) rotate(${a}deg)` }], [1, { transform: `translateY(0px) scale(1) rotate(${a}deg)` }]])]);
        T.push([st.rim, kf([[0, { opacity: 0 }], [t0 + 0.6 * dur, { opacity: 0 }], [t0 + 0.75 * dur, { opacity: 1 }], [1, { opacity: 1 }]])]);
        T.push([st.halo, kf([[0, { opacity: 0 }], [hit - 4e-3, { opacity: 0 }], [Math.min(1, hit + 8e-3), { opacity: 1 }], [Math.min(1, end + 0.03), { opacity: 0 }], ...end + 0.03 < 1 ? [[1, { opacity: 0 }]] : []])]);
      });
      if (c.fh) T.push([c.fh, kf([[0, { clipPath: "inset(0 100% 0 0)" }], [0.86, { clipPath: "inset(0 100% 0 0)" }, EASE], [0.9, { clipPath: "inset(0 0% 0 0)" }], [1, { clipPath: "inset(0 0% 0 0)" }]])]);
      c.chips.forEach((chip, i) => {
        const t0 = Math.min(0.88 + 0.02 * i, 0.94);
        T.push([chip, kf([[0, { clipPath: "inset(0 100% 0 0)" }], [t0, { clipPath: "inset(0 100% 0 0)" }, EASE], [t0 + 0.06, { clipPath: "inset(0 0% 0 0)" }], [1, { clipPath: "inset(0 0% 0 0)" }]])]);
      });
      return { top: T, pull: P };
    }
    function buildTracks() {
      tracks.length = 0;
      const headLayers = [[bar, kf([[0, { transform: "scaleX(0)" }], [0.15, { transform: "scaleX(0)" }, "cubic-bezier(.5,0,.2,1)"], [1, { transform: "scaleX(1)" }]])]];
      if (eb) headLayers.push([eb, kf([[0, { transform: "translateX(-24px)", clipPath: "inset(0 100% 0 0)" }, EASE], [0.7, { transform: "translateX(0px)", clipPath: "inset(0 0% 0 0)" }], [1, { transform: "translateX(0px)", clipPath: "inset(0 0% 0 0)" }]])]);
      track(headMk, R_HEAD, headLayers);
      for (const c of envs) if (c.el.isConnected) {
        const L = envLayers(c);
        track(c.mk, [R_TOP[0] + c.lag, (c.first ? 0.5 : R_TOP[1]) + c.lag], L.top);
        track(c.mk2, [R_PULL[0] + c.lag, R_PULL[1] + c.lag], L.pull);
      }
      const divs = isGrouped ? [...groupsAvail.map((g) => dividers.get(g)), ...othersDiv && loose.length ? [othersDiv] : []] : [];
      for (const d of divs) track(d.mk, R_DIV, [
        [d.plate, kf([[0, { transform: "translateY(24px)" }, EASE], [1, { transform: "translateY(0px)" }]])],
        [d.tab, kf([[0, { transform: "rotate(-3deg)" }, EASE], [1, { transform: "rotate(0deg)" }]])]
      ]);
      const footLayers = [];
      if (fn) footLayers.push([fn, kf([[0, { transform: "translateY(10px)" }, EASE], [0.8, { transform: "translateY(0px)" }], [1, { transform: "translateY(0px)" }]])]);
      if (cta) footLayers.push([cta, kf([[0, { transform: "translateY(16px) rotate(-2deg)" }], [0.15, { transform: "translateY(16px) rotate(-2deg)" }, "cubic-bezier(.3,.7,.3,1.15)"], [1, { transform: "translateY(0px) rotate(0deg)" }]])]);
      if (footLayers.length) track(footMk, R_FOOT, footLayers);
    }
    const forcedJs = document.documentElement.dataset.ownNoSda === "1";
    function firstBox() {
      for (let at = up(host); at && at !== document.documentElement && at !== document.body; at = up(at)) {
        const s = getComputedStyle(at);
        if (!/^(visible|clip)$/.test(s.overflowY) || !/^(visible|clip)$/.test(s.overflowX)) return at;
      }
      return null;
    }
    function nativeOk() {
      if (forcedJs || typeof ViewTimeline !== "function") return false;
      const box = firstBox();
      if (!box) return true;
      return /^(auto|scroll|overlay)$/.test(getComputedStyle(box).overflowY) && box.scrollHeight > box.clientHeight + 1;
    }
    let mode = "none", frozen = false, frozenAt = 0;
    const frozenBase = /* @__PURE__ */ new Map();
    const anims = [];
    function freezeDone(y) {
      if (still || lite || mode === "none") return;
      for (const a of anims) a.cancel();
      anims.length = 0;
      frozen = true;
      frozenAt = y;
      frozenBase.clear();
    }
    function unfreeze() {
      if (!frozen) return;
      frozen = false;
      startScroll();
    }
    for (const type of ["wheel", "touchmove"]) scope.listen(window, type, unfreeze, { passive: true, capture: true });
    function stopAll() {
      for (const a of anims) a.cancel();
      anims.length = 0;
    }
    function startScroll() {
      stopAll();
      frozen = false;
      if (still || lite || typeof host.animate !== "function") {
        mode = "none";
        return;
      }
      buildTracks();
      mode = nativeOk() ? "native" : "js";
      if (mode === "native") {
        try {
          fitRanges();
          for (const t of tracks) {
            const tl = new ViewTimeline({ subject: t.mk, axis: "block" });
            t.anims = t.layers.map(([el, frames]) => {
              const a = el.animate(frames, { timeline: tl, rangeStart: rangeText(t.range[0]), rangeEnd: rangeText(t.range[1]), fill: "both" });
              anims.push(a);
              scope.animation(a);
              return a;
            });
          }
          return;
        } catch {
          stopAll();
          mode = "js";
        }
      }
      scroller = realScroller();
      fitRanges();
      for (const t of tracks) {
        t.q = -1;
        t.anims = t.layers.map(([el, frames]) => {
          const a = el.animate(frames, { duration: 1e3, fill: "both" });
          a.pause();
          anims.push(a);
          scope.animation(a);
          return a;
        });
      }
      measure();
      update();
    }
    let scroller = null;
    const viewH = () => scroller ? scroller.clientHeight : window.innerHeight;
    const scrollTop = () => scroller ? scroller.scrollTop : window.scrollY;
    function realScroller() {
      for (let at = up(host); at && at !== document.documentElement && at !== document.body; at = up(at)) {
        const s = getComputedStyle(at);
        if (/^(auto|scroll|overlay)$/.test(s.overflowY) && at.scrollHeight > at.clientHeight + 1) return at;
      }
      return null;
    }
    let vh = 0;
    function measure() {
      if (mode !== "js") return;
      scroller = realScroller();
      const top0 = scroller ? scroller.getBoundingClientRect().top : 0, st = scrollTop();
      vh = viewH() || 1;
      for (const t of tracks) t.pos = t.mk.getBoundingClientRect().top - top0 + st;
    }
    function update() {
      if (mode !== "js" || frozen) return;
      const st = scrollTop();
      for (const t of tracks) {
        const cover = (vh - (t.pos - st)) / (vh + 1);
        const q = clamp((cover - t.range[0]) / (t.range[1] - t.range[0]), 0, 1);
        if (Math.abs(q - t.q) < 5e-4) continue;
        t.q = q;
        for (const a of t.anims) a.currentTime = q * 1e3;
      }
    }
    let queued = false;
    const onScroll = (event) => {
      const target = event.target;
      if (frozen) {
        const box = target && target.nodeType === 1 && target !== document.documentElement && target !== document.body ? target : null;
        if (box && !frozenBase.has(box)) {
          frozenBase.set(box, box.scrollTop);
          return;
        }
        const st = box ? box.scrollTop : window.scrollY, base = box ? frozenBase.get(box) : frozenAt;
        if (Math.abs(st - base) > 0.5 * (box ? box.clientHeight : window.innerHeight)) unfreeze();
        return;
      }
      if (mode !== "js") return;
      if (target && target !== document && target !== scroller && target.nodeType === 1) {
        let inside = false;
        for (let at = up(host); at; at = up(at)) if (at === target) {
          inside = true;
          break;
        }
        if (!inside) return;
        if (target !== document.documentElement && target !== document.body) {
          scroller = target;
          queued = false;
          measureFrom(target);
        }
      }
      if (queued) return;
      queued = true;
      scope.frame(() => {
        queued = false;
        update();
      });
    };
    function measureFrom(box) {
      const top0 = box.getBoundingClientRect().top, st = box.scrollTop;
      vh = box.clientHeight || 1;
      for (const t of tracks) t.pos = t.mk.getBoundingClientRect().top - top0 + st;
    }
    scope.listen(window, "scroll", onScroll, { passive: true, capture: true });
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    let lastW = -1;
    const relayout = () => {
      if (mode === "none" || frozen) return;
      if (mode === "js") measure();
      fitRanges();
      update();
    };
    scope.listen(window, "beforeprint", () => {
      if (mode !== "none") {
        stopAll();
        mode = "none";
      }
    });
    scope.listen(window, "afterprint", () => {
      if (mode === "none" && !still && !lite) startScroll();
    });
    const onResize = () => {
      const w = widthNow();
      if (w < 720 !== narrow || duoFor(w) !== duo) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      if (!still) {
        const now = envs.map((c) => c.bt ? longNow(c) ? "L" : "S" : "-").join("");
        if (now !== longSet) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
      }
      relayout();
    };
    scope.listen(window, "resize", onResize);
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          onResize();
        } else relayout();
      });
      watch.observe(chapter);
      scope.observe(watch);
      const pageWatch = new ResizeObserver(() => relayout());
      pageWatch.observe(document.documentElement);
      const box = firstBox();
      if (box?.firstElementChild) pageWatch.observe(box.firstElementChild);
      scope.observe(pageWatch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    lastW = chapter.clientWidth;
    startScroll();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
    const centre = (el) => docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2;
    const yAtPull = (c, q) => {
      const r = [R_PULL[0] + c.lag, R_PULL[1] + c.lag], cover = r[0] + q * (r[1] - r[0]);
      return docTop(c.mk2) - window.innerHeight * (1 - cover);
    };
    const firstEnv = () => {
      const el = listBox.querySelector(".env");
      return el ? byK.get(Number(el.dataset.k)) : null;
    };
    function resetState(grouped = groupsWanted) {
      for (const c of envs) {
        if (c.open) setOpen(c, false, true);
        peek(c, false);
        c.stack.classList.remove("pk0");
      }
      if (isGrouped !== (Boolean(grouped) && groupsAvail.length > 0)) {
        arrange(grouped);
        startScroll();
      }
    }
    const firstLong = () => envs.find((c) => c.btn && c.el.isConnected);
    function posFor(key) {
      const vhw = window.innerHeight;
      let y;
      const c0 = firstEnv();
      if (key === "head") y = docTop(head) - 0.18 * vhw;
      else if (key === "foot") y = docTop(foot) - 0.5 * vhw;
      else if (key === "clip" && c0) y = yAtPull(c0, 0.5);
      else if (key === "open") {
        const c = firstLong() || c0;
        y = docTop(peopleBox) - 0.08 * vhw;
        if (c?.bio) y = Math.max(y, docTop(c.bio) - 0.3 * vhw);
      } else y = docTop(peopleBox) - 0.08 * vhw;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, chapterEnd());
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      resetState(key === "groups" ? true : groupsWanted);
      if (key === "open") {
        const c = firstLong();
        if (c) setOpen(c, true, true);
      }
      if (key === "peek") {
        const c = firstEnv();
        if (c) peek(c, true);
      }
      let y = posFor(key);
      if (key === "clip") unfreeze();
      else {
        freezeDone(y);
        y = posFor(key);
        if (frozen) frozenAt = y;
      }
      return y;
    }
    const scrollToY = (y) => {
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        freezeDone(window.scrollY);
      }
    };
    const into = (el) => scrollToY(Math.min(maxScroll(), Math.max(0, centre(el))));
    const intoEnv = (c, el) => {
      let y = centre(el);
      if (docTop(el) + el.offsetHeight - y > window.innerHeight * 0.92) y = docTop(el) - 0.2 * window.innerHeight;
      scrollToY(Math.min(maxScroll(), Math.max(0, y)));
    };
    let peekOff = null;
    const reveal = (path) => {
      const key = String(path || "");
      let m;
      if ((m = /^people\.(\d+)(?:\.(.+))?$/.exec(key)) && byK.get(Number(m[1]))?.el.isConnected) {
        const c = byK.get(Number(m[1]));
        if (m[2] === "bio") {
          if (c.btn) setOpen(c, true, true);
          intoEnv(c, c.bio || c.doc);
          return;
        }
        const target = m[2] === "media" ? c.stack : c.el.querySelector(`[data-field="${CSS.escape(key)}"]`) || c.doc;
        intoEnv(c, target.getBoundingClientRect().height ? target : c.doc);
        if (m[2] === "media") {
          peekOff?.();
          peek(c, true);
          peekOff = scope.later(() => peek(c, false), 1200);
        }
      } else if (key === "closeLabel" || key === "readLabel") {
        const c = firstLong();
        if (!c) {
          scrollToY(locate("people"));
          return;
        }
        setOpen(c, key === "closeLabel", true);
        intoEnv(c, c.btn);
      } else if ((m = /^groups\.(\d+)/.exec(key)) || key === "othersLabel" || key === "countOne" || key === "countMany") {
        const d = m ? dividers.get(Number(m[1])) : othersDiv;
        if (isGrouped && d?.el.isConnected) into(d.el);
        else scrollToY(locate("people"));
      } else if (/^(footnote|cta\.)/.test(key)) into(foot);
      else {
        const el = root.querySelector(`[data-field="${CSS.escape(key)}"]`);
        if (el && head.contains(el)) into(head);
        else if (el && el.getBoundingClientRect().height > 0) {
          const c = byK.get(Number(el.closest(".env")?.dataset.k));
          if (c) intoEnv(c, el);
          else into(el);
        } else scrollToY(locate("people"));
      }
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/dossier-fold-credential-profiles/src/index.js
  var defaults = {
    "eyebrow": "Our lawyers",
    "heading": "The people you'll work with",
    "intro": "Every matter is led by a named lawyer. Read their background, the areas they focus on and the languages they work in.",
    "groups": [
      {
        "name": "Partners"
      },
      {
        "name": "Associates"
      },
      {
        "name": "Paralegals & staff"
      }
    ],
    "focusLabel": "Practice areas",
    "languagesLabel": "Languages",
    "contactLabel": "Contact",
    "readLabel": "Read more",
    "closeLabel": "Show less",
    "othersLabel": "Others",
    "countOne": "{n} person",
    "countMany": "{n} people",
    "people": [
      {
        "name": "Margaret Osei-Lindgren",
        "role": "Managing Partner",
        "credentials": "JD, Columbia Law School · Admitted in New York, 2004",
        "focus": "Employment law, Workplace investigations, Severance negotiation, Executive contracts",
        "languages": "English, Swedish",
        "bio": "Margaret has advised employers and senior employees for twenty years, mostly on the moments nobody plans for: a dismissal, a complaint, a contract that suddenly matters. She is known for settling disputes early and in writing. Before founding the firm she spent eight years at a large Manhattan practice. Outside work she chairs the board of a local literacy charity.",
        "email": "m.osei@wrenfieldpell.example",
        "phone": "(555) 014-2200",
        "page": {
          "text": "Profile page",
          "link": "#"
        },
        "group": "1",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Daniel Ferreira",
        "role": "Partner",
        "credentials": "JD, Georgetown Law · Admitted in New York and New Jersey, 2008",
        "focus": "Immigration, Employer visas, Green cards, Naturalization",
        "languages": "English, Portuguese, Spanish",
        "bio": "Daniel leads the firm's immigration practice and has guided several hundred families and employers through the visa process. He explains each step in plain language and in three languages. He teaches a clinic on immigration law one evening a week.",
        "email": "d.ferreira@wrenfieldpell.example",
        "phone": "(555) 014-2214",
        "page": {
          "text": "Profile page",
          "link": "#"
        },
        "group": "1",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Aiko Brennan",
        "role": "Associate",
        "credentials": "JD, Fordham Law · Admitted in New York, 2017",
        "focus": "Family law, Mediation, Prenuptial agreements",
        "languages": "English, Japanese",
        "bio": "Aiko works on separation, custody and prenuptial agreements, and is a trained mediator. She tries to keep families out of court when she can, and prepares thoroughly when she can't. Clients often mention how calm she is.",
        "email": "a.brennan@wrenfieldpell.example",
        "phone": "(555) 014-2231",
        "page": {
          "text": "Profile page",
          "link": "#"
        },
        "group": "2",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Tobias Klein",
        "role": "Senior Paralegal",
        "credentials": "BA, Hunter College · Certified Paralegal, 2015",
        "focus": "Case preparation, Client intake, Court filings",
        "languages": "English, German",
        "bio": "Tobias is usually the first person new clients speak to. He gathers documents, keeps deadlines and makes sure nothing is filed late. If you have a question about where your matter stands, he is the quickest way to an answer.",
        "email": "t.klein@wrenfieldpell.example",
        "phone": "(555) 014-2240",
        "page": {
          "text": "Profile page",
          "link": "#"
        },
        "group": "3",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      }
    ],
    "footnote": "Not sure who to speak to? Tell us a little about your situation and we'll point you to the right person.",
    "cta": {
      "text": "Book a consultation",
      "link": "#"
    },
    "style": {
      "paper": "#efe9dc",
      "ink": "#1d2433",
      "muted": "#565d6b",
      "line": "#d8d0bf",
      "line2": "#a8987a",
      "card": "#fffcf5",
      "folder": "#d6bb8b",
      "sheet": "#f6eedc",
      "chip": "#ece5d3",
      "clip": "#7d8594",
      "seal": "#2a4a7c",
      "accent": "#2e5a4b",
      "onAccent": "#ffffff",
      "base": "#f6f3ec",
      "text": "#1f2430",
      "subtle": "#5c6270",
      "rule": "#d9d3c6",
      "highlight": "#3d5a80",
      "surface": "#fffdf8"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 10,
      "groups": false,
      "columns": "auto",
      "folder": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-dossier-fold-credential-profiles",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 220 }, { "path": "groups.0.name", "maxLength": 20 }, { "path": "groups.1.name", "maxLength": 20 }, { "path": "groups.2.name", "maxLength": 20 }, { "path": "focusLabel", "maxLength": 20 }, { "path": "languagesLabel", "maxLength": 20 }, { "path": "contactLabel", "maxLength": 20 }, { "path": "readLabel", "maxLength": 24, "required": true }, { "path": "closeLabel", "maxLength": 24, "required": true }, { "path": "othersLabel", "maxLength": 24 }, { "path": "countOne", "maxLength": 20 }, { "path": "countMany", "maxLength": 20 }, { "path": "people.0.name", "maxLength": 40 }, { "path": "people.0.role", "maxLength": 40 }, { "path": "people.0.credentials", "maxLength": 100 }, { "path": "people.0.focus", "maxLength": 120 }, { "path": "people.0.languages", "maxLength": 60 }, { "path": "people.0.bio", "maxLength": 700 }, { "path": "people.0.email", "maxLength": 60 }, { "path": "people.0.phone", "maxLength": 24 }, { "path": "people.0.page.text", "maxLength": 24 }, { "path": "people.0.group", "maxLength": 24 }, { "path": "people.1.name", "maxLength": 40 }, { "path": "people.1.role", "maxLength": 40 }, { "path": "people.1.credentials", "maxLength": 100 }, { "path": "people.1.focus", "maxLength": 120 }, { "path": "people.1.languages", "maxLength": 60 }, { "path": "people.1.bio", "maxLength": 700 }, { "path": "people.1.email", "maxLength": 60 }, { "path": "people.1.phone", "maxLength": 24 }, { "path": "people.1.page.text", "maxLength": 24 }, { "path": "people.1.group", "maxLength": 24 }, { "path": "people.2.name", "maxLength": 40 }, { "path": "people.2.role", "maxLength": 40 }, { "path": "people.2.credentials", "maxLength": 100 }, { "path": "people.2.focus", "maxLength": 120 }, { "path": "people.2.languages", "maxLength": 60 }, { "path": "people.2.bio", "maxLength": 700 }, { "path": "people.2.email", "maxLength": 60 }, { "path": "people.2.phone", "maxLength": 24 }, { "path": "people.2.page.text", "maxLength": 24 }, { "path": "people.2.group", "maxLength": 24 }, { "path": "people.3.name", "maxLength": 40 }, { "path": "people.3.role", "maxLength": 40 }, { "path": "people.3.credentials", "maxLength": 100 }, { "path": "people.3.focus", "maxLength": 120 }, { "path": "people.3.languages", "maxLength": 60 }, { "path": "people.3.bio", "maxLength": 700 }, { "path": "people.3.email", "maxLength": 60 }, { "path": "people.3.phone", "maxLength": 24 }, { "path": "people.3.page.text", "maxLength": 24 }, { "path": "people.3.group", "maxLength": 24 }, { "path": "footnote", "maxLength": 160 }, { "path": "cta.text", "maxLength": 26 }],
    links: [{ "path": "people.0.page.link", "maxLength": 300 }, { "path": "people.1.page.link", "maxLength": 300 }, { "path": "people.2.page.link", "maxLength": 300 }, { "path": "people.3.page.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }],
    slots: [{ "path": "people.0.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "people.1.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "people.2.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "people.3.media", "width": 800, "height": 1e3, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 20 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
