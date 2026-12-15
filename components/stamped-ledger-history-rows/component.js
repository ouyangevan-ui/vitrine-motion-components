/*! stamped-ledger-history-rows · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var StampedLedgerHistoryRows = (() => {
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

  // components/stamped-ledger-history-rows/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/stamped-ledger-history-rows/src/runtime/scope.js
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

  // components/stamped-ledger-history-rows/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/stamped-ledger-history-rows/src/runtime/media.js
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

  // components/stamped-ledger-history-rows/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/stamped-ledger-history-rows/src/runtime/form.js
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

  // components/stamped-ledger-history-rows/src/runtime/element.js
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

  // components/stamped-ledger-history-rows/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/stamped-ledger-history-rows/src/art.js
  var f = (n) => Math.round(n * 100) / 100;
  var R = (c, x, y, w, h, extra = "") => `<rect class="${c}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${extra}/>`;
  var C = (c, cx, cy, r) => `<circle class="${c}" cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/>`;
  var E = (c, cx, cy, rx, ry) => `<ellipse class="${c}" cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}"/>`;
  var P = (c, d, extra = "") => `<path class="${c}" d="${d}"${extra}/>`;
  var bar = (c, x1, y1, x2, y2, w) => {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, nx = -dy / len * (w / 2), ny = dx / len * (w / 2);
    return P(c, `M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}L${f(x2 - nx)} ${f(y2 - ny)}L${f(x1 - nx)} ${f(y1 - ny)}Z`);
  };
  var parcel = (c, x, y, w, h) => R(c, x, y, w, h) + R("d1", x + w / 2 - 0.6, y, 1.2, h) + R("d1", x, y + h / 2 - 0.6, w, 1.2) + C("d1", x + w / 2, y + h / 2, 1.5);
  function storefront() {
    const far = R("d5", -8, -8, 256, 196) + R("d4", -8, 34, 30, 120) + R("d4", 218, 42, 30, 112) + R("d3", -8, 150, 256, 38) + R("d4", -8, 150, 256, 2);
    let mid = R("d1", 18, 16, 204, 9) + R("d3", 22, 25, 196, 3) + R("d2", 24, 28, 192, 122) + R("d3", 24, 28, 13, 122) + R("d3", 203, 28, 13, 122) + R("d4", 22, 28, 17, 4) + R("d4", 201, 28, 17, 4) + R("d3", 44, 31, 152, 10);
    for (let i = 0; i < 8; i++) {
      const c = i % 2 ? "d4" : "d3", t0 = 40 + i * 20, t1 = t0 + 20, b0 = 34 + i * 21.5, b1 = b0 + 21.5;
      mid += P(c, `M${t0} 44H${t1}L${b1} 62H${b0}Z`) + P(c, `M${b0} 62a${10.75} 4.6 0 0 0 21.5 0Z`);
    }
    let near = "";
    for (const x0 of [44, 146]) {
      near += R("d1", x0, 76, 50, 58) + R("d4", x0 + 4, 96, 42, 2) + R("d4", x0 + 4, 116, 42, 2) + R("d4", x0 - 2, 134, 54, 3);
      const items = [[7, 9, "box"], [6, 8, "jar"], [9, 7, "box"], [6, 9, "jar"], [5, 6, "box"]];
      for (const [shelf, shift] of [[96, 0], [116, 3]]) {
        let x = x0 + 6 + shift;
        items.forEach(([w, h, kind], j) => {
          if (x + w > x0 + 46) return;
          const hh = h - (j + shift) % 3;
          near += kind === "jar" ? R("d3", x, shelf - hh, w, hh) + R("d4", x - 0.6, shelf - hh - 2, w + 1.2, 2.2) : R("d3", x, shelf - hh, w, hh);
          x += w + 2.6;
        });
      }
    }
    near += R("d1", 104, 77, 32, 73) + R("d2", 109, 82, 22, 24) + R("d1", 119.4, 82, 1.2, 24) + R("d2", 110, 112, 20, 32) + C("d5", 129, 110, 2) + R("d4", 99, 148, 42, 3);
    near += R("d1", 110.6, 62, 1.2, 6) + R("d1", 128.2, 62, 1.2, 6) + R("d4", 106, 67, 28, 8) + R("d3", 108, 69, 24, 1.2);
    near += R("d2", 139, 131, 26, 19) + R("d1", 139, 137, 26, 1.4) + R("d1", 139, 143.4, 26, 1.4) + R("d1", 139, 131, 2.2, 19) + R("d1", 162.8, 131, 2.2, 19);
    return { far, mid, near };
  }
  function delivery() {
    const far = R("d5", -8, -8, 256, 196) + P("d4", "M-8 108V90H28L46 72L64 90H72V80H78V90H96V72L118 56L140 72V104H206V94H212V78H219V94H248V130H-8Z") + R("d5", 104, 80, 7, 8) + R("d5", 125, 80, 7, 8) + R("d5", 228, 100, 6, 6);
    const mid = R("d3", -8, 128, 256, 60) + R("d4", -8, 126, 256, 3) + R("d2", -8, 172, 256, 1.6);
    let near = E("d2", 118, 170, 72, 3.2);
    for (const cx of [66, 170]) {
      const cy = 146;
      near += P("d1", `M${cx - 22} ${cy}a22 22 0 1 0 44 0a22 22 0 1 0 -44 0ZM${cx - 18.5} ${cy}a18.5 18.5 0 1 1 37 0a18.5 18.5 0 1 1 -37 0Z`, ' fill-rule="evenodd"');
      for (const a of [0, 60, 120]) near += R("d3", cx - 18, cy - 0.7, 36, 1.4, ` transform="rotate(${a} ${cx} ${cy})"`);
      near += C("d1", cx, cy, 3);
    }
    near += bar("d1", 66, 146, 108, 146, 3.2) + bar("d1", 66, 146, 98, 104, 3) + bar("d1", 108, 146, 96, 98, 3.4) + bar("d1", 98, 105, 148, 103, 3.2) + bar("d1", 108, 146, 147, 112, 3.4) + bar("d1", 148, 99, 151, 116, 4.4) + bar("d1", 151, 114, 170, 146, 3) + bar("d1", 96, 98, 94, 90, 3) + P("d1", "M83 85.5H105L101.5 91H86.5Z") + bar("d1", 148, 100, 141, 88, 3) + bar("d1", 131, 86.5, 146, 86.5, 3) + bar("d1", 150, 121, 197, 121, 3) + bar("d1", 193, 121, 172, 146, 2.4);
    near += parcel("d3", 151, 79, 17, 17) + parcel("d4", 169, 73, 15, 23) + parcel("d3", 185, 82, 12, 14);
    near += R("d2", 146, 94, 52, 26) + R("d1", 146, 101.5, 52, 1.4) + R("d1", 146, 110.5, 52, 1.4) + R("d1", 146, 94, 2.4, 26) + R("d1", 195.6, 94, 2.4, 26);
    return { far, mid, near };
  }
  function workbench() {
    const far = R("d4", -8, -8, 256, 196) + R("d3", -8, 150, 256, 38) + R("d2", -8, 148, 256, 3) + R("d2", 150, 18, 64, 46) + R("d5", 154, 22, 26.5, 17) + R("d5", 183.5, 22, 26.5, 17) + R("d5", 154, 43, 26.5, 17) + R("d5", 183.5, 43, 26.5, 17);
    let mid = R("d3", 18, 46, 100, 4) + R("d3", 18, 78, 100, 4) + P("d2", "M24 50h6l-6 6Z") + P("d2", "M106 50h6v6Z") + P("d2", "M24 82h6l-6 6Z") + P("d2", "M106 82h6v6Z");
    for (const [x, w, h, y] of [[24, 10, 14, 46], [38, 9, 11, 46], [51, 11, 16, 46], [24, 9, 12, 78], [37, 11, 15, 78]]) mid += R("d2", x, y - h, w, h) + R("d1", x - 1, y - h - 2.4, w + 2, 2.4);
    mid += R("d3", 70, 36, 26, 10) + R("d2", 74, 28, 20, 8) + R("d3", 64, 68, 34, 10) + R("d2", 67, 59, 28, 9) + R("d3", 70, 51, 22, 8);
    mid += R("d2", 14, 104, 212, 8) + R("d1", 20, 112, 200, 5) + R("d1", 24, 112, 7, 38) + R("d1", 209, 112, 7, 38) + R("d1", 31, 136, 178, 3);
    let near = P("d5", "M100 58H140L164 104H76Z", ' opacity=".5"') + R("d1", 119.2, -8, 1.6, 54) + P("d1", "M106 44H134L142 58H98Z") + E("d5", 120, 58.6, 6, 2.4);
    near += C("d4", 52, 97, 7) + R("d3", 45.4, 95.6, 13.2, 1.5) + R("d3", 46.4, 99.2, 11.2, 1.3) + bar("d4", 58, 100, 74, 103.4, 1.4);
    near += R("d4", 86, 97, 28, 3) + R("d5", 84, 100, 32, 4);
    near += R("d1", 150, 92, 26, 12) + R("d3", 150, 96, 26, 1.2) + R("d4", 160, 99, 6, 2);
    near += R("d1", 166, 115, 32, 5) + bar("d1", 171, 120, 165, 150, 3) + bar("d1", 193, 120, 199, 150, 3) + R("d1", 168, 136, 30, 2.4);
    return { far, mid, near };
  }
  function counter() {
    let far = R("d4", -8, -8, 256, 196) + R("d3", -8, 44, 256, 3) + R("d3", -8, 78, 256, 3);
    const sizes = [[11, 12], [9, 9], [13, 14], [10, 8], [12, 11], [9, 13]];
    for (const shelf of [44, 78]) {
      let x = shelf === 44 ? 6 : 12, j = shelf === 44 ? 0 : 3;
      while (x < 236) {
        const [w, h] = sizes[j % sizes.length];
        far += R(j % 2 ? "d2" : "d3", x, shelf - h, w, h);
        x += w + 4 + j % 3;
        j++;
      }
    }
    const mid = R("d1", 8, 102, 224, 7) + R("d2", 14, 109, 212, 79) + R("d3", 26, 120, 56, 46) + R("d3", 92, 120, 56, 46) + R("d3", 158, 120, 56, 46);
    let near = P("d1", "M38 102L42 94H68L72 102Z") + R("d1", 53, 63, 4, 32) + R("d1", 32, 61, 46, 3) + C("d1", 55, 62, 3.2);
    for (const cx of [36, 74]) near += bar("d1", cx, 63, cx - 10, 82, 1) + bar("d1", cx, 63, cx + 10, 82, 1) + P("d3", `M${cx - 12} 82a12 5 0 0 0 24 0Z`);
    near += R("d1", 116, 99, 24, 3) + P("d1", "M119 99a9 9 0 0 1 18 0Z") + R("d1", 127.2, 88.4, 1.6, 2) + R("d5", 125.5, 86.4, 5, 2.4);
    near += R("d1", 160, 80, 46, 22) + R("d2", 160, 93.5, 46, 1.4) + R("d4", 177, 97, 12, 2);
    for (let i = 0; i < 7; i++) near += R("d4", 163.5 + i * 5.8, 75.6, 4, 4);
    return { far, mid, near };
  }
  var SCENES = [storefront, delivery, workbench, counter];
  var SCENE_COUNT = SCENES.length;
  function artSvg(kind, id) {
    const pat = `sl-tex-${id}`, vg = `sl-vg-${id}`;
    const { far, mid, near } = SCENES[(kind % 4 + 4) % 4]();
    const svg = (layer, body) => `<svg class="art ${layer}" viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
    return svg("L0", far) + svg("L1", mid) + svg("L2", near) + svg("L3", `<defs><pattern id="${pat}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect class="d5" width="1.3" height="6"/></pattern><radialGradient id="${vg}" cx="50%" cy="50%" r="72%"><stop offset=".62" style="stop-color:var(--k-d1);stop-opacity:0"/><stop offset="1" style="stop-color:var(--k-d1);stop-opacity:.18"/></radialGradient></defs><rect width="240" height="180" fill="url(#${pat})" opacity=".25"/><rect width="240" height="180" fill="url(#${vg})"/>`);
  }

  // components/stamped-ledger-history-rows/src/effect.js
  var MAX_ROWS = 12;
  var SLOTS = 7;
  var SPANS = [["head", 0.14, 0.52], ["ledger", 0.52, 2.45], ["foot", 2.45, 2.72]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { ledger: ["ledger", 0.1], stamp: ["ledger", 0.05], "row-hover": ["ledger", 0.3], tabs: ["ledger", 0.45] };
  var S_FROM = 0.05;
  var S_TO = 0.42;
  var H_FROM = 0.42;
  var H_TO = 0.52;
  var F_TO = 0.18;
  var D_FROM = 0.08;
  var D_TO = 0.24;
  var G_TO = 0.25;
  var T_TO = 0.3;
  var M_LINE = 0.8;
  var M_LAG = 12;
  var HEAD_LINE = 420;
  var HEAD_STEP = 140;
  var LINE_MS = 300;
  var LINE_STEP = 90;
  var WRITE_AT = 60;
  var SQUASH_MS = 220;
  var SHAKE_MS = 220;
  var SPLASH_MS = 420;
  var HIT_GAP = 600;
  var RULER_MS = 320;
  var RULER_OUT = 240;
  var LIFT_MS = 300;
  var TAB_PRESS = 160;
  var FOOT_LINE = 480;
  var FOOT_LAG = 120;
  var RISE_MS = 520;
  var RISE_STEP = 110;
  var BATCH_STEP = 110;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var SOFT = "cubic-bezier(.4,0,.2,1)";
  var LINE_EASE = "cubic-bezier(.6,0,.2,1)";
  var POP_EASE = "cubic-bezier(.3,1.6,.5,1)";
  var RULER_EASE = "cubic-bezier(.3,.7,.2,1)";
  var STAMP_TILT = [-3, -1, 2, -2, 1];
  var PHOTO_TILT = [2, -1.5, 1, -2];
  var artOf = (k) => Math.floor(k / 2) % 4;
  var easeOut = (x) => 1 - (1 - x) ** 3;
  var easeIn = (x) => x ** 2.4;
  var easeOutBack = (x) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
  var u = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
  var DEF = {
    paper: "#f0e8d4",
    ink: "#1b2538",
    muted: "#4d5466",
    rule: "#b9c8cc",
    rule2: "#dcdccb",
    margin: "#b5412f",
    stamp: "#33489a",
    frame: "#fbf7ec",
    stage: "#d9cdb4",
    corner: "#1e1a17",
    tab: "#e4d7b5",
    tabActive: "#c39a3e",
    onTab: "#1b2538",
    ruler: "#e3e7d9",
    draw1: "#4a3a2c",
    draw2: "#7a5f45",
    draw3: "#a88b69",
    draw4: "#c9ae84",
    draw5: "#e6d7b8",
    base: "#faf8f4",
    text: "#1c1b18",
    subtle: "#5f5c55",
    line: "#dedad1",
    highlight: "#b4472a",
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
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var toHsl = ([r, g, b]) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (!d) return [0, 0, l];
    const s = d / (1 - Math.abs(2 * l - 1));
    const h = mx === r ? (g - b) / d % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(h * 60 + 360) % 360, s, l];
  };
  var fromHsl = ([h, s, l]) => {
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2;
    const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [r, g, b].map((v) => (v + m) * 255);
  };
  var turn = (rgb, deg, satMul) => {
    const [h, s, l] = toHsl(rgb);
    return fromHsl([(h + deg + 360) % 360, clamp(s * satMul, 0, 1), l]);
  };
  var rgba = (rgb, a) => `rgba(${rgb.map(Math.round).join(",")},${a})`;
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ru, r2, mg, st, fr, sg, cn, tb, ta, rl, draws;
    const white = WHITE;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const hl = get("highlight");
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.6);
      ru = mixRgb(turn(hl, 0, 0.4), pg, 0.3);
      if (contrast(ru, pg) < 1.12) ru = mixRgb(tx, pg, 0.2);
      r2 = mixRgb(tx, pg, 0.1);
      mg = hl;
      st = turn(hl, 150, 0.8);
      const dark = luminance(pg) < 0.25;
      fr = mixRgb(white, pg, dark ? 0.12 : 0.7);
      sg = mixRgb(tx, pg, 0.18);
      cn = tx;
      tb = mixRgb(tx, pg, 0.12);
      ta = mixRgb(hl, pg, 0.35);
      rl = mixRgb(hl, pg, 0.12);
      draws = [0.85, 0.65, 0.45, 0.3, 0.15].map((p) => mixRgb(tx, pg, p));
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : best(pg, [ink, base, text]);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const rule = get("rule"), rule2 = get("rule2");
      ru = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.2);
      r2 = within(rule2, pg, 1.03, 1.6) && contrast(rule2, pg) < contrast(ru, pg) ? rule2 : mixRgb(ru, pg, 0.5);
      mg = get("margin");
      st = get("stamp");
      const frame = get("frame");
      fr = within(frame, pg, 1, 1.5) || luminance(frame) > 0.6 && luminance(pg) > 0.4 ? frame : mixRgb(white, pg, luminance(pg) < 0.25 ? 0.12 : 0.7);
      sg = get("stage");
      cn = get("corner");
      tb = get("tab");
      ta = get("tabActive");
      rl = get("ruler");
      rl = within(rl, pg, 1, 1.35) ? rl : mixRgb(tx, pg, 0.07);
      draws = ["draw1", "draw2", "draw3", "draw4", "draw5"].map(get);
      if (dist(draws[0], draws[4]) < 40) draws = [0.85, 0.65, 0.45, 0.3, 0.15].map((p) => mixRgb(tx, pg, p));
    }
    tx = lift(tx, pg, 7);
    mu = lift(mu, pg, 4.5);
    mg = lift(mg, pg, 4.5);
    if (dist(st, mg) < 28) st = turn(mg, 150, 0.8);
    st = lift(st, pg, 4.5);
    if (contrast(ta, pg) < 1.15) ta = mixRgb(mg, pg, 0.45);
    if (contrast(cn, fr) < 3) cn = lift(tx, fr, 3);
    if (contrast(tx, rl) < 7) rl = mixRgb(tx, pg, 0.05);
    const ci = lift(best(fr, [tx, get("ink"), get("text")]), fr, 7);
    const tt = lift(best(tb, [tx, get("ink"), get("text"), pg]), tb, 4.5);
    const ot = lift(best(ta, [get("onTab"), tx, pg]), ta, 4.5);
    const bf = lift(best(tx, [pg, fr]), tx, 4.5);
    let hb = mixRgb(mg, tx, 0.3);
    if (contrast(bf, hb) < 4.5) hb = tx;
    const darkPage = luminance(pg) < 0.25;
    const bl = mixRgb(st, pg, darkPage ? 0.45 : 0.22), sp = mixRgb(st, pg, 0.6);
    const out = { pg, tx, mu, ru, r2, mg, st, fr, sg, cn, tb, ta, rl, ci, tt, ot, bf, hb, bl, sp };
    const plan = Object.fromEntries(Object.entries(out).map(([k, v]) => [k, hexOf(v)]));
    draws.forEach((v, i) => {
      plan[`d${i + 1}`] = hexOf(v);
    });
    plan.sh = rgba(tx, 0.18);
    plan.sh2 = rgba(tx, 0.28);
    return plan;
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, "Courier Prime", "Courier New", ui-monospace, Consolas, monospace))';
  var HAND = 'var(--chapter-font-hand, "Segoe Print", "Bradley Hand", "Ink Free", "Comic Neue", cursive)';
  var noise = (seed, size, a, b) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.6' numOctaves='2' seed='${seed}'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 ${a} ${b}'/></filter><rect width='${size}' height='${size}' filter='url(#n)'/></svg>`)}")`;
  var NOISE = noise(7, 90, -3.4, 2.95);
  var BLOT = noise(3, 70, -4.2, 2.6);
  var DECKLE = [
    "conic-gradient(from 123.69deg at 50% 0,#000 112.62deg,#0000 0) top/6px 2px repeat-x",
    "conic-gradient(from -56.31deg at 50% 100%,#000 112.62deg,#0000 0) bottom/6px 2px repeat-x",
    "conic-gradient(from 33.69deg at 0 50%,#000 112.62deg,#0000 0) left/2px 6px repeat-y",
    "conic-gradient(from 213.69deg at 100% 50%,#000 112.62deg,#0000 0) right/2px 6px repeat-y",
    "linear-gradient(#000 0 0) center/calc(100% - 4px) calc(100% - 4px) no-repeat"
  ].join(",");
  var K = "var(--k,1)";
  var FF = "var(--F,1)";
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;overflow-x:clip;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--rule);
  outline:0 none var(--rule2);caret-color:var(--margin);text-decoration-color:var(--stamp);
  --sx:-12px;--sy:-22px;--sc:.55;--sr:-12deg;--fr:7deg;--fs:.06}
.chapter.narrow{padding-inline:16px;--sx:-8px;--sy:-14px;--sc:.35;--fr:4deg;--fs:.04}
.chapter.flat{--sr:-6deg}
.chapter.lite{--sx:0px;--sy:0px;--sc:.3;--sr:0deg;--fr:0deg;--fs:0}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--frame);border-left-color:var(--stage);border-right-color:var(--corner);border-bottom-color:var(--tab);
  outline:0 none var(--tab-active);caret-color:var(--on-tab);text-decoration-color:var(--ruler)}
.head{max-inline-size:760px;border:0 solid var(--draw1);border-left-color:var(--draw2);border-right-color:var(--draw3);border-bottom-color:var(--draw4);
  outline:0 none var(--draw5);caret-color:var(--base);text-decoration-color:var(--text)}
.eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mg)}
.eyebrow>span:last-child{min-inline-size:0;overflow-wrap:anywhere}
.tick{flex:none;inline-size:24px;block-size:4px;border-top:1px solid var(--k-mg);border-bottom:1px solid var(--k-mg)}
.heading{margin:0;font:400 clamp(40px,4.8cqi,72px)/1.04 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:break-word;text-wrap:balance}
.narrow .heading{font-size:34px;line-height:1.08}
.intro{margin:18px 0 0;max-inline-size:560px;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.narrow .intro{font-size:16px}
.ledger{position:relative;margin-top:calc(64px * var(--k-d));border:0 solid var(--subtle);border-left-color:var(--line);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.tabbed .ledger{display:grid;grid-template-columns:minmax(0,1fr) 72px}
.book{position:relative;min-inline-size:0;--mx:168px}
.narrow .book{--mx:0px}
.topline{position:absolute;left:0;right:0;top:0;block-size:1.5px;background:var(--k-tx);transform-origin:0 50%;transform:scaleX(var(--t,1))}
.mgl{position:absolute;top:0;bottom:0;left:var(--mx);inline-size:1px;background:var(--k-mg);transform-origin:50% 0;transform:scaleY(var(--m1,1))}
.mgl+.mgl{left:calc(var(--mx) + 4px);transform:scaleY(var(--m2,1))}
.ruler{position:absolute;left:0;right:0;top:0;block-size:0;z-index:0;pointer-events:none;background-color:var(--k-rl);
  background-image:repeating-linear-gradient(90deg,var(--k-ru) 0 1px,transparent 1px 16px);background-size:100% 6px;background-repeat:no-repeat;
  transform-origin:0 0;transform:translateY(0) scale(1,0)}
.ruler.glide{transition:transform ${RULER_MS}ms ${RULER_EASE},height ${RULER_MS}ms ${RULER_EASE}}
.ruler.out{transition:transform ${RULER_OUT}ms ease-in}
.rows{position:relative;z-index:1;margin:0;padding:1.5px 0 0;list-style:none}
.row{position:relative;display:grid;grid-template-columns:200px minmax(0,1fr);align-items:start;padding:calc(36px * var(--k-d)) 0}
.row.has{grid-template-columns:200px minmax(0,1fr) 300px}
.gl{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ru);transform-origin:0 50%;transform:scaleX(var(--g,1))}
.yc{position:relative;z-index:2;margin:0;padding-right:52px;text-align:right;min-inline-size:0}
.sw{position:relative;display:inline-block;max-inline-size:148px;vertical-align:top}
.shd{position:absolute;inset:0;border-radius:10px;background:rgba(0,0,0,.1);pointer-events:none;
  box-shadow:0 0 0 3px rgba(0,0,0,.05),0 0 0 7px rgba(0,0,0,.03),0 0 22px 10px rgba(0,0,0,.06);
  opacity:calc(.9 * (1 - ${K}));transform:translate(calc(16px * (1 - ${K})),calc(26px * (1 - ${K}))) scale(calc(1 + .3 * (1 - ${K}))) rotate(var(--tilt))}
.lite .shd,.still .shd{display:none}
.stamp{position:relative;display:inline-block;max-inline-size:148px;box-sizing:border-box;padding:6px 12px;font:600 var(--sf,24px)/1.2 ${MONO};font-variant-numeric:tabular-nums;letter-spacing:.04em;
  color:var(--k-st);text-align:center;overflow-wrap:anywhere;transform-origin:50% 50%;
  transform:translate(calc(var(--sx) * (1 - ${K})),calc(var(--sy) * (1 - ${K}))) scale(calc(1 + var(--sc) * (1 - ${K}))) rotate(calc(var(--tilt) + var(--sr) * (1 - ${K})))}
.stamp>.fr{position:absolute;inset:0;border:2px solid var(--k-st);border-radius:6px;pointer-events:none;
  -webkit-mask-image:${NOISE};mask-image:${NOISE};-webkit-mask-size:90px 90px;mask-size:90px 90px}
.stamp>.fr::after{content:"";position:absolute;inset:2px;border:1px solid var(--k-st);border-radius:4px}
.stamp>.bl{position:absolute;inset:-4px;border:3px solid var(--k-bl);border-radius:9px;pointer-events:none;opacity:var(--h,1);
  -webkit-mask-image:${BLOT};mask-image:${BLOT};-webkit-mask-size:70px 70px;mask-size:70px 70px}
.stamp>.spl{position:absolute;inset:-2px;border:4px solid var(--k-sp);border-radius:7px;pointer-events:none;opacity:0}
.stamp>.sy{position:relative}
.tc{min-inline-size:0;max-inline-size:620px}
.rt{margin:0;font:400 clamp(24px,2.2cqi,32px)/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word;text-wrap:balance}
.rx{margin:10px 0 0;font:400 17px/32px ${BODY};color:var(--k-tx);overflow-wrap:break-word;
  background-image:repeating-linear-gradient(180deg,transparent 0 31px,var(--k-r2) 31px 32px)}
.unwr{clip-path:inset(0 100% 0 0)}
.ph{position:relative;margin:0 0 0 40px;inline-size:260px;transform-origin:0 0;transform:rotate(var(--pt));transition:transform ${LIFT_MS}ms ${RULER_EASE}}
.ph.lift{transform:rotate(calc(var(--pt) + 1.5deg)) translateY(-3px)}
.fall{position:relative;transform-origin:50% 0;
  transform:translateY(calc(-44px * (1 - ${FF}))) rotate(calc(var(--fr) * (1 - ${FF}))) scale(calc(1 + var(--fs) * (1 - ${FF})))}
.s1,.s2,.s3{position:absolute;inset:0;pointer-events:none}
.s1{box-shadow:0 16px 26px var(--k-sh);opacity:calc(1 - ${FF})}
.s2{box-shadow:0 3px 6px var(--k-sh);opacity:${FF}}
.s3{box-shadow:0 10px 20px var(--k-sh2);opacity:0;transition:opacity ${LIFT_MS}ms}
.ph.lift .s3{opacity:1}
.pp{position:relative;padding:10px 10px 34px;background:var(--k-fr);-webkit-mask:${DECKLE};mask:${DECKLE}}
.pic{position:relative;aspect-ratio:4 / 3;background:var(--k-sg);overflow:hidden}
.pic.drawn{background:var(--k-fr)}
.pic>.art{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block}
.pic>img{position:relative;scale:calc(1.05 - .05 * var(--de,1))}
.art .d1{fill:var(--k-d1)}.art .d2{fill:var(--k-d2)}.art .d3{fill:var(--k-d3)}.art .d4{fill:var(--k-d4)}.art .d5{fill:var(--k-d5)}
.art.L0{opacity:var(--a0,1);transform:translateY(calc(var(--pv,0) * 1px))}
.art.L1{opacity:var(--a1,1)}
.art.L2{opacity:var(--a2,1);transform:translateX(calc(var(--nx,0) * 1px))}
.art.L3{opacity:var(--a0,1)}
.chapter:not(.still):not(.lite) .art.L0{will-change:transform}
.live .stamp,.live .shd,.live .fall,.live .art,.live .yel,.live .wht,.live .pic>img{will-change:transform,opacity}
.yel,.wht{position:absolute;inset:0;pointer-events:none}
.yel{background:var(--k-d4);opacity:var(--dy,0)}
.wht{background:var(--k-fr);opacity:var(--dw,0)}
.cn{position:absolute;inline-size:18px;block-size:18px;fill:var(--k-cn);overflow:visible}
.cn.a{left:7px;top:7px;scale:var(--c0,1)}.cn.b{right:7px;top:7px;transform:rotate(90deg);scale:var(--c1,1)}
.cn.c{right:7px;bottom:31px;transform:rotate(180deg);scale:var(--c2,1)}.cn.d{left:7px;bottom:31px;transform:rotate(270deg);scale:var(--c3,1)}
.cap{position:absolute;left:10px;right:10px;bottom:0;block-size:34px;margin:0;font:400 15px/34px ${HAND};color:var(--k-ci);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cap.small{font-size:13px}
.ph.empty:not(.drop){position:absolute;left:0;top:0;inline-size:0;block-size:0;margin:0;overflow:hidden;clip-path:inset(50%);pointer-events:none}
.ph.drop .pic{background:var(--k-pg);box-shadow:inset 0 0 0 1px var(--k-ru)}
.keep{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
.stash{position:absolute;left:0;bottom:6px;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:12px;line-height:14px}
.chapter.mid .row.has{grid-template-columns:200px minmax(0,1fr)}
.chapter.mid .row.has>.ph{grid-column:2;margin:22px 0 0 auto;inline-size:min(260px,70%)}
.narrow .row,.narrow .row.has{display:block;padding:calc(28px * var(--k-d)) 0 calc(28px * var(--k-d)) 21px}
.narrow .yc{padding:0;margin-bottom:10px;text-align:left}
.narrow .sw,.narrow .stamp{max-inline-size:100%}
.narrow .stamp{--sf:20px}
.narrow .rt{font-size:22px}
.narrow .rx{margin-top:8px;font-size:15.5px;line-height:28px;background-image:repeating-linear-gradient(180deg,transparent 0 27px,var(--k-r2) 27px 28px)}
.narrow .ph{margin:16px 2px 0 auto;inline-size:calc(72% - 4px)}
.tabs{align-self:start;position:sticky;top:96px;display:flex;flex-direction:column;gap:6px;padding:8px 0;overflow:hidden}
.short .tabs{top:24px}
.still .tabs{position:relative;top:auto}
.tab{position:relative;display:block;inline-size:56px;padding:12px 0 12px 16px;margin:0;border:1px solid var(--k-ru);border-left:0;border-radius:0 6px 6px 0;
  background:var(--k-tb);color:var(--k-tt);font:500 12px/1 ${MONO};letter-spacing:.06em;writing-mode:vertical-rl;text-align:center;cursor:pointer;
  transform:translateX(-16px);transition:transform .2s ${SOFT},background-color .2s,color .2s}
.tab:hover{transform:translateX(-12px)}
.tab[aria-current="true"]{transform:translateX(-4px);background:var(--k-ta);color:var(--k-ot)}
.tab:focus-visible{outline:2px solid var(--k-st);outline-offset:-4px}
.foot{position:relative;padding-left:200px;border:0 solid transparent}
.tabbed .foot{margin-right:72px}
.narrow .foot{padding-left:0}
.sl{display:block;block-size:1.5px;background:var(--k-tx);transform-origin:0 50%}
.sl+.sl{margin-top:4px}
.fr2{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px 40px;margin-top:40px}
.footnote{margin:0;flex:1 1 320px;max-inline-size:640px;font:400 clamp(22px,2cqi,30px)/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word}
.narrow .footnote{font-size:20px;flex-basis:100%}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:50px;padding:8px 24px;box-sizing:border-box;border-radius:999px;
  background:var(--k-tx);color:var(--k-bf);font:600 15px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .16s}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .16s}
a.cta:hover{background:var(--k-hb)}
a.cta:hover svg{transform:translateX(4px)}
a.cta:active{transform:translateY(1px)}
a.cta:focus-visible{outline:2px solid var(--k-st);outline-offset:3px}
.narrow .cta{inline-size:100%}
.still *{transition:none!important}
@media print{
  .row,.book{--k:1!important;--h:1!important;--g:1!important;--F:1!important;--c0:1!important;--c1:1!important;--c2:1!important;--c3:1!important;--de:1!important;--dw:0!important;--dy:0!important;
    --a0:1!important;--a1:1!important;--a2:1!important;--pv:0!important;--nx:0!important;--t:1!important;--m1:1!important;--m2:1!important}
  .unwr,.heading,.intro,.eyebrow,.rt,.rx,.footnote,.cta{clip-path:none!important}
  .sl,.footnote,.cta{transform:none!important;opacity:1!important}
  .spl{opacity:0!important}
}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CORNER = (c) => `<svg class="cn ${c}" viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path d="M0 0H18L0 18Z"/></svg>`;
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var filled = (value) => String(value ?? "").trim().length > 0;
  var hasMedia = (entry) => typeof entry?.src === "string" && entry.src.trim().length > 0 || typeof Blob === "function" && entry?.file instanceof Blob;
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const X = (t) => ((ax * t + bx) * t + cx) * t, Y = (t) => ((ay * t + by) * t + cy) * t, dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 6; i++) {
        const d = dX(t);
        if (Math.abs(d) < 1e-6) break;
        t -= (X(t) - x) / d;
      }
      return Y(clamp(t, 0, 1));
    };
  }
  var writeEase = bezier(0.4, 0, 0.2, 1);
  function decadesOf(years, fmt = (key) => `${key}s`) {
    const nums = years.map((y) => {
      const m = /\d{4}/.exec(String(y ?? ""));
      return m ? Number(m[0]) : null;
    });
    const first = nums.find((v) => v !== null);
    if (first === void 0) return null;
    let last = first;
    const filledNums = nums.map((v) => v === null ? last : last = v);
    const keyOf = (v) => Math.floor(v / 10) * 10;
    const groups = [];
    filledNums.forEach((v, i) => {
      const key = keyOf(v);
      const g = groups[groups.length - 1];
      if (g && g.key === key) g.rows.push(i);
      else groups.push({ key, label: fmt(key), rows: [i] });
    });
    if (groups.length < 2) return null;
    if (groups.length <= 8) return groups.map((g) => ({ label: g.label, rows: g.rows }));
    const n = years.length, out = [];
    for (let s = 0; s < 8; s++) {
      const a = Math.round(s * n / 8), b = Math.round((s + 1) * n / 8);
      if (b <= a) continue;
      const rows = Array.from({ length: b - a }, (_, i) => a + i);
      out.push({ label: nums[a] !== null ? String(nums[a]) : String(years[a] ?? "").trim().slice(0, 8) || String(filledNums[a]), rows });
    }
    return out;
  }
  function modeOf(width, tabs) {
    if (width < 720) return "n";
    const content = Math.min(1200, width - 2 * clamp(width * 0.06, 16, 96));
    return content - (tabs ? 72 : 0) >= 900 ? "w" : "m";
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const editing = ctx.editing === true || Boolean(host?.closest?.("[data-own-editor]"));
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const tabsWanted = motion.tabs !== false, photosOn = motion.photos !== false, tiltOn = motion.tilt !== false, rulerOn = motion.ruler !== false;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `sl${++uid}`;
    const list = (Array.isArray(config.milestones) ? config.milestones : []).slice(0, MAX_ROWS).map((m, k) => ({ m, k })).filter(({ m }) => m && typeof m === "object" && (filled(m.year) || filled(m.title) || filled(m.text)));
    const decadeFmt = (() => {
      let lang = typeof document !== "undefined" && document.documentElement.lang || "en";
      try {
        lang = Intl.getCanonicalLocales(lang)[0] || "en";
      } catch {
        lang = "en";
      }
      const num = new Intl.NumberFormat(lang, { useGrouping: false }), tpl = String(config.decades?.label ?? "").trim();
      return (key) => tpl ? tpl.replace(/{n}/g, num.format(key)) : num.format(key);
    })();
    const decades = decadesOf(list.map(({ m }) => m.year), decadeFmt);
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    const mode = modeOf(widthNow(), tabsWanted && Boolean(decades));
    const narrow = mode === "n";
    const tabsOn = tabsWanted && !narrow && Boolean(decades);
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("mid", mode === "m");
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("flat", !tiltOn);
    chapter.classList.toggle("tabbed", tabsOn);
    chapter.classList.toggle("short", window.innerHeight < 520);
    const vars = {
      pg: plan.pg,
      tx: plan.tx,
      mu: plan.mu,
      ru: plan.ru,
      r2: plan.r2,
      mg: plan.mg,
      st: plan.st,
      fr: plan.fr,
      sg: plan.sg,
      cn: plan.cn,
      tb: plan.tb,
      ta: plan.ta,
      rl: plan.rl,
      ci: plan.ci,
      tt: plan.tt,
      ot: plan.ot,
      bf: plan.bf,
      hb: plan.hb,
      bl: plan.bl,
      sp: plan.sp,
      sh: plan.sh,
      sh2: plan.sh2,
      d1: plan.d1,
      d2: plan.d2,
      d3: plan.d3,
      d4: plan.d4,
      d5: plan.d5
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const hide = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const running = /* @__PURE__ */ new Set(), writers = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0 || writers.size > 0;
    const startLoop = () => {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        const now = lastFrame = performance.now();
        stepWriters(now);
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    };
    scope.add(() => {
      for (const a of [...running]) a.cancel();
      running.clear();
      writers.clear();
    });
    function anim(un, el, frames, duration, delay, easing = SOFT, fill = "backwards") {
      const a = el.animate(frames, { duration, delay, easing, fill });
      running.add(a);
      if (un) un.anims.add(a);
      const end = () => {
        running.delete(a);
        if (un) {
          un.anims.delete(a);
          maybeDone(un);
        }
      };
      a.addEventListener("finish", end);
      a.addEventListener("cancel", end);
      startLoop();
      return a;
    }
    function linesOf(el) {
      const r = el.getBoundingClientRect();
      if (!(r.width > 0)) return null;
      const range = document.createRange();
      range.selectNodeContents(el);
      const rows2 = [];
      for (const q of range.getClientRects()) {
        if (q.width < 1 || q.height < 1) continue;
        const top = q.top - r.top, bot = q.bottom - r.top, right = q.right - r.left, mid = (top + bot) / 2;
        const last = rows2[rows2.length - 1];
        if (last && Math.abs(last.mid - mid) < 4) {
          last.top = Math.min(last.top, top);
          last.bot = Math.max(last.bot, bot);
          last.right = Math.max(last.right, right);
        } else rows2.push({ top, bot, right, mid });
      }
      return rows2.length ? { rows: rows2, w: r.width, h: r.height } : null;
    }
    function staircase(seg, now) {
      const { rows: rows2, w, h } = seg.geo;
      const pts = [];
      let y0 = -8;
      rows2.forEach((row, i) => {
        const p = writeEase((now - seg.starts[i]) / seg.ms);
        const x = p <= 0 ? -24 : p >= 1 ? w + 40 : -24 + p * (row.right + 30);
        const y1 = i === rows2.length - 1 ? h + 10 : (row.bot + rows2[i + 1].top) / 2;
        pts.push(`${x.toFixed(1)}px ${y0.toFixed(1)}px`, `${x.toFixed(1)}px ${y1.toFixed(1)}px`);
        y0 = y1;
      });
      return `polygon(-24px -8px, ${pts.join(", ")}, -24px ${(h + 10).toFixed(1)}px)`;
    }
    function write(un, els, at2, ms, step) {
      const t0 = performance.now() + at2;
      const segs = [];
      let k = 0;
      for (const el of els) {
        const geo = lite ? null : linesOf(el);
        if (!geo) {
          el.classList.remove("unwr");
          anim(un, el, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], ms, at2 + k * step, SOFT);
          k++;
          continue;
        }
        const starts = geo.rows.map((_, i) => t0 + (k + i) * step);
        k += geo.rows.length;
        const seg = { el, geo, starts, ms };
        el.style.clipPath = staircase(seg, t0 - 1);
        el.classList.remove("unwr");
        segs.push(seg);
      }
      if (segs.length) {
        const w = { un, segs, end: t0 + Math.max(0, k - 1) * step + ms };
        writers.add(w);
        if (un) un.writers.add(w);
        startLoop();
      }
    }
    function endWriter(w) {
      for (const seg of w.segs) seg.el.style.clipPath = "";
      writers.delete(w);
      if (w.un) {
        w.un.writers.delete(w);
        maybeDone(w.un);
      }
    }
    function stepWriters(now) {
      for (const w of [...writers]) {
        if (now >= w.end) {
          endWriter(w);
          continue;
        }
        for (const seg of w.segs) seg.el.style.clipPath = staircase(seg, now);
      }
    }
    const units = [];
    const unit = (key, el, hooks, trigger) => {
      const un = { key, el, ...hooks, trigger, state: "idle", y: 0, h: 0, anims: /* @__PURE__ */ new Set(), writers: /* @__PURE__ */ new Set() };
      units.push(un);
      return un;
    };
    function maybeDone(un) {
      if (un.state === "run" && !un.anims.size && !un.writers.size) done(un);
    }
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    wrap.append(head);
    const headWrite = [];
    let eyebrow = null;
    if (filled(config.eyebrow)) {
      eyebrow = make("p", "eyebrow");
      eyebrow.append(hide(make("span", "tick")), ctx.text("span", "", "eyebrow"));
      head.append(eyebrow);
    }
    const h2 = ctx.text("h2", "heading", "heading");
    h2.id = `${id}-h`;
    head.append(h2);
    headWrite.push(h2);
    if (filled(config.intro)) {
      const p = ctx.text("p", "intro", "intro");
      head.append(p);
      headWrite.push(p);
    }
    unit("head", head, {
      pend() {
        eyebrow?.classList.add("unwr");
        for (const el of headWrite) el.classList.add("unwr");
      },
      play(un, at2) {
        if (eyebrow) {
          eyebrow.classList.remove("unwr");
          anim(un, eyebrow, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], HEAD_LINE, at2, SOFT);
        }
        write(un, headWrite, at2 + (eyebrow ? HEAD_STEP : 0), HEAD_LINE, HEAD_STEP);
      },
      done() {
        eyebrow?.classList.remove("unwr");
        for (const el of headWrite) {
          el.classList.remove("unwr");
          el.style.clipPath = "";
        }
      }
    }, 0.8);
    const ledger = make("div", "ledger");
    ledger.dataset.actBlock = "ledger";
    wrap.append(ledger);
    const book = make("div", "book");
    ledger.append(book);
    const topline = hide(make("span", "topline"));
    const m1 = hide(make("span", "mgl")), m2 = hide(make("span", "mgl"));
    const ruler = hide(make("div", "ruler"));
    book.append(topline, m1, m2, ruler);
    const ol = make("ol", "rows");
    if (filled(config.heading)) ol.setAttribute("aria-label", String(config.heading).trim());
    book.append(ol);
    const rows = [];
    const dropBoxes = [];
    list.forEach(({ m, k }, i) => {
      const li = make("li", "row");
      const tilt = tiltOn ? narrow ? clamp(STAMP_TILT[k % 5], -2, 2) : STAMP_TILT[k % 5] : 0;
      const ptilt = tiltOn ? PHOTO_TILT[k % 4] * (narrow ? 0.5 : 1) : 0;
      li.style.setProperty("--tilt", `${tilt}deg`);
      li.style.setProperty("--pt", `${ptilt}deg`);
      ol.append(li);
      const gl = hide(make("span", "gl"));
      li.append(gl);
      const yc = make("p", "yc");
      const sw = make("span", "sw");
      const shd = hide(make("span", "shd"));
      const stamp = make("span", "stamp");
      const bleed = hide(make("span", "bl")), spl = hide(make("span", "spl")), frame = hide(make("span", "fr"));
      const sy = ctx.text("span", "sy", `milestones.${k}.year`);
      const len = String(m.year ?? "").trim().length;
      if (len > 10) stamp.style.setProperty("--sf", narrow ? "14px" : "15px");
      else if (len > 7) stamp.style.setProperty("--sf", narrow ? "16px" : "18px");
      stamp.append(bleed, spl, frame, sy);
      sw.append(shd, stamp);
      yc.append(sw);
      li.append(yc);
      const tc = make("div", "tc");
      const rt = ctx.text("h3", "rt", `milestones.${k}.title`);
      tc.append(rt);
      const texts = [rt];
      if (filled(m.text)) {
        const rx = ctx.text("p", "rx", `milestones.${k}.text`);
        tc.append(rx);
        texts.push(rx);
      }
      li.append(tc);
      const row = {
        k,
        i,
        li,
        gl,
        yc,
        stamp,
        spl,
        tc,
        tilt,
        texts,
        fig: null,
        fall: null,
        art: false,
        cap: null,
        un: { anims: /* @__PURE__ */ new Set(), writers: /* @__PURE__ */ new Set(), state: "row" },
        y: 0,
        h: 0,
        stT: 0,
        glT: 0,
        phT: 0,
        phH: 0,
        spX: 1.2,
        spY: 1.4,
        locked: true,
        seen: true,
        pendWrite: false,
        prevS: 1,
        lastHit: -1e9,
        v: {}
      };
      rows.push(row);
      const media = k < SLOTS ? m.media : null;
      const capOn = filled(m.caption);
      const show = photosOn && (hasMedia(media) || capOn);
      const stashCap = !show && capOn;
      if (k < SLOTS || show) {
        const fig = make("figure", show ? "ph" : "ph empty");
        const fall = make("div", "fall");
        const pp = make("div", "pp");
        let pic;
        const art = show && !hasMedia(media);
        const artHtml = () => artSvg(artOf(k), `${id}-${k}`);
        if (k < SLOTS) {
          pic = ctx.slot(`milestones.${k}.media`, { className: "pic" });
          const img = pic.querySelector("img");
          if (!hasMedia(media)) {
            if (img) {
              img.src = BLANK;
              img.alt = "";
            }
            if (art) {
              pic.insertAdjacentHTML("afterbegin", artHtml());
            }
          } else if (img && !filled(media?.alt)) img.alt = filled(m.title) ? String(m.title) : filled(m.caption) ? String(m.caption) : "";
          const node = pic.querySelector("img,video");
          if (node) {
            node.style.inlineSize = "100%";
            node.style.blockSize = "100%";
          }
        } else {
          pic = make("div", "pic");
          pic.innerHTML = artHtml();
        }
        if (art) {
          pic.classList.add("drawn");
          if (k >= SLOTS || !hasMedia(media)) pic.setAttribute("aria-hidden", "true");
        }
        if (show) pic.append(hide(make("span", "yel")), hide(make("span", "wht")));
        pp.append(pic);
        pp.insertAdjacentHTML("beforeend", ["a", "b", "c", "d"].map(CORNER).join(""));
        if (show && capOn) {
          const cap = ctx.text("figcaption", "cap", `milestones.${k}.caption`);
          pp.append(cap);
          row.cap = cap;
        }
        fall.append(hide(make("span", "s1")), hide(make("span", "s2")), hide(make("span", "s3")), pp);
        fig.append(fall);
        li.append(fig);
        if (show) {
          li.classList.add("has");
          row.fig = fig;
          row.fall = fall;
          row.art = art;
        } else {
          hide(fig);
          dropBoxes.push({ box: pic, fig, li });
        }
      }
      if (stashCap) {
        const s = hide(make("span", "stash"));
        s.append(ctx.text("span", "", `milestones.${k}.caption`));
        li.append(s);
      }
    });
    const tabEls = [];
    let curTab = -1;
    if (tabsOn) {
      const nav = make("nav", "tabs");
      if (filled(config.a11y?.decades)) nav.setAttribute("aria-label", String(config.a11y.decades).trim());
      decades.forEach((d, j) => {
        const b = make("button", "tab", d.label);
        b.type = "button";
        if (filled(config.a11y?.jump)) b.setAttribute("aria-label", String(config.a11y.jump).trim().replace(/{label}/g, d.label));
        b.tabIndex = j === 0 ? 0 : -1;
        scope.listen(b, "click", () => jumpTo(j));
        scope.listen(b, "keydown", (e) => {
          const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
          const edge = e.key === "Home" ? 0 : e.key === "End" ? tabEls.length - 1 : -1;
          if (!step && edge < 0) return;
          e.preventDefault();
          const next = edge >= 0 ? edge : (j + step + tabEls.length) % tabEls.length;
          tabEls.forEach((x, n) => {
            x.tabIndex = n === next ? 0 : -1;
          });
          tabEls[next].focus();
        });
        nav.append(b);
        tabEls.push(b);
      });
      ledger.append(nav);
    }
    if (filled(config.decades?.label)) {
      const keep = ctx.text("span", "keep", "decades.label");
      keep.setAttribute("aria-hidden", "true");
      ledger.append(keep);
    }
    for (const key of ["decades", "jump"]) if (filled(config.a11y?.[key])) {
      const keep = ctx.text("span", "keep", `a11y.${key}`);
      keep.setAttribute("aria-hidden", "true");
      ledger.append(keep);
    }
    const rowTab = (i) => decades ? decades.findIndex((d) => d.rows.includes(i)) : -1;
    function setTab(j) {
      if (j === curTab) return;
      curTab = j;
      tabEls.forEach((b, n) => {
        if (n === j) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
    }
    let jump = null;
    function jumpTo(j) {
      const row = rows[decades[j].rows[0]];
      if (!row) return;
      const y = clamp(chapY + row.y - 0.22 * vh, 0, maxScroll());
      lockAt(y, false);
      jump = { row, y, at: performance.now() };
      window.scrollTo({ top: y, behavior: still ? "instant" : "smooth" });
      if (still) {
        tick();
        jump = null;
      }
    }
    function pressStamp(row, ms = TAB_PRESS, from = 0.94) {
      if (still || lite) return;
      anim(row.un, row.stamp, [{ scale: String(from) }, { scale: "1" }], ms, 0, "ease-out", "none");
    }
    const foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    wrap.append(foot);
    const s1 = hide(make("span", "sl")), s2 = hide(make("span", "sl"));
    foot.append(s1, s2);
    const rise = [];
    if (filled(config.footnote) || filled(config.cta?.text)) {
      const fr2 = make("div", "fr2");
      if (filled(config.footnote)) {
        const p = ctx.text("p", "footnote", "footnote");
        fr2.append(p);
        rise.push(p);
      }
      if (filled(config.cta?.text)) {
        const href = ctx.href("cta.link");
        const a = make(href ? "a" : "span", "cta");
        if (href) a.setAttribute("href", href);
        a.append(ctx.text("span", "", "cta.text"));
        a.insertAdjacentHTML("beforeend", ARROW);
        fr2.append(a);
        rise.push(a);
      }
      foot.append(fr2);
    }
    unit("foot", foot, {
      pend() {
        s1.style.transform = s2.style.transform = "scaleX(0)";
        for (const el of rise) el.style.clipPath = "inset(0 0 100% 0)";
      },
      play(un, at2) {
        s1.style.transform = s2.style.transform = "";
        for (const el of rise) el.style.clipPath = "";
        anim(un, s1, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], FOOT_LINE, at2, LINE_EASE);
        anim(un, s2, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], FOOT_LINE, at2 + FOOT_LAG, LINE_EASE);
        rise.forEach((el, j) => anim(un, el, [{ transform: "translateY(10px)", opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: "none", opacity: 1 }], RISE_MS, at2 + 240 + j * RISE_STEP, SOFT));
      },
      done() {
        s1.style.transform = s2.style.transform = "";
        for (const el of rise) el.style.clipPath = "";
      }
    }, 0.9);
    for (const un of units) if (memo.has(un.key)) un.state = "done";
    function prep(un) {
      if (un.state !== "idle" || still || editing) return;
      un.state = "pend";
      un.pend();
    }
    function play(un, at2) {
      if (un.state !== "pend") return;
      un.state = "run";
      memo.add(un.key);
      un.play(un, at2);
      maybeDone(un);
    }
    function done(un) {
      if (un.state === "done") return;
      const wasIdle = un.state === "idle";
      un.state = "done";
      memo.add(un.key);
      for (const w of [...un.writers]) {
        for (const seg of w.segs) seg.el.style.clipPath = "";
        writers.delete(w);
      }
      un.writers.clear();
      for (const a of [...un.anims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      un.anims.clear();
      if (!wasIdle) un.done();
    }
    const settleUnit = (un) => {
      if (un.state !== "done") done(un);
    };
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const topIn = (el) => {
      let y = 0, n = el;
      while (n && n !== chapter) {
        y += n.offsetTop;
        n = n.offsetParent;
      }
      return y;
    };
    let vh = window.innerHeight, maxS = maxScroll(), chapY = 0, bookY = 0, bookH = 1;
    function measure() {
      vh = window.innerHeight || 1;
      maxS = maxScroll();
      chapY = chapter.getBoundingClientRect().top + window.scrollY;
      bookY = chapY + topIn(book);
      bookH = Math.max(1, book.offsetHeight);
      for (const row of rows) {
        row.y = topIn(row.li);
        row.h = row.li.offsetHeight;
        row.stT = chapY + topIn(row.stamp);
        row.glT = chapY + row.y + row.h - 1;
        if (row.fall) {
          row.phT = chapY + topIn(row.fall);
          row.phH = row.fall.offsetHeight;
        }
        const w = row.stamp.offsetWidth || 80, h = row.stamp.offsetHeight || 36;
        row.spX = 1 + 18 / w;
        row.spY = 1 + 18 / h;
      }
      for (const un of units) {
        un.y = topIn(un.el);
        un.h = un.el.offsetHeight;
      }
    }
    const span = (y, a, b) => a >= maxS - 0.5 ? 1 : clamp((y - a) / Math.max(1, Math.min(b, maxS) - a), 0, 1);
    const at = (y, top, from, to) => span(y, top - vh + from * vh, top - vh + to * vh);
    let armed = false, tlLocked = true, tlSeen = true, lastY = window.scrollY, pose = null;
    const DEFAULTS = { "--k": 1, "--h": 1, "--g": 1, "--F": 1, "--c0": 1, "--c1": 1, "--c2": 1, "--c3": 1, "--de": 1, "--dw": 0, "--dy": 0, "--a0": 1, "--a1": 1, "--a2": 1, "--pv": 0, "--nx": 0 };
    const bookV = {};
    function put(el, store, name, value) {
      const old = store[name];
      if (old === void 0 ? value === DEFAULTS[name] || (name[2] === "t" || name[2] === "m") && value === 1 : old === value) return;
      if (old !== void 0 && Math.abs(old - value) < 1e-3 && value !== 0 && value !== 1) return;
      store[name] = value;
      el.style.setProperty(name, value.toFixed(4));
    }
    function clearVars(row) {
      for (const name of Object.keys(row.v)) row.li.style.removeProperty(name);
      row.v = {};
    }
    function clearBook() {
      for (const name of Object.keys(bookV)) {
        book.style.removeProperty(name);
        delete bookV[name];
      }
    }
    const visibleAt = (top, h, y) => top < y + vh && top + h > y;
    function rowValues(row, y) {
      const out = {};
      const s = at(y, row.stT, S_FROM, S_TO);
      out.s = s;
      out["--k"] = easeIn(s);
      out["--h"] = at(y, row.stT, H_FROM, H_TO);
      out["--g"] = easeOut(at(y, row.glT, 0, G_TO));
      if (row.fall) {
        const f2 = at(y, row.phT, 0, F_TO), d = at(y, row.phT, D_FROM, D_TO);
        out["--F"] = easeOut(f2);
        if (lite) {
          out["--dw"] = 1 - d;
        } else {
          for (let j = 0; j < 4; j++) out[`--c${j}`] = easeOutBack(u(f2, 0.7 + 0.06 * j, 0.82 + 0.06 * j));
          if (row.art) {
            out["--a0"] = u(d, 0, 0.5);
            out["--a1"] = u(d, 0.2, 0.75);
            out["--a2"] = u(d, 0.45, 1);
            out["--nx"] = 8 * (1 - out["--F"]);
            out["--pv"] = 4 - 8 * clamp((vh - (row.phT - y)) / (vh + row.phH), 0, 1);
          } else {
            out["--de"] = easeOut(d);
            out["--dy"] = 0.5 * (1 - u(d, 0.25, 0.9));
            out["--dw"] = 0.95 * (1 - easeOut(u(d, 0, 0.7)));
          }
        }
      }
      return out;
    }
    function hit(row) {
      anim(row.un, row.stamp, [{ scale: "1", easing: "ease-out" }, { scale: "1.06 .92", offset: 0.45, easing: POP_EASE }, { scale: "1" }], SQUASH_MS, 0, "linear", "none");
      if (lite) return;
      const shake = [{ translate: "0 0" }, { translate: "0 2px", offset: 0.25 }, { translate: "0 -1px", offset: 0.6 }, { translate: "0 0" }];
      for (const el of [row.tc, row.fall, row.gl]) if (el) anim(row.un, el, shake, SHAKE_MS, 0, "ease-out", "none");
      anim(row.un, row.yc, [{ translate: "0 0" }, { translate: "0 1px", offset: 0.3 }, { translate: "0 0" }], SHAKE_MS, 0, "ease-out", "none");
      anim(row.un, row.spl, [{ transform: "scale(1)", opacity: 0.85 }, { transform: `scale(${row.spX.toFixed(3)},${row.spY.toFixed(3)})`, opacity: 0 }], SPLASH_MS, 0, "cubic-bezier(.2,.7,.3,1)", "none");
    }
    function pendWrite(row) {
      if (still || editing || row.pendWrite) return;
      row.pendWrite = true;
      for (const el of row.texts) el.classList.add("unwr");
    }
    function startWrite(row, delay) {
      row.pendWrite = false;
      const tok = row.wtok = {};
      scope.later(() => {
        if (row.wtok === tok) {
          row.wtok = null;
          write(row.un, row.texts, 0, LINE_MS, LINE_STEP);
        }
      }, delay);
    }
    function finishRow(row) {
      row.wtok = null;
      if (row.live) {
        row.live = false;
        row.li.classList.remove("live");
      }
      if (row.pendWrite) {
        row.pendWrite = false;
        for (const el of row.texts) el.classList.remove("unwr");
      }
      for (const w of [...row.un.writers]) {
        for (const seg of w.segs) seg.el.style.clipPath = "";
        writers.delete(w);
        row.un.writers.delete(w);
      }
      for (const a of [...row.un.anims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      for (const el of row.texts) {
        el.classList.remove("unwr");
        el.style.clipPath = "";
      }
      clearVars(row);
      row.prevS = 1;
    }
    function lockRow(row, seen) {
      row.locked = true;
      row.seen = seen;
      finishRow(row);
    }
    function lockAt(y, here) {
      for (const row of rows) if (visibleAt(chapY + row.y, row.h, y)) lockRow(row, here);
      if (visibleAt(bookY, 2, y)) {
        tlLocked = true;
        tlSeen = here;
      }
      for (const un of units) if (chapY + un.y < y + vh) settleUnit(un);
      if (armed) paintBook(window.scrollY);
    }
    function arm(y, before, jumped) {
      armed = true;
      const ref = jumped ? y : before;
      for (const row of rows) {
        const top = chapY + row.y;
        if (top >= ref + vh) {
          row.locked = false;
          pendWrite(row);
        } else if (top + row.h <= ref) row.locked = false;
        else {
          row.locked = true;
          row.seen = true;
        }
      }
      tlLocked = visibleAt(bookY, 2, ref);
      tlSeen = true;
      for (const un of units) {
        if (un.state !== "idle") continue;
        if (chapY + un.y >= ref + vh) prep(un);
        else done(un);
      }
    }
    function paintBook(y) {
      let t = 1, a = 1, b = 1;
      if (tlLocked && tlSeen && !visibleAt(bookY, 2, y)) tlLocked = false;
      if (tlLocked && visibleAt(bookY, 2, y)) tlSeen = true;
      if (!tlLocked) t = easeOut(at(y, bookY, 0, T_TO));
      const s0 = bookY - M_LINE * vh, s12 = bookY + bookH - M_LINE * vh;
      a = span(y, s0, s12);
      b = span(y, s0 + M_LAG, s12 + M_LAG);
      let ext = 0;
      for (const row of rows) if (row.locked && visibleAt(chapY + row.y, row.h, y)) ext = Math.max(ext, (chapY + row.y + row.h - bookY) / bookH);
      a = Math.max(a, clamp(ext, 0, 1));
      b = Math.max(b, clamp(ext, 0, 1));
      put(book, bookV, "--t", t);
      put(book, bookV, "--m1", a);
      put(book, bookV, "--m2", b);
    }
    function compute(y, down) {
      if (still || !armed) return;
      const now = performance.now();
      for (const row of rows) {
        const top = chapY + row.y, vis = visibleAt(top, row.h, y);
        const posed = pose && pose.k === row.k;
        if (row.locked && !posed) {
          if (vis) row.seen = true;
          else if (row.seen) row.locked = false;
          if (row.locked) continue;
        }
        const yy = posed ? row.stT - vh + (S_FROM + pose.s * (S_TO - S_FROM)) * vh : y;
        const val = rowValues(row, yy);
        for (const [name, value] of Object.entries(val)) if (name !== "s") put(row.li, row.v, name, value);
        const s = val.s;
        const live = (s < 1 || val["--h"] < 1 || row.fall && (val["--F"] < 1 || (val["--a2"] ?? 1) < 1 || (val["--dw"] ?? 0) > 0)) && top < y + 1.3 * vh && top + row.h > y - 0.3 * vh;
        if (live !== row.live) {
          row.live = live;
          row.li.classList.toggle("live", live);
        }
        if (!posed && s >= 1) {
          const crossed = row.prevS < 1 && down;
          if (crossed && now - row.lastHit > HIT_GAP) {
            row.lastHit = now;
            hit(row);
          }
          if (row.pendWrite) startWrite(row, crossed ? WRITE_AT : 0);
        }
        row.prevS = s;
      }
      paintBook(y);
    }
    function scan(y, instant) {
      if (still || !armed) return;
      const top = chapY - y, atEnd = y >= maxS - 2;
      let k = 0;
      for (const un of units) {
        if (un.state !== "pend") continue;
        const t = top + un.y;
        if (instant) {
          if (t < vh) settleUnit(un);
          continue;
        }
        if (t + un.h <= 0) {
          settleUnit(un);
          continue;
        }
        if (t < un.trigger * vh || atEnd && t < vh) {
          play(un, k * BATCH_STEP);
          k++;
        }
      }
    }
    function finishAll() {
      for (const un of units) if (un.state === "run") done(un);
      for (const w of [...writers]) endWriter(w);
      for (const a of [...running]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
    }
    function updateTabs(y) {
      if (!tabsOn) return;
      const line = 0.4 * vh - (chapY - y);
      let j = 0;
      rows.forEach((row) => {
        if (row.y <= line) j = row.i;
      });
      setTab(Math.max(0, rowTab(j)));
    }
    let eventY = window.scrollY, lastEventAt = performance.now(), frameOff = null, hold = null;
    function tick(force = false) {
      const y = window.scrollY;
      const jumped = force || Math.abs(y - lastY) > JUMP * vh;
      if (hold) {
        if (Math.abs(y - hold.y) <= 2) hold.armed = true;
        else if (hold.armed || performance.now() - hold.at > 1500) releaseHold();
      }
      if (!still) {
        if (!armed) {
          if (y !== lastY || force) arm(y, lastY, jumped);
        } else if (jumped) lockAt(y, true);
        compute(y, y > lastY && !jumped);
        scan(y, jumped);
      }
      lastY = y;
      updateTabs(y);
    }
    const request = () => {
      if (frameOff) return;
      frameOff = scope.frame(() => {
        frameOff = null;
        tick();
      });
    };
    let hovered = null, rulerShown = false;
    function showRuler(row, instant) {
      if (!rulerOn && !row.fig) return;
      if (hovered && hovered !== row) hovered.fig?.classList.remove("lift");
      hovered = row;
      if (row.fig && !still) row.fig.classList.add("lift");
      if (!rulerOn) return;
      const y = row.li.offsetTop + ol.offsetTop, h = row.li.offsetHeight;
      if (!rulerShown || instant || still) {
        ruler.classList.remove("glide", "out");
        ruler.style.height = `${h}px`;
        ruler.style.transform = `translateY(${y}px) scale(${still || instant ? 1 : 0},1)`;
        if (!still && !instant) {
          void ruler.offsetWidth;
          ruler.classList.add("glide");
          ruler.style.transform = `translateY(${y}px) scale(1,1)`;
        }
      } else {
        ruler.classList.remove("out");
        ruler.classList.add("glide");
        ruler.style.height = `${h}px`;
        ruler.style.transform = `translateY(${y}px) scale(1,1)`;
      }
      rulerShown = true;
    }
    function hideRuler(instant) {
      hovered?.fig?.classList.remove("lift");
      hovered = null;
      if (!rulerShown) return;
      rulerShown = false;
      const m = /translateY\(([-\d.]+)px\)/.exec(ruler.style.transform);
      ruler.classList.remove("glide");
      if (!instant && !still) ruler.classList.add("out");
      ruler.style.transform = `translateY(${m ? m[1] : 0}px) scale(1,0)`;
    }
    rows.forEach((row) => {
      scope.listen(row.li, "pointerenter", (e) => {
        if (e.pointerType === "touch") return;
        releaseHold();
        showRuler(row);
      });
      scope.listen(row.li, "focusin", () => showRuler(row));
    });
    scope.listen(book, "pointerleave", (e) => {
      if (e.pointerType === "touch") return;
      releaseHold();
      hideRuler(false);
    });
    const openDrops = /* @__PURE__ */ new Set();
    const openDrop = (d) => {
      if (openDrops.has(d)) return;
      openDrops.add(d);
      d.fig.classList.add("drop");
      d.li.classList.add("has");
      measure();
    };
    const closeDrop = (d) => {
      if (!openDrops.has(d)) return;
      openDrops.delete(d);
      d.fig.classList.remove("drop");
      d.li.classList.remove("has");
      measure();
    };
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
      request();
    }, { passive: true });
    scope.listen(window, "beforeprint", () => {
      for (const row of rows) lockRow(row, true);
      tlLocked = true;
      tlSeen = true;
      for (const un of units) settleUnit(un);
      finishAll();
      clearBook();
    });
    let polls = 0;
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        eventY = y;
        lastEventAt = now;
        tick();
      } else if (busy() && now - lastFrame > STALL) finishAll();
      if (jump) {
        if (Math.abs(y - jump.y) < 3 || now - jump.at > 1600) {
          const row = jump.row;
          jump = null;
          pressStamp(row);
        }
      }
      const p = /^(\d+):([\d.]+)$/.exec(host.getAttribute("data-pose") || "");
      const np = p ? { k: Number(p[1]), s: clamp(Number(p[2]), 0, 1) } : null;
      if (JSON.stringify(np) !== JSON.stringify(pose)) {
        pose = np;
        if (pose && !armed) arm(y, y, true);
        const row = pose && rows.find((r) => r.k === pose.k);
        if (row) {
          row.locked = false;
          finishRow(row);
          if (pose.s < 1 && !editing) for (const el of row.texts) el.classList.add("unwr");
        }
        compute(y, false);
      }
      if (++polls % 4 === 0 && (Math.abs(maxScroll() - maxS) > 1 || Math.abs(chapter.getBoundingClientRect().top + window.scrollY - chapY) > 1)) {
        measure();
        compute(window.scrollY, false);
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    let lastW = -1;
    const fitCaptions = () => {
      for (const row of rows) if (row.cap) {
        row.cap.classList.remove("small");
        if (row.cap.scrollWidth > row.cap.clientWidth + 1) row.cap.classList.add("small");
      }
    };
    function relayout() {
      const y = window.scrollY;
      lastW = chapter.clientWidth;
      fitCaptions();
      measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (hovered && rulerShown) showRuler(hovered, true);
      compute(window.scrollY, false);
      updateTabs(window.scrollY);
    }
    const modeChanged = () => modeOf(widthNow(), tabsWanted && Boolean(decades)) !== mode;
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
          compute(window.scrollY, false);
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
    fitCaptions();
    measure();
    updateTabs(window.scrollY);
    function releaseHold() {
      if (!hold) return;
      const h = hold;
      hold = null;
      h.release();
    }
    function settle() {
      releaseHold();
      for (const d of [...openDrops]) closeDrop(d);
      for (const row of rows) if (row.pendWrite) {
        row.pendWrite = false;
        for (const el of row.texts) el.classList.remove("unwr");
      }
      for (const un of units) settleUnit(un);
      finishAll();
      hideRuler(true);
    }
    function posFor(key) {
      const bottom = chapY + chapter.offsetHeight;
      const r = (i) => rows[Math.min(i, rows.length - 1)];
      const docTop = (el) => chapY + topIn(el);
      let y;
      if (key === "head") y = docTop(head) - 0.2 * vh;
      else if (key === "ledger") y = rows.length ? docTop(r(0).li) - 0.2 * vh : docTop(ledger) - 0.2 * vh;
      else if (key === "stamp") y = rows.length ? docTop(r(0).li) - 0.35 * vh : docTop(ledger);
      else if (key === "row-hover") {
        const row = r(2);
        y = row ? docTop(row.li) + row.li.offsetHeight / 2 - 0.5 * vh : docTop(ledger);
      } else if (key === "tabs") y = rows.length ? docTop(r(3).li) - 0.3 * vh : docTop(ledger);
      else y = docTop(foot) - 0.45 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
      return Math.min(maxScroll(), y);
    }
    function holdPreview(key, y) {
      if (key !== "row-hover" || still || !rows.length) return;
      const row = rows[Math.min(2, rows.length - 1)];
      showRuler(row, true);
      hold = { y, at: performance.now(), armed: false, release() {
        hideRuler(false);
      } };
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      settle();
      measure();
      const y = posFor(key);
      lockAt(y, false);
      if (key === "row-hover") holdPreview(key, y);
      return y;
    }
    function go(y) {
      y = clamp(y, 0, maxScroll());
      lockAt(y, false);
      window.scrollTo({ top: y, behavior: "instant" });
      eventY = window.scrollY;
      lastEventAt = performance.now();
      tick(true);
    }
    function reveal(path) {
      const key = String(path || "");
      const m = /^milestones\.(\d+)\.(\w+)/.exec(key);
      settle();
      measure();
      if (m) {
        const row = rows.find((x) => x.k === Number(m[1])) || rows[0];
        if (!row) {
          go(posFor("ledger"));
          return;
        }
        if (m[2] === "media" || m[2] === "caption") {
          const d = dropBoxes.find((x) => x.li === row.li);
          if (d) openDrop(d);
          const box = row.fig || d?.fig || row.li;
          go(chapY + topIn(box) + box.offsetHeight / 2 - vh / 2);
          if (row.fig && !still) {
            row.fig.classList.add("lift");
            scope.later(() => {
              if (hovered !== row) row.fig.classList.remove("lift");
            }, LIFT_MS);
          }
        } else {
          go(chapY + row.y - 0.3 * vh);
          pressStamp(row);
        }
      } else if (/^(footnote|cta)/.test(key)) go(posFor("foot"));
      else go(posFor("head"));
    }
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/stamped-ledger-history-rows/src/index.js
  var defaults = {
    "eyebrow": "Our history",
    "heading": "Four generations, one oven at a time",
    "intro": "We kept a ledger from the first morning. Most of it is flour and butter, but in between are the years that made us. Here are a few.",
    "milestones": [
      {
        "year": "1908",
        "title": "A shop on Mill Lane",
        "text": "Agnes and Walter Brindle rent a narrow shop with one coal oven and sell out of rye loaves by ten every morning.",
        "caption": "Mill Lane, 1908",
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "1921",
        "title": "The second oven",
        "text": "Business doubles after the war. A second oven goes in, and Walter starts baking through the night.",
        "caption": "",
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "1934",
        "title": "Bread by bicycle",
        "text": "Their son Harold begins delivering to farms on a cargo bike. The route is eleven miles and he never misses a Saturday.",
        "caption": "Harold's round, 1934",
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "1940–45",
        "title": "Rationing years",
        "text": "Flour is short, so the shop bakes one plain loaf for the whole street and keeps a tab for anyone who can't pay.",
        "caption": "",
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "1968",
        "title": "The brick oven",
        "text": "Harold's daughter June builds the wood-fired brick oven we still use. The sourdough starter from that winter is still alive.",
        "caption": "June's oven, 1968",
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "1996",
        "title": "Cakes on the counter",
        "text": "June's son Tom adds layer cakes and a small café table. The queue now starts at seven.",
        "caption": "",
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "year": "Today",
        "title": "Still on Mill Lane",
        "text": "Tom and his daughter Rosa run the shop together. Same lane, same oven, and the ledger is on its ninth volume.",
        "caption": "The counter, today",
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      }
    ],
    "footnote": "The ledger is still open. Come in and add a chapter.",
    "cta": {
      "text": "Visit the bakery",
      "link": "#"
    },
    "decades": {
      "label": "{n}s"
    },
    "a11y": {
      "decades": "Decades",
      "jump": "Jump to {label}"
    },
    "style": {
      "paper": "#f0e8d4",
      "ink": "#1b2538",
      "muted": "#4d5466",
      "rule": "#b9c8cc",
      "rule2": "#dcdccb",
      "margin": "#b5412f",
      "stamp": "#33489a",
      "frame": "#fbf7ec",
      "stage": "#d9cdb4",
      "corner": "#1e1a17",
      "tab": "#e4d7b5",
      "tabActive": "#c39a3e",
      "onTab": "#1b2538",
      "ruler": "#e3e7d9",
      "draw1": "#4a3a2c",
      "draw2": "#7a5f45",
      "draw3": "#a88b69",
      "draw4": "#c9ae84",
      "draw5": "#e6d7b8",
      "base": "#faf8f4",
      "text": "#1c1b18",
      "subtle": "#5f5c55",
      "line": "#dedad1",
      "highlight": "#b4472a",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "tabs": true,
      "photos": true,
      "tilt": true,
      "ruler": true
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
    tag: "vt-stamped-ledger-history-rows",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "milestones.0.year", "maxLength": 12, "required": true }, { "path": "milestones.0.title", "maxLength": 70, "required": true }, { "path": "milestones.0.text", "maxLength": 220 }, { "path": "milestones.0.caption", "maxLength": 36 }, { "path": "milestones.1.year", "maxLength": 12, "required": true }, { "path": "milestones.1.title", "maxLength": 70, "required": true }, { "path": "milestones.1.text", "maxLength": 220 }, { "path": "milestones.1.caption", "maxLength": 36 }, { "path": "milestones.2.year", "maxLength": 12, "required": true }, { "path": "milestones.2.title", "maxLength": 70, "required": true }, { "path": "milestones.2.text", "maxLength": 220 }, { "path": "milestones.2.caption", "maxLength": 36 }, { "path": "milestones.3.year", "maxLength": 12, "required": true }, { "path": "milestones.3.title", "maxLength": 70, "required": true }, { "path": "milestones.3.text", "maxLength": 220 }, { "path": "milestones.3.caption", "maxLength": 36 }, { "path": "milestones.4.year", "maxLength": 12, "required": true }, { "path": "milestones.4.title", "maxLength": 70, "required": true }, { "path": "milestones.4.text", "maxLength": 220 }, { "path": "milestones.4.caption", "maxLength": 36 }, { "path": "milestones.5.year", "maxLength": 12, "required": true }, { "path": "milestones.5.title", "maxLength": 70, "required": true }, { "path": "milestones.5.text", "maxLength": 220 }, { "path": "milestones.5.caption", "maxLength": 36 }, { "path": "milestones.6.year", "maxLength": 12, "required": true }, { "path": "milestones.6.title", "maxLength": 70, "required": true }, { "path": "milestones.6.text", "maxLength": 220 }, { "path": "milestones.6.caption", "maxLength": 36 }, { "path": "footnote", "maxLength": 140 }, { "path": "cta.text", "maxLength": 26 }, { "path": "decades.label", "maxLength": 16 }, { "path": "a11y.decades", "maxLength": 32 }, { "path": "a11y.jump", "maxLength": 40 }],
    links: [{ "path": "cta.link", "maxLength": 600 }],
    slots: [{ "path": "milestones.0.media", "width": 1200, "height": 900, "fit": "cover" }, { "path": "milestones.1.media", "width": 1200, "height": 900, "fit": "cover" }, { "path": "milestones.2.media", "width": 1200, "height": 900, "fit": "cover" }, { "path": "milestones.3.media", "width": 1200, "height": 900, "fit": "cover" }, { "path": "milestones.4.media", "width": 1200, "height": 900, "fit": "cover" }, { "path": "milestones.5.media", "width": 1200, "height": 900, "fit": "cover" }, { "path": "milestones.6.media", "width": 1200, "height": 900, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
