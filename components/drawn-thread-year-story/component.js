/*! drawn-thread-year-story · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var DrawnThreadYearStory = (() => {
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

  // components/drawn-thread-year-story/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/drawn-thread-year-story/src/runtime/scope.js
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

  // components/drawn-thread-year-story/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/drawn-thread-year-story/src/runtime/media.js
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

  // components/drawn-thread-year-story/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/drawn-thread-year-story/src/runtime/form.js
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

  // components/drawn-thread-year-story/src/runtime/element.js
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

  // components/drawn-thread-year-story/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/drawn-thread-year-story/src/art.js
  var S = (col, w = 2.4) => `fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  var F = (fill, col, w = 2.4) => `fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"`;
  function kiln(c) {
    const cup = (x, y, tilt = 0) => `<g transform="rotate(${tilt} ${x + 9} ${y})"><path d="M${x} ${y - 20}h18l-2.5 20h-13z" ${F(c.pg, c.tx, 2)}/><path d="M${x + 17} ${y - 15}c6 0 6 8 -1 9" ${S(c.tx, 2)}/></g>`;
    const heat = (x) => `<path d="M${x} 110c-7 -9 7 -16 0 -25c-7 -9 7 -16 0 -25" ${S(c.ac, 2.6)}/>`;
    return `<path d="M20 252H380" ${S(c.l2, 2)}/>
  <rect x="88" y="244" width="12" height="9" fill="${c.tx}"/><rect x="180" y="244" width="12" height="9" fill="${c.tx}"/>
  <rect x="80" y="128" width="120" height="118" rx="12" ${F(c.pg, c.tx)}/>
  <path d="M82 166H198M82 206H198" ${S(c.l2, 2)}/>
  <ellipse cx="140" cy="128" rx="58" ry="11" fill="${c.tx}"/>
  <g transform="rotate(-70 82 128)"><ellipse cx="140" cy="124" rx="60" ry="9" ${F(c.mu, c.tx)}/></g>
  ${heat(126)}${heat(146)}${heat(166)}
  <path d="M244 140V252M366 140V252" ${S(c.tx)}/>
  <rect x="236" y="168" width="138" height="6" rx="2" ${F(c.mu, c.tx, 2)}/>
  <rect x="236" y="222" width="138" height="6" rx="2" ${F(c.mu, c.tx, 2)}/>
  ${cup(254, 168)}${cup(282, 168)}${cup(310, 168)}${cup(338, 168)}
  ${cup(258, 222)}${cup(288, 222)}${cup(318, 222, 22)}${cup(346, 222)}`;
  }
  function tray(c) {
    const cup = (x, y) => `<rect x="${x - 30}" y="${y}" width="60" height="6" rx="3" ${F(c.pg, c.tx, 2)}/>
    <path d="M${x - 22} ${y - 34}h44l-5 34h-34z" ${F(c.pg, c.tx, 2)}/>
    <path d="M${x - 21} ${y - 26}H${x + 21}" ${S(c.ac, 3.2)}/>
    <path d="M${x + 20} ${y - 26}c12 0 12 16 -2 18" ${S(c.tx, 2)}/>`;
    const stack = (x, n) => Array.from({ length: n }, (_, i) => cup(x, 216 - i * 40)).join("");
    return `<path d="M20 240H380" ${S(c.l2, 2)}/>
  <rect x="56" y="222" width="260" height="14" rx="7" ${F(c.mu, c.tx)}/>
  ${stack(110, 3)}${stack(186, 2)}${stack(262, 3)}
  <g transform="rotate(9 330 214)"><rect x="304" y="186" width="54" height="44" rx="2" ${F(c.pg, c.tx, 2)}/>
  <path d="M312 198H350M312 208H344M312 218H338" ${S(c.l2, 2)}/></g>`;
  }
  function shop(c) {
    const stripes = Array.from({ length: 10 }, (_, i) => `<rect x="${50 + i * 30}" y="94" width="30" height="26" fill="${i % 2 ? c.pg : c.ac}"/>`).join("");
    const scallops = Array.from({ length: 10 }, (_, i) => `<path d="M${50 + i * 30} 120a15 10 0 0 0 30 0z" fill="${i % 2 ? c.pg : c.ac}" stroke="${c.tx}" stroke-width="2"/>`).join("");
    const plate = (x) => `<circle cx="${x}" cy="188" r="15" ${F(c.pg, c.tx, 2)}/><circle cx="${x}" cy="188" r="8" ${S(c.l2, 2)}/>`;
    return `<rect x="50" y="56" width="300" height="196" ${F(c.pg, c.tx)}/>
  <rect x="50" y="56" width="300" height="30" fill="${c.tx}"/>
  ${stripes}<rect x="50" y="94" width="300" height="26" ${S(c.tx, 2)}/>${scallops}
  <rect x="74" y="146" width="62" height="106" ${F(c.mu, c.tx)}/><circle cx="126" cy="202" r="4" fill="${c.ac}"/>
  <rect x="160" y="146" width="168" height="76" ${F(c.sf, c.tx)}/>
  ${plate(186)}${plate(222)}${plate(258)}${plate(294)}
  <path d="M166 206H322" ${S(c.tx, 2)}/>
  <path d="M20 252H380" ${S(c.tx, 2.4)}/>
  <path d="M34 286Q200 258 368 284" fill="none" stroke="${c.l2}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="7 7"/>`;
  }
  function table(c) {
    const stools = [128, 188, 248, 308].map((x) => `<circle cx="${x}" cy="84" r="14" ${F(c.mu, c.tx, 2)}/><circle cx="${x}" cy="216" r="14" ${F(c.mu, c.tx, 2)}/>`).join("");
    const bowl = (x, y) => `<circle cx="${x}" cy="${y}" r="13" ${F(c.pg, c.tx, 2)}/><circle cx="${x}" cy="${y}" r="6.5" ${S(c.l2, 2)}/>`;
    return `<rect x="96" y="110" width="252" height="80" rx="6" ${F(c.l2, c.tx)}/>
  <circle cx="84" cy="150" r="66" fill="${c.pg}" opacity=".7"/>
  <rect x="96" y="110" width="252" height="80" rx="6" ${S(c.tx)}/>
  ${stools}
  <path d="M140 136c8 -8 22 -6 24 4c2 9 -10 14 -20 11c-8 -2 -10 -9 -4 -15z" ${F(c.ac, c.tx, 2)}/>
  <path d="M266 160c6 -9 22 -9 25 0c3 9 -9 15 -18 13c-9 -2 -12 -7 -7 -13z" ${F(c.ac, c.tx, 2)}/>
  ${bowl(206, 138)}${bowl(310, 136)}${bowl(214, 166)}
  <circle cx="64" cy="150" r="10" ${F(c.ac, c.tx, 2)}/><path d="M64 140V40" ${S(c.tx, 2)}/>`;
  }
  function bigKiln(c) {
    const bowl = (x, y, fill = c.pg) => `<path d="M${x - 12} ${y - 10}h24a12 10 0 0 1 -24 0z" fill="${fill}"/>`;
    const vase = (x, y, fill = c.pg) => `<path d="M${x - 5} ${y - 30}h10v6c8 4 9 14 6 24h-22c-3 -10 -2 -20 6 -24z" fill="${fill}"/>`;
    return `<path d="M20 258H380" ${S(c.l2, 2)}/>
  <rect x="120" y="40" width="22" height="22" ${F(c.mu, c.tx, 2)}/>
  <rect x="70" y="58" width="180" height="198" rx="8" ${F(c.mu, c.tx)}/>
  <rect x="90" y="78" width="140" height="160" rx="3" fill="${c.tx}"/>
  <path d="M92 128H228M92 180H228M92 232H228" ${S(c.l2, 3)}/>
  ${bowl(112, 128)}${vase(142, 128)}${bowl(172, 128)}${vase(204, 128, c.ac)}
  ${vase(114, 180, c.ac)}${bowl(146, 180)}${bowl(178, 180)}${vase(208, 180)}
  ${bowl(118, 232)}${bowl(150, 232, c.ac)}${vase(180, 232)}${bowl(210, 232)}
  <path d="M70 60L34 80V252L70 256Z" ${F(c.pg, c.tx)}/><path d="M44 150V184" ${S(c.tx, 3)}/>
  <path d="M282 194h76l-9 62h-58z" ${F(c.l2, c.tx)}/>
  <ellipse cx="320" cy="194" rx="38" ry="6" ${F(c.ac, c.tx, 2)}/>
  <path d="M308 230a13 13 0 0 1 22 -9" ${S(c.ac, 2.6)}/><path d="M331 214l-1 8 -8 -1" ${S(c.ac, 2.6)}/>
  <path d="M333 236a13 13 0 0 1 -22 9" ${S(c.ac, 2.6)}/><path d="M310 252l1 -8 8 1" ${S(c.ac, 2.6)}/>`;
  }
  function board(c) {
    const map = ["ppmpl", "lmtpa", "mtpla", "ptaml"];
    const fill = { p: c.pg, m: c.mu, l: c.l2, t: c.tx, a: c.ac };
    const tiles = map.flatMap((row, r) => [...row].map((k, col) => `<rect x="${110 + col * 38}" y="${92 + r * 40}" width="28" height="28" rx="2" ${F(fill[k], c.tx, 1.8)}/>`)).join("");
    return `<path d="M200 30L118 64M200 30L282 64" ${S(c.tx, 2)}/><circle cx="200" cy="30" r="5" fill="${c.tx}"/>
  <rect x="92" y="62" width="216" height="212" rx="6" ${F(c.pg, c.tx)}/>
  ${tiles}
  <g transform="rotate(-12 296 150)"><rect x="290" y="134" width="11" height="26" rx="2" ${F(c.ac, c.tx, 2)}/><path d="M295.5 140V154" ${S(c.pg, 2)}/></g>`;
  }
  var DRAW = [kiln, tray, shop, table, bigKiln, board];
  var ART_COUNT = DRAW.length;
  function drawArt(k, c) {
    const body = DRAW[(k % DRAW.length + DRAW.length) % DRAW.length](c);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 400 300"><rect width="400" height="300" fill="${c.sf}"/>${body}</svg>`.replace(/\n\s*/g, "");
  }

  // components/drawn-thread-year-story/src/effect.js
  var MAX_YEARS = 10;
  var DEFAULT_YEARS = 6;
  var SPANS = [["note", 0, 0.785], ["timeline", 0.785, 3.105], ["close", 3.105, 4.475]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { note: ["note", 0.7], reading: ["timeline", 0.35], quote: ["timeline", 0.55], end: ["close", 0.7] };
  var RISE_MS = 460;
  var RISE_STEP = 60;
  var BATCH_STEP = 110;
  var BATCH_CAP = 440;
  var HEAD_STEP = 80;
  var QM_MS = 500;
  var ARC_MS = 600;
  var AV_MS = 500;
  var SLIT_MS = 200;
  var OPEN_MS = 700;
  var CAP_AT = 520;
  var QUOTE_MS = 520;
  var QRULE_AT = 420;
  var QRULE_MS = 600;
  var QBY_AT = 720;
  var QBY_MS = 300;
  var POP_MS = 280;
  var ROLL_MS = 380;
  var ROLL_LAG = 40;
  var TRIGGER = 0.88;
  var PHOTO_TRIGGER = 0.85;
  var PREP = 1.5;
  var READ = 0.55;
  var CHASE = 0.22;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
  var OFF = "translateY(calc(100% + .2em))";
  var RATIOS = { "4:3": 4 / 3, "1:1": 1, "3:2": 1.5, "4:5": 0.8 };
  var DEF = {
    paper: "#dcd8cd",
    ink: "#23221e",
    muted: "#57564e",
    line: "#b8b3a6",
    line2: "#8e897d",
    accent: "#9a3d20",
    surface: "#cfcabe",
    base: "#faf8f4",
    text: "#1c1b18",
    subtle: "#5f5c55",
    rule: "#dedad1",
    highlight: "#b4472a"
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
    let pg, tx, mu, ln, l2, ac, sf;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      ac = lift(get("highlight"), pg, 3);
      const surface = get("surface");
      sf = within(surface, pg, 1.02, 1.6) ? surface : mixRgb(tx, pg, 0.06);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.18);
      l2 = mixRgb(tx, pg, 0.4);
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
      ac = lift(get("accent"), pg, 3);
      const surface = get("surface");
      sf = within(surface, pg, 1.02, 1.6) && sameSide(surface, pg, tx) ? surface : mixRgb(tx, pg, 0.06);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line"), line2 = get("line2");
      ln = within(line, pg, 1.1, 2.6) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.18);
      l2 = within(line2, pg, 1.4, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.4);
    }
    tx = lift(tx, pg, 7);
    mu = lift(mu, pg, 4.5);
    ac = lift(ac, pg, 3);
    let ea = lift(ac, pg, 4.5);
    if (contrast(ea, pg) < 4.5) ea = tx;
    const bf = lift(best(tx, [pg, sf]), tx, 4.5);
    const hb = contrast(bf, ac) >= 4.5 ? ac : tx;
    return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ln: hexOf(ln), l2: hexOf(l2), ac: hexOf(ac), ea: hexOf(ea), sf: hexOf(sf), bf: hexOf(bf), hb: hexOf(hb) };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  --lcw:0px;--lg:0px;--sc:24px;--sg:32px;--lx:calc(var(--lcw) + var(--lg) + var(--sc) / 2);
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.chapter.wide{--lcw:180px;--lg:40px}
.chapter.narrow{--sc:12px;--sg:16px;padding-inline:20px}
.wrap{max-inline-size:1120px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--surface);border-bottom-color:var(--base)}
.w{display:block;overflow:clip}
.w.free{overflow:visible}
.off{transform:${OFF}}
.head{display:block}
.wide .head{display:grid;grid-template-columns:var(--lcw) minmax(0,1fr);column-gap:var(--lg)}
.hl{min-inline-size:0;padding-top:14px}
.hm{min-inline-size:0;padding-left:calc(var(--sc) + var(--sg))}
.narrow .hm{padding-left:0}
.eyebrow{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.hm>.we{margin-bottom:20px}
.heading{margin:0;max-inline-size:20ch;font:400 clamp(38px,4cqi,60px)/1.06 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:break-word;text-wrap:balance}
.narrow .heading{font-size:32px;line-height:1.1}
.nw{position:relative;margin-top:28px;--nf:clamp(19px,1.55cqi,23px)}
.narrow .nw{--nf:18px}
.note{max-inline-size:58ch;font:400 var(--nf)/1.5 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word}
.note>p{margin:0}
.note>p+p{margin-top:.8em}
.qm{position:absolute;right:calc(100% + 10px);top:-.04em;font:400 calc(var(--nf) * 3.2)/1 ${DISPLAY};color:var(--k-ac);transform-origin:100% 30%;pointer-events:none}
.narrow .qm{position:static;display:block;block-size:.5em;margin-bottom:6px;font-size:calc(var(--nf) * 2);line-height:1;transform-origin:0 30%}
.qm.undrawn{transform:scale(.7)}
.sign{display:flex;align-items:center;margin-top:24px}
.av{flex:none;inline-size:48px;block-size:48px;border-radius:50%;background:var(--k-sf)}
.narrow .av{inline-size:40px;block-size:40px}
.av.empty:not(.drop){inline-size:0;block-size:0;overflow:clip}
.av.drop{box-shadow:inset 0 0 0 1px var(--k-l2)}
.av.closed{clip-path:circle(0% at 50% 50%)}
.av:is(:not(.empty),.drop)+.sn{margin-left:14px}
.sn{min-inline-size:0}
.sname{margin:0;font:500 15px/1.4 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.srole{margin:0;font:400 14px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.arc{display:block;inline-size:120px;block-size:14px;margin-top:6px;overflow:visible}
.arc path{fill:none;stroke:var(--k-ac);stroke-width:1.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0}
.arc.undrawn path{stroke-dashoffset:1}
.spine{position:relative;margin-top:calc(64px * var(--k-d));border:0 solid var(--text);border-left-color:var(--subtle);border-right-color:var(--rule);border-bottom-color:var(--highlight)}
.rails{position:absolute;inset:0;pointer-events:none}
.bl{position:absolute;left:calc(var(--lx) - .5px);inline-size:1px;background:var(--k-ln)}
.rl{position:absolute;left:calc(var(--lx) - 1px);inline-size:2px;background:var(--k-ac);transform-origin:50% 0;transform:scaleY(0)}
.tl{position:relative}
.wide .tl{display:grid;grid-template-columns:var(--lcw) minmax(0,1fr);column-gap:var(--lg)}
.tla{min-inline-size:0}
.cnt{position:sticky;top:96px;margin-top:var(--k-c0,0px)}
.still .cnt{position:relative;top:auto}
.cy{display:flex;font:400 56px/1 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-tx);white-space:nowrap}
.dw{position:relative;display:block;block-size:1em;overflow-x:visible;overflow-y:clip}
.dg{display:block;white-space:pre}
.dgo{position:absolute;left:0;top:0}
.cn{display:flex;margin-top:8px;font:500 12px/1.4 ${MONO};letter-spacing:.08em;font-variant-numeric:tabular-nums}
.ci{display:flex;color:var(--k-ea)}
.ci .dw{block-size:1.4em}
.ct{color:var(--k-mu);white-space:pre}
.tr{position:relative;min-inline-size:0;padding-left:calc(var(--sc) + var(--sg))}
.tlab{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.wl{margin-bottom:28px}
.yl{margin:0;padding:0;list-style:none}
.yi{position:relative}
.yi+.yi{margin-top:calc(72px * var(--k-d))}
.dot{position:absolute;z-index:1;left:calc(-1 * (var(--sc) / 2 + var(--sg)) - 4.5px);top:4.5px;inline-size:9px;block-size:9px;border-radius:50%;
  background:var(--k-pg);box-shadow:inset 0 0 0 1.5px var(--k-l2);transition:background-color .2s,box-shadow .2s}
.yi.on>.dot{background:var(--k-ac);box-shadow:inset 0 0 0 1.5px var(--k-ac)}
.yi.has{display:grid;grid-template-columns:minmax(0,1fr) min(300px,40%);column-gap:40px;align-items:start}
.yi.has.flip{grid-template-columns:min(300px,40%) minmax(0,1fr)}
.yi.has.flip>.yt{grid-column:2;grid-row:1}
.yi.has.flip>.yp{grid-column:1;grid-row:1}
.yt{min-inline-size:0}
.yh{margin:0;font:inherit}
.yv{display:block;font:500 13px/18px ${MONO};letter-spacing:.08em;color:var(--k-mu);transition:color .2s;overflow-wrap:anywhere}
.yi.on .yv{color:var(--k-ea)}
.wt{margin-top:8px}
.ytt{display:block;max-inline-size:26ch;font:400 clamp(22px,1.9cqi,28px)/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word;text-wrap:balance}
.narrow .ytt{font-size:22px}
.ws{margin-top:12px}
.ys{max-inline-size:52ch;font:400 16px/1.65 ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.narrow .ys{line-height:1.6}
.ys>p{margin:0}
.ys>p+p{margin-top:.8em}
.yp{margin:0;min-inline-size:0}
.yp.empty:not(.drop){position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:clip;pointer-events:none}
.fr{position:relative}
.pic{position:relative;z-index:1;inline-size:100%;aspect-ratio:var(--k-ar);background:var(--k-sf);border-radius:var(--k-r)}
.pic>img,.pic>video{transform-origin:50% 50%}
.drop .pic{box-shadow:inset 0 0 0 1px var(--k-l2)}
.slit{position:absolute;left:0;right:0;top:50%;block-size:1px;margin-top:-.5px;background:var(--k-ac);transform-origin:0 50%}
.slit.gone{transform:scaleX(0)}
.shut .pic{clip-path:inset(50% 0 50% 0)}
.shut .pic>*{transform:scale(1.08)}
.shut .slit{transform:scaleX(0)}
.wc{margin-top:8px}
.yc{display:block;font:400 13px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.narrow .yi.has{display:block}
.narrow .yp{margin-top:20px}
.q{position:relative;margin:calc(64px * var(--k-d)) 0 calc(64px * var(--k-d)) calc(-1 * (var(--sc) + var(--sg)))}
.narrow .wq{padding-left:calc(var(--sc) + var(--sg))}
.qt{margin:0;max-inline-size:30ch;font:400 clamp(28px,3cqi,44px)/1.22 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word;text-wrap:balance}
.narrow .qt{font-size:24px;line-height:1.28}
.qr{display:block;margin-top:16px;margin-left:calc(var(--sc) / 2);inline-size:var(--k-qw,40%);max-inline-size:calc(100% - var(--sc) / 2);block-size:2px;background:var(--k-ac);transform-origin:0 50%}
.qr.undrawn{transform:scaleX(0)}
.wb{margin-top:12px;padding-left:calc(var(--sc) + var(--sg))}
.qb{display:block;font:500 12px/1.4 ${MONO};font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.narrow .qb{font-size:11px}
.cl{position:relative;margin-top:calc(72px * var(--k-d));padding-left:calc(var(--lcw) + var(--lg) + var(--sc) + var(--sg))}
.tm{position:absolute;z-index:1;left:calc(var(--lx) - 4.5px);top:4.5px;inline-size:9px;block-size:9px;background:var(--k-ac);transform:rotate(0deg) scale(.6);transition:transform .32s ${EASE}}
.cl.on>.tm{transform:rotate(45deg) scale(1)}
.td{min-block-size:18px}
.tdl{margin:0;font:500 12px/18px ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.wcl{margin-top:32px}
.closing{margin:0;max-inline-size:28ch;font:400 clamp(26px,2.4cqi,34px)/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word;text-wrap:balance}
.narrow .closing{font-size:24px}
.wbt{margin-top:24px;overflow-clip-margin:6px}
.bts{display:flex;flex-wrap:wrap;gap:12px}
.cta{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:46px;max-inline-size:100%;padding:8px 24px;box-sizing:border-box;
  border-radius:999px;font:500 15px/1.25 ${BODY};text-decoration:none;overflow:hidden;overflow-wrap:anywhere}
.cta>span{position:relative}
.solid{background:var(--k-tx);color:var(--k-bf);transition:background-color .22s}
a.solid:hover{background:var(--k-hb)}
.solid svg{position:relative;flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
a.solid:hover svg{transform:translateX(3px)}
.ghost{border:1px solid var(--k-tx);color:var(--k-tx);background:transparent;transition:color .22s}
.ghost::before{content:"";position:absolute;inset:0;background:var(--k-tx);clip-path:inset(0 100% 0 0);transition:clip-path .22s ${EASE}}
a.ghost:hover::before{clip-path:inset(0)}
a.ghost:hover{color:var(--k-bf)}
.chapter :is(a,button):focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.narrow .bts{flex-direction:column;align-items:stretch}
.narrow .cta{min-block-size:48px}
.park{position:absolute;top:0;left:-9999px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.still *{transition:none!important}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ARC = '<svg class="arc" viewBox="0 0 120 14" aria-hidden="true"><path pathLength="1" d="M2 10C14 3 26 2 38 7S60 13 74 8 98 1 118 5"/></svg>';
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var filled = (value) => String(value ?? "").trim().length > 0;
  var pad2 = (n) => String(n).padStart(2, "0");
  var isDigits = (s) => /^\d+$/.test(s);
  var hasMedia = (entry) => typeof entry?.src === "string" && entry.src.trim().length > 0 || typeof Blob === "function" && entry?.file instanceof Blob;
  var defaultArt = (k) => new URL(`./media/year-0${k + 1}.svg`, __vtScriptUrl).href;
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  function modeOf(width) {
    if (width < 720) return "n";
    const content = Math.min(1120, width - 2 * clamp(width * 0.06, 20, 96));
    return content >= 960 ? "w" : "m";
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 3, 0, 16);
    const ratioKey = RATIOS[motion.photoRatio] ? motion.photoRatio : "4:3";
    const alternate = motion.photoSide === "alternate";
    const quoteAt = ["first", "end"].includes(motion.quoteAt) ? motion.quoteAt : "middle";
    const counterOn = motion.counter !== false;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `dt${++uid}`;
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    const mode = modeOf(widthNow());
    const narrow = mode === "n", wide = mode === "w";
    const years = (Array.isArray(config.years) ? config.years : []).slice(0, MAX_YEARS).map((y, k) => ({ y, k })).filter(({ y }) => y && typeof y === "object" && (filled(y.year) || filled(y.title) || filled(y.story)));
    const n = years.length;
    const quoteOn = filled(config.quote) && n > 0;
    const quoteAfter = quoteAt === "first" ? 1 : quoteAt === "end" ? n : Math.ceil(n / 2);
    const plan = colourPlan(config.style, palette);
    const artColours = { sf: plan.sf, pg: plan.pg, tx: plan.tx, mu: plan.mu, l2: plan.l2, ac: plan.ac };
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("wide", wide);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    const vars = {
      "--k-pg": plan.pg,
      "--k-tx": plan.tx,
      "--k-mu": plan.mu,
      "--k-ln": plan.ln,
      "--k-l2": plan.l2,
      "--k-ac": plan.ac,
      "--k-ea": plan.ea,
      "--k-sf": plan.sf,
      "--k-bf": plan.bf,
      "--k-hb": plan.hb,
      "--k-d": String(density),
      "--k-r": `${radius}px`,
      "--k-ar": ratioKey.replace(":", " / ")
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const park = make("div", "park");
    park.setAttribute("aria-hidden", "true");
    chapter.append(park);
    const win = (inner, cls = "", tag = "div") => {
      const w = make(tag, cls ? `w ${cls}` : "w");
      w.append(inner);
      return w;
    };
    const paragraphs = (box, raw, max) => {
      const bits = String(raw).split(/(\n[ \t]*\n\s*)/);
      let p = null, count = 0;
      bits.forEach((bit, i) => {
        if (i % 2 === 1) {
          if (count < max) {
            box.append(document.createTextNode(bit));
            p = null;
          } else p?.append(document.createTextNode(bit));
          return;
        }
        if (!bit) return;
        if (!p) {
          p = make("p", "");
          box.append(p);
          count++;
        }
        p.append(document.createTextNode(bit));
      });
    };
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null;
    let chasing = false;
    const busy = () => running.size > 0 || chasing;
    const startLoop = () => {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        const now = lastFrame = performance.now();
        stepChase(now);
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    };
    scope.add(() => {
      for (const a of [...running]) a.cancel();
      running.clear();
    });
    function anim(u, el, frames, duration, delay, easing = EASE, fill = "backwards") {
      const a = el.animate(frames, { duration, delay, easing, fill });
      running.add(a);
      if (u) u.anims.add(a);
      const end = () => {
        running.delete(a);
        if (u) {
          u.anims.delete(a);
          if (!u.anims.size && u.state === "run") done(u);
        }
      };
      a.addEventListener("finish", end);
      a.addEventListener("cancel", end);
      startLoop();
      return a;
    }
    const units = [];
    const unit = (key, el, parts, opts = {}) => {
      const u = {
        key,
        el,
        parts,
        deco: opts.deco || null,
        trigger: opts.trigger ?? TRIGGER,
        byLine: Boolean(opts.byLine),
        step: opts.step ?? RISE_STEP,
        dur: opts.dur ?? RISE_MS,
        state: "idle",
        y: 0,
        h: 0,
        anims: /* @__PURE__ */ new Set()
      };
      units.push(u);
      return u;
    };
    const head = make("header", "head");
    head.dataset.actBlock = "note";
    wrap.append(head);
    const hm = make("div", "hm");
    const headParts = [];
    if (wide) {
      const hl = make("div", "hl");
      head.append(hl);
      if (filled(config.eyebrow)) {
        const e = ctx.text("p", "eyebrow", "eyebrow");
        hl.append(win(e, "we"));
        headParts.push(e);
      }
    } else if (filled(config.eyebrow)) {
      const e = ctx.text("p", "eyebrow", "eyebrow");
      hm.append(win(e, "we"));
      headParts.push(e);
    }
    head.append(hm);
    const h2 = ctx.text("h2", "heading", "heading");
    h2.id = `${id}-h`;
    hm.append(win(h2));
    headParts.push(h2);
    let qm = null;
    if (filled(config.note)) {
      const nw = make("div", "nw");
      qm = make("span", "qm", "“");
      qm.setAttribute("aria-hidden", "true");
      const note = ctx.mark(make("div", "note"), "note");
      paragraphs(note, config.note, 3);
      nw.append(qm, win(note));
      hm.append(nw);
      headParts.push(note);
    }
    const sign = make("div", "sign");
    const founderEntry = config.founder;
    const founderOn = hasMedia(founderEntry);
    const av = ctx.slot("founder", { className: founderOn ? "av" : "av empty" });
    {
      const img = av.querySelector("img");
      if (!founderOn) av.setAttribute("aria-hidden", "true");
      if (img) {
        if (!founderOn) {
          img.src = BLANK;
          img.alt = "";
        } else if (!filled(founderEntry?.alt)) img.alt = filled(config.signName) ? String(config.signName) : "";
      }
      if (img || av.querySelector("video")) (img || av.querySelector("video")).style.inlineSize = (img || av.querySelector("video")).style.blockSize = "100%";
    }
    sign.append(av);
    let arc = null;
    const namesOn = filled(config.signName) || filled(config.signRole);
    if (namesOn) {
      const sn = make("div", "sn");
      if (filled(config.signName)) sn.append(ctx.text("p", "sname", "signName"));
      if (filled(config.signRole)) sn.append(ctx.text("p", "srole", "signRole"));
      sn.insertAdjacentHTML("beforeend", ARC);
      arc = sn.lastElementChild;
      sign.append(sn);
    }
    if (namesOn || founderOn) {
      const sw = win(sign);
      hm.append(sw);
      headParts.push(sign);
    } else {
      sign.style.marginTop = "0";
      hm.append(sign);
    }
    const headUnit = unit("note", head, headParts, {
      step: HEAD_STEP,
      deco: {
        pend() {
          qm?.classList.add("undrawn");
          arc?.classList.add("undrawn");
          if (founderOn) av.classList.add("closed");
        },
        play(u, at) {
          const signAt = at + (headParts.length - 1) * HEAD_STEP;
          if (qm) {
            qm.classList.remove("undrawn");
            anim(u, qm, [{ transform: "scale(.7)" }, { transform: "none" }], QM_MS, at + HEAD_STEP * 2);
          }
          if (arc) {
            arc.classList.remove("undrawn");
            anim(u, arc.firstElementChild, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], ARC_MS, signAt + 120, LINE_EASE);
          }
          if (founderOn) {
            av.classList.remove("closed");
            anim(u, av, [{ clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(50% at 50% 50%)" }], AV_MS, signAt);
          }
        },
        done() {
          qm?.classList.remove("undrawn");
          arc?.classList.remove("undrawn");
          av.classList.remove("closed");
        }
      }
    });
    const spine = make("div", "spine");
    wrap.append(spine);
    const rails = make("div", "rails");
    rails.setAttribute("aria-hidden", "true");
    spine.append(rails);
    const tl = make("div", "tl");
    tl.dataset.actBlock = "timeline";
    spine.append(tl);
    let cnt = null, cy = null, ci = null;
    const counter = wide && counterOn && n > 0;
    if (counter) {
      const tla = make("aside", "tla");
      cnt = make("div", "cnt");
      cnt.setAttribute("aria-hidden", "true");
      cy = make("div", "cy");
      cnt.append(cy);
      if (!still) {
        const cn = make("div", "cn");
        ci = make("span", "ci");
        cn.append(ci, make("span", "ct", ` / ${pad2(n)}`));
        cnt.append(cn);
      }
      tla.append(cnt);
      tl.append(tla);
    }
    const tr = make("div", "tr");
    tl.append(tr);
    if (filled(config.timelineLabel)) {
      const p = ctx.text("p", "tlab", "timelineLabel");
      const w = win(p, "wl");
      tr.append(w);
      unit("label", w, [p]);
    }
    const items = [];
    let ol = make("ol", "yl");
    tr.append(ol);
    let quoteEl = null, qt = null, qr = null, qbw = null;
    const buildQuote = () => {
      quoteEl = make("blockquote", "q");
      qt = ctx.text("p", "qt", "quote");
      const parts = [qt];
      quoteEl.append(win(qt, "wq"));
      qr = make("span", "qr");
      qr.setAttribute("aria-hidden", "true");
      quoteEl.append(qr);
      let cite = null;
      if (filled(config.quoteBy)) {
        cite = make("cite", "qb");
        const dash = make("span", "", "— ");
        dash.setAttribute("aria-hidden", "true");
        cite.append(dash, ctx.text("span", "", "quoteBy"));
        qbw = win(cite, "wb");
        quoteEl.append(qbw);
      }
      tr.append(quoteEl);
      unit("quote", quoteEl, parts, {
        byLine: true,
        dur: QUOTE_MS,
        deco: {
          pend() {
            qr.classList.add("undrawn");
            cite?.classList.add("off");
          },
          play(u, at) {
            qr.classList.remove("undrawn");
            anim(u, qr, [{ transform: "scaleX(0)" }, { transform: "none" }], QRULE_MS, at + (lite ? 0 : QRULE_AT), LINE_EASE);
            if (cite) {
              cite.classList.remove("off");
              anim(u, cite, [{ transform: OFF }, { transform: "none" }], QBY_MS, at + (lite ? 0 : QBY_AT));
            }
          },
          done() {
            qr.classList.remove("undrawn");
            cite?.classList.remove("off");
            qbw?.classList.add("free");
          }
        }
      });
    };
    const dropBoxes = [];
    years.forEach(({ y, k }, i) => {
      if (i > 0 && quoteOn && i === quoteAfter) {
        buildQuote();
        ol = make("ol", "yl");
        ol.setAttribute("start", String(i + 1));
        tr.append(ol);
      }
      const li = make("li", "yi");
      ol.append(li);
      const dot = make("span", "dot");
      dot.setAttribute("aria-hidden", "true");
      li.append(dot);
      const yt = make("div", "yt");
      li.append(yt);
      const h3 = make("h3", "yh");
      const yv = ctx.text("span", "yv", `years.${k}.year`);
      const ytt = ctx.text("span", "ytt", `years.${k}.title`);
      h3.append(win(yv, "wy", "span"), document.createTextNode(" "), win(ytt, "wt", "span"));
      yt.append(h3);
      const parts = [yv, ytt];
      if (filled(y.story)) {
        const ys = ctx.mark(make("div", "ys"), `years.${k}.story`);
        paragraphs(ys, y.story, 2);
        yt.append(win(ys, "ws"));
        parts.push(ys);
      }
      const item = { k, i, li, dot, y: 0, on: false, fig: null };
      items.push(item);
      unit(`y${k}`, li, parts, { step: lite ? 0 : RISE_STEP });
      if (k >= DEFAULT_YEARS) {
        if (filled(y.caption)) park.append(ctx.text("span", "", `years.${k}.caption`));
        return;
      }
      const entry = y.photo;
      const on = hasMedia(entry);
      const fig = make("figure", on ? "yp" : "yp empty");
      const fr = make("div", "fr");
      const slit = make("span", "slit");
      slit.setAttribute("aria-hidden", "true");
      const box = ctx.slot(`years.${k}.photo`, { className: "pic" });
      const media = box.querySelector("img,video");
      if (media) {
        media.style.inlineSize = "100%";
        media.style.blockSize = "100%";
      }
      if (media?.localName === "img") {
        if (!on) {
          media.src = BLANK;
          media.alt = "";
        } else if (entry.src === defaultArt(k)) {
          media.src = "data:image/svg+xml," + encodeURIComponent(drawArt(k, artColours));
          media.alt = "";
          box.setAttribute("aria-hidden", "true");
        } else if (!filled(entry?.alt)) media.alt = filled(y.title) ? String(y.title) : "";
      }
      fr.append(slit, box);
      fig.append(fr);
      if (on) li.classList.add("has");
      if (on && alternate && i % 2 === 1) li.classList.add("flip");
      let cap = null, capW = null;
      if (filled(y.caption)) {
        if (on) {
          cap = ctx.text("figcaption", "yc", `years.${k}.caption`);
          capW = win(cap, "wc");
          fig.append(capW);
        } else park.append(ctx.text("span", "", `years.${k}.caption`));
      }
      if (!on) {
        fig.setAttribute("aria-hidden", "true");
        dropBoxes.push({ box, fig, li, alt: alternate && i % 2 === 1 });
      }
      li.append(fig);
      item.fig = fig;
      if (on) {
        unit(`p${k}`, fr, cap ? [cap] : [], {
          trigger: PHOTO_TRIGGER,
          step: 0,
          deco: {
            pend() {
              fig.classList.add("shut");
              slit.classList.remove("gone");
            },
            play(u, at) {
              fig.classList.remove("shut");
              if (lite) return;
              anim(u, slit, [{ transform: "scaleX(0)" }, { transform: "none" }], SLIT_MS, at, LINE_EASE);
              anim(u, box, [{ clipPath: "inset(50% 0 50% 0)" }, { clipPath: "inset(0 0 0 0)" }], OPEN_MS, at + SLIT_MS, EASE);
              if (media) anim(u, media, [{ transform: "scale(1.08)" }, { transform: "none" }], OPEN_MS, at + SLIT_MS, EASE);
            },
            done() {
              fig.classList.remove("shut");
              slit.classList.add("gone");
              capW?.classList.add("free");
            }
          }
        }).capAt = CAP_AT;
      }
    });
    if (quoteOn && !quoteEl) buildQuote();
    if (!quoteOn) {
      if (filled(config.quote)) park.append(ctx.text("span", "", "quote"));
      if (filled(config.quoteBy)) park.append(ctx.text("span", "", "quoteBy"));
    }
    const close = make("div", "cl");
    close.dataset.actBlock = "close";
    spine.append(close);
    const tm = make("span", "tm");
    tm.setAttribute("aria-hidden", "true");
    close.append(tm);
    const closeParts = [];
    const td = make("div", "td");
    close.append(td);
    if (filled(config.todayLabel)) {
      const p = ctx.text("p", "tdl", "todayLabel");
      td.append(win(p));
      closeParts.push(p);
    }
    if (filled(config.closing)) {
      const p = ctx.text("p", "closing", "closing");
      close.append(win(p, "wcl"));
      closeParts.push(p);
    }
    const buttons = [["cta", "solid"], ["cta2", "ghost"]].filter(([key]) => filled(config[key]?.text));
    if (buttons.length) {
      const bts = make("div", "bts");
      for (const [key, kind] of buttons) {
        const href = ctx.href(`${key}.link`);
        const a = make(href ? "a" : "span", `cta ${kind}`);
        if (href) a.setAttribute("href", href);
        a.append(ctx.text("span", "", `${key}.text`));
        if (kind === "solid") a.insertAdjacentHTML("beforeend", ARROW);
        bts.append(a);
      }
      close.append(win(bts, "wbt"));
      closeParts.push(bts);
    }
    unit("close", close, closeParts);
    for (const u of units) if (memo.has(u.key)) u.state = "done";
    function prep(u) {
      if (u.state !== "idle" || still) return;
      u.state = "pend";
      for (const p of u.parts) p.classList.add("off");
      u.deco?.pend();
    }
    function play(u, base) {
      if (u.state === "idle") prep(u);
      if (u.state !== "pend") return;
      u.state = "run";
      memo.add(u.key);
      let at = base + (u.capAt || 0);
      for (const p of u.parts) {
        p.classList.remove("off");
        anim(u, p, [{ transform: OFF }, { transform: "none" }], u.dur, at);
        at += u.step;
      }
      u.deco?.play(u, base);
      if (!u.anims.size) done(u);
    }
    function done(u) {
      if (u.state === "done") {
        return;
      }
      u.state = "done";
      memo.add(u.key);
      for (const a of [...u.anims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      u.anims.clear();
      for (const p of u.parts) {
        p.classList.remove("off");
        p.parentElement?.classList.add("free");
      }
      u.deco?.done();
    }
    const settleUnit = (u) => {
      if (u.state !== "done") {
        u.state = "pend";
        done(u);
      }
    };
    const geo = { a0: 0, a1: 0, b0: 0, end: 0, total: 1, segs: [] };
    let shown = 0, goal = 0, lastT = 0, cur = -1, todayOn = false;
    const segEls = [];
    const quoteUnit = units.find((u) => u.key === "quote") || null;
    function layoutRails() {
      const segs = quoteEl ? [[geo.a0, geo.a1], [geo.b0, geo.end]] : [[geo.a0, geo.end]];
      geo.segs = segs;
      while (segEls.length < segs.length) {
        const bl = make("span", "bl"), rl = make("span", "rl");
        rails.append(bl, rl);
        segEls.push({ bl, rl });
      }
      segs.forEach(([s0, s1], i) => {
        const h = Math.max(0, s1 - s0);
        for (const el of [segEls[i].bl, segEls[i].rl]) {
          el.style.top = `${s0}px`;
          el.style.height = `${h}px`;
        }
      });
    }
    function paint(instant) {
      geo.segs.forEach(([s0, s1], i) => {
        const f = s1 > s0 ? clamp((shown - s0) / (s1 - s0), 0, 1) : shown >= s1 ? 1 : 0;
        segEls[i].rl.style.transform = `scaleY(${f.toFixed(4)})`;
      });
      let last = -1;
      for (const item of items) {
        const on = still || shown >= item.y - 0.5;
        if (on) last = item.i;
        if (on !== item.on) {
          item.on = on;
          item.li.classList.toggle("on", on);
          if (on && !instant && !still) {
            const a = item.dot.animate([{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(1)" }], { duration: POP_MS, easing: "ease-out" });
            running.add(a);
            a.addEventListener("finish", () => running.delete(a));
            a.addEventListener("cancel", () => running.delete(a));
          }
        }
      }
      const tOn = still || shown >= geo.end - 0.5;
      if (tOn !== todayOn) {
        todayOn = tOn;
        close.classList.toggle("on", tOn);
      }
      if (counter && !still) {
        const j = Math.max(0, last);
        if (j !== cur) {
          const from = cur;
          cur = j;
          setCounter(j, from, instant);
        }
      }
      if (quoteUnit && quoteUnit.state === "pend" && shown >= geo.a1 - 0.5) play(quoteUnit, 0);
    }
    function setGoal(value, instant) {
      goal = value;
      if (instant || still) {
        shown = goal;
        chasing = false;
        paint(instant);
        return;
      }
      if (Math.abs(goal - shown) > 2e-3 * geo.total) {
        if (!chasing) {
          chasing = true;
          lastT = performance.now();
        }
        startLoop();
      } else {
        shown = goal;
        paint(false);
      }
    }
    function stepChase(now) {
      if (!chasing) return;
      const dt = Math.min(100, Math.max(0, now - lastT));
      lastT = now;
      shown += (goal - shown) * (1 - Math.pow(1 - CHASE, dt / 16.667));
      if (Math.abs(goal - shown) < 2e-3 * geo.total) {
        shown = goal;
        chasing = false;
      }
      paint(false);
    }
    const cState = { y: null, i: null };
    const windowsOf = (el, s, perChar) => {
      el.replaceChildren();
      for (const part of perChar ? Array.from(s) : [s]) {
        const w = make("span", "dw");
        w.append(make("span", "dg", part));
        el.append(w);
      }
    };
    const fresh = (s) => isDigits(s);
    function swapIn(w, a, b, dir, delay, after) {
      w.replaceChildren();
      const nu = make("span", "dg", b), old = make("span", "dg dgo", a);
      w.append(nu, old);
      const out = dir > 0 ? "translateY(-100%)" : "translateY(100%)", inn = dir > 0 ? "translateY(100%)" : "translateY(-100%)";
      anim(null, nu, [{ transform: inn }, { transform: "none" }], ROLL_MS, delay);
      const x = anim(null, old, [{ transform: "none" }, { transform: out }], ROLL_MS, delay, EASE, "both");
      const end = () => {
        old.remove();
        after?.();
      };
      x.addEventListener("finish", end);
      x.addEventListener("cancel", end);
    }
    function roll(el, key, next, dir, animate) {
      const prev = cState[key];
      cState[key] = next;
      if (!animate || prev === null || prev === next) {
        windowsOf(el, next, fresh(next));
        return;
      }
      if (isDigits(prev) && isDigits(next) && prev.length === next.length) {
        if (el.children.length !== next.length) windowsOf(el, prev, true);
        [...el.children].forEach((w, p) => {
          if (prev[p] !== next[p]) swapIn(w, prev[p], next[p], dir, p * ROLL_LAG);
        });
      } else {
        windowsOf(el, next, false);
        swapIn(el.firstChild, prev, next, dir, 0, () => {
          if (cState[key] === next && scope.alive) windowsOf(el, next, fresh(next));
        });
      }
    }
    function setCounter(j, from, instant) {
      const it = years[j];
      const dir = from < 0 || j >= from ? 1 : -1;
      const animate = !instant && from >= 0;
      if (animate) {
        for (const a of [...running]) if (a.effect?.target?.closest?.(".cnt")) {
          try {
            a.finish();
          } catch {
            a.cancel();
          }
        }
      }
      roll(cy, "y", String(it.y.year ?? ""), dir, animate);
      if (ci) roll(ci, "i", pad2(j + 1), dir, animate);
      cy.dataset.fieldCopy = `years.${it.k}.year`;
    }
    if (counter && still) {
      const a = make("span", "", String(years[0].y.year ?? "")), b = make("span", "", String(years[n - 1].y.year ?? ""));
      a.dataset.fieldCopy = `years.${years[0].k}.year`;
      b.dataset.fieldCopy = `years.${years[n - 1].k}.year`;
      cy.append(a, document.createTextNode(" — "), b);
    }
    let spineOff = 0;
    function fitCounter() {
      if (!cy) return;
      const probe = make("span", "");
      probe.style.cssText = "position:absolute;left:-9999px;top:0;white-space:pre;font:inherit";
      cy.append(probe);
      let widest = 0;
      const list = still ? [cy.textContent.replace(probe.textContent, "")] : years.map(({ y }) => String(y.year ?? ""));
      for (const s of list) {
        probe.textContent = s;
        widest = Math.max(widest, probe.getBoundingClientRect().width);
      }
      probe.remove();
      const room = cnt.parentElement.clientWidth || 180;
      cy.style.fontSize = widest > room ? `${Math.max(20, Math.floor(56 * room / widest))}px` : "";
    }
    function measureQuoteRule() {
      if (!qt || !qr) return;
      const node = qt.firstChild;
      if (!node) return;
      const range = document.createRange();
      range.selectNodeContents(qt);
      let right = 0;
      for (const r of range.getClientRects()) right = Math.max(right, r.right);
      const left = quoteEl.getBoundingClientRect().left + parseFloat(getComputedStyle(qr).marginLeft || "0");
      quoteEl.style.setProperty("--k-qw", `${Math.max(24, Math.round(right - left))}px`);
    }
    function measure() {
      const c = chapter.getBoundingClientRect().top;
      const s = spine.getBoundingClientRect().top;
      spineOff = s - c;
      for (const u of units) {
        const r = u.el.getBoundingClientRect();
        u.y = r.top - c;
        u.h = r.height;
      }
      for (const item of items) item.y = item.dot.getBoundingClientRect().top + 4.5 - s;
      if (!items.length) {
        geo.a0 = geo.end = 0;
        return;
      }
      geo.a0 = items[0].y;
      const t = tm.getBoundingClientRect();
      geo.end = t.top + t.height / 2 - s;
      if (quoteEl) {
        measureQuoteRule();
        const q = quoteEl.getBoundingClientRect();
        geo.a1 = Math.max(geo.a0, q.top - 16 - s);
        geo.b0 = Math.min(geo.end, q.top + qr.offsetTop + 1 - s);
      } else geo.a1 = geo.b0 = geo.end;
      geo.total = Math.max(1, geo.end - geo.a0);
      if (cnt) cnt.style.setProperty("--k-c0", `${Math.max(0, Math.round(items[0].li.getBoundingClientRect().top - tl.getBoundingClientRect().top))}px`);
      layoutRails();
    }
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const atEndNow = () => window.scrollY >= maxScroll() - 2;
    function goalAt(chTop, vh) {
      if (still) return geo.end;
      if (atEndNow() && chTop + spineOff + geo.end < vh) return geo.end;
      return clamp(READ * vh - (chTop + spineOff), geo.a0 - 1, geo.end);
    }
    function scan(top, vh, instant) {
      const atEnd = atEndNow();
      let k = 0;
      for (const u of units) {
        if (u.state === "done") continue;
        const t = top + u.y;
        if (instant) {
          if (t < vh) settleUnit(u);
          else if (t < PREP * vh) prep(u);
          continue;
        }
        if (t + u.h <= 0) {
          settleUnit(u);
          continue;
        }
        if (u.byLine) {
          if (atEnd && t < vh) play(u, 0);
          else if (t < PREP * vh) prep(u);
          continue;
        }
        if (t < u.trigger * vh || atEnd && t < vh) {
          if (u.state !== "run") {
            play(u, Math.min(k * BATCH_STEP, BATCH_CAP));
            k++;
          }
        } else if (t < PREP * vh) prep(u);
      }
    }
    function finishAll() {
      for (const u of units) if (u.state === "run") done(u);
      for (const a of [...running]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      if (chasing) {
        shown = goal;
        chasing = false;
        paint(true);
      }
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    function update(force) {
      const vh = window.innerHeight, y = window.scrollY;
      const instant = force || Math.abs(y - prevY) > JUMP * vh;
      prevY = y;
      const top = chapter.getBoundingClientRect().top;
      if (!still) scan(top, vh, instant);
      setGoal(goalAt(top, vh), instant);
      if (instant) finishAll();
    }
    const openDrops = /* @__PURE__ */ new Set();
    const openDrop = (d) => {
      if (openDrops.has(d)) return;
      openDrops.add(d);
      if (d.fig) {
        d.fig.classList.add("drop");
        d.li.classList.add("has");
        if (d.alt) d.li.classList.add("flip");
      } else d.box.classList.add("drop");
      measure();
    };
    const closeDrop = (d) => {
      if (!openDrops.has(d)) return;
      openDrops.delete(d);
      if (d.fig) {
        d.fig.classList.remove("drop");
        d.li.classList.remove("has", "flip");
      } else d.box.classList.remove("drop");
      measure();
    };
    if (!founderOn) dropBoxes.push({ box: av, fig: null, li: null });
    if (typeof MutationObserver === "function") {
      for (const d of dropBoxes) {
        let picked = false;
        const mo = new MutationObserver(() => {
          const now = d.box.classList.contains("is-picked");
          if (picked && !now) closeDrop(d);
          picked = now;
        });
        mo.observe(d.box, { attributes: true, attributeFilter: ["class"] });
        scope.observe(mo);
      }
    }
    scope.listen(window, "scroll", () => {
      eventY = window.scrollY;
      lastEventAt = performance.now();
      update(false);
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        eventY = y;
        lastEventAt = now;
        update(true);
      } else if (busy() && now - lastFrame > STALL) finishAll();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    let lastW = -1;
    function relayout() {
      const y = window.scrollY;
      lastW = chapter.clientWidth;
      fitCounter();
      measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      update(false);
    }
    const modeChanged = () => modeOf(widthNow()) !== mode;
    scope.listen(window, "resize", () => {
      if (modeChanged()) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      let lastH = -1;
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          if (modeChanged()) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
          relayout();
        } else if (chapter.offsetHeight !== lastH) {
          measure();
          update(false);
        }
        lastH = chapter.offsetHeight;
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    lastW = chapter.clientWidth;
    fitCounter();
    measure();
    {
      const vh = window.innerHeight, top = chapter.getBoundingClientRect().top;
      shown = goal = goalAt(top, vh);
      paint(true);
      if (!still) scan(top, vh, false);
    }
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    function settle() {
      for (const d of [...openDrops]) closeDrop(d);
      for (const u of units) settleUnit(u);
      finishAll();
    }
    function posFor(key) {
      const vh = window.innerHeight, bottom = docTop(chapter) + chapter.offsetHeight, sTop = docTop(spine);
      let y;
      if (key === "note") y = docTop(head) - 0.2 * vh;
      else if (key === "timeline") y = docTop(items[0]?.li || tl) - 0.4 * vh;
      else if (key === "reading") {
        const it = items[Math.min(2, items.length - 1)];
        y = it ? sTop + it.y + 2 - READ * vh : docTop(tl);
      } else if (key === "quote") {
        if (quoteEl) y = sTop + (geo.a1 + geo.b0) / 2 - READ * vh;
        else {
          const it = items[Math.max(0, quoteAfter - 1)];
          y = it ? docTop(it.li) - 0.3 * vh : docTop(tl);
        }
      } else y = docTop(close) - 0.45 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      settle();
      measure();
      return posFor(key);
    }
    function go(y) {
      y = clamp(y, 0, maxScroll());
      window.scrollTo({ top: y, behavior: "instant" });
      eventY = window.scrollY;
      lastEventAt = performance.now();
      update(true);
    }
    function reveal(path) {
      const key = String(path || "");
      const vh = window.innerHeight;
      const m = /^years\.(\d+)\.(\w+)/.exec(key);
      settle();
      if (m) {
        const item = items.find((x) => x.k === Number(m[1])) || items[0];
        if (!item) {
          go(posFor("timeline"));
          return;
        }
        if (m[2] === "photo" || m[2] === "caption") {
          const d = dropBoxes.find((x) => x.li === item.li);
          if (d) openDrop(d);
          const box = item.fig || item.li;
          go(docTop(box) + box.offsetHeight / 2 - vh / 2);
        } else go(docTop(item.li) - 0.3 * vh);
      } else if (/^(quote|quoteBy)$/.test(key)) {
        measure();
        go(posFor("quote"));
      } else if (key === "timelineLabel") go(docTop(tl) - 0.3 * vh);
      else if (/^(todayLabel|closing|cta|cta2)/.test(key)) go(posFor("end"));
      else {
        if (key === "founder") {
          const d = dropBoxes.find((x) => x.box === av);
          if (d) openDrop(d);
        }
        go(posFor("note"));
      }
    }
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/drawn-thread-year-story/src/index.js
  var defaults = {
    "eyebrow": "Our story",
    "heading": "Twelve years at the wheel on Mossgate Lane",
    "note": "We started Mossgate Pottery because we wanted plates that felt good to hold and didn't chip in the dishwasher. We still make every piece in the back room, a few steps from the counter where you buy it.\n\nThis page is the long version: the kilns, the orders, the mistakes, and the people who stayed.",
    "signName": "Founder names",
    "signRole": "Founders",
    "founder": {
      "type": "image",
      "src": "",
      "alt": "",
      "fitMode": "cover",
      "focalX": 50,
      "focalY": 50
    },
    "timelineLabel": "Timeline",
    "years": [
      {
        "year": "2014",
        "title": "A shared kiln and forty mugs",
        "story": "We rented two shelves in a community kiln and spent the winter throwing mugs in a spare bedroom. Forty survived the first firing. We sold them at the Saturday market and spent the money on more clay.",
        "caption": "",
        "photo": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "2016",
        "title": "Our first café order",
        "story": "A café on the high street asked for two hundred cups in one glaze. It took four months and three test batches before the colour matched from cup to cup. Most of those cups are still on their shelves.",
        "caption": "",
        "photo": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "2018",
        "title": "A shopfront on Mossgate Lane",
        "story": "We took over an old bike shop with a workshop at the back. The front became the shop and the back became the studio. You can still see tyre marks on the floorboards if you look.",
        "caption": "",
        "photo": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "2019",
        "title": "Tuesday evening classes",
        "story": "Neighbours kept stopping to watch through the window, so we put a long table in the studio and started a six-week course. It has been full ever since, and we are slowly working through the waiting list.",
        "caption": "",
        "photo": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "2022",
        "title": "A bigger kiln, and less waste",
        "story": "We replaced our first kiln with a larger, more efficient one and started reclaiming trimmings into fresh clay. Very little of what we cut away ends up in the bin now.",
        "caption": "",
        "photo": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "2025",
        "title": "Two apprentices",
        "story": "Maya and Theo joined as our first apprentices. Between the four of us we make around three hundred pieces a month, and every one still passes through someone's hands at the glazing table.",
        "caption": "",
        "photo": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      }
    ],
    "quote": "We would rather make fewer things and know each one of them.",
    "quoteBy": "Founder name",
    "todayLabel": "Today",
    "closing": "Come and see the studio. The kiln is usually on.",
    "cta": {
      "text": "Visit the shop",
      "link": "#"
    },
    "cta2": {
      "text": "Book a class",
      "link": "#"
    },
    "style": {
      "paper": "#dcd8cd",
      "ink": "#23221e",
      "muted": "#57564e",
      "line": "#b8b3a6",
      "line2": "#8e897d",
      "accent": "#9a3d20",
      "surface": "#cfcabe",
      "base": "#faf8f4",
      "text": "#1c1b18",
      "subtle": "#5f5c55",
      "rule": "#dedad1",
      "highlight": "#b4472a"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 3,
      "photoRatio": "4:3",
      "photoSide": "right",
      "quoteAt": "middle",
      "counter": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-drawn-thread-year-story",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 80, "required": true }, { "path": "note", "maxLength": 600, "required": true }, { "path": "signName", "maxLength": 60 }, { "path": "signRole", "maxLength": 60 }, { "path": "timelineLabel", "maxLength": 24 }, { "path": "years.0.year", "maxLength": 12, "required": true }, { "path": "years.0.title", "maxLength": 60, "required": true }, { "path": "years.0.story", "maxLength": 420, "required": true }, { "path": "years.0.caption", "maxLength": 80 }, { "path": "years.1.year", "maxLength": 12, "required": true }, { "path": "years.1.title", "maxLength": 60, "required": true }, { "path": "years.1.story", "maxLength": 420, "required": true }, { "path": "years.1.caption", "maxLength": 80 }, { "path": "years.2.year", "maxLength": 12, "required": true }, { "path": "years.2.title", "maxLength": 60, "required": true }, { "path": "years.2.story", "maxLength": 420, "required": true }, { "path": "years.2.caption", "maxLength": 80 }, { "path": "years.3.year", "maxLength": 12, "required": true }, { "path": "years.3.title", "maxLength": 60, "required": true }, { "path": "years.3.story", "maxLength": 420, "required": true }, { "path": "years.3.caption", "maxLength": 80 }, { "path": "years.4.year", "maxLength": 12, "required": true }, { "path": "years.4.title", "maxLength": 60, "required": true }, { "path": "years.4.story", "maxLength": 420, "required": true }, { "path": "years.4.caption", "maxLength": 80 }, { "path": "years.5.year", "maxLength": 12, "required": true }, { "path": "years.5.title", "maxLength": 60, "required": true }, { "path": "years.5.story", "maxLength": 420, "required": true }, { "path": "years.5.caption", "maxLength": 80 }, { "path": "quote", "maxLength": 200 }, { "path": "quoteBy", "maxLength": 48 }, { "path": "todayLabel", "maxLength": 16 }, { "path": "closing", "maxLength": 90 }, { "path": "cta.text", "maxLength": 24 }, { "path": "cta2.text", "maxLength": 24 }],
    links: [{ "path": "cta.link", "maxLength": 600 }, { "path": "cta2.link", "maxLength": 600 }],
    slots: [{ "path": "founder", "width": 400, "height": 400, "fit": "cover" }, { "path": "years.0.photo", "width": 1200, "height": 900, "fit": "cover" }, { "path": "years.1.photo", "width": 1200, "height": 900, "fit": "cover" }, { "path": "years.2.photo", "width": 1200, "height": 900, "fit": "cover" }, { "path": "years.3.photo", "width": 1200, "height": 900, "fit": "cover" }, { "path": "years.4.photo", "width": 1200, "height": 900, "fit": "cover" }, { "path": "years.5.photo", "width": 1200, "height": 900, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 16 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
