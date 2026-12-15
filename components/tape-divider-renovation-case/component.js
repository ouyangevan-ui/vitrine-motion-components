/*! tape-divider-renovation-case · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TapeDividerRenovationCase = (() => {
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

  // components/tape-divider-renovation-case/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/tape-divider-renovation-case/src/runtime/scope.js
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

  // components/tape-divider-renovation-case/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/tape-divider-renovation-case/src/runtime/media.js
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

  // components/tape-divider-renovation-case/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/tape-divider-renovation-case/src/runtime/form.js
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

  // components/tape-divider-renovation-case/src/runtime/element.js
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

  // components/tape-divider-renovation-case/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/tape-divider-renovation-case/src/art.js
  var R = (c, x, y, w, h, extra = "") => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${extra}/>`;
  var P = (c, d, extra = "") => `<path class="${c}" d="${d}"${extra}/>`;
  var E = (c, cx, cy, rx, ry, extra = "") => `<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${extra}/>`;
  var shade = (a) => ` fill-opacity="${a}"`;
  var range = (n) => Array.from({ length: n }, (_, i) => i);
  var doors = (x, y, w, h, n, frame, door, inset = 1.1) => R(frame, x, y, w, h) + range(n).map((i) => {
    const dw = w / n;
    return R(door, (x + i * dw + inset).toFixed(2), y + inset, (dw - 2 * inset).toFixed(2), h - 2 * inset);
  }).join("");
  var gaps = (x, y, w, h, n) => range(n - 1).map((i) => R("gk", (x + (i + 1) * w / n - 0.25).toFixed(2), y, 0.5, h, shade(0.28))).join("");
  var tiles = (x, y, w, h, size) => {
    let out = R("g6", x, y, w, h);
    for (let r = 0; r * size < h - 0.1; r++) for (let c = 0; c * size < w - 0.1; c++) {
      out += R("g2", (x + c * size + 0.3).toFixed(2), (y + r * size + 0.3).toFixed(2), (size - 0.6).toFixed(2), (size - 0.6).toFixed(2), (r + c) % 2 ? shade(0.72) : "");
    }
    return out;
  };
  var ROOMS = [
    () => R("g0", 0, 0, 160, 90) + R("g3", 0, 70, 160, 20) + R("gk", 0, 70, 160, 0.6, shade(0.18)) + R("g6", 96, 16, 30, 28) + R("gk", 96, 16, 30, 28, shade(0.08)) + doors(8, 12, 86, 18, 5, "g5", "g1") + doors(8, 46, 92, 24, 5, "g5", "g1") + R("g3", 6, 43, 96, 3) + R("g3", 108, 10, 22, 60) + R("gk", 108, 10, 22, 60, shade(0.1)) + R("gk", 110, 30, 18, 0.6, shade(0.3)) + R("gk", 126, 16, 1, 10, shade(0.35)) + R("gk", 126, 36, 1, 14, shade(0.35)) + R("g5", 26, 58, 74, 24) + R("g1", 27, 59.5, 72, 21) + R("g3", 22, 55, 82, 3.5) + R("gk", 22, 82, 82, 1.5, shade(0.12)) + R("g6", 48, 3, 64, 2.6) + R("gk", 48, 5.6, 64, 0.5, shade(0.2)),
    () => R("g0", 0, 0, 160, 90) + R("g5", 0, 70, 160, 20) + range(5).map((i) => R("gk", 0, 72 + i * 4, 160, 0.4, shade(0.14))).join("") + tiles(8, 30, 84, 13, 3.25) + R("g5", 8, 15, 84, 1.8) + R("g5", 8, 26, 84, 1.8) + E("g6", 20, 13.6, 4, 1.8) + E("g3", 31, 13.8, 3, 1.6) + E("g6", 64, 24.4, 4.5, 2) + E("g2", 76, 24.6, 3, 1.6) + R("g3", 48, 9, 3, 6) + R("g6", 54, 20.5, 3.4, 5.5) + doors(8, 46, 92, 24, 5, "g2", "g2", 0) + gaps(8, 46, 92, 24, 5) + R("g3", 6, 43, 96, 3) + R("gk", 102, 10, 30, 60) + R("g6", 103.5, 11.5, 12.75, 57) + R("g6", 117.75, 11.5, 12.75, 57) + R("gk", 103.5, 38, 27, 0.8, shade(0.5)) + R("g5", 60, 60, 42, 16) + R("g3", 57, 57, 48, 3.5) + R("gk", 57, 76, 48, 1.4, shade(0.12)) + [64, 81, 98].map((x) => R("gk", x - 0.3, 0, 0.6, 22) + P("g4", `M${x - 5} 27Q${x - 5} 21 ${x} 21Q${x + 5} 21 ${x + 5} 27Z`)).join(""),
    () => R("g0", 0, 0, 160, 90) + P("g6", "M70 0H160V44Z") + P("gk", "M70 0L160 44V46L68 0Z", shade(0.12)) + R("g3", 0, 72, 160, 18) + [40, 80, 120].map((x) => R("g0", x - 0.4, 72, 0.8, 18)).join("") + R("g0", 0, 80.6, 160, 0.8) + R("g1", 20, 22, 26, 26) + R("g6", 22.5, 24.5, 21, 21) + R("gk", 22.5, 24.5, 21, 21, shade(0.06)) + R("g3", 86, 54, 70, 18) + R("g6", 84, 51, 74, 4) + R("gk", 86, 70, 70, 2, shade(0.12)) + R("gk", 84, 20, 74, 0.8, shade(0.6)) + P("g1", "M86 21H104L102 60H88Z") + range(4).map((i) => R("gk", 90 + i * 3.5, 22, 0.5, 37, shade(0.18))).join(""),
    () => R("g0", 0, 0, 160, 90) + P("g6", "M70 0H160V44Z") + P("gk", "M70 0L160 44V46L68 0Z", shade(0.12)) + R("g2", 0, 46, 160, 26) + range(53).map((i) => R("gk", i * 3 + 1.4, 46, 0.35, 26, shade(0.2))).join("") + R("g5", 0, 72, 160, 18) + [76, 81, 86].map((y) => R("gk", 0, y, 160, 0.4, shade(0.16))).join("") + P("g4", "M19 50V30Q19 16 33 16Q47 16 47 30V50Z") + P("g6", "M22 47V30Q22 19 33 19Q44 19 44 30V47Z") + P("g6", "M92 56H150Q150 70 136 71H106Q92 70 92 56Z") + R("gk", 92, 56, 58, 1.6, shade(0.1)) + R("g4", 102, 71, 3, 4) + R("g4", 137, 71, 3, 4) + R("g4", 144, 44, 1.6, 12) + R("g4", 139, 44, 7, 1.6) + P("g3", "M8 64H20L18.5 72H9.5Z") + E("g2", 11, 58, 3, 7, ' transform="rotate(-18 11 58)"') + E("g2", 17, 57, 3, 8, ' transform="rotate(16 17 57)"') + E("g2", 14, 54, 2.6, 8),
    () => R("g0", 0, 0, 160, 90) + R("g6", 0, 0, 160, 40) + R("g5", 118, 22, 26, 22) + P("g5", "M114 24L131 12L148 24Z") + P("g3", "M0 44Q40 38 80 46T160 44V90H0Z") + E("g5", 40, 60, 10, 2.4, shade(0.5)) + E("g5", 92, 70, 14, 3, shade(0.5)) + E("g5", 128, 58, 8, 2, shade(0.5)) + range(12).map((i) => R("g1", 4 + i * 9, 34 + i % 3, 4, 14 - i % 3, i === 5 ? ' transform="rotate(14 24 40)"' : "")).join("") + R("g1", 0, 38, 112, 1.6),
    () => R("g0", 0, 0, 160, 90) + R("g6", 0, 0, 160, 40) + R("g5", 118, 22, 26, 22) + P("g5", "M114 24L131 12L148 24Z") + R("g2", 0, 42, 160, 12) + R("g5", 0, 53, 160, 2) + R("g2", 0, 57, 160, 14) + R("g5", 0, 70, 160, 2) + R("g2", 0, 74, 160, 16) + [12, 30, 52, 96, 140].map((x, i) => E("g2", x, 44 + i % 2, 7, 5) + E("gk", x, 44 + i % 2, 7, 5, shade(0.12))).join("") + P("g3", "M118 44H128L116 90H92Z") + [52, 62, 74, 84].map((y, i) => R("g0", 100 + (3 - i) * 4, y, 14, 0.8)).join(""),
    () => R("g0", 0, 0, 160, 90) + R("g5", 0, 18, 160, 54) + range(18).map((i) => range(6).map((r) => P("g1", `M${i * 9 + r % 2 * 4.5} ${24 + r * 8}l2 2-2 2-2-2z`, shade(0.45))).join("")).join("") + R("g3", 0, 0, 160, 18) + R("gk", 0, 18, 160, 1, shade(0.2)) + R("g6", 98, 28, 22, 22) + R("gk", 108.6, 28, 0.8, 22, shade(0.4)) + R("g3", 0, 72, 160, 18) + R("g1", 24, 52, 52, 16) + R("g1", 20, 58, 8, 14) + R("g1", 72, 58, 8, 14),
    () => R("g0", 0, 0, 160, 90) + R("g6", 0, 0, 160, 72) + [2, 9, 16].map((y) => R("g5", 0, y, 160, 3.5)).join("") + R("g6", 98, 28, 22, 22) + R("gk", 98, 28, 22, 22, shade(0.06)) + R("gk", 108.6, 28, 0.8, 22, shade(0.4)) + R("g5", 0, 72, 160, 18) + E("g3", 52, 80, 40, 5) + R("g2", 24, 52, 52, 16) + R("g2", 20, 58, 8, 14) + R("g2", 72, 58, 8, 14)
  ];
  var NEXT = () => R("g0", 0, 0, 150, 100) + R("g6", 0, 0, 150, 60) + R("g2", 0, 64, 150, 36) + P("gk", "M30 64V34L75 16L120 34V64Z") + P("g6", "M33 62V36L75 19L117 36V62Z") + [52, 75, 98].map((x) => R("gk", x - 0.6, 24, 1.2, 40)).join("") + R("gk", 30, 44, 90, 1.2) + P("g5", "M18 80L40 72H58L54 76H42L22 84Z") + R("g5", 22, 82, 2, 6) + R("g5", 50, 76, 2, 10);
  var svg = (view, body, cls = "art") => `<svg class="${cls}" viewBox="${view}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
  var roomHtml = (pair, side) => svg("0 0 160 90", ROOMS[pair % 4 * 2 + (side === "after" ? 1 : 0)]());
  var nextHtml = () => svg("0 0 150 100", NEXT());
  var KIND_COLOURS = { tile: [2, 4], wood: [5, 1], stone: [3, 6], paint: [6, 3], metal: [4, 1], fabric: [1, 3], glass: [6, 2], plant: [3, 6] };
  var KINDS = Object.keys(KIND_COLOURS);
  var kindOf = (value) => {
    const k = String(value ?? "").trim().toLowerCase();
    return KIND_COLOURS[k] ? k : "paint";
  };
  var TEX = {
    tile: (a) => R("g6", 0, 0, 100, 100) + range(9).map((i) => {
      const x = 2 + i % 3 * 33, y = 2 + Math.floor(i / 3) * 33;
      return R(a, x, y, 30, 30) + R("g0", x + 3, y + 3, 12, 2.4, shade(0.45));
    }).join(""),
    wood: (a, b) => R(a, 0, 0, 100, 100) + [14, 33, 52, 71, 88].map((x, i) => P(b, `M${x} 0C${x + 6} 25 ${x - 6} 50 ${x + 3} 75S${x - 2} 100 ${x} 100H${x + 2.4}C${x} 90 ${x + 6} 80 ${x + 5.4} 75S${x + 8} 25 ${x + 2.4} 0Z`, shade(0.75 - i * 0.05))).join("") + E(b, 62, 40, 4.5, 7) + E(a, 62, 40, 2, 4),
    stone: (a, b) => R(a, 0, 0, 100, 100) + P(b, "M-4 30C20 26 34 46 58 40S90 52 104 46V48C88 54 70 44 58 43S22 30 -4 33Z", shade(0.7)) + P(b, "M10 104C22 80 40 76 52 64S80 50 104 30V33C82 54 64 66 54 67S26 84 13 104Z", shade(0.55)) + P(b, "M60 0C62 12 74 18 70 30L68 30C70 18 58 12 57 0Z", shade(0.4)),
    paint: (a) => R(a, 0, 0, 100, 100) + P("gk", "M-6 70C20 40 60 34 106 44V60C62 50 26 56 -6 86Z", shade(0.08)),
    metal: (a) => R(a, 0, 0, 100, 100) + R("gk", 0, 60, 100, 40, shade(0.12)) + range(11).map((i) => R("g6", i * 9 + 3, 0, 0.8 + i % 3 * 0.4, 100, shade(0.28))).join("") + E("gk", 50, 50, 12, 12, shade(0.35)) + E(a, 50, 48.6, 10, 10),
    fabric: (a, b) => R(a, 0, 0, 100, 100) + range(10).map((r) => range(10).map((c) => (r + c) % 2 ? R(b, c * 10, r * 10 + 2, 10, 6) : R(b, c * 10 + 2, r * 10, 6, 10, shade(0.6))).join("")).join(""),
    glass: (a) => R(a, 0, 0, 100, 100) + R("gk", 0, 0, 100, 100, shade(0.05)) + P("g0", "M14 100L64 0H80L30 100Z", shade(0.7)) + P("g0", "M50 100L100 0V20L60 100Z", shade(0.5)),
    plant: (a) => R(a, 0, 0, 100, 100) + E("g2", 34, 56, 12, 30, ' transform="rotate(-28 34 56)"') + E("g2", 64, 52, 12, 32, ' transform="rotate(24 64 52)"') + E("g2", 50, 40, 11, 30) + R("gk", 49, 40, 2, 60, shade(0.25))
  };
  function textureHtml(kind, k) {
    const pair = KIND_COLOURS[kind] || KIND_COLOURS.paint;
    const a = `g${pair[k % 2]}`, b = `g${pair[(k + 1) % 2]}`;
    return svg("0 0 100 100", TEX[kind](a, b), "tex");
  }

  // components/tape-divider-renovation-case/src/effect.js
  var SLOT_PAIRS = 2;
  var GROUPS = { pairs: [1, 4, 2], stats: [2, 4, 4], steps: [2, 6, 4], materials: [0, 8, 6] };
  var SPANS = [["head", 0.14, 0.68], ["compare", 0.68, 1.72], ["story", 1.72, 2.11], ["steps", 2.11, 2.52], ["materials", 2.52, 3.59], ["close", 3.59, 4.42]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { case: ["compare", 0.5], pull: ["compare", 0.3], "drag-left": ["compare", 0.6], "pair-2": ["compare", 0.8], "next-hover": ["close", 0.5] };
  var EXT_MS = 420;
  var PULL_AT = 300;
  var PULL_MS = 1100;
  var BOUNCE_MS = 420;
  var LABEL_MS = 200;
  var LABEL_STEP = 80;
  var RISE_MS = 520;
  var RISE_STEP = 80;
  var LEAD_MS = 320;
  var LEAD_STEP = 90;
  var ARROW_MS = 700;
  var BAR_MS = 360;
  var CARD_MS = 420;
  var CARD_STEP = 70;
  var PIN_MS = 160;
  var RETRACT_MS = 220;
  var BACK_MS = 360;
  var FADE_MS = 200;
  var CLICK_MS = 280;
  var KEY_MS = 160;
  var SWING_MS = 320;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var EXT_EASE = "cubic-bezier(.2,.9,.3,1)";
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var DROP_EASE = "cubic-bezier(.3,1.3,.5,1)";
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const fx = (t) => ((ax * t + bx) * t + cx) * t, fy = (t) => ((ay * t + by) * t + cy) * t, dx = (t) => (3 * ax * t + 2 * bx) * t + cx;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 6; i++) {
        const e = fx(t) - x, d = dx(t);
        if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
        t -= e / d;
      }
      t = clamp(t, 0, 1);
      return fy(t);
    };
  }
  var PULL_FN = bezier(0.3, 0, 0.2, 1);
  var CLICK_FN = bezier(0.3, 0.7, 0.2, 1);
  var SOFT = bezier(0.4, 0, 0.2, 1);
  var DEF = {
    paper: "#f4efe5",
    ink: "#23201b",
    muted: "#5d554a",
    line: "#dcd2c0",
    line2: "#b3a68f",
    panel: "#e9dfcb",
    stage: "#e2d9c8",
    tape: "#e8bd34",
    tapeInk: "#2a2416",
    case: "#2b2a27",
    onCase: "#f4efe5",
    accent: "#6f4e1b",
    onAccent: "#fbf6ec",
    pin: "#b4432f",
    deep: "#26332b",
    onDeep: "#efe8d8",
    draw1: "#c9a86a",
    draw2: "#3f6b4f",
    draw3: "#d6cdbb",
    draw4: "#b88a3e",
    draw5: "#9a6a45",
    draw6: "#e9e4d8",
    base: "#f6f3ee",
    text: "#1d1b18",
    subtle: "#5b5650",
    rule: "#dad4ca",
    highlight: "#6f4e1b",
    surface: "#ece6dc"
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
  var liftBoth = (colour, a, b, min) => {
    let c = lift(colour, a, min);
    c = lift(c, b, min);
    return contrast(c, a) >= min ? c : lift(c, a, min);
  };
  var hsl = (rgb) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h = (h * 60 + 360) % 360;
    }
    return [h, s, l];
  };
  var fromHsl = (h, s, l) => {
    h = (h % 360 + 360) % 360;
    const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
    const [a, b, c] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
    return [a, b, c].map((v) => (v + m) * 255);
  };
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var rgba = (rgb, a) => `rgba(${rgb.map((v) => Math.round(v)).join(",")},${a})`;
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pp, ik, mu, ln, l2, pn, st, tp, ti, cs, oc, ac, oa, pi, dp, od, dr;
    let brandDraws = [1, 2, 3, 4, 5, 6].map((i) => get(`draw${i}`));
    const spread = Math.max(...brandDraws.flatMap((a) => brandDraws.map((b) => dist(a, b))));
    if (spread < 40) brandDraws = [1, 2, 3, 4, 5, 6].map((i) => rgbOf(DEF[`draw${i}`]));
    if (palette === "theme") {
      pp = get("base");
      ik = lift(get("text"), pp, 7);
      const dark = luminance(pp) < 0.18;
      mu = mixRgb(ik, pp, 0.62);
      ln = mixRgb(ik, pp, 0.16);
      l2 = mixRgb(ik, pp, 0.34);
      const sf = get("surface");
      pn = dist(sf, pp) > 8 && dist(sf, pp) < 70 ? sf : mixRgb(ik, pp, 0.07);
      st = mixRgb(ik, pp, 0.12);
      const hl = get("highlight"), [hh, hs] = hsl(hl);
      tp = hh >= 35 && hh <= 60 && hs > 0.35 ? hl : get("tape");
      ti = best(tp, [ik, BLACK]);
      cs = dark ? mixRgb(WHITE, pp, 0.12) : ik;
      oc = best(cs, [pp, ik]);
      ac = lift(hl, pp, 3);
      oa = best(ac, [ik, pp]);
      const [ah, as, al] = hsl(ac);
      pi = fromHsl(ah - 20, Math.max(as, 0.45), clamp(al, 0.35, 0.55));
      dp = dark ? mixRgb(BLACK, pp, 0.35) : mixRgb(ik, ac, 0.85);
      if (luminance(dp) >= luminance(pp)) dp = mixRgb(BLACK, pp, 0.4);
      od = best(dp, [pp, WHITE]);
      dr = brandDraws.map((d) => dark ? mixRgb(d, BLACK, 0.82) : mixRgb(d, pp, 0.88));
    } else {
      pp = get("paper");
      ik = get("ink");
      mu = get("muted");
      ln = get("line");
      l2 = get("line2");
      pn = get("panel");
      st = get("stage");
      tp = get("tape");
      ti = get("tapeInk");
      cs = get("case");
      oc = get("onCase");
      ac = get("accent");
      oa = get("onAccent");
      pi = get("pin");
      dp = get("deep");
      od = get("onDeep");
      dr = brandDraws;
      if (dist(tp, pp) < 30) {
        const [h, , l] = hsl(tp);
        let dh = (48 - h + 540) % 360 - 180;
        tp = fromHsl(h + dh * 0.5, 0.7, clamp(l, 0.45, 0.62));
      }
      if (dist(dp, pp) < 30 || dist(dp, tp) < 30) dp = mixRgb(BLACK, dp, 0.7);
    }
    const darkP = luminance(pp) < 0.18, side = (c) => luminance(c) < 0.18 === darkP;
    if (contrast(ik, pp) < 7) ik = lift(best(pp, [ik, get("text"), away(pp)]), pp, 7);
    if (dist(pn, pp) < 6 || !side(pn)) pn = mixRgb(ik, pp, 0.07);
    if (dist(st, pp) < 6 || !side(st)) st = mixRgb(ik, pp, 0.12);
    ik = liftBoth(ik, pp, pn, 7);
    mu = liftBoth(mu, pp, pn, 4.5);
    if (contrast(ln, pp) < 1.1) ln = mixRgb(ik, pp, 0.16);
    if (contrast(l2, pp) < 1.5) l2 = mixRgb(ik, pp, 0.34);
    ti = lift(best(tp, [ti, ik, away(tp)]), tp, 4.5);
    oc = lift(best(cs, [oc, pp, ik]), cs, 4.5);
    oa = lift(best(ac, [oa, pp, ik]), ac, 4.5);
    od = lift(best(dp, [od, pp, WHITE]), dp, 7);
    const ak = luminance(ik) > luminance(pp) ? mixRgb(BLACK, dr[4], 0.7) : ik;
    const out = { pp, ik, mu, ln, l2, pn, st, tp, ti, cs, oc, ac, oa, pi, dp, od, ak, tb: mixRgb(ik, tp, 0.25), sb: mixRgb(od, dp, 0.3) };
    dr.forEach((d, i) => {
      out[`d${i + 1}`] = d;
    });
    const hex = Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
    hex.sh = rgba(ik, 0.25);
    hex.vg = rgba(ik, 0.22);
    hex.cd = rgba(ik, 0.14);
    return hex;
  }
  var DISPLAY = 'var(--case-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--case-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--case-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var RAW = [
    "paper",
    "ink",
    "muted",
    "line",
    "line2",
    "panel",
    "stage",
    "tape",
    "tape-ink",
    "case",
    "on-case",
    "accent",
    "on-accent",
    "pin",
    "deep",
    "on-deep",
    "draw1",
    "draw2",
    "draw3",
    "draw4",
    "draw5",
    "draw6",
    "base",
    "text",
    "subtle",
    "rule",
    "highlight",
    "surface"
  ];
  var rawUse = (sel, list) => `${sel}{border:0 solid var(--${list[0]});border-left-color:var(--${list[1]});border-right-color:var(--${list[2]});border-bottom-color:var(--${list[3]});outline-color:var(--${list[4]});caret-color:var(--${list[5]});text-decoration-color:var(--${list[6]})}`;
  var RAW_CSS = [[".case", 0], [".wrap", 7], [".cmp", 14], [".close", 21]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
  var GRAIN = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.6 -.3"/></filter><rect width="64" height="64" filter="url(#n)"/></svg>')}")`;
  var css = `
.root{container-type:inline-size}
.case{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pp);color:var(--k-ik);font-family:${BODY};overflow-x:clip;
  --m:clamp(16px,6cqi,96px);--gap:calc(clamp(80px,10cqi,140px) * var(--k-d))}
${RAW_CSS}
.case *{box-sizing:border-box}
.case :focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.case .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}

.case .keep{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0;pointer-events:none}
.wrap{inline-size:min(1240px,calc(100% - 2 * var(--m)));margin:0 auto;padding-top:calc(clamp(72px,9cqi,128px) * var(--k-d));padding-bottom:var(--gap);
  display:flex;flex-direction:column;gap:var(--gap)}
.narrow{--m:16px}

.head{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;row-gap:40px;align-items:start}
.hl{grid-column:1/8;min-inline-size:0}
.head.solo .hl{grid-column:1/-1}
.eb{margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.hd{margin:0;font:400 clamp(40px,4.8cqi,74px)/1.02 ${DISPLAY};color:var(--k-ik);overflow-wrap:anywhere}
.sm{margin:20px 0 0;max-inline-size:600px;font:400 18px/1.55 ${BODY};color:var(--k-ik)}
.tk{grid-column:9/13;margin-top:8px;padding:24px;background-color:var(--k-pn);border-radius:var(--k-r);min-inline-size:0}
.tkh{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:6px}
.tkl{font:500 11px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.tkd{flex:none;inline-size:10px;block-size:10px;border-radius:50%;background-color:var(--k-tp);margin-left:auto}
.tr{display:grid;grid-template-rows:1fr;border-top:1px solid var(--k-ln)}
.tr:first-of-type{border-top:0}
.tri{display:flex;align-items:baseline;gap:10px;min-block-size:44px;padding:8px 0 6px;min-inline-size:0}
.tlb{flex:0 1 auto;font:400 15px/1.3 ${BODY};color:var(--k-ik);overflow-wrap:anywhere;min-inline-size:0}
.tld{flex:1 1 20px;min-inline-size:20px;align-self:flex-end;margin-bottom:6px;block-size:2px;
  background-image:radial-gradient(circle at 1px 1px,var(--k-l2) 1px,transparent 1.2px);background-size:6px 2px;background-repeat:repeat-x}
.tvl{flex:none;font:400 24px/1.1 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-ik);white-space:nowrap}
.tr.off{grid-template-rows:0fr;border-top-width:0}
.tr.off>.tri{min-block-size:0;padding:0;overflow:hidden;clip-path:inset(50%)}
.tr.off .tlb{overflow:hidden;clip-path:inset(50%)}
@container (max-width:1000px){.hl{grid-column:1/-1}.tk{grid-column:1/-1;margin-top:0;max-inline-size:560px}}
.narrow .hd{font-size:36px;line-height:1.06}
.narrow .sm{font-size:16px}
.narrow .tri{min-block-size:40px}
.narrow .tvl{font-size:20px}
.narrow .tk{max-inline-size:none}

.cmp{display:flex;flex-direction:column}
.tabs{margin-bottom:20px}
.plab{font:500 11px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);margin-right:6px;overflow-wrap:anywhere}
.tab{appearance:none;display:inline-flex;align-items:center;block-size:32px;padding:0 14px;border-radius:999px;border:1.5px solid var(--k-ik);background-color:transparent;
  color:var(--k-ik);font:500 12px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;cursor:pointer;white-space:nowrap;max-inline-size:100%;overflow:hidden;
  transition:background-color .2s,color .2s,border-color .2s}
.tab[aria-selected="true"]{background-color:var(--k-cs);border-color:var(--k-cs);color:var(--k-oc)}
.tabs.solo{display:grid;grid-template-rows:0fr;margin:0;overflow:hidden;clip-path:inset(50%)}
.tabs.solo>.tbi{min-block-size:0;overflow:hidden;clip-path:inset(50%)}
.tbi,.tbl{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-inline-size:0}
.fig{margin:0}
.stage{position:relative;container-type:inline-size;aspect-ratio:16/9;overflow:hidden;border-radius:var(--k-r);background-color:var(--k-st);
  touch-action:pan-y;cursor:ew-resize;user-select:none;-webkit-user-select:none;--p:50}
.r32 .stage{aspect-ratio:3/2}
.narrow .stage{aspect-ratio:4/5}
.pr{position:absolute;inset:0;opacity:0;pointer-events:none}
.pr.on{opacity:1;pointer-events:auto;z-index:1}
.ly{position:absolute;inset:0;overflow:hidden}
.ly.bf{clip-path:inset(0 calc(100% - var(--p) * 1%) 0 0)}
.ly .slot,.ly .pic{position:absolute;inset:0;margin:0}
.ly img,.ly video{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%}
.art{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block}
.aged .bf .slot{filter:sepia(.42) saturate(.6) contrast(.92) brightness(1.03)}
.grain,.vig{position:absolute;inset:0;pointer-events:none}
.grain{background-image:${GRAIN};background-size:128px;mix-blend-mode:multiply;opacity:.18}
.vig{background-image:radial-gradient(ellipse at 50% 50%,transparent 55%,var(--k-vg) 100%)}
.lite .grain{display:none}
.g0{fill:var(--k-st)}.g1{fill:var(--k-d1)}.g2{fill:var(--k-d2)}.g3{fill:var(--k-d3)}.g4{fill:var(--k-d4)}.g5{fill:var(--k-d5)}.g6{fill:var(--k-d6)}.gk{fill:var(--k-ak)}
.lab{position:absolute;z-index:3;top:16px;display:inline-flex;align-items:center;block-size:28px;padding:0 10px;border-radius:4px;background-color:var(--k-cs);color:var(--k-oc);
  font:500 11px/1 ${MONO};letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;pointer-events:none;max-inline-size:40%;overflow:hidden}
.lab.lb{left:16px;translate:var(--lb,0px) 0}
.lab.la{right:16px;translate:var(--la,0px) 0}
.tape{position:absolute;z-index:4;top:0;bottom:0;left:0;inline-size:30px;transform:translateX(calc(var(--p) * 1cqi - 50%));pointer-events:none}
.tbd{position:absolute;top:68px;bottom:0;left:0;right:0;overflow:hidden;background-color:var(--k-tp);border-inline:1px solid var(--k-tb);transform-origin:50% 0}
.tks{position:absolute;left:0;right:0;top:-60px;bottom:0;
  background-image:repeating-linear-gradient(to bottom,var(--k-ti) 0 1px,transparent 1px 6px),repeating-linear-gradient(to bottom,var(--k-ti) 0 1.5px,transparent 1.5px 30px),repeating-linear-gradient(to bottom,var(--k-ti) 0 1.5px,transparent 1.5px 60px);
  background-size:6px 100%,12px 100%,18px 100%;background-repeat:no-repeat}
.tks i{position:absolute;right:2px;inline-size:10px;text-align:center;font:500 9px/1 ${MONO};font-style:normal;color:var(--k-ti)}
.box{position:absolute;top:16px;left:50%;inline-size:64px;block-size:56px;margin-left:-32px;border-radius:12px;background-color:var(--k-cs);transform-origin:50% 0}
.box::before{content:"";position:absolute;left:10px;top:50%;inline-size:26px;block-size:26px;margin-top:-13px;border-radius:50%;border:3px solid var(--k-tp)}
.box::after{content:"";position:absolute;right:9px;top:12px;inline-size:10px;block-size:8px;border-radius:2px;background-color:var(--k-tp)}
.knob{position:absolute;z-index:5;left:50%;top:calc(68px + (100% - 68px) / 2);inline-size:52px;block-size:52px;margin:-26px 0 0 -26px;border-radius:50%;
  background-color:var(--k-tp);border:2px solid var(--k-ti);pointer-events:auto;cursor:grab;touch-action:pan-y;transition:scale .16s}
.knob::before,.knob::after{content:"";position:absolute;top:50%;margin-top:-6px;border-block:6px solid transparent}
.knob::before{left:9px;border-right:8px solid var(--k-ti)}
.knob::after{right:9px;border-left:8px solid var(--k-ti)}
.knob.grab{scale:1.08;cursor:grabbing}
.knob:focus-visible{outline:2px solid var(--k-cs);outline-offset:3px}
.rolled .tbd{transform:scaleY(0)}
.rolled .knob{transform:scale(0)}
.narrow .tape{inline-size:24px}
.narrow .box{inline-size:52px;block-size:46px;margin-left:-26px;border-radius:10px}
.narrow .box::before{inline-size:22px;block-size:22px;margin-top:-11px;left:8px}
.narrow .box::after{right:7px;top:10px;inline-size:8px;block-size:7px}
.narrow .tbd{top:56px}
.narrow .knob{top:calc(56px + (100% - 56px) / 2);inline-size:48px;block-size:48px;margin:-24px 0 0 -24px}
.narrow .lab{block-size:24px;font-size:10px;padding:0 8px}
.cpr{display:flex;align-items:flex-start;justify-content:space-between;gap:12px 32px;margin-top:16px}
.caps{display:grid;flex:1 1 auto;min-inline-size:0;max-inline-size:760px}
.cw{grid-area:1/1;display:grid;grid-template-rows:1fr;min-inline-size:0}
.cap{margin:0;min-block-size:0;font:italic 400 19px/1.35 ${DISPLAY};color:var(--k-ik);overflow-wrap:anywhere}
.cw.off{grid-template-rows:0fr}
.cw.off>.cap{overflow:hidden;clip-path:inset(50%)}
.caps.list{grid-auto-flow:row;row-gap:10px}
.caps.list>.cw{grid-area:auto}
.cpn{display:block;margin-bottom:2px;font:500 11px/1.4 ${MONO};font-style:normal;letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu)}
.hint{flex:none;display:inline-flex;align-items:center;gap:8px;margin:4px 0 0;font:500 12px/1.4 ${MONO};color:var(--k-mu);max-inline-size:40%}
.hint>b{display:inline-block;font-weight:500}
.hint>span{overflow-wrap:anywhere}
.narrow .cpr{flex-direction:column;gap:10px}
.narrow .hint{max-inline-size:none;margin-top:0}
.narrow .cap{font-size:17px}

.story{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start}
.sc{grid-column:1/6;grid-row:1;min-inline-size:0}.ss{grid-column:8/13;grid-row:1;min-inline-size:0}
.story.one .sc,.story.one .ss{grid-column:1/11}
.arw{grid-column:6/8;grid-row:1;inline-size:100%;block-size:64px;overflow:visible;margin-top:2px}
.arw path{fill:none;stroke:var(--k-ac);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:0}
.stt{margin:0 0 12px;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.stx{margin:0;font:400 clamp(21px,1.8cqi,26px)/1.4 ${DISPLAY};color:var(--k-ik);overflow-wrap:break-word}
.narrow .story{display:flex;flex-direction:column}
.narrow .arw{inline-size:24px;block-size:48px;margin:10px 0 12px}
.narrow .stx{font-size:20px}

.h2{margin:0;font:400 clamp(28px,2.6cqi,40px)/1.15 ${DISPLAY};color:var(--k-ik);overflow-wrap:anywhere}
.sts{list-style:none;margin:32px 0 0;padding:0;display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:40px 24px}
.h2.none+.sts,.sts:first-child{margin-top:0}
.st{position:relative;min-inline-size:0}
.bar{position:relative;block-size:34px}
.bf2{position:absolute;inset:0;background-color:var(--k-tp);transform-origin:0 50%;
  background-image:repeating-linear-gradient(to right,var(--k-ti) 0 1px,transparent 1px 8px),repeating-linear-gradient(to right,var(--k-ti) 0 1.5px,transparent 1.5px 40px);
  background-size:100% 5px,100% 10px;background-position:left bottom;background-repeat:no-repeat}
.jn{position:absolute;right:100%;top:0;inline-size:24px;block-size:34px;transform-origin:0 50%}
.jn::before{content:"";position:absolute;inset:6px 0;background-color:var(--k-tp);clip-path:polygon(0 0,100% 0,100% 100%,0 100%,40% 50%)}
.jn::after{content:"";position:absolute;left:0;top:6px;inline-size:10px;block-size:11px;background-color:var(--k-ti);clip-path:polygon(0 0,100% 100%,0 100%)}
.wh{position:absolute;left:10px;top:50%;transform:translateY(-50%);max-inline-size:calc(100% - 20px);font:500 12px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;
  color:var(--k-ti);white-space:nowrap;overflow:hidden;text-overflow:clip}
.stn{margin:18px 0 0;font:600 18px/1.35 ${BODY};color:var(--k-ik);overflow-wrap:anywhere}
.stp{margin:8px 0 0;font:400 16px/1.55 ${BODY};color:var(--k-ik);overflow-wrap:break-word}
.narrow .sts{grid-template-columns:minmax(0,1fr);gap:32px}

.board{margin-top:28px;padding:36px;background-color:var(--k-pn);border-radius:var(--k-r)}
.h2.none+.board{margin-top:0}
.cards{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}
.cards.few{display:flex;justify-content:center}
.cards.few>.card{flex:0 1 calc((100% - 84px) / 4)}
.card{position:relative;padding:12px;background-color:var(--k-pp);border:1px solid var(--k-ln);transform:rotate(var(--tilt));
  transition:transform .42s ${EASE},box-shadow .42s ${EASE};min-inline-size:0}
.ci{position:relative}
.pin{position:absolute;z-index:2;top:-7px;left:50%;inline-size:14px;block-size:14px;margin-left:-7px;border-radius:50%;background-color:var(--k-pi);box-shadow:0 3px 0 var(--k-sh)}
.sw{position:relative;aspect-ratio:1/1;overflow:hidden;background-color:var(--k-st)}
.tex{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block;transition:transform .42s ${EASE}}
.kd{position:absolute;left:6px;bottom:6px;padding:3px 6px;border-radius:2px;background-color:var(--k-pp);color:var(--k-mu);font:500 10px/1.2 ${MONO};letter-spacing:.1em;text-transform:uppercase;max-inline-size:calc(100% - 12px);overflow-wrap:anywhere}
.mn{display:block;margin:12px 0 0;font:400 19px/1.25 ${DISPLAY};color:var(--k-ik);overflow-wrap:anywhere;text-decoration:none}
.mn a{color:inherit;text-decoration:none}
.mn a::after{content:"";position:absolute;inset:0;z-index:3}
.mar{display:inline-block;margin-left:6px;font:400 15px/1 ${BODY};transition:transform .3s ${EASE}}
.mu{display:block;margin-top:4px;font:500 11px/1.4 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.hv .card:hover,.card:focus-within,.card.lift{transform:translateY(-4px) rotate(0deg);box-shadow:0 10px 20px var(--k-cd)}
.hv .card:hover .tex,.card:focus-within .tex,.card.lift .tex{transform:scale(1.06)}
.hv .card:hover .mar,.card:focus-within .mar,.card.lift .mar{transform:translate(2px,-2px)}
.still .card:hover .tex,.still .card:focus-within .tex,.still .card.lift .tex{transform:none}
.narrow .board{padding:20px 14px}
.narrow .cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 14px}
.narrow .cards.few{display:grid}
.narrow .card{padding:10px}
.narrow .mn{font-size:16px}
.mats.empty{block-size:0;overflow:hidden}

.close{background-color:var(--k-dp);color:var(--k-od);padding:calc(clamp(72px,8cqi,120px) * var(--k-d)) 0}
.cin{inline-size:min(1240px,calc(100% - 2 * var(--m)));margin:0 auto;display:flex;flex-direction:column}
.qb{position:relative;margin:0;padding:0}
.qm{position:absolute;left:-6px;top:-34px;font:400 120px/1 ${DISPLAY};color:var(--k-tp);pointer-events:none}
.qt{position:relative;margin:0;padding-top:40px;max-inline-size:980px;font:italic 400 clamp(28px,3.2cqi,48px)/1.2 ${DISPLAY};color:var(--k-od);overflow-wrap:anywhere}
.qt .w{display:inline-block}
.qby{margin:24px 0 0;font:400 16px/1.5 ${BODY};color:var(--k-od);overflow-wrap:anywhere}
.qby .qn{font-weight:600}
.rl{display:block;block-size:1px;margin-top:56px;background-color:var(--k-od);opacity:.3;transform-origin:0 50%}
.rl:first-child{margin-top:0}
.nx{display:grid;grid-template-columns:auto minmax(0,1fr) 200px 44px;align-items:center;gap:20px 32px;margin-top:28px;color:var(--k-od);text-decoration:none;border-radius:4px}
.nl{font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-od);max-inline-size:14ch;overflow-wrap:anywhere}
.nm2{min-inline-size:0}
.nn{display:block;font:400 clamp(26px,2.6cqi,40px)/1.15 ${DISPLAY};color:var(--k-od);overflow-wrap:anywhere}
.nb{display:block;block-size:3px;margin:12px 0 10px;inline-size:100%;background-color:var(--k-tp);transform:scaleX(.18);transform-origin:0 50%;transition:transform .42s ${EASE}}
.nmt{display:block;font:400 15px/1.45 ${BODY};color:var(--k-od);overflow-wrap:anywhere}
.ni{position:relative;inline-size:200px;block-size:132px;border-radius:var(--k-r);overflow:hidden;background-color:var(--k-st)}
.ni .slot{position:absolute;inset:0;margin:0;transition:transform .42s ${EASE}}
.ni img,.ni video{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%}
.na{display:flex;align-items:center;justify-content:center;inline-size:44px;block-size:44px;border-radius:50%;border:1.5px solid var(--k-od);color:var(--k-od);
  font:400 18px/1 ${BODY};transition:background-color .3s,color .3s}
a.nx:hover .nb,.nx.hov .nb{transform:none}
a.nx:hover .ni .slot,.nx.hov .ni .slot{transform:translateX(8px) scale(1.04)}
a.nx:hover .na,.nx.hov .na{background-color:var(--k-od);color:var(--k-dp)}
.still a.nx:hover .ni .slot,.still .nx.hov .ni .slot{transform:none}
.still .nb{transition:none}
.ctw{margin-top:48px}
.ctw:first-child{margin-top:0}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:52px;padding:0 26px;border-radius:999px;background-color:var(--k-ac);color:var(--k-oa);
  font:600 15px/1.2 ${BODY};text-decoration:none;text-align:center;overflow-wrap:anywhere;transition:transform .25s ${EASE}}
.hv a.cta:hover{transform:translateY(-2px)}
.narrow .qt{font-size:26px}
.narrow .qm{font-size:96px;top:-26px}
.narrow .nx{grid-template-columns:minmax(0,1fr) 44px;gap:14px 16px}
.narrow .ni{grid-column:1/-1;grid-row:1;inline-size:100%;block-size:auto;aspect-ratio:3/2}
.narrow .nl{grid-column:1/-1;grid-row:2;max-inline-size:none}
.narrow .nm2{grid-column:1;grid-row:3}
.narrow .na{grid-column:2;grid-row:3}
.narrow .cta{display:flex;inline-size:100%}

.pend .rise{opacity:0}
.pend .tld{clip-path:inset(0 100% 0 0)}
.pend .arw path{stroke-dashoffset:1}
.pend .bf2,.pend .jn{transform:scaleX(0)}
.pend .wh{clip-path:inset(0 100% 0 0)}
.pend .card{opacity:0}
.pend .rl{transform:scaleX(0)}
`;
  var filled = (value) => String(value ?? "").trim().length > 0;
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
  var layoutOf = (width) => ({ narrow: width < 720 });
  var tiltOf = (k) => {
    const x = Math.sin((k + 1) * 12.9898) * 43758.5453;
    return Number(((x - Math.floor(x)) * 6 - 3).toFixed(2));
  };
  var rise = (dy = 14) => [{ opacity: 0, transform: `translateY(${dy}px)` }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: "none" }];
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 4, 0, 16);
    const start = clamp(Number.isFinite(Number(motion.start)) ? Number(motion.start) : 50, 10, 90);
    const aged = motion.aged !== false;
    const r32 = motion.ratio === "3:2";
    const width = host.getBoundingClientRect().width || window.innerWidth;
    const { narrow } = layoutOf(width);
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `tc${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const riser = (el) => {
      el.classList.add("rise");
      return el;
    };
    const plan = colourPlan(config.style, palette);
    const sec = make("section", "case");
    sec.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["aged", aged], ["r32", r32]]) sec.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) sec.style.setProperty(`--k-${key}`, value);
    sec.style.setProperty("--k-d", String(density));
    sec.style.setProperty("--k-r", `${radius}px`);
    sec.setAttribute("aria-labelledby", `${id}-h`);
    root.append(sec);
    const wrap = make("div", "wrap");
    sec.append(wrap);
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const hl = make("div", "hl");
    const headRise = [];
    if (filled(config.eyebrow)) headRise.push(hl.appendChild(riser(ctx.text("p", "eb", "eyebrow"))));
    const hd = riser(ctx.text("h2", "hd", "heading"));
    hd.id = `${id}-h`;
    headRise.push(hl.appendChild(hd));
    if (filled(config.summary)) headRise.push(hl.appendChild(riser(ctx.text("p", "sm", "summary"))));
    head.append(hl);
    const stats = (Array.isArray(config.stats) ? config.stats : []).slice(0, GROUPS.stats[1]).map((s) => s && typeof s === "object" ? s : {});
    const liveStats = stats.filter((s) => filled(s.value));
    const ticketRows = [];
    let ticketHead = null;
    if (liveStats.length || filled(config.ticketLabel)) {
      const tk = make("div", "tk");
      if (filled(config.ticketLabel)) {
        ticketHead = make("div", "tkh");
        ticketHead.append(riser(ctx.text("span", "tkl", "ticketLabel")), hidden(make("i", "tkd")));
        tk.append(ticketHead);
      }
      const dl = make("dl", "tkdl");
      dl.style.margin = "0";
      stats.forEach((s, k) => {
        const row = make("div", "tr");
        const inner = make("div", "tri");
        const lb = ctx.text("dt", "tlb", `stats.${k}.label`);
        const ld = hidden(make("span", "tld"));
        const vl = riser(make("dd", "tvl"));
        vl.style.margin = "0";
        if (filled(s.value)) vl.append(ctx.text("span", "", `stats.${k}.value`));
        inner.append(lb, ld, vl);
        row.append(inner);
        if (!filled(s.value)) row.classList.add("off");
        else ticketRows.push({ ld, vl });
        dl.append(row);
      });
      tk.append(dl);
      head.append(tk);
    } else head.classList.add("solo");
    wrap.append(head);
    const cmp = make("div", "cmp");
    cmp.dataset.actBlock = "compare";
    const pairs = (Array.isArray(config.pairs) ? config.pairs : []).slice(0, GROUPS.pairs[1]).map((p2) => p2 && typeof p2 === "object" ? p2 : {});
    if (!pairs.length) pairs.push({});
    const n = pairs.length;
    const tabs = make("div", `tabs${n < 2 ? " solo" : ""}`);
    const tbi = make("div", "tbi");
    tabs.append(tbi);
    const tablist = make("div", "tbl");
    tablist.setAttribute("role", "tablist");
    if (filled(config.pairsLabel)) tbi.append(ctx.text("span", "plab", "pairsLabel"));
    const tabEls = pairs.map((p2, k) => {
      const b = make("button", "tab");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.id = `${id}-t${k}`;
      b.append(ctx.text("span", "", `pairs.${k}.name`));
      tablist.append(b);
      return b;
    });
    tbi.append(tablist);
    if (n < 2) {
      tabs.setAttribute("aria-hidden", "true");
      for (const t of tabEls) t.tabIndex = -1;
    }
    cmp.append(tabs);
    const fig = make("figure", "fig");
    const stage = make("div", "stage");
    stage.style.setProperty("--p", String(start));
    const pairEls = pairs.map((p2, k) => {
      const pr = make("div", "pr");
      pr.id = `${id}-p${k}`;
      if (n > 1) {
        pr.setAttribute("role", "tabpanel");
        pr.setAttribute("aria-labelledby", `${id}-t${k}`);
      }
      const layer = (side2) => {
        const ly = make("div", `ly ${side2 === "before" ? "bf" : "af"}`);
        const path = `pairs.${k}.${side2}`;
        const entry = p2[side2];
        if (k < SLOT_PAIRS) {
          const box2 = ctx.slot(path, { className: "ph" });
          const img = box2.querySelector("img");
          const real = hasImg(entry);
          if (real) {
            if (img && !filled(entry?.alt)) img.alt = [String(p2.name ?? "").trim(), String((side2 === "before" ? config.beforeLabel : config.afterLabel) ?? "").trim()].filter(Boolean).join(" — ");
          } else {
            box2.insertAdjacentHTML("afterbegin", roomHtml(k, side2));
            if (img) img.alt = "";
          }
          ly.append(box2);
        } else {
          const pic = make("div", "pic slot");
          pic.innerHTML = roomHtml(k, side2);
          ly.append(pic);
        }
        if (side2 === "before") {
          ly.append(hidden(make("i", "grain")), hidden(make("i", "vig")));
          if (!aged) ly.lastChild.remove(), ly.lastChild.remove();
        }
        return ly;
      };
      pr.append(layer("after"), layer("before"));
      stage.append(pr);
      return pr;
    });
    let labB = null, labA = null;
    if (filled(config.beforeLabel)) {
      labB = ctx.text("span", "lab lb", "beforeLabel");
      stage.append(labB);
    }
    if (filled(config.afterLabel)) {
      labA = ctx.text("span", "lab la", "afterLabel");
      stage.append(labA);
    }
    const tape = hidden(make("div", "tape"));
    const tbd = make("div", "tbd");
    const tks = make("div", "tks");
    for (let i = 1; i <= 34; i++) {
      const num = make("i", "", String(i));
      num.style.top = `${i * 60 - 5}px`;
      tks.append(num);
    }
    tbd.append(tks);
    const box = make("div", "box");
    tape.append(tbd, box);
    const knob = make("div", "knob");
    knob.tabIndex = 0;
    knob.setAttribute("role", "slider");
    knob.setAttribute("aria-valuemin", "0");
    knob.setAttribute("aria-valuemax", "100");
    const knobName = filled(config.hint) ? String(config.hint).trim() : [config.beforeLabel, config.afterLabel].map((v) => String(v ?? "").trim()).filter(Boolean).join(" / ");
    if (knobName) knob.setAttribute("aria-label", knobName);
    const valueText = (r) => String(config.a11y?.value ?? "").trim().replace(/{before}/g, String(r)).replace(/{after}/g, String(100 - r)) || `${r}%`;
    tape.removeAttribute("aria-hidden");
    for (const el of [tbd, box]) hidden(el);
    tape.append(knob);
    stage.append(tape);
    stage.append(hidden(ctx.text("span", "keep", "a11y.value")));
    fig.append(stage);
    const cpr = make("div", "cpr");
    const caps = make("div", `caps${still && n > 1 ? " list" : ""}`);
    caps.setAttribute("aria-live", "polite");
    const capEls = pairs.map((p2, k) => {
      const cw = make("div", "cw");
      if (!filled(p2.caption)) {
        cw.classList.add("off");
        cw.dataset.empty = "1";
        return { cw, cap: null };
      }
      const cap = make("p", "cap");
      if (still && n > 1) {
        const nm = hidden(make("span", "cpn", String(p2.name ?? "")));
        nm.dataset.fieldCopy = `pairs.${k}.name`;
        cap.append(nm);
        cap.append(ctx.text("span", "", `pairs.${k}.caption`));
      } else ctx.mark(cap, `pairs.${k}.caption`).textContent = String(p2.caption ?? "");
      cw.append(cap);
      caps.append(cw);
      return { cw, cap };
    });
    const figcap = make("figcaption", "cpr-in");
    figcap.style.display = "contents";
    figcap.append(caps);
    cpr.append(figcap);
    let hint = null, hintIcon = null;
    if (filled(config.hint)) {
      hint = make("p", "hint");
      hintIcon = hidden(make("b", "", "↔"));
      hint.append(hintIcon, ctx.text("span", "", "hint"));
      cpr.append(hint);
    }
    fig.append(cpr);
    cmp.append(fig);
    wrap.append(cmp);
    const story = make("div", "story");
    story.dataset.actBlock = "story";
    const side = (key, cls) => {
      const t = config[key] || {};
      if (!filled(t.title) && !filled(t.text)) return null;
      const col = make("div", cls);
      const parts = [];
      if (filled(t.title)) parts.push(col.appendChild(riser(ctx.text("h3", "stt", `${key}.title`))));
      if (filled(t.text)) parts.push(col.appendChild(riser(ctx.text("p", "stx", `${key}.text`))));
      return { col, parts };
    };
    const sc = side("challenge", "sc"), ss = side("solution", "ss");
    let arrow = null, arrowHead = null;
    if (sc && ss) {
      const d = narrow ? "M12 2C2 14 22 28 12 44" : "M2 14C26 -2 58 52 96 28";
      const h = narrow ? "M12 44L5 36M12 44L19 37" : "M96 28L85 25M96 28L90 38";
      story.insertAdjacentHTML("beforeend", `<svg class="arw" viewBox="0 0 ${narrow ? "24 48" : "100 64"}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="${d}"/><path pathLength="1" d="${h}"/></svg>`);
      arrow = story.lastElementChild.querySelectorAll("path")[0];
      arrowHead = story.lastElementChild.querySelectorAll("path")[1];
      story.prepend(sc.col);
      story.append(ss.col);
    } else {
      story.classList.add("one");
      if (sc) story.append(sc.col);
      if (ss) story.append(ss.col);
    }
    wrap.append(story);
    const stepsB = make("div", "stepsB");
    stepsB.dataset.actBlock = "steps";
    const steps = (Array.isArray(config.steps) ? config.steps : []).slice(0, GROUPS.steps[1]).map((s) => s && typeof s === "object" ? s : {});
    let stepsTitle = null;
    if (filled(config.stepsTitle)) {
      stepsTitle = riser(ctx.text("h2", "h2", "stepsTitle"));
      stepsB.append(stepsTitle);
    }
    const cols = narrow ? 1 : steps.length <= 4 ? Math.max(1, steps.length) : 3;
    const ol = make("ol", "sts");
    ol.style.setProperty("--cols", String(cols));
    const stepEls = steps.map((s, k) => {
      const li = make("li", "st");
      const bar = make("div", "bar");
      const fill = hidden(make("span", "bf2"));
      bar.append(fill);
      let jn = null;
      if (k % cols) {
        jn = hidden(make("span", "jn"));
        bar.append(jn);
      }
      let wh = null;
      if (filled(s.when)) {
        wh = ctx.text("span", "wh", `steps.${k}.when`);
        bar.append(wh);
      }
      li.append(bar);
      const tt = filled(s.title) ? riser(ctx.text("h3", "stn", `steps.${k}.title`)) : null;
      const tx = filled(s.text) ? riser(ctx.text("p", "stp", `steps.${k}.text`)) : null;
      if (tt) li.append(tt);
      if (tx) li.append(tx);
      ol.append(li);
      return { li, fill, jn, wh, tt, tx };
    });
    stepsB.append(ol);
    wrap.append(stepsB);
    const mats = make("div", "mats");
    const materials = (Array.isArray(config.materials) ? config.materials : []).slice(0, GROUPS.materials[1]).map((m) => m && typeof m === "object" ? m : {});
    const cardEls = [];
    let matsTitle = null;
    if (materials.length) {
      mats.dataset.actBlock = "materials";
      if (filled(config.materialsTitle)) {
        matsTitle = riser(ctx.text("h2", "h2", "materialsTitle"));
        mats.append(matsTitle);
      }
      const board = make("div", "board");
      const ul = make("ul", `cards${!narrow && materials.length <= 3 ? " few" : ""}`);
      const seen = {};
      materials.forEach((m, k) => {
        const kind = kindOf(m.kind);
        seen[kind] = (seen[kind] || 0) + 1;
        const li = make("li", "card");
        li.style.setProperty("--tilt", `${tiltOf(k)}deg`);
        const ci = make("div", "ci");
        const pin = hidden(make("i", "pin"));
        const sw = make("div", "sw");
        sw.innerHTML = textureHtml(kind, seen[kind] - 1);
        const nm = make("span", "mn");
        const href = ctx.href(`materials.${k}.link`);
        if (href) {
          const a = make("a");
          a.href = href;
          a.append(ctx.text("span", "", `materials.${k}.name`), hidden(make("span", "mar", "↗")));
          nm.append(a);
        } else nm.append(ctx.text("span", "", `materials.${k}.name`));
        if (filled(m.kind)) sw.append(ctx.text("span", "kd", `materials.${k}.kind`));
        ci.append(sw, nm);
        if (filled(m.use)) ci.append(ctx.text("span", "mu", `materials.${k}.use`));
        li.append(pin, ci);
        ul.append(li);
        cardEls.push({ li, pin, ci, tilt: tiltOf(k) });
      });
      board.append(ul);
      mats.append(board);
    } else {
      mats.classList.add("empty");
      const lastStep = stepEls[stepEls.length - 1];
      (lastStep?.tx || lastStep?.tt || lastStep?.li || ol).dataset.actBlock = "materials";
    }
    wrap.append(mats);
    const close = make("div", "close");
    close.dataset.actBlock = "close";
    const cin = make("div", "cin");
    close.append(cin);
    const closeRise = [];
    let qm = null;
    const qWords = [];
    const quote = config.quote || {};
    if (filled(quote.text)) {
      const bq = make("blockquote", "qb");
      qm = riser(hidden(make("span", "qm", "“")));
      bq.append(qm);
      const qt = ctx.mark(make("p", "qt"), "quote.text");
      String(quote.text ?? "").split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          qt.append(document.createTextNode(part));
          return;
        }
        const w = riser(make("span", "w", part));
        qt.append(w);
        qWords.push(w);
      });
      bq.append(qt);
      if (filled(quote.name) || filled(quote.detail)) {
        const by = riser(make("p", "qby"));
        if (filled(quote.name)) by.append(ctx.text("span", "qn", "quote.name"));
        if (filled(quote.name) && filled(quote.detail)) by.append(hidden(make("span", "", " · ")));
        if (filled(quote.detail)) by.append(ctx.text("span", "", "quote.detail"));
        bq.append(by);
        closeRise.push(by);
      }
      cin.append(bq);
    }
    let rule = null, nextEl = null;
    const next = config.next || {};
    if (filled(next.name)) {
      if (filled(quote.text)) {
        rule = hidden(make("span", "rl"));
        cin.append(rule);
      }
      const href = ctx.href("next.link");
      nextEl = riser(make(href ? "a" : "div", "nx"));
      if (href) nextEl.href = href;
      if (filled(config.nextLabel)) nextEl.append(ctx.text("span", "nl", "nextLabel"));
      else nextEl.append(hidden(make("span", "nl")));
      const mid = make("span", "nm2");
      mid.append(ctx.text("span", "nn", "next.name"), hidden(make("span", "nb")));
      if (filled(next.meta)) mid.append(ctx.text("span", "nmt", "next.meta"));
      nextEl.append(mid);
      const ni = make("span", "ni");
      const nbox = ctx.slot("next.media", { className: "ph" });
      const nimg = nbox.querySelector("img");
      if (hasImg(next.media)) {
        if (nimg && !filled(next.media?.alt)) nimg.alt = String(next.name).trim();
      } else {
        nbox.insertAdjacentHTML("afterbegin", nextHtml());
        if (nimg) nimg.alt = "";
      }
      ni.append(nbox);
      nextEl.append(ni, hidden(make("span", "na", "→")));
      if (href) nextEl.setAttribute("aria-label", filled(config.nextLabel) ? `${String(config.nextLabel).trim()}: ${String(next.name).trim()}` : String(next.name).trim());
      cin.append(nextEl);
      closeRise.push(nextEl);
    } else {
      const nbox = ctx.slot("next.media", { className: "ph" });
      Object.assign(nbox.style, { position: "absolute", inlineSize: "0", blockSize: "0", overflow: "hidden", clipPath: "inset(50%)" });
      cin.append(nbox);
    }
    let cta = null;
    if (filled(config.cta?.text)) {
      const ctw = make("div", "ctw");
      const href = ctx.href("cta.link");
      cta = riser(make(href ? "a" : "span", "cta"));
      if (href) cta.href = href;
      cta.append(ctx.text("span", "", "cta.text"), hidden(make("span", "", "→")));
      ctw.append(cta);
      cin.append(ctw);
      closeRise.push(cta);
    }
    sec.append(close);
    const running = /* @__PURE__ */ new Map();
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0;
    const ticks = /* @__PURE__ */ new Set();
    function startLoop() {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop((time) => {
        lastFrame = performance.now();
        for (const fn of [...ticks]) fn(lastFrame);
        if (!busy() && !ticks.size) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    }
    function animate(el, frames, duration, delay = 0, easing = EASE, done = null, tag = "") {
      if (!el || typeof el.animate !== "function") {
        done?.();
        return null;
      }
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: "backwards" });
      anim.tag = tag;
      let over = false;
      const end = () => {
        if (over) return;
        over = true;
        running.delete(anim);
        done?.();
      };
      anim.stop = () => {
        over = true;
        running.delete(anim);
      };
      running.set(anim, end);
      scope.animation(anim);
      anim.addEventListener("finish", end);
      startLoop();
      return anim;
    }
    function finishAll() {
      for (let guard = 0; guard < 12 && running.size; guard++) {
        for (const [anim, end] of [...running]) {
          try {
            anim.finish();
          } catch {
            anim.cancel();
          }
          end();
        }
      }
      running.clear();
    }
    function finishTags(tags) {
      for (let guard = 0; guard < 12; guard++) {
        const list = [...running].filter(([anim]) => tags.includes(anim.tag));
        if (!list.length) break;
        for (const [anim, end] of list) {
          try {
            anim.finish();
          } catch {
            anim.cancel();
          }
          end();
        }
      }
    }
    let p = start, stageW = 0, wB = 0, wA = 0, half = 32;
    const measure = () => {
      stageW = stage.clientWidth || 1;
      wB = labB ? labB.offsetWidth : 0;
      wA = labA ? labA.offsetWidth : 0;
      half = narrow ? 26 : 32;
    };
    function setP(value) {
      p = clamp(value, 0, 100);
      stage.style.setProperty("--p", p.toFixed(3));
      const x = p / 100 * stageW;
      if (labB) {
        const room = x - half - 8 - (16 + wB);
        stage.style.setProperty("--lb", `${Math.min(0, room).toFixed(1)}px`);
      }
      if (labA) {
        const room = stageW - 16 - wA - (x + half + 8);
        stage.style.setProperty("--la", `${Math.max(0, -room).toFixed(1)}px`);
      }
      const r = Math.round(p);
      knob.setAttribute("aria-valuenow", String(r));
      knob.setAttribute("aria-valuetext", valueText(r));
    }
    function tweenP(keys, ms, delay = 0, ease = SOFT, done = null, tag = "cmp") {
      const list = Array.isArray(keys) ? keys : [p, keys];
      const t0 = performance.now() + delay;
      const job = { tag, playState: "running", stop() {
        job.cancel();
      } };
      const valueAt = (u) => {
        const e = ease(clamp(u, 0, 1)) * (list.length - 1), i = Math.min(list.length - 2, Math.floor(e)), f = e - i;
        const s = f * f * (3 - 2 * f);
        return list[i] + (list[i + 1] - list[i]) * (list.length > 2 ? s : f);
      };
      const tick = (now) => {
        if (now < t0) return;
        const u = ms > 0 ? (now - t0) / ms : 1;
        if (u >= 1) {
          job.finish();
          return;
        }
        setP(valueAt(u));
      };
      job.finish = () => {
        if (job.playState !== "running") return;
        job.playState = "finished";
        ticks.delete(tick);
        running.delete(job);
        setP(list[list.length - 1]);
        done?.();
      };
      job.cancel = () => {
        if (job.playState !== "running") return;
        job.playState = "idle";
        ticks.delete(tick);
        running.delete(job);
      };
      running.set(job, job.finish);
      ticks.add(tick);
      startLoop();
      return job;
    }
    const cancelTag = (tag) => {
      for (const [anim] of [...running]) if (anim.tag === tag) {
        anim.stop?.();
        try {
          anim.cancel();
        } catch {
        }
        running.delete(anim);
      }
    };
    const rolled = (on) => stage.classList.toggle("rolled", on);
    let swapToken = 0;
    function pullOut(f = 1, token = swapToken, labels = true) {
      rolled(false);
      if (lite) {
        setP(100);
        tweenP([100, start], 400, 0, SOFT);
        return;
      }
      setP(100);
      animate(tbd, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], EXT_MS * f, 0, EXT_EASE, null, "cmp");
      animate(tks, [{ transform: "translateY(-60px)" }, { transform: "none" }], EXT_MS * f, 0, EXT_EASE, null, "cmp");
      animate(knob, [{ transform: "scale(0)" }, { transform: "none" }], 260 * f, 220 * f, EASE, null, "cmp");
      tweenP([100, start], PULL_MS * f, PULL_AT * f, PULL_FN, () => {
        if (token !== swapToken) return;
        tweenP([start, start - 3, start + 0.6, start], BOUNCE_MS, 0, (u) => u);
        animate(box, [{ transform: "none" }, { transform: "rotate(-3deg)", offset: 0.33 }, { transform: "rotate(2deg)", offset: 0.7 }, { transform: "none" }], BOUNCE_MS, 0, "ease-out", () => {
          if (token !== swapToken || !labels) return;
          [labB, labA].filter(Boolean).forEach((lab, i) => animate(lab, [{ transform: "translateY(-6px) scale(1.2)" }, { transform: "none" }], LABEL_MS, i * LABEL_STEP, "cubic-bezier(.3,0,.3,1)", null, "cmp"));
          if (hintIcon) animate(hintIcon, [{ transform: "none" }, { transform: "translateX(-3px)" }, { transform: "translateX(3px)" }, { transform: "translateX(-3px)" }, { transform: "translateX(3px)" }, { transform: "none" }], 700, 160, "ease-in-out", null, "cmp");
        }, "cmp");
      });
    }
    function playHead() {
      headRise.forEach((el, i) => animate(el, rise(), RISE_MS, i * RISE_STEP));
      const tkl = ticketHead?.firstChild;
      if (tkl) animate(tkl, rise(8), RISE_MS, 120);
      ticketRows.forEach((row, i) => {
        const at = 200 + i * LEAD_STEP;
        animate(row.ld, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], LEAD_MS, at, "cubic-bezier(.45,0,.2,1)");
        animate(row.vl, rise(8), 360, at + LEAD_MS - 40);
      });
    }
    function playStory() {
      let at = 0;
      for (const el of sc ? sc.parts : []) {
        animate(el, rise(), RISE_MS, at);
        at += 120;
      }
      if (arrow) {
        at += 200;
        animate(arrow, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], ARROW_MS, at, "ease-in-out");
        animate(arrowHead, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 260, at + ARROW_MS + 100, "ease-out");
        at += ARROW_MS + 200;
      }
      for (const el of ss ? ss.parts : []) {
        animate(el, rise(), RISE_MS, at);
        at += 120;
      }
    }
    function playSteps() {
      if (stepsTitle) animate(stepsTitle, rise(), RISE_MS, 0);
      stepEls.forEach((s, i) => {
        const at = 120 + i * BAR_MS * 0.8;
        if (s.jn) animate(s.jn, [{ transform: "scaleX(0)" }, { transform: "none" }], 120, at - 100, "linear");
        animate(s.fill, [{ transform: "scaleX(0)" }, { transform: "none" }], BAR_MS, at, "cubic-bezier(.4,0,.3,1)");
        if (s.wh) animate(s.wh, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], 240, at + BAR_MS * 0.6, "ease-out");
        [s.tt, s.tx].filter(Boolean).forEach((el, j) => animate(el, rise(10), RISE_MS, at + BAR_MS + j * 90));
      });
    }
    function playMats() {
      if (matsTitle) animate(matsTitle, rise(), RISE_MS, 0);
      cardEls.forEach((c, i) => {
        const at = 140 + i * CARD_STEP;
        animate(c.li, [
          { opacity: 0, transform: `translateY(-18px) rotate(${(c.tilt + 4).toFixed(2)}deg) scale(1.04)` },
          { opacity: 1, offset: 0.4 },
          { opacity: 1, transform: `rotate(${c.tilt}deg)` }
        ], CARD_MS, at, lite ? EASE : DROP_EASE);
        if (!lite) {
          animate(c.pin, [{ transform: "scale(1.5)" }, { transform: "none" }], PIN_MS, at + CARD_MS - 40, "ease-out");
          animate(c.ci, [{ transform: "none" }, { transform: "translateY(1px)", offset: 0.5 }, { transform: "none" }], PIN_MS, at + CARD_MS - 40, "ease-out");
        }
      });
    }
    function playClose() {
      let at = 0;
      if (qm) animate(qm, [{ opacity: 0, transform: "translateY(-20px)" }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: "none" }], 520, 0, EASE);
      let line = -1, top = null;
      for (const w of qWords) {
        if (top === null || Math.abs(w.offsetTop - top) > 4) {
          line += 1;
          top = w.offsetTop;
        }
        animate(w, rise(), RISE_MS, 120 + line * RISE_STEP);
      }
      at = qWords.length ? 120 + (line + 1) * RISE_STEP + 120 : 0;
      for (const el of closeRise) {
        if (el === nextEl && rule) {
          animate(rule, [{ transform: "scaleX(0)" }, { transform: "none" }], 520, at, EASE);
          at += 120;
        }
        animate(el, rise(), RISE_MS, at);
        at += 140;
      }
    }
    const blocks = [
      { key: "head", el: head, at: 0.8, play: playHead, top: true },
      { key: "compare", el: cmp, at: 0.7, play: () => pullOut(1), compare: true },
      { key: "story", el: story, at: 0.8, play: playStory },
      { key: "steps", el: stepsB, at: 0.8, play: playSteps }
    ];
    if (cardEls.length) blocks.push({ key: "mats", el: mats, at: 0.8, play: playMats });
    blocks.push({ key: "close", el: close, at: 0.82, play: playClose });
    for (const b of blocks) b.state = memo.has(b.key) ? "done" : "idle";
    function begin(b, instant) {
      if (b.state === "done") return;
      b.state = "done";
      memo.add(b.key);
      b.el.classList.remove("pend");
      if (b.compare) {
        if (instant || still) {
          rolled(false);
          setP(start);
        } else pullOut(1);
        return;
      }
      if (instant || still) return;
      b.play();
    }
    function prime() {
      if (still) {
        for (const b of blocks) {
          b.state = "done";
          memo.add(b.key);
        }
        return;
      }
      const vh = window.innerHeight;
      for (const b of blocks) {
        if (b.state === "done") continue;
        const r = b.el.getBoundingClientRect();
        if (r.top >= vh) {
          b.state = "pending";
          b.el.classList.add("pend");
          if (b.compare) {
            setP(100);
            rolled(true);
          }
        } else if (r.bottom > 0) begin(b, false);
        else {
          b.state = "done";
          memo.add(b.key);
        }
      }
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const b of blocks) {
        if (b.state !== "pending") continue;
        const r = b.el.getBoundingClientRect();
        if (r.bottom <= 0) begin(b, true);
        else if (r.top < b.at * vh) begin(b, instant);
      }
    }
    function settleAll() {
      for (const b of blocks) if (b.state === "pending") begin(b, true);
      finishAll();
    }
    let cur = 0;
    function showPair(k, mode) {
      const prev = cur;
      cur = k;
      tabEls.forEach((t, i) => {
        t.setAttribute("aria-selected", String(i === k));
        t.tabIndex = i === k && n > 1 ? 0 : -1;
      });
      if (n > 1) knob.setAttribute("aria-controls", pairEls[k].id);
      pairEls.forEach((el, i) => {
        el.classList.toggle("on", i === k);
        el.toggleAttribute("aria-hidden", i !== k);
        if (i !== k) el.setAttribute("aria-hidden", "true");
      });
      if (still && n > 1) return;
      capEls.forEach((c2, i) => {
        if (c2.cap) c2.cw.classList.toggle("off", i !== k);
      });
      if (mode !== "anim" || prev === k) return;
      pairEls[prev].classList.add("on");
      pairEls[prev].style.zIndex = "0";
      animate(pairEls[k], [{ opacity: 0 }, { opacity: 1 }], FADE_MS, 0, "linear", () => {
        pairEls[prev].style.zIndex = "";
        if (cur !== prev) pairEls[prev].classList.remove("on");
      }, "swap");
      const o = capEls[prev], c = capEls[k];
      if (o?.cap) {
        o.cw.classList.remove("off");
        animate(o.cap, [{ clipPath: "inset(0 0 0 0)", transform: "none" }, { clipPath: "inset(0 0 100% 0)", transform: "translateY(-8px)" }], FADE_MS, 0, "ease-in", () => {
          if (cur !== prev) o.cw.classList.add("off");
        }, "swap");
      }
      if (c?.cap) animate(c.cap, [{ clipPath: "inset(100% 0 0 0)", transform: "translateY(8px)" }, { clipPath: "inset(0 0 0 0)", transform: "none" }], 260, 80, EASE, null, "swap");
    }
    function switchTo(k) {
      if (k === cur || !pairEls[k]) return;
      const cmpBlock = blocks.find((b) => b.compare);
      if (cmpBlock.state !== "done") begin(cmpBlock, true);
      if (still) {
        showPair(k, "now");
        setP(start);
        return;
      }
      const token = ++swapToken;
      const scale = (() => {
        const t = getComputedStyle(tbd).transform;
        return !t || t === "none" ? stage.classList.contains("rolled") ? 0 : 1 : new DOMMatrix(t).d;
      })();
      cancelTag("cmp");
      cancelTag("swap");
      for (const pr of pairEls) {
        pr.style.zIndex = "";
      }
      if (lite) {
        showPair(k, "anim");
        setP(100);
        tweenP([100, start], 400, 0, SOFT);
        return;
      }
      animate(tbd, [{ transform: `scaleY(${scale})` }, { transform: "scaleY(0)" }], RETRACT_MS * Math.max(0.2, scale), 0, "cubic-bezier(.5,0,.8,.4)", null, "cmp");
      animate(knob, [{ transform: "none" }, { transform: "scale(0)" }], 160, 0, "ease-in", null, "cmp");
      rolled(true);
      tweenP([p, 100], BACK_MS, 60, SOFT, () => {
        if (token !== swapToken) return;
        showPair(k, "anim");
        scope.later(() => {
          if (token === swapToken && scope.alive) pullOut(0.7, token);
        }, 120);
      });
    }
    tabEls.forEach((t, k) => {
      scope.listen(t, "click", () => switchTo(k));
      scope.listen(t, "keydown", (event) => {
        const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        let to = null;
        if (dir) to = (k + dir + n) % n;
        else if (event.key === "Home") to = 0;
        else if (event.key === "End") to = n - 1;
        if (to === null) return;
        event.preventDefault();
        tabEls[to].focus();
        switchTo(to);
      });
    });
    const settleCompare = () => {
      const b = blocks.find((x) => x.compare);
      if (b.state !== "done") begin(b, true);
      swapToken += 1;
      const pending = [...running.keys()].some((a) => a.tag === "cmp" || a.tag === "swap");
      if (pending) {
        finishTags(["cmp", "swap"]);
        rolled(false);
        for (const pr of pairEls) {
          pr.style.zIndex = "";
          pr.classList.toggle("on", pr === pairEls[cur]);
        }
      }
    };
    const glide = (to, ms) => {
      cancelTag("cmp");
      if (still || ms <= 0) {
        setP(to);
        return;
      }
      tweenP([p, to], ms, 0, CLICK_FN, null, "cmp");
    };
    let tilt = 0, tiltGoal = 0, drag = null;
    const tiltTick = () => {
      tilt += (tiltGoal - tilt) * 0.2;
      tiltGoal *= 0.85;
      box.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
    };
    const pAt = (clientX) => {
      const r = stage.getBoundingClientRect();
      return clamp((clientX - r.left) / (r.width || 1) * 100, 0, 100);
    };
    scope.listen(stage, "pointerdown", (event) => {
      if (event.button > 0 || drag) return;
      settleCompare();
      measure();
      drag = { id: event.pointerId, x0: event.clientX, moved: false, lastX: event.clientX, lastT: performance.now() };
      try {
        stage.setPointerCapture(event.pointerId);
      } catch {
      }
    });
    scope.listen(stage, "pointermove", (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      if (!drag.moved && Math.abs(event.clientX - drag.x0) >= 4) {
        drag.moved = true;
        cancelTag("cmp");
        knob.classList.add("grab");
        if (!still) {
          ticks.add(tiltTick);
          startLoop();
        }
      }
      if (!drag.moved) return;
      setP(pAt(event.clientX));
      const now = performance.now(), dt = Math.max(8, now - drag.lastT);
      if (!still) tiltGoal = clamp((event.clientX - drag.lastX) / dt * 6, -4, 4);
      drag.lastX = event.clientX;
      drag.lastT = now;
    });
    const release = (event, cancelled) => {
      if (!drag || event.pointerId !== drag.id) return;
      const wasDrag = drag.moved;
      drag = null;
      knob.classList.remove("grab");
      if (wasDrag) {
        ticks.delete(tiltTick);
        if (!still && Math.abs(tilt) > 0.05) {
          const from = tilt;
          box.style.transform = "";
          animate(box, [{ transform: `rotate(${from.toFixed(2)}deg)` }, { transform: `rotate(${(-from * 0.35).toFixed(2)}deg)`, offset: 0.55 }, { transform: "none" }], SWING_MS, 0, "ease-out", null, "cmp");
        } else box.style.transform = "";
        tilt = tiltGoal = 0;
      } else if (!cancelled && event.target !== knob) glide(pAt(event.clientX), CLICK_MS);
    };
    scope.listen(stage, "pointerup", (event) => release(event, false));
    scope.listen(stage, "pointercancel", (event) => release(event, true));
    scope.listen(knob, "dblclick", () => {
      settleCompare();
      glide(50, CLICK_MS);
    });
    scope.listen(knob, "keydown", (event) => {
      const big = event.shiftKey ? 20 : 5;
      let to = null;
      if (event.key === "ArrowLeft" || event.key === "ArrowDown") to = p - big;
      else if (event.key === "ArrowRight" || event.key === "ArrowUp") to = p + big;
      else if (event.key === "Home") to = 0;
      else if (event.key === "End") to = 100;
      else if (event.key === "PageDown") to = p - 20;
      else if (event.key === "PageUp") to = p + 20;
      if (to === null) return;
      event.preventDefault();
      settleCompare();
      const target = clamp(Math.round(to), 0, 100);
      glide(target, KEY_MS);
      knob.setAttribute("aria-valuenow", String(target));
      knob.setAttribute("aria-valuetext", valueText(target));
    });
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (still) return;
      if (jump) {
        triggers(true);
        finishAll();
      } else triggers(false);
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        if (!still) {
          triggers(true);
          finishAll();
        }
      } else if (busy() && !drag && now - lastFrame > STALL) finishAll();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      const y = window.scrollY;
      measure();
      setP(p);
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
    };
    const mode0 = String(narrow);
    let lastW = -1;
    const modeNow = () => String(layoutOf(host.getBoundingClientRect().width || window.innerWidth).narrow);
    scope.listen(window, "resize", () => {
      if (modeNow() !== mode0) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (sec.clientWidth !== lastW) {
          lastW = sec.clientWidth;
          if (modeNow() !== mode0) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
          relayout();
        }
      });
      watch.observe(sec);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    lastW = sec.clientWidth;
    showPair(0, "now");
    measure();
    setP(start);
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const secEnd = () => Math.max(0, docTop(sec) + sec.offsetHeight - window.innerHeight);
    const clampY = (y) => Math.min(maxScroll(), Math.max(0, y));
    const centre = (el) => docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2;
    function resetState() {
      swapToken += 1;
      settleAll();
      drag = null;
      knob.classList.remove("grab");
      ticks.delete(tiltTick);
      tilt = tiltGoal = 0;
      box.style.transform = "";
      rolled(false);
      for (const pr of pairEls) pr.style.zIndex = "";
      showPair(0, "now");
      measure();
      setP(start);
      nextEl?.classList.remove("hov");
      for (const c of cardEls) c.li.classList.remove("lift");
    }
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(head) - 0.12 * vh;
      else if (key === "compare" || spanOf(key)?.[0] === "compare" || PREVIEW_POINTS[key]?.[0] === "compare") y = centre(cmp.offsetHeight > vh ? fig : cmp);
      else if (key === "story") y = centre(story);
      else if (key === "steps") y = centre(stepsB);
      else if (key === "materials") y = cardEls.length ? mats.offsetHeight > vh * 0.9 ? docTop(mats) - 0.08 * vh : centre(mats) : docTop(stepsB) + stepsB.offsetHeight - 0.6 * vh;
      else y = close.offsetHeight > vh ? docTop(close) - 0.06 * vh : docTop(close) + close.offsetHeight - vh;
      y = Math.max(0, Math.min(y, secEnd()));
      return clampY(y);
    }
    function applyPreview(key) {
      if (key === "pull") {
        setP(75);
        if (!still) box.style.transform = "rotate(-2deg)";
      } else if (key === "drag-left") setP(22);
      else if (key === "pair-2") {
        if (n > 1) showPair(1, "now");
        setP(start);
      } else if (key === "next-hover") nextEl?.classList.add("hov");
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      resetState();
      const y = posFor(preview ? act === "compare" ? "compare" : act : key);
      applyPreview(key);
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
    const into = (el) => scrollToY(clampY(Math.min(centre(el), secEnd())));
    const reveal = (path) => {
      const key = String(path || "");
      resetState();
      let m;
      if (m = /^pairs\.(\d+)\.?(\w*)/.exec(key)) {
        const k = Math.min(n - 1, Number(m[1]));
        showPair(k, "now");
        setP(m[2] === "before" ? 85 : m[2] === "after" ? 15 : 50);
        scrollToY(posFor("compare"));
        return;
      }
      if (key === "beforeLabel") {
        setP(80);
        scrollToY(posFor("compare"));
        return;
      }
      if (key === "afterLabel") {
        setP(20);
        scrollToY(posFor("compare"));
        return;
      }
      if (/^(pairsLabel|hint|a11y.value)/.test(key)) {
        scrollToY(posFor("compare"));
        return;
      }
      if (/^(challenge|solution)/.test(key)) {
        scrollToY(posFor("story"));
        return;
      }
      if ((m = /^steps\.(\d+)/.exec(key)) && stepEls[Number(m[1])]) {
        into(stepEls[Number(m[1])].li);
        return;
      }
      if (key === "stepsTitle") {
        scrollToY(posFor("steps"));
        return;
      }
      if ((m = /^materials\.(\d+)/.exec(key)) && cardEls[Number(m[1])]) {
        cardEls[Number(m[1])].li.classList.add("lift");
        into(cardEls[Number(m[1])].li);
        return;
      }
      if (key === "materialsTitle") {
        scrollToY(posFor("materials"));
        return;
      }
      if (/^(quote|next|nextLabel|cta)/.test(key)) {
        scrollToY(posFor("close"));
        return;
      }
      scrollToY(posFor("head"));
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/tape-divider-renovation-case/src/index.js
  var defaults = {
    "eyebrow": "Kitchen & bathroom · Larchfield Road",
    "heading": "A dark 1990s kitchen, opened up to the garden",
    "summary": "The owners loved the house but cooked with their backs to the garden. We kept the walls where they were, moved the sink to the window and rebuilt the upstairs bath while we were at it.",
    "ticketLabel": "Job card",
    "stats": [
      {
        "label": "On site",
        "value": "11 weeks"
      },
      {
        "label": "Floor area",
        "value": "38 m²"
      },
      {
        "label": "Budget",
        "value": "$60–75k"
      },
      {
        "label": "Finished",
        "value": "2026"
      }
    ],
    "pairsLabel": "Rooms",
    "pairs": [
      {
        "name": "Kitchen",
        "caption": "Same footprint. The sink moved two metres to the window and the peninsula came out.",
        "before": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "after": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Upstairs bath",
        "caption": "The bath came out from under the eaves and the floor was levelled before anything else went in.",
        "before": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "after": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      }
    ],
    "beforeLabel": "Before",
    "afterLabel": "After",
    "hint": "Drag the tape to compare",
    "challenge": {
      "title": "What wasn't working",
      "text": "Oak cabinets ran the length of the back wall, the only window sat behind the fridge, and a peninsula cut the room in half. Upstairs, the bath had been leaking into the ceiling below for years."
    },
    "solution": {
      "title": "What we changed",
      "text": "We took out the peninsula, swapped the fridge and the sink, and widened the window into a low glazed door. Upstairs we stripped the room back to the joists, re-laid the floor and fitted a freestanding bath."
    },
    "stepsTitle": "How it went",
    "steps": [
      {
        "when": "Week 1",
        "title": "Survey and strip-out",
        "text": "We measured everything twice, then took the old kitchen out in a day and a half."
      },
      {
        "when": "Weeks 2–4",
        "title": "Walls, wiring, the new opening",
        "text": "A steel went in over the widened window, with new circuits for the island and the lights."
      },
      {
        "when": "Weeks 5–8",
        "title": "Joinery and tiling",
        "text": "Cabinets made in our workshop and painted on site; handmade green tiles behind the range."
      },
      {
        "when": "Weeks 9–11",
        "title": "Bathroom and handover",
        "text": "Bath plumbed, floor oiled, and a slow walk round with the owners before we gave back the keys."
      }
    ],
    "materialsTitle": "What went in",
    "materials": [
      {
        "name": "Painted tulipwood",
        "use": "Kitchen cabinets",
        "kind": "wood",
        "link": "#"
      },
      {
        "name": "Handmade green tile",
        "use": "Splashback & bath wall",
        "kind": "tile",
        "link": "#"
      },
      {
        "name": "Honed limestone",
        "use": "Worktops",
        "kind": "stone",
        "link": "#"
      },
      {
        "name": "Unlacquered brass",
        "use": "Taps & handles",
        "kind": "metal",
        "link": "#"
      },
      {
        "name": "Lime plaster",
        "use": "Walls",
        "kind": "paint",
        "link": "#"
      },
      {
        "name": "Reclaimed oak boards",
        "use": "Bathroom floor",
        "kind": "wood",
        "link": "#"
      }
    ],
    "quote": {
      "text": "We'd lived with that kitchen for twelve years. Now it's the room everyone ends up in.",
      "name": "Ruth & Daniel",
      "detail": "Larchfield Road"
    },
    "nextLabel": "Next project",
    "next": {
      "name": "The Mill Lane garden room",
      "meta": "Extension · 9 weeks",
      "link": "#",
      "media": {
        "type": "image",
        "src": "",
        "alt": ""
      }
    },
    "cta": {
      "text": "Start your project",
      "link": "#"
    },
    "style": {
      "paper": "#f4efe5",
      "ink": "#23201b",
      "muted": "#5d554a",
      "line": "#dcd2c0",
      "line2": "#b3a68f",
      "panel": "#e9dfcb",
      "stage": "#e2d9c8",
      "tape": "#e8bd34",
      "tapeInk": "#2a2416",
      "case": "#2b2a27",
      "onCase": "#f4efe5",
      "accent": "#6f4e1b",
      "onAccent": "#fbf6ec",
      "pin": "#b4432f",
      "deep": "#26332b",
      "onDeep": "#efe8d8",
      "draw1": "#c9a86a",
      "draw2": "#3f6b4f",
      "draw3": "#d6cdbb",
      "draw4": "#b88a3e",
      "draw5": "#9a6a45",
      "draw6": "#e9e4d8",
      "base": "#f6f3ee",
      "text": "#1d1b18",
      "subtle": "#5b5650",
      "rule": "#dad4ca",
      "highlight": "#6f4e1b",
      "surface": "#ece6dc"
    },
    "motion": {
      "palette": "brand",
      "ratio": "16:9",
      "aged": true,
      "start": 50,
      "density": 1,
      "radius": 4
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    },
    "a11y": {
      "value": "{before}% before, {after}% after"
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-tape-divider-renovation-case",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 48 }, { "path": "heading", "maxLength": 72, "required": true }, { "path": "summary", "maxLength": 240 }, { "path": "ticketLabel", "maxLength": 20 }, { "path": "stats.0.label", "maxLength": 18 }, { "path": "stats.0.value", "maxLength": 14 }, { "path": "stats.1.label", "maxLength": 18 }, { "path": "stats.1.value", "maxLength": 14 }, { "path": "stats.2.label", "maxLength": 18 }, { "path": "stats.2.value", "maxLength": 14 }, { "path": "stats.3.label", "maxLength": 18 }, { "path": "stats.3.value", "maxLength": 14 }, { "path": "pairsLabel", "maxLength": 16 }, { "path": "pairs.0.name", "maxLength": 18, "required": true }, { "path": "pairs.0.caption", "maxLength": 140 }, { "path": "pairs.1.name", "maxLength": 18, "required": true }, { "path": "pairs.1.caption", "maxLength": 140 }, { "path": "beforeLabel", "maxLength": 12 }, { "path": "afterLabel", "maxLength": 12 }, { "path": "hint", "maxLength": 36 }, { "path": "challenge.title", "maxLength": 28 }, { "path": "challenge.text", "maxLength": 320 }, { "path": "solution.title", "maxLength": 28 }, { "path": "solution.text", "maxLength": 320 }, { "path": "stepsTitle", "maxLength": 40 }, { "path": "steps.0.when", "maxLength": 16 }, { "path": "steps.0.title", "maxLength": 40, "required": true }, { "path": "steps.0.text", "maxLength": 180 }, { "path": "steps.1.when", "maxLength": 16 }, { "path": "steps.1.title", "maxLength": 40, "required": true }, { "path": "steps.1.text", "maxLength": 180 }, { "path": "steps.2.when", "maxLength": 16 }, { "path": "steps.2.title", "maxLength": 40, "required": true }, { "path": "steps.2.text", "maxLength": 180 }, { "path": "steps.3.when", "maxLength": 16 }, { "path": "steps.3.title", "maxLength": 40, "required": true }, { "path": "steps.3.text", "maxLength": 180 }, { "path": "materialsTitle", "maxLength": 40 }, { "path": "materials.0.name", "maxLength": 32, "required": true }, { "path": "materials.0.use", "maxLength": 28 }, { "path": "materials.0.kind", "maxLength": 12 }, { "path": "materials.1.name", "maxLength": 32, "required": true }, { "path": "materials.1.use", "maxLength": 28 }, { "path": "materials.1.kind", "maxLength": 12 }, { "path": "materials.2.name", "maxLength": 32, "required": true }, { "path": "materials.2.use", "maxLength": 28 }, { "path": "materials.2.kind", "maxLength": 12 }, { "path": "materials.3.name", "maxLength": 32, "required": true }, { "path": "materials.3.use", "maxLength": 28 }, { "path": "materials.3.kind", "maxLength": 12 }, { "path": "materials.4.name", "maxLength": 32, "required": true }, { "path": "materials.4.use", "maxLength": 28 }, { "path": "materials.4.kind", "maxLength": 12 }, { "path": "materials.5.name", "maxLength": 32, "required": true }, { "path": "materials.5.use", "maxLength": 28 }, { "path": "materials.5.kind", "maxLength": 12 }, { "path": "quote.text", "maxLength": 220 }, { "path": "quote.name", "maxLength": 40 }, { "path": "quote.detail", "maxLength": 48 }, { "path": "nextLabel", "maxLength": 20 }, { "path": "next.name", "maxLength": 48 }, { "path": "next.meta", "maxLength": 48 }, { "path": "cta.text", "maxLength": 26 }, { "path": "a11y.value", "maxLength": 48 }],
    links: [{ "path": "next.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }, { "path": "materials.0.link", "maxLength": 300 }, { "path": "materials.1.link", "maxLength": 300 }, { "path": "materials.2.link", "maxLength": 300 }, { "path": "materials.3.link", "maxLength": 300 }, { "path": "materials.4.link", "maxLength": 300 }, { "path": "materials.5.link", "maxLength": 300 }],
    slots: [{ "path": "pairs.0.before", "width": 2400, "height": 1350, "fit": "cover", "resize": false }, { "path": "pairs.0.after", "width": 2400, "height": 1350, "fit": "cover", "resize": false }, { "path": "pairs.1.before", "width": 2400, "height": 1350, "fit": "cover", "resize": false }, { "path": "pairs.1.after", "width": 2400, "height": 1350, "fit": "cover", "resize": false }, { "path": "next.media", "width": 1200, "height": 800, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.start", "type": "range", "min": 10, "max": 90 }, { "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 16 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
