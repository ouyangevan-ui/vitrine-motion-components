/*! iris-stage-contact-sheet-gallery · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var IrisStageContactSheetGallery = (() => {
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

  // components/iris-stage-contact-sheet-gallery/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/iris-stage-contact-sheet-gallery/src/runtime/scope.js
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

  // components/iris-stage-contact-sheet-gallery/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/iris-stage-contact-sheet-gallery/src/runtime/media.js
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

  // components/iris-stage-contact-sheet-gallery/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/iris-stage-contact-sheet-gallery/src/runtime/form.js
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

  // components/iris-stage-contact-sheet-gallery/src/runtime/element.js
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

  // components/iris-stage-contact-sheet-gallery/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/iris-stage-contact-sheet-gallery/src/art.js
  var R = (c, x, y, w, h, rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ""}/>`;
  var C = (c, cx, cy, r) => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  var E = (c, cx, cy, rx, ry) => `<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  var P = (c, d) => `<path class="${c}" d="${d}"/>`;
  var G = (c, pts) => `<polygon class="${c}" points="${pts}"/>`;
  var rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  var SCENES = [
    () => G("f3", "0,0 250,0 0,150") + R("f5", 0, 262, 400, 38) + C("f6", 300, 92, 44) + R("fi", 297, 48, 6, 88) + R("fi", 256, 89, 88, 6) + R("f2", 52, 150, 156, 86, 10) + R("f5", 40, 196, 270, 62, 8) + R("f1", 40, 222, 270, 18) + R("fs", 58, 178, 70, 22, 10) + R("fi", 48, 256, 10, 12) + R("fi", 292, 256, 10, 12),
    () => R("f6", 226, 28, 128, 178, 4) + R("fi", 286, 118, 10, 88) + C("f4", 291, 104, 50) + R("fs", 286, 28, 8, 178) + R("fs", 226, 112, 128, 6) + R("f5", 30, 250, 340, 34, 3) + rep(5, (i) => R("f1", 50 + i * 66, 250, 22, 34)) + R("f2", 88, 128, 116, 98, 22) + R("f2", 74, 186, 144, 56, 14) + R("f2", 64, 170, 30, 60, 12) + R("f2", 198, 170, 30, 60, 12) + R("fi", 86, 240, 10, 14) + R("fi", 196, 240, 10, 14),
    () => rep(6, (i) => R("f3", 0, 18 + i * 26, 400, 13)) + R("f5", 0, 250, 400, 50) + R("f1", 72, 150, 238, 86, 42) + E("f5", 191, 156, 108, 13) + C("f1", 104, 246, 11) + C("f1", 278, 246, 11) + R("fi", 340, 108, 8, 150) + R("fi", 370, 108, 8, 150) + R("fi", 336, 186, 46, 8) + R("f6", 330, 112, 30, 70, 4),
    () => R("f5", 0, 96, 400, 6) + rep(17, (i) => R(["f2", "f5", "f6"][i % 3], 14 + i * 22, 24 + i % 4 * 5, 16, 72 - i % 4 * 5)) + R("f5", 140, 126, 160, 150, 4) + P("fi", "M164 276V196q0-46 56-46t56 46v80z") + P("f2", "M188 276q-8-40 12-66q4 30 22 36q6-30 26-46q8 40-6 76z") + P("f1", "M200 276q-4-22 12-38q4 18 16 22q4-16 14-24q4 26-6 40z") + R("f4", 26, 156, 92, 118, 20) + R("f4", 14, 180, 26, 82, 12) + R("f4", 104, 180, 26, 82, 12) + R("f5", 0, 276, 400, 24),
    () => rep(5, (r) => rep(10, (c) => (r + c) % 2 ? R("fi", c * 40, 226 + r * 15, 40, 15) : "")) + rep(6, (i) => R("f5", 200 + i * 22, 196 - i * 26, 200 - i * 22, 30)) + G("f2", "206,176 340,30 350,36 216,184") + R("f2", 206, 176, 8, 52) + R("fi", 118, 0, 3, 62) + P("f1", "M96 98l14-38h22l14 38z") + R("f5", 112, 98, 18, 6, 3),
    () => C("f3", 190, 150, 132) + C("fs", 190, 150, 112) + P("f5", "M118 100q30-28 62-6q30 10 14 46q-10 32-46 22q-44-10-30-62z") + C("f1", 152, 128, 13) + P("f5", "M196 160q36-18 58 8q18 30-12 46q-32 14-48-12q-12-24 2-42z") + C("f1", 222, 184, 13) + G("f2", "214,66 270,58 282,112 226,122") + G("f2", "240,80 292,86 286,136 236,130") + C("f4", 352, 246, 34) + C("fs", 352, 246, 24) + C("f4", 352, 246, 19) + R("f4", 380, 238, 18, 14, 6),
    () => R("f6", 136, 26, 128, 104, 4) + R("fs", 196, 26, 8, 104) + R("fs", 136, 74, 128, 6) + R("f2", 14, 194, 372, 28, 4) + R("f2", 34, 222, 14, 66) + R("f2", 352, 222, 14, 66) + rep(5, (i) => E("f3", 60 + i * 70, 192, 26, 6)) + rep(3, (i) => R("f5", 150 + i * 46, 136 + i % 2 * 12, 10, 56 - i % 2 * 12, 2)) + rep(3, (i) => E("f1", 155 + i * 46, 126 + i % 2 * 12, 6, 10)),
    () => R("f4", 34, 176, 300, 62, 16) + R("f4", 330, 196, 52, 20, 10) + E("f1", 112, 172, 72, 42) + E("f2", 238, 164, 66, 48) + E("f1", 300, 194, 40, 24) + P("f5", "M78 160q34-12 70-2l-2 6q-34-9-66 2z") + P("f5", "M206 140q30 6 52 30l-5 4q-20-22-48-28z") + P("f5", "M282 190q18-6 36 0l-2 5q-16-5-32 0z"),
    () => R("f2", 0, 0, 400, 300) + rep(7, (i) => R("fs", 0, 36 + i * 40, 400, 3)) + P("f6", "M120 300V140q0-80 80-80t80 80v160z") + rep(5, (i) => R(i % 2 ? "f3" : "f4", 120, 200 + i * 20, 160, 20)) + R("fi", 334, 210, 8, 60) + C("f4", 338, 186, 38) + R("f5", 318, 262, 40, 38, 4),
    () => rep(9, (i) => C("f4", 20 + i * 46, 118 - i % 3 * 8, 30 + i % 2 * 8)) + R("f6", 0, 132, 400, 168) + R("fs", 30, 176, 120, 3) + R("fs", 250, 214, 110, 3) + G("f5", "150,300 196,186 238,186 260,300") + R("f5", 192, 182, 50, 8) + C("f2", 266, 180, 20) + C("f6", 266, 180, 10),
    () => G("f5", "0,300 0,118 200,18 400,118 400,300") + R("fi", 20, 96, 360, 7) + P("fi", "M200 18l6 4L60 300h-8z") + P("fi", "M200 18l-6 4 146 278h8z") + rep(11, (i) => C("f1", 40 + i * 32, 110 + Math.round(16 * Math.sin(i / 10 * Math.PI)), 5)) + rep(7, (i) => R("f3", 50 + i * 46, 176, 18, 40, 3)) + R("f2", 30, 206, 340, 22, 3) + R("f2", 50, 228, 12, 56) + R("f2", 338, 228, 12, 56),
    () => R("f4", 0, 212, 400, 88) + G("f5", "120,212 180,94 236,94 300,212") + G("f3", "208,94 236,94 300,212 230,212") + R("fi", 205, 70, 4, 26) + G("f5", "209,70 228,77 209,84") + P("fi", "M0 40Q200 110 400 40v3Q200 113 0 43z") + rep(9, (i) => {
      const x = 20 + i * 42, y = 40 + Math.round(70 * Math.sin(x / 400 * Math.PI) * 0.62);
      return G(["f1", "f2", "f6"][i % 3], `${x - 12},${y} ${x + 12},${y} ${x},${y + 26}`);
    })
  ];
  function artHtml(n, shift = false) {
    const k = (n % SCENES.length + SCENES.length) % SCENES.length;
    return `<svg class="art${shift ? " sh" : ""}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${R("fs", 0, 0, 400, 300)}${SCENES[k]()}</svg>`;
  }
  var BY_CAT = [[0, 1, 2], [3, 4], [5, 6, 7], [8, 9], [10, 11]];
  function artFor(k, cat, order) {
    if (k < 12) return artHtml(k);
    const list = BY_CAT[cat];
    return artHtml(list ? list[order % list.length] : k % 12, true);
  }

  // components/iris-stage-contact-sheet-gallery/src/effect.js
  var SLOTS = 12;
  var CATS = 6;
  var GROUPS = { photos: [4, 24, 12] };
  var SPANS = [["head", 0.14, 0.41], ["viewer", 0.41, 1.15], ["foot", 1.15, 1.39]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { sheet: ["viewer", 0.1], iris: ["viewer", 0.1], advance: ["viewer", 0.1], "category-2": ["viewer", 0.1] };
  var CLOSE_MS = 340;
  var HOLD_MS = 70;
  var OPEN_MS = 460;
  var PART_CLOSE = 240;
  var PART_OPEN = 360;
  var INTRO_OPEN = 520;
  var SCALE_MS = 600;
  var FADE_MS = 200;
  var ADV_MS = 620;
  var ADV_GAP = 24;
  var DEV_MS = 520;
  var DEV_STEP = 30;
  var ROW_STEP = 90;
  var RING_OFF = 150;
  var RING_ON = 380;
  var INFO_OUT = 180;
  var INFO_IN = 320;
  var INFO_AT = 160;
  var RISE_MS = 560;
  var RISE_STEP = 90;
  var TAB_AT = 260;
  var TAB_STEP = 50;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var SWIPE = 48;
  var CLOSE_EASE = [0.55, 0, 0.75, 0.2];
  var OPEN_EASE = [0.2, 0.75, 0.25, 1];
  var ADV_EASE = "cubic-bezier(.65,0,.25,1)";
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var PEN_EASE = "cubic-bezier(.4,0,.2,1)";
  var DEF = {
    paper: "#e3ab45",
    ink: "#2e1a12",
    muted: "#5a2f1c",
    line: "#b9842f",
    accent: "#a3271a",
    onAccent: "#fff4dc",
    film: "#1f1a15",
    filmInk: "#e8d9b8",
    filmLine: "#5c5143",
    stage: "#f3e3c0",
    draw1: "#d9932b",
    draw2: "#a8452c",
    draw3: "#b9c2a3",
    draw4: "#5f7a45",
    draw5: "#ead7b0",
    draw6: "#8fb3c4",
    base: "#f6f2ea",
    text: "#1f1d1a",
    subtle: "#5f5a52",
    rule: "#d9d2c5",
    highlight: "#a3271a",
    surface: "#fffcf6"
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
  var hueTurn = (rgb, deg) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    h = (h + deg + 360) % 360;
    const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
    const [a, bb, c3] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
    return [a, bb, c3].map((v) => (v + m) * 255);
  };
  var desat = (rgb, p) => {
    const g = (rgb[0] + rgb[1] + rgb[2]) / 3;
    return mixRgb([g, g, g], rgb, p);
  };
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var apart = (list, min) => list.filter((c, i) => list.some((o, j) => j !== i && dist(c, o) < min)).length;
  var deriveDraws = (acc, tx, pg) => [
    acc,
    mixRgb(tx, hueTurn(acc, -30), 0.2),
    hueTurn(mixRgb(tx, pg, 0.18), 30),
    desat(hueTurn(acc, 120), 0.3),
    mixRgb(WHITE, pg, 0.4),
    mixRgb(pg, desat(hueTurn(acc, 180), 0.35), 0.3)
  ];
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, acc, oa0, fi, fk, fl, st, dr;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const dark = luminance(pg) < 0.18;
      mu = mixRgb(tx, pg, 0.62);
      ln = mixRgb(tx, pg, 0.22);
      acc = get("highlight");
      if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
      oa0 = best(acc, [tx, pg]);
      fi = dark ? mixRgb(BLACK, pg, 0.4) : mixRgb(BLACK, tx, 0.3);
      st = dark ? mixRgb(tx, pg, 0.1) : mixRgb(WHITE, pg, 0.55);
      if (dark && dist(fi, pg) < 20) {
        fi = mixRgb(WHITE, pg, 0.07);
        st = mixRgb(tx, pg, 0.18);
      }
      fk = lift(best(fi, [pg, WHITE]), fi, 7);
      fl = mixRgb(fk, fi, 0.3);
      dr = deriveDraws(acc, tx, pg);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      mu = get("muted");
      ln = get("line");
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.22);
      acc = get("accent");
      if (dist(acc, pg) < 28) {
        acc = mixRgb(BLACK, pg, 0.35);
        for (let p = 0.4; p <= 0.85 && contrast(acc, pg) < 2; p += 0.05) acc = mixRgb(BLACK, pg, p);
        if (contrast(acc, pg) < 2) acc = lift(acc, pg, 2);
      } else if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
      oa0 = get("onAccent");
      fi = get("film");
      if (dist(fi, pg) < 28) fi = mixRgb(BLACK, pg, 0.7);
      fk = get("filmInk");
      fl = get("filmLine");
      st = get("stage");
      dr = [1, 2, 3, 4, 5, 6].map((i) => get(`draw${i}`));
      if (apart(dr, 28) >= 3) dr = deriveDraws(acc, tx, pg);
    }
    fk = lift(best(fi, [fk, pg, tx]), fi, 4.5);
    if (dist(fl, fi) < 14) fl = mixRgb(fk, fi, 0.3);
    if (dist(st, pg) < 10) st = luminance(pg) > 0.18 ? mixRgb(WHITE, pg, 0.55) : mixRgb(tx, pg, 0.1);
    mu = lift(mu, pg, 4.5);
    const oa = best(acc, [oa0, tx, pg]);
    const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
    const out = { pg, tx, mu, ln, ac, oa, fi, fk, fl, st };
    dr.forEach((d, i) => {
      out[`d${i + 1}`] = d;
    });
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var bez = ([x1, y1, x2, y2]) => {
    const f = (a, b, u) => 3 * (1 - u) * (1 - u) * u * a + 3 * (1 - u) * u * u * b + u * u * u;
    return (t) => {
      if (t <= 0) return 0;
      if (t >= 1) return 1;
      let lo = 0, hi = 1, u = t;
      for (let i = 0; i < 22; i++) {
        u = (lo + hi) / 2;
        if (f(x1, x2, u) < t) lo = u;
        else hi = u;
      }
      return f(y1, y2, u);
    };
  };
  var closeEase = bez(CLOSE_EASE);
  var openEase = bez(OPEN_EASE);
  var rand = (seed) => {
    let a = seed * 2654435761 >>> 0;
    return () => {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };
  var f1 = (v) => Number(v.toFixed(1));
  function ringPath(w, h, seed) {
    const r = rand(seed + 7), j = (a) => (r() * 2 - 1) * a;
    const L = 2.5 + j(1), T = 2.5 + j(1), Rr = w - 2.5 + j(1), B = h - 2.5 + j(1), q = Math.min(w, h) * 0.24;
    const pts = [
      `M${f1(L + 1.5)} ${f1(T + q + 7)}`,
      `Q${f1(L + j(1))} ${f1(T + j(1.5))} ${f1(L + q)} ${f1(T + j(1))}`,
      `L${f1(Rr - q)} ${f1(T + j(2))}`,
      `Q${f1(Rr + j(1))} ${f1(T + j(1))} ${f1(Rr + j(1))} ${f1(T + q)}`,
      `L${f1(Rr + j(1.5))} ${f1(B - q)}`,
      `Q${f1(Rr + j(1))} ${f1(B + j(1))} ${f1(Rr - q)} ${f1(B + j(1))}`,
      `L${f1(L + q)} ${f1(B + j(1.5))}`,
      `Q${f1(L + j(1))} ${f1(B + j(1))} ${f1(L + j(1))} ${f1(B - q)}`,
      `L${f1(L + j(1))} ${f1(T + q)}`,
      `Q${f1(L + 1)} ${f1(T + 1 + j(1))} ${f1(L + q + 6)} ${f1(T + 2 + j(1))}`,
      `L${f1(Math.min(L + q + 20 + j(4), w - 3))} ${f1(T + 4 + j(1.2))}`
    ];
    return pts.join("");
  }
  var SPRING = "cubic-bezier(.2,1.55,.4,1)";
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var FILL_CSS = [1, 2, 3, 4, 5, 6].map((i) => `.f${i}{fill:var(--k-d${i})}.sh .f${i}{fill:var(--k-d${i % 6 + 1})}`).join("") + ".fi{fill:var(--k-tx)}.fs{fill:var(--k-st)}";
  var RAW = [
    "paper",
    "ink",
    "muted",
    "line",
    "accent",
    "on-accent",
    "film",
    "film-ink",
    "film-line",
    "stage",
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
  var RAW_PROPS = ["border-top-color", "border-left-color", "border-right-color", "border-bottom-color", "outline-color", "caret-color", "text-decoration-color"];
  var rawUse = (sel, list) => `${sel}{border:0 solid transparent;${list.map((key, i) => `${RAW_PROPS[i]}:var(--${key})`).join(";")}}`;
  var RAW_CSS = [[".chapter", 0], [".wrap", 7], [".head", 14], [".foot", 21]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
  var CORNER = (x, y) => `linear-gradient(var(--k-ac),var(--k-ac)) ${x} ${y}/9px 2px no-repeat,linear-gradient(var(--k-ac),var(--k-ac)) ${x} ${y}/2px 9px no-repeat`;
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px);overflow-x:clip}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1240px;margin:0 auto}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}

.head{position:relative}
.hrow{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end}
.hl{grid-column:1/8;min-inline-size:0}
.eb{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.eb i{flex:none;inline-size:8px;block-size:8px;border-radius:50%;background-color:var(--k-ac)}
.hd{margin:0;font:400 clamp(40px,4.6cqi,72px)/1.02 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere}
.intro{grid-column:9/13;margin:0;font:400 17px/1.55 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;min-inline-size:0}
.narrow .hrow{display:block}
.narrow .hd{font-size:38px;line-height:1.04}
.narrow .intro{margin-top:16px;font-size:16px}
.tabs{display:flex;flex-wrap:wrap;gap:10px;margin-top:calc(48px * var(--k-d))}
.narrow .tabs{margin-top:calc(32px * var(--k-d))}
.tab{position:relative;display:inline-flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;
  min-block-size:44px;max-inline-size:100%;min-inline-size:0;padding:9px 15px 9px 28px;margin:0;border:0;border-radius:8px 16px 16px 8px;
  background:var(--k-fi);color:var(--k-fk);cursor:pointer;font:italic 400 clamp(18px,1.5cqi,23px)/1.15 ${DISPLAY};text-align:start}
.tab::before,.tab::after{content:"";box-shadow:inset 2px 0 var(--k-ln);position:absolute;left:9px;top:calc(50% - 8px);inline-size:7px;block-size:5px;border-radius:2px;background:var(--k-pg)}
.tab::after{top:calc(50% + 3px)}
.tab[aria-selected="true"]{background:var(--k-ac);color:var(--k-oa);border-radius:8px 22px 8px 8px}
.tn{overflow-wrap:anywhere;min-inline-size:0;max-inline-size:100%}
.tc{max-inline-size:100%;background:var(--k-pg);color:var(--k-mu);border-radius:4px;padding:2px 5px;font:500 11px/1.25 ${MONO};letter-spacing:.02em;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.ring{opacity:0}
.ring path{fill:none;stroke:var(--k-ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.tb[aria-pressed="true"] .ring{opacity:1}

.viewer{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:auto 1fr;column-gap:24px;margin-top:calc(40px * var(--k-d));align-items:start}
.notabs .viewer{margin-top:calc(48px * var(--k-d))}
.sc{grid-column:1/8;grid-row:1/3;min-inline-size:0}
.info{grid-column:9/13;grid-row:1;min-inline-size:0}
.fw{grid-column:9/13;grid-row:2;min-inline-size:0;margin-top:24px}
.info.empty+.fw{margin-top:0}
.narrow .viewer{display:flex;flex-direction:column;align-items:stretch}
.narrow .info{order:1}.narrow .sc{order:2;margin-top:16px}.narrow .fw{order:3;margin-top:20px}
.narrow .info.empty+.sc{margin-top:0}
.stg{position:relative;aspect-ratio:4/3;overflow:hidden;border-radius:var(--k-r);background-color:var(--k-st);touch-action:pan-y;isolation:isolate}
.ly{position:absolute;inset:0;visibility:hidden;overflow:hidden}
.ly.on,.ly.was{visibility:visible}
.ly.on{z-index:2}.ly.was{z-index:1}
.ph,.lyin{position:absolute;inset:0}
.ph>img{position:absolute;inset:0;inline-size:100%;block-size:100%}
.art{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block;pointer-events:none}
${FILL_CSS}
.blank{background-color:var(--k-fi)}
.bx{position:absolute;inset:16%;display:grid;place-items:center;background:var(--k-fl);border-radius:var(--k-r2);font:500 13px/1 ${MONO};color:var(--k-fk)}
.iris{position:absolute;inset:0;z-index:5;background-color:var(--k-fi);visibility:hidden;pointer-events:none}
.iris.show,.pend .iris{visibility:visible}
.seams{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible}
.seams line{stroke:var(--k-fl);stroke-width:1}
.seams circle{fill:var(--k-fl);opacity:0}
.iris.shut .seams circle,.pend .seams circle{opacity:1}
.srow{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px 20px;margin-top:16px}
.caps{display:grid;flex:1 1 14ch;min-inline-size:0}
.cw{grid-area:1/1;display:grid;grid-template-rows:0fr;overflow:hidden;clip-path:inset(50%);min-inline-size:0}
.cw.on{grid-template-rows:1fr;clip-path:none}
.cap{min-block-size:0;margin:0;font:italic 400 19px/1.35 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.narrow .srow{flex-direction:column;align-items:stretch}
.narrow .caps{flex:none}
.narrow .cap{font-size:17px}
.nav{margin-inline-start:auto;display:flex;align-items:center;justify-content:flex-end;gap:12px;flex:none}
.cnt{display:grid;grid-template-columns:repeat(var(--mark-cols),8px);gap:4px;align-items:center;justify-items:center;
  padding:7px 9px;border-radius:8px;background:var(--k-fi)}
.cnt:empty{display:none}
.cnt i{inline-size:8px;block-size:9px;border-radius:2px;background:var(--k-fk);opacity:.55;transform:scale(.65)}
.cnt i.current{opacity:1;transform:none}
.rb{display:grid;place-items:center;flex:none;inline-size:44px;block-size:44px;padding:0;margin:0;border:0;border-radius:50%;
  background:var(--k-fi);color:var(--k-fk);cursor:pointer}
.rb svg{inline-size:16px;block-size:16px}
.rb:disabled{cursor:default;opacity:.5}
.hv .rb:enabled:hover{background:var(--k-ac);color:var(--k-oa);transform:scale(1.06)}
.hv .sc.pl .rb.prev{transform:translateX(-3px)}
.hv .sc.pr .rb.next{transform:translateX(3px)}
.istack{display:grid}
.il{grid-area:1/1;display:grid;grid-template-rows:0fr;overflow:hidden;clip-path:inset(50%);min-inline-size:0}
.il.on,.il.out{grid-template-rows:1fr;clip-path:none}
.ilin{min-block-size:0;padding-bottom:4px}
.in{margin:0;font:400 clamp(28px,2.4cqi,38px)/1.05 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.narrow .in{font-size:28px}
.inote{margin:10px 0 0;max-inline-size:40ch;font:400 16px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.in+.stash+.inote,.stash:first-child+.inote{margin-top:0}
.ilw{margin:10px 0 0;padding:6px}
.ilink{display:inline-flex;align-items:center;gap:8px;max-inline-size:100%;padding:6px 12px;border-radius:6px 14px 14px 6px;background:var(--k-fi);color:var(--k-fk);
  font:600 15px/1.5 ${BODY};text-decoration:none;overflow-wrap:anywhere}
.ilink i{flex:none;font-style:normal}

.film{position:relative;border-radius:var(--k-r);background-color:var(--k-fi);padding:0 14px;overflow:hidden}
.narrow .film{padding:0 12px}
.spr{position:absolute;top:-36px;bottom:-36px;inline-size:14px;background-image:linear-gradient(to bottom,var(--k-fl) 0 10px,transparent 10px 18px);background-size:7px 18px;
  background-repeat:repeat-y;background-position-x:center;background-position-y:4px;pointer-events:none}
.narrow .spr{inline-size:12px}
.spr.l{left:0}.spr.r{right:0}
.gate{position:relative;overflow:hidden}
.spacer{block-size:${ADV_GAP}px}
.sheet{padding:16px 14px}
.narrow .sheet{padding:14px 10px}
.cells{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:8px 10px;margin:0;padding:0;list-style:none}
.cell{position:relative;min-inline-size:0}
.tb{position:relative;display:block;inline-size:100%;padding:0;margin:0;border:0;border-radius:calc(var(--k-r3) + 3px);
  background:var(--k-fl);color:inherit;cursor:pointer;font:inherit}
.tb[aria-pressed="true"]{background:var(--k-fk)}
.tp{position:relative;display:block;aspect-ratio:3/2;overflow:hidden;border-radius:var(--k-r3);background-color:var(--k-st)}
.tb .tp{clip-path:inset(3px round var(--k-r3))}
.tp>img,.tp>svg{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block;object-fit:cover;transition:transform 300ms ${EASE}}
.hv .tb:hover .tp>*,.tb:focus-visible .tp>*{transform:scale(1.05)}
.ring{position:absolute;left:-6px;top:-6px;inline-size:calc(100% + 12px);block-size:calc(100% + 12px);overflow:visible;pointer-events:none}
.cor{position:absolute;inset:-4px;pointer-events:none;opacity:0;transition:opacity 160ms ease;background:${CORNER("0 0", "")},${CORNER("100% 0", "")},${CORNER("0 100%", "")},${CORNER("100% 100%", "")}}
.hv .tb:hover .cor,.tb:focus-visible .cor{opacity:1}
.chapter .tb:focus-visible{outline-color:var(--k-fk);outline-offset:5px}
.fn{display:block;margin-top:9px;font:500 10px/1 ${MONO};letter-spacing:.08em;color:var(--k-fk);white-space:nowrap}
.narrow .fn{font-size:9px}
.nofn .fn{display:none}
.ghost .tp{background-color:var(--k-fl);opacity:.45}
.raw .tp,.pend .tp{opacity:.35}

.foot{margin-top:calc(72px * var(--k-d))}
.frow{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:20px 40px}
.fnote{margin:0;max-inline-size:620px;font:400 17px/1.55 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;min-inline-size:0;flex:1 1 320px}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:50px;padding:10px 24px;border-radius:999px;background-color:var(--k-ac);color:var(--k-oa);
  font:600 15px/1.25 ${BODY};text-decoration:none;text-align:center;overflow-wrap:anywhere;flex:none;max-inline-size:100%}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform 160ms ease}
.hv a.cta:hover svg{transform:translateX(3px)}
.chapter :is(.tab,.tb,.rb,a.cta,a.ilink){transition:transform 260ms ${SPRING}}
.hv .tab:hover,.hv a.ilink:hover,.hv a.cta:hover{transform:translateY(-2px)}
.chapter .tab:active,.chapter .tb:active,.chapter .rb:enabled:active,.chapter a.cta:active,.chapter a.ilink:active{transform:scale(.95);transition-duration:70ms}
.chapter.still *{transition:none!important}
.still a.cta:is(:hover,:active),.still a.ilink:is(:hover,:active){transform:none;background:var(--k-tx);color:var(--k-pg)}
.still a.cta:is(:hover,:active) svg{transform:none}
.narrow .frow{flex-direction:column;align-items:stretch}
.narrow .fnote{flex:none}
.narrow .cta{inline-size:100%}

.rlist{margin-top:calc(48px * var(--k-d))}
.rblk+.rblk{margin-top:calc(56px * var(--k-d))}
.rgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px 24px;margin:20px 0 0;padding:0;list-style:none}
.narrow .rgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px}
.rp{position:relative;aspect-ratio:3/2;overflow:hidden;border-radius:var(--k-r3);background-color:var(--k-st)}
.rp .ph>img{object-fit:cover}
.rcap{margin:8px 0 0;font:italic 400 15px/1.35 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.rhd{display:block}
.rhd .in{margin-bottom:10px}
.rhd .inote{margin-top:0}

.pend .rz{opacity:0}
.pend .ring{opacity:0}
@media print{.pend .rz,.pend .tb[aria-pressed="true"] .ring,.pend .tp{opacity:1}.pend .iris{visibility:hidden}.pend .seams circle{opacity:0}}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CHEV = (dir) => `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${dir < 0 ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  var NS = "http://www.w3.org/2000/svg";
  var filled = (value) => String(value ?? "").trim().length > 0;
  var a11yDefaults = { tabs: "Photo categories", viewer: "Selected photo. Use the left and right arrow keys to change photo.", prev: "Previous photo", next: "Next photo", photo: "Photo {n} of {total}" };
  var A11Y = Object.keys(a11yDefaults);
  var photoLabel = (tpl, n, total) => (String(tpl ?? "").trim() || a11yDefaults.photo).replace(/{n}/g, String(n)).replace(/{total}/g, String(total));
  var pad = (n) => String(n).padStart(2, "0");
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
  var PKG = new URL("../", __vtScriptUrl).href;
  var isRealImg = (entry) => {
    if (!hasImg(entry)) return false;
    if (typeof Blob === "function" && entry.file instanceof Blob) return true;
    const src = String(entry.src).trim();
    if (/^(data|blob):/i.test(src)) return true;
    try {
      return !new URL(src, globalThis.document?.baseURI || PKG).href.startsWith(PKG);
    } catch {
      return true;
    }
  };
  function catOf(photo, names) {
    const raw = String(photo?.cat ?? "").trim();
    if (!raw) return -1;
    if (/^\d+$/.test(raw)) {
      const n = Number(raw) - 1;
      return n >= 0 && n < CATS && names[n] ? n : -1;
    }
    const low = raw.toLowerCase();
    return names.findIndex((name) => name && name.toLowerCase() === low);
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 20);
    const irisOn = motion.iris !== false && !lite, developOn = motion.develop !== false && !lite, numbersOn = motion.frameNumbers !== false;
    const countsOn = motion.showCounts !== false;
    const pageLang = (() => {
      try {
        return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
      } catch {
        return "en";
      }
    })();
    const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
    const countLabel = (n) => {
      if (!countsOn || !(n > 0)) return "";
      const other = String(config.counts?.other ?? "").trim(), one = String(config.counts?.one ?? "").trim();
      const t = plural.select(n) === "one" && one || other || one;
      if (!t) return "";
      return t.includes("{n}") ? t.replace(/{n}/g, numFmt.format(n)) : `${numFmt.format(n)} ${t}`;
    };
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `ir${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const stash = (path) => {
      const box = hidden(make("span", "stash"));
      box.append(ctx.text("span", "", path));
      return box;
    };
    const copyOf = (name, cls, path, value) => {
      const el = hidden(make(name, cls, value));
      el.dataset.fieldCopy = path;
      return el;
    };
    const svgEl = (name, attrs = {}) => {
      const el = document.createElementNS(NS, name);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      return el;
    };
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches;
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["nofn", !numbersOn]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.style.setProperty("--k-r2", `${Math.max(radius - 2, 0)}px`);
    chapter.style.setProperty("--k-r3", `${Math.max(radius - 4, 0)}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const catsCfg = Array.isArray(config.categories) ? config.categories : [];
    const cats = Array.from({ length: CATS }, (_, k) => {
      const c = catsCfg[k] && typeof catsCfg[k] === "object" ? catsCfg[k] : {};
      return { k, name: String(c.name ?? "").trim(), note: filled(c.note), link: filled(c.cta?.text) };
    });
    const names = cats.map((c) => c.name);
    const named = cats.filter((c) => c.name);
    const allOn = filled(config.allLabel);
    const photos = (Array.isArray(config.photos) ? config.photos : []).slice(0, GROUPS.photos[1]).map((p) => p && typeof p === "object" ? p : {});
    const N = photos.length;
    const catIx = photos.map((p) => catOf(p, names));
    const home = (k) => catIx[k] >= 0 ? catIx[k] : !allOn && named.length ? named[0].k : -1;
    const orderIn = photos.map((_, k) => photos.slice(0, k).filter((_2, i) => home(i) === home(k)).length);
    const views = [];
    if (allOn) views.push({ key: "all", cat: -1, list: photos.map((_, k) => k) });
    for (const c of named) views.push({ key: `c${c.k}`, cat: c.k, list: photos.map((_, k) => k).filter((k) => home(k) === c.k) });
    const tabsOn = views.length > 0;
    if (!tabsOn) views.push({ key: "all", cat: -1, list: photos.map((_, k) => k) });
    const viewOf = (key) => views.find((v) => v.key === key) || null;
    const startKey = motion.start === "first" && named.length ? `c${named[0].k}` : views[0].key;
    chapter.classList.toggle("notabs", !tabsOn);
    const photoArt = (k) => artFor(k, home(k), orderIn[k]);
    const head = make("div", "head");
    head.dataset.actBlock = "head";
    const rz = [];
    const hrow = make("div", "hrow");
    const hl = make("div", "hl");
    if (filled(config.eyebrow)) {
      const eb = make("p", "eb rz");
      eb.append(hidden(make("i")), ctx.text("span", "", "eyebrow"));
      hl.append(eb);
      rz.push(eb);
    } else hl.append(stash("eyebrow"));
    const hd = ctx.text("h2", "hd rz", "heading");
    hd.id = `${id}-h`;
    hl.append(hd);
    rz.push(hd);
    hrow.append(hl);
    if (filled(config.intro)) {
      const it = ctx.text("p", "intro rz", "intro");
      hrow.append(it);
      rz.push(it);
    } else hrow.append(stash("intro"));
    head.append(hrow);
    wrap.append(head);
    function buildFoot() {
      const foot2 = make("div", "foot");
      foot2.dataset.actBlock = "foot";
      const parts = [];
      const hasNote = filled(config.footnote), hasCta = filled(config.cta?.text);
      const frow = make("div", "frow");
      if (hasNote) {
        const fn = ctx.text("p", "fnote rz", "footnote");
        frow.append(fn);
        parts.push(fn);
      } else foot2.append(stash("footnote"));
      if (hasCta) {
        const href = ctx.href("cta.link");
        const btn = make(href ? "a" : "span", "cta rz");
        if (href) btn.href = href;
        btn.append(ctx.text("span", "", "cta.text"));
        btn.insertAdjacentHTML("beforeend", ARROW);
        frow.append(btn);
        parts.push(btn);
      } else foot2.append(stash("cta.text"));
      if (parts.length) foot2.append(frow);
      return { foot: foot2, parts };
    }
    const photoImg = [];
    function picture(k, cls) {
      if (k < SLOTS) {
        const box2 = ctx.slot(`photos.${k}.media`, { className: cls });
        const img = box2.querySelector("img");
        const entry = photos[k].media;
        if (hasImg(entry)) {
          photoImg[k] = img;
          if (img && !filled(entry?.alt)) img.alt = String(photos[k].caption ?? "").trim();
        } else {
          box2.insertAdjacentHTML("afterbegin", photoArt(k));
          if (img) img.alt = "";
        }
        return box2;
      }
      const box = make("div", cls);
      box.innerHTML = photoArt(k);
      return box;
    }
    const thumbOf = (k) => {
      const src = photoImg[k];
      if (src) {
        const img = make("img");
        img.alt = "";
        img.decoding = "async";
        img.draggable = false;
        img.src = src.currentSrc || src.src;
        img.style.objectPosition = src.style.objectPosition;
        return img;
      }
      const tmp = make("span");
      tmp.innerHTML = photoArt(k);
      return tmp.firstElementChild;
    };
    if (still) {
      for (const c of cats) if (!c.name) {
        head.append(stash(`categories.${c.k}.name`));
      }
      for (const key of A11Y) head.append(stash(`a11y.${key}`));
      head.append(allOn ? hidden(make("span", "stash")) : stash("allLabel"));
      const rlist = make("div", "rlist");
      rlist.dataset.actBlock = "viewer";
      const blockHead = (nameEl, notePath, notePresent, ctaPath, ctaPresent, linkPath) => {
        const hw = make("div", "rhd");
        if (nameEl) hw.append(nameEl);
        if (notePresent) hw.append(ctx.text("p", "inote", notePath));
        else hw.append(stash(notePath));
        if (ctaPath) {
          if (ctaPresent) {
            const href = ctx.href(linkPath);
            const p = make("p", "ilw");
            const a = make(href ? "a" : "span", "ilink");
            if (href) a.href = href;
            a.append(ctx.text("span", "", ctaPath), hidden(make("i", "", "→")));
            p.append(a);
            hw.append(p);
          } else hw.append(stash(ctaPath));
        }
        return hw;
      };
      const grid = (list) => {
        const ul = make("ul", "rgrid");
        for (const k of list) {
          const li = make("li", "rc");
          const rp = make("div", "rp");
          rp.append(picture(k, "ph"));
          li.append(rp);
          if (filled(photos[k].caption)) li.append(ctx.text("p", "rcap", `photos.${k}.caption`));
          else li.append(stash(`photos.${k}.caption`));
          li.append(stash(`photos.${k}.cat`));
          ul.append(li);
        }
        return ul;
      };
      for (const c of named) {
        const blk = make("section", "rblk");
        blk.append(blockHead(ctx.text("h3", "in", `categories.${c.k}.name`), `categories.${c.k}.note`, c.note, `categories.${c.k}.cta.text`, c.link, `categories.${c.k}.cta.link`));
        const list = views.find((v) => v.cat === c.k).list;
        if (list.length) blk.append(grid(list));
        rlist.append(blk);
      }
      const rest = allOn ? photos.map((_, k) => k).filter((k) => catIx[k] < 0) : named.length ? [] : photos.map((_, k) => k);
      if (allOn || filled(config.allNote) || rest.length) {
        const blk = make("section", "rblk");
        blk.append(blockHead(allOn ? ctx.text("h3", "in", "allLabel") : null, "allNote", filled(config.allNote), null));
        if (rest.length) blk.append(grid(rest));
        rlist.append(blk);
      } else rlist.append(stash("allNote"));
      for (const c of cats) if (!c.name) {
        rlist.append(stash(`categories.${c.k}.note`), stash(`categories.${c.k}.cta.text`));
      }
      wrap.append(rlist);
      const { foot: foot2 } = buildFoot();
      wrap.append(foot2);
      const docTop2 = (el) => el.getBoundingClientRect().top + window.scrollY;
      const maxScroll2 = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const chapterEnd2 = () => Math.max(0, docTop2(chapter) + chapter.offsetHeight - window.innerHeight);
      const locate2 = (idv) => {
        const key = String(idv), preview = PREVIEW_POINTS[key], act = preview ? preview[0] : key;
        if (!spanOf(act)) return null;
        const el = { head, viewer: rlist, foot: foot2 }[act];
        let y = Math.max(0, docTop2(el) - (act === "foot" ? 0.5 : 0.12) * window.innerHeight);
        if (preview) y = Math.min(y, chapterEnd2());
        return Math.min(maxScroll2(), y);
      };
      const reveal2 = (path) => {
        const key = String(path || "").replace(/\.media$/, "");
        const el = root.querySelector(`[data-field="${CSS.escape(key)}"]`) || root.querySelector(`[data-slot="${CSS.escape(String(path))}"]`);
        const target = el && !el.closest(".stash") ? el : null;
        const y = target ? docTop2(target) + target.offsetHeight / 2 - window.innerHeight / 2 : locate2(/^(footnote|cta)/.test(key) ? "foot" : /^photos|^categories|^allNote|^a11y.(viewer|prev|next|photo)$/.test(key) ? "viewer" : "head");
        window.scrollTo({ top: Math.min(maxScroll2(), Math.max(0, y)), behavior: "instant" });
      };
      return { reveal: reveal2, refresh() {
      }, locate: locate2 };
    }
    const tabs = [];
    if (tabsOn) {
      const row = make("div", "tabs");
      row.setAttribute("role", "tablist");
      if (filled(config.a11y?.tabs)) row.setAttribute("aria-label", String(config.a11y.tabs).trim());
      for (const v of views) {
        const btn = make("button", "tab rz");
        btn.type = "button";
        btn.id = `${id}-t-${v.key}`;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", "false");
        btn.setAttribute("aria-controls", `${id}-panel`);
        btn.tabIndex = -1;
        btn.append(ctx.text("span", "tn", v.cat < 0 ? "allLabel" : `categories.${v.cat}.name`));
        const real = countsOn ? v.list.filter((k) => k < SLOTS && isRealImg(photos[k].media)).length : 0;
        const words = countLabel(real);
        if (words) {
          btn.append(hidden(make("span", "tc", words)));
          btn.append(make("span", "sr-only", `, ${words}`));
        }
        row.append(btn);
        tabs.push({ v, btn });
        rz.push(btn);
      }
      head.append(row);
    }
    for (const c of cats) if (!c.name) head.append(stash(`categories.${c.k}.name`));
    if (!allOn) head.append(stash("allLabel"));
    head.append(stash("a11y.tabs"));
    for (const key of ["other", "one"]) if (filled(config.counts?.[key])) head.append(stash(`counts.${key}`));
    const viewer = make("div", "viewer");
    viewer.dataset.actBlock = "viewer";
    viewer.id = `${id}-panel`;
    if (tabsOn) {
      viewer.setAttribute("role", "tabpanel");
    }
    const sc = make("div", "sc");
    const fig = make("figure", "fig");
    fig.style.margin = "0";
    const stg = make("div", "stg");
    stg.tabIndex = 0;
    stg.setAttribute("role", "group");
    if (filled(config.a11y?.viewer)) stg.setAttribute("aria-label", String(config.a11y.viewer).trim());
    const layers = photos.map((_, k) => {
      const ly = make("div", "ly");
      const inner = picture(k, "ph");
      ly.append(inner);
      stg.append(ly);
      return { ly, inner };
    });
    const blank = make("div", "ly blank");
    const bx = hidden(make("div", "bx", "—"));
    blank.append(bx);
    stg.append(blank);
    const iris = hidden(make("div", "iris"));
    const seams = svgEl("svg", { class: "seams", focusable: "false" });
    const seamLines = Array.from({ length: 6 }, () => {
      const l = svgEl("line", { x2: 1, "vector-effect": "non-scaling-stroke" });
      seams.append(l);
      return l;
    });
    const dot = svgEl("circle", { r: 3 });
    seams.append(dot);
    iris.append(seams);
    stg.append(iris);
    fig.append(stg);
    const srow = make("figcaption", "srow");
    const caps = make("div", "caps");
    const capLayers = photos.map((p, k) => {
      const cw = make("div", "cw");
      const cap = ctx.text("p", "cap", `photos.${k}.caption`);
      cw.append(cap, stash(`photos.${k}.cat`));
      caps.append(cw);
      return cw;
    });
    const nav = make("div", "nav");
    const positions = hidden(make("span", "cnt"));
    const live = make("span", "sr-only");
    live.setAttribute("aria-live", "polite");
    live.setAttribute("aria-atomic", "true");
    const prevBtn = make("button", "rb prev"), nextBtn = make("button", "rb next");
    prevBtn.type = nextBtn.type = "button";
    if (filled(config.a11y?.prev)) prevBtn.setAttribute("aria-label", String(config.a11y.prev).trim());
    if (filled(config.a11y?.next)) nextBtn.setAttribute("aria-label", String(config.a11y.next).trim());
    prevBtn.innerHTML = CHEV(-1);
    nextBtn.innerHTML = CHEV(1);
    nav.append(positions, prevBtn, nextBtn);
    for (const key of ["viewer", "prev", "next", "photo"]) nav.append(stash(`a11y.${key}`));
    srow.append(caps, nav, live);
    fig.append(srow);
    sc.append(fig);
    const info = make("div", "info");
    const istack = make("div", "istack");
    const infoLayers = /* @__PURE__ */ new Map();
    const categoryLinks = /* @__PURE__ */ new Map();
    const linkOf = (k) => {
      const href = ctx.href(`categories.${k}.cta.link`);
      const p = make("p", "ilw");
      const a = make(href ? "a" : "span", "ilink");
      if (href) categoryLinks.set(`c${k}`, { anchor: a, href });
      a.append(ctx.text("span", "", `categories.${k}.cta.text`), hidden(make("i", "", "→")));
      p.append(a);
      return p;
    };
    {
      const il = make("div", "il");
      const inner = make("div", "ilin");
      if (allOn) inner.append(copyOf("h3", "in", "allLabel", String(config.allLabel ?? "")));
      if (filled(config.allNote)) inner.append(ctx.text("p", "inote", "allNote"));
      else inner.append(stash("allNote"));
      il.append(inner);
      istack.append(il);
      infoLayers.set("all", il);
    }
    for (const c of cats) {
      const il = make("div", "il");
      const inner = make("div", "ilin");
      if (c.name) inner.append(copyOf("h3", "in", `categories.${c.k}.name`, c.name));
      if (c.name && c.note) inner.append(ctx.text("p", "inote", `categories.${c.k}.note`));
      else inner.append(stash(`categories.${c.k}.note`));
      if (c.name && c.link) inner.append(linkOf(c.k));
      else inner.append(stash(`categories.${c.k}.cta.text`));
      il.append(inner);
      istack.append(il);
      infoLayers.set(`c${c.k}`, il);
    }
    info.append(istack);
    const fw = make("div", "fw");
    const film = make("div", "film");
    const sprL = hidden(make("i", "spr l")), sprR = hidden(make("i", "spr r"));
    const gate = make("div", "gate");
    const reel = make("div", "reel");
    gate.append(reel);
    film.append(sprL, gate, sprR);
    fw.append(film);
    viewer.append(sc, info, fw);
    wrap.append(viewer);
    const { foot, parts: footParts } = buildFoot();
    wrap.append(foot);
    const sheets = /* @__PURE__ */ new Map();
    function sheetOf(v) {
      if (sheets.has(v.key)) return sheets.get(v.key);
      const el = make("div", "sheet");
      const n = v.list.length, cols = narrow ? 4 : n <= 6 ? 3 : 4;
      el.style.setProperty("--cols", String(cols));
      const ul = make("ul", "cells");
      const cells = [];
      v.list.forEach((k, i) => {
        const li = make("li", "cell");
        const btn = make("button", "tb");
        btn.type = "button";
        btn.setAttribute("aria-pressed", "false");
        const cap = String(photos[k].caption ?? "").trim();
        btn.setAttribute("aria-label", cap || photoLabel(config.a11y?.photo, i + 1, n));
        const tp = hidden(make("span", "tp"));
        tp.append(thumbOf(k));
        const ring = svgEl("svg", { class: "ring", "aria-hidden": "true", focusable: "false" });
        const path = svgEl("path", { pathLength: 1 });
        ring.append(path);
        btn.append(tp, ring, hidden(make("i", "cor")));
        li.append(btn, hidden(make("span", "fn", `${pad(k + 1)}A`)));
        ul.append(li);
        scope.listen(btn, "click", () => pickPhoto(k, "pull"));
        cells.push({ k, i, btn, tp, ring, path });
      });
      const total = Math.max(cols, Math.ceil(n / cols) * cols);
      const ghosts = [];
      for (let i = n; i < total; i++) {
        const li = hidden(make("li", "cell ghost"));
        const tp = make("span", "tp");
        li.append(tp, make("span", "fn", "— —"));
        ul.append(li);
        ghosts.push(tp);
      }
      el.append(ul);
      const sh = { v, el, cells, cols, ghosts, laid: -1 };
      sheets.set(v.key, sh);
      return sh;
    }
    function layoutSheet(sh) {
      const first = sh.cells[0];
      if (!first) return;
      const w = first.tp.offsetWidth + 12, h = first.tp.offsetHeight + 12;
      if (!(w > 12) || sh.laid === w * 1e3 + h) return;
      sh.laid = w * 1e3 + h;
      for (const c of sh.cells) {
        c.ring.setAttribute("viewBox", `0 0 ${w} ${h}`);
        c.path.setAttribute("d", ringPath(w, h, c.k));
      }
    }
    const running = /* @__PURE__ */ new Map();
    let lastFrame = performance.now(), stopLoop = null;
    const IR = { phase: "idle", kind: "", start: 0, dur: 0, r0: 0, r1: 0, a0: 0, a1: 0, r: 0, a: 0, ease: openEase, again: false };
    const busy = () => running.size > 0 || IR.phase !== "idle" && IR.phase !== "frozen";
    function startLoop() {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop((time) => {
        lastFrame = performance.now();
        if (IR.phase !== "idle" && IR.phase !== "frozen") irisStep(lastFrame);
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
    function finishAnims(test = null) {
      for (const [anim, end] of [...running]) {
        if (test && !test(anim.effect?.target)) continue;
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
        end();
      }
    }
    let view = null, sel = -1, shown = -2, want = -1, sheet = null;
    const listOf = () => view ? view.list : [];
    const layerOf = (k) => k >= 0 && layers[k] ? layers[k].ly : blank;
    function setLayer(k, how = "now") {
      const prev = layerOf(shown), next = layerOf(k);
      for (const l of [...layers.map((x) => x.ly), blank]) {
        l.classList.toggle("on", l === next);
        l.classList.remove("was");
      }
      shown = k;
      capLayers.forEach((cw, i) => cw.classList.toggle("on", i === k));
      const list = listOf(), at = list.indexOf(k);
      if (positions.childElementCount !== list.length) {
        positions.style.setProperty("--mark-cols", String(Math.max(1, Math.min(list.length, 12))));
        positions.replaceChildren(...list.map(() => make("i")));
      }
      for (let i = 0; i < positions.childElementCount; i++) positions.children[i].classList.toggle("current", i === at);
      live.textContent = at >= 0 ? photoLabel(config.a11y?.photo, at + 1, list.length) : "";
      prevBtn.disabled = nextBtn.disabled = list.length < 2;
      if (how === "scale" && next !== blank) animate(next.firstElementChild, [{ transform: "scale(1.04)" }, { transform: "none" }], SCALE_MS, 0, "cubic-bezier(.2,.7,.25,1)");
      if (how === "fade" && prev !== next) {
        prev.classList.add("was");
        animate(next, [{ opacity: 0 }, { opacity: 1 }], FADE_MS, 0, "ease-out", () => prev.classList.remove("was"));
      }
    }
    let dims = { w: 0, h: 0, R: 0 };
    const measureStage = () => {
      const w = stg.clientWidth, h = stg.clientHeight;
      dims = { w, h, R: Math.hypot(w, h) / 2 * 1.08 };
      seams.setAttribute("viewBox", `0 0 ${w || 1} ${h || 1}`);
      dot.setAttribute("cx", w / 2);
      dot.setAttribute("cy", h / 2);
    };
    function irisRender(r, a) {
      const { w, h, R: R2 } = dims;
      if (!(w > 0) || r >= R2 - 0.5) {
        iris.classList.remove("show", "shut");
        iris.style.clipPath = "";
        return;
      }
      iris.classList.add("show");
      iris.classList.toggle("shut", r < 8);
      const cx = w / 2, cy = h / 2, pts = [];
      for (let i = 0; i < 6; i++) {
        const t = a + i * Math.PI / 3 - Math.PI / 2;
        pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
        const d = t + Math.PI / 3, L = R2 * 2.2, l = seamLines[i];
        l.style.transform = `translate(${f1(pts[i][0])}px,${f1(pts[i][1])}px) rotate(${d}rad) scaleX(${L})`;
      }
      const hex = pts.map(([x, y]) => `${f1(x)}px ${f1(y)}px`);
      iris.style.clipPath = `polygon(evenodd, 0px 0px, ${w}px 0px, ${w}px ${h}px, 0px ${h}px, 0px 0px, ${hex.join(", ")}, ${hex[0]})`;
    }
    function irisPhase(phase, dur, r1, turn, ease) {
      IR.phase = phase;
      IR.start = performance.now();
      IR.dur = dur;
      IR.r0 = IR.r;
      IR.r1 = r1;
      IR.a0 = IR.a;
      IR.a1 = IR.a + turn;
      IR.ease = ease;
      startLoop();
    }
    function irisClose(kind) {
      IR.kind = kind;
      if (IR.phase === "idle") {
        IR.r = dims.R;
      }
      irisPhase("close", kind === "full" ? CLOSE_MS : PART_CLOSE, kind === "full" ? 0 : Math.min(dims.w, dims.h) * 0.12, Math.PI / 3, closeEase);
    }
    function irisOpen(dur) {
      irisPhase("open", dur, dims.R, Math.PI / 3, openEase);
    }
    function irisStep(now) {
      const t = IR.dur > 0 ? clamp((now - IR.start) / IR.dur, 0, 1) : 1, e = IR.ease(t);
      IR.r = IR.r0 + (IR.r1 - IR.r0) * e;
      IR.a = IR.a0 + (IR.a1 - IR.a0) * e;
      irisRender(IR.r, IR.a);
      if (t < 1) return;
      if (IR.phase === "close") {
        setLayer(want, "scale");
        if (IR.kind === "full") irisPhase("hold", HOLD_MS, IR.r, 0, openEase);
        else irisOpen(PART_OPEN);
      } else if (IR.phase === "hold") irisOpen(IR.kind === "intro" ? INTRO_OPEN : OPEN_MS);
      else if (IR.phase === "open") {
        if (IR.again) {
          IR.again = false;
          if (want !== shown) {
            irisClose("part");
            return;
          }
          setLayer(want);
        }
        IR.phase = "idle";
        IR.a %= Math.PI / 3;
        irisRender(dims.R, 0);
      }
    }
    function finishIris() {
      if (IR.phase === "idle") return;
      IR.phase = "idle";
      IR.again = false;
      IR.a = 0;
      IR.r = dims.R;
      irisRender(dims.R, 0);
      setLayer(want);
    }
    function goPhoto(k, kind, mode) {
      want = k;
      if (mode !== "pull" || IR.phase === "frozen") {
        if (IR.phase !== "frozen") finishIris();
        setLayer(k);
        return;
      }
      if (!irisOn) {
        setLayer(k, "fade");
        return;
      }
      if (!dims.w) measureStage();
      if (IR.phase === "idle") {
        if (k !== shown) irisClose(kind);
        else setLayer(k);
      } else if (IR.phase === "close") {
        if (kind === "full" && IR.kind !== "full") irisClose("full");
      } else if (IR.phase === "hold") setLayer(k, "scale");
      else IR.again = true;
    }
    function markCells(k, mode) {
      if (!sheet) return;
      for (const c of sheet.cells) {
        const on = c.k === k, was = c.btn.getAttribute("aria-pressed") === "true";
        c.btn.setAttribute("aria-pressed", String(on));
        if (mode !== "pull") continue;
        if (was && !on) animate(c.ring, [{ opacity: 1 }, { opacity: 0 }], RING_OFF, 0, "ease-in");
        if (on && !was) animate(c.ring, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], RING_ON, RING_OFF * 0.6, PEN_EASE);
      }
    }
    function drawRingLater(k, delay) {
      if (!sheet) return;
      const c = sheet.cells.find((x) => x.k === k);
      if (c) animate(c.ring, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], RING_ON, delay, PEN_EASE);
    }
    function pickPhoto(k, mode = "pull") {
      if (!view || !view.list.includes(k)) return;
      if (k === sel && mode === "pull") return;
      sel = k;
      markCells(k, mode);
      goPhoto(k, "part", mode);
    }
    function step(dir) {
      const list = listOf();
      if (list.length < 2) return;
      const at = Math.max(0, list.indexOf(sel));
      pickPhoto(list[(at + dir + list.length) % list.length], "pull");
    }
    let adv = null, sprY = 0;
    const sprOffset = (y) => `translateY(${y % 18}px)`;
    const setSpr = (y) => {
      sprL.style.transform = sprR.style.transform = sprOffset(y);
    };
    function finishAdvance() {
      if (adv) {
        const a = adv;
        adv = null;
        a.done();
      }
    }
    function develop(sh, base) {
      if (!developOn) return;
      sh.cells.forEach((c, i) => animate(c.tp, [{ opacity: 0.35 }, { opacity: 1 }], DEV_MS, base(i), "ease-out"));
    }
    function attach(sh) {
      reel.replaceChildren(sh.el);
      reel.style.transform = "";
      sh.el.classList.remove("raw");
      sheet = sh;
      layoutSheet(sh);
    }
    function advance(sh, mode) {
      finishAdvance();
      const old = sheet;
      if (mode !== "pull" || lite || !old || old === sh) {
        attach(sh);
        return;
      }
      const spacer = hidden(make("div", "spacer"));
      const oldH = old.el.offsetHeight;
      old.el.inert = true;
      reel.append(spacer, sh.el);
      sheet = sh;
      layoutSheet(sh);
      const h1 = sh.el.offsetHeight, distance = oldH + ADV_GAP;
      gate.style.height = `${h1}px`;
      const from = sprY, to = sprY - distance;
      sprY = (to % 18 + 18) % 18;
      setSpr(to);
      reel.style.transform = `translateY(${-distance}px)`;
      const done = () => {
        if (adv !== record && adv !== null) return;
        adv = null;
        old.el.remove();
        old.el.inert = false;
        spacer.remove();
        reel.style.transform = "";
        gate.style.height = "";
        setSpr(sprY);
      };
      const record = { done: () => {
        finishAnims((t) => t === reel || t === sprL || t === sprR);
        done();
      } };
      adv = record;
      for (const s of [sprL, sprR]) animate(s, [{ transform: sprOffset(from) }, { transform: `translateY(${to % 18 - 18}px)` }], ADV_MS, 0, ADV_EASE);
      animate(reel, [{ transform: "translateY(0px)" }, { transform: `translateY(${-distance}px)` }], ADV_MS, 0, ADV_EASE, () => {
        if (adv === record) {
          adv = null;
          done();
        }
      });
      develop(sh, (i) => ADV_MS - 80 + i * DEV_STEP);
    }
    function swapInfo(fromKey, toKey, mode) {
      for (const [key, { anchor, href }] of categoryLinks) {
        if (key === toKey) anchor.href = href;
        else anchor.removeAttribute("href");
      }
      for (const [key, il] of infoLayers) {
        il.inert = key !== toKey;
        il.classList.toggle("on", key === toKey);
        if (key !== fromKey || mode !== "pull") il.classList.remove("out");
      }
      info.classList.toggle("empty", !infoLayers.get(toKey)?.querySelector(".in, .inote, .ilw"));
      if (mode !== "pull" || fromKey === toKey) return;
      const out = infoLayers.get(fromKey), inn = infoLayers.get(toKey);
      if (out) {
        out.classList.add("out");
        animate(out, [{ transform: "none", clipPath: "inset(0 0 0 0)" }, { transform: "translateY(-10px)", clipPath: "inset(0 0 100% 0)" }], INFO_OUT, 0, "cubic-bezier(.4,0,.6,1)", () => out.classList.remove("out"));
      }
      if (inn) animate(inn, [{ transform: "translateY(10px)", clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(0 0 0 0)" }], INFO_IN, INFO_AT, EASE);
    }
    function markTabs(key, focus = false) {
      for (const t of tabs) {
        const on = t.v.key === key;
        t.btn.setAttribute("aria-selected", String(on));
        t.btn.tabIndex = on ? 0 : -1;
        if (on && focus) t.btn.focus({ preventScroll: true });
      }
    }
    function setView(key, mode = "pull", { focus = false, photo = null } = {}) {
      const v = viewOf(key) || views[0];
      const prevKey = view ? view.key : null;
      const same = view === v;
      if (same && mode === "pull") return;
      view = v;
      markTabs(v.key, focus);
      swapInfo(prevKey, v.key, same ? "now" : mode);
      const sh = sheetOf(v);
      if (!same) advance(sh, mode);
      else if (sheet !== sh) attach(sh);
      const k = photo !== null && v.list.includes(photo) ? photo : v.list.length ? v.list[0] : -1;
      sel = k;
      markCells(k, "now");
      if (mode === "pull" && !same) {
        drawRingLater(k, lite ? 120 : ADV_MS + 40);
        goPhoto(k, "full", "pull");
      } else goPhoto(k, "full", "now");
    }
    tabs.forEach((t, i) => {
      scope.listen(t.btn, "click", () => setView(t.v.key, "pull"));
      scope.listen(t.btn, "keydown", (event) => {
        const keys = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(event.key in keys)) return;
        event.preventDefault();
        const next = (keys[event.key] + tabs.length) % tabs.length;
        setView(tabs[next].v.key, "pull", { focus: true });
      });
    });
    scope.listen(prevBtn, "click", () => step(-1));
    scope.listen(nextBtn, "click", () => step(1));
    scope.listen(stg, "keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    });
    {
      let sx = 0, sy = 0, down = false;
      scope.listen(stg, "pointerdown", (event) => {
        down = true;
        sx = event.clientX;
        sy = event.clientY;
      }, { passive: true });
      scope.listen(stg, "pointerup", (event) => {
        if (!down) return;
        down = false;
        const dx = event.clientX - sx, dy = event.clientY - sy;
        if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
      }, { passive: true });
      scope.listen(stg, "pointercancel", () => {
        down = false;
      });
      if (hoverable) {
        scope.listen(stg, "pointermove", (event) => {
          const r = stg.getBoundingClientRect(), x = (event.clientX - r.left) / (r.width || 1);
          sc.classList.toggle("pl", x < 1 / 3);
          sc.classList.toggle("pr", x > 2 / 3);
        }, { passive: true });
        scope.listen(stg, "pointerleave", () => sc.classList.remove("pl", "pr"));
      }
    }
    const rise = (el, delay) => animate(el, [
      { opacity: 0, transform: "translateY(14px)" },
      { opacity: 1, offset: 0.4 },
      { opacity: 1, transform: "none" }
    ], RISE_MS, delay, EASE);
    function playHead(instant) {
      if (instant) return;
      rz.forEach((el, i) => rise(el, el.classList.contains("tab") ? TAB_AT + tabs.findIndex((t) => t.btn === el) * TAB_STEP : i * RISE_STEP));
    }
    function playViewer(instant) {
      if (instant) return;
      measureStage();
      if (irisOn) {
        IR.r = 0;
        IR.a = 0;
        IR.kind = "intro";
        irisRender(0, 0);
        irisOpen(INTRO_OPEN);
      } else animate(layerOf(shown), [{ opacity: 0 }, { opacity: 1 }], FADE_MS * 2, 0, "ease-out");
      if (sheet) {
        if (developOn) develop(sheet, (i) => Math.floor(i / sheet.cols) * ROW_STEP + 60);
        const rows = Math.ceil(sheet.cells.length / sheet.cols);
        drawRingLater(sel, (developOn ? rows * ROW_STEP + DEV_MS * 0.6 : 0) + 120);
      }
    }
    function playFoot(instant) {
      if (instant) return;
      footParts.forEach((el, i) => rise(el, 120 + i * RISE_STEP));
    }
    const blocks = [{ key: "head", el: head, play: playHead, at: 0.2 }, { key: "viewer", el: viewer, play: playViewer, at: 0.25 }, { key: "foot", el: foot, play: playFoot, at: 0.2 }];
    for (const b of blocks) b.state = memo.has(b.key) ? "done" : "idle";
    function begin(b, instant) {
      b.state = "done";
      memo.add(b.key);
      b.el.classList.remove("pend");
      b.play(instant);
    }
    function prime() {
      const vh = window.innerHeight;
      for (const b of blocks) {
        if (b.state === "done") continue;
        const r = b.el.getBoundingClientRect();
        if (r.top >= vh) {
          b.state = "pending";
          b.el.classList.add("pend");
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
        else if (vh - r.top >= b.at * Math.min(r.height || 1, vh)) begin(b, instant);
      }
    }
    function finishAll() {
      finishAdvance();
      finishAnims();
      if (IR.phase !== "frozen") finishIris();
      for (const il of infoLayers.values()) il.classList.remove("out");
    }
    function settleAll() {
      for (const b of blocks) if (b.state === "pending") begin(b, true);
      finishAll();
    }
    setView(startKey, "now");
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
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
    scope.listen(window, "beforeprint", settleAll);
    const relayout = () => {
      const y = window.scrollY;
      measureStage();
      if (sheet) layoutSheet(sheet);
      if (IR.phase === "frozen") irisRender(Math.min(dims.w, dims.h) * 0.3, Math.PI / 6);
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      triggers(false);
    };
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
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
          relayout();
        }
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    lastW = chapter.clientWidth;
    measureStage();
    prime();
    let frozenAdv = null;
    function freezeIris() {
      measureStage();
      IR.phase = "frozen";
      irisRender(Math.min(dims.w, dims.h) * 0.3, Math.PI / 6);
    }
    function freezeAdvance() {
      const target = views.find((v) => v !== view && v.list.length) || views.find((v) => v !== view);
      if (!target || !sheet) return;
      const old = sheet, sh = sheetOf(target);
      const h0 = gate.offsetHeight, oldH = old.el.offsetHeight;
      const spacer = hidden(make("div", "spacer"));
      reel.append(spacer, sh.el);
      layoutSheet(sh);
      sh.el.classList.toggle("raw", developOn);
      gate.style.height = `${Math.round((h0 + sh.el.offsetHeight) / 2)}px`;
      reel.style.transform = `translateY(${-Math.round((oldH + ADV_GAP) / 2)}px)`;
      setSpr(sprY - Math.round((oldH + ADV_GAP) / 2));
      markTabs(target.key);
      swapInfo(view.key, target.key, "now");
      frozenAdv = { old, sh, spacer };
    }
    function unfreeze() {
      if (IR.phase === "frozen") {
        IR.phase = "idle";
        irisRender(dims.R, 0);
      }
      if (frozenAdv) {
        const { sh, spacer } = frozenAdv;
        frozenAdv = null;
        spacer.remove();
        sh.el.remove();
        sh.el.classList.remove("raw");
        reel.style.transform = "";
        gate.style.height = "";
        setSpr(sprY);
        if (view) {
          markTabs(view.key);
          swapInfo(null, view.key, "now");
        }
      }
    }
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
    const centre = (el) => docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2;
    function resetState() {
      settleAll();
      unfreeze();
      chapter.classList.add("now");
      view = null;
      setView(startKey, "now");
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 60);
    }
    function posFor(act, preview) {
      const vh = window.innerHeight;
      let y;
      if (act === "head") y = docTop(head) - 0.12 * vh;
      else if (act === "viewer") y = docTop(viewer) - (viewer.offsetHeight < vh * 0.88 ? 0.06 : 0.03) * vh;
      else y = docTop(foot) - 0.55 * vh;
      y = Math.max(0, y);
      if (preview) y = Math.min(y, chapterEnd());
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      resetState();
      if (key === "iris") freezeIris();
      if (key === "advance") freezeAdvance();
      if (key === "category-2") {
        const v = named[1] ? viewOf(`c${named[1].k}`) : views[1] || views[0];
        setView(v.key, "now");
      }
      const y = posFor(act, Boolean(preview));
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
      if ((m = /^photos\.(\d+)/.exec(key)) && photos[Number(m[1])]) {
        const k = Number(m[1]);
        const v = views.find((x) => x.cat >= 0 && x.cat === home(k) && x.list.includes(k)) || views.find((x) => x.list.includes(k)) || views[0];
        chapter.classList.add("now");
        setView(v.key, "now", { photo: k });
        void chapter.offsetWidth;
        scope.later(() => chapter.classList.remove("now"), 60);
        into(viewer.offsetHeight < window.innerHeight ? viewer : stg);
      } else if (m = /^categories\.(\d+)/.exec(key)) {
        const v = viewOf(`c${m[1]}`);
        if (v) setView(v.key, "now");
        into(v ? viewer : head);
      } else if (/^(allLabel|allNote)$/.test(key)) {
        if (viewOf("all") && tabsOn) {
          setView("all", "now");
          into(viewer);
        } else scrollToY(locate("head"));
      } else if (/^(footnote|cta)/.test(key)) scrollToY(posFor("foot", false));
      else if (/^a11y.(viewer|prev|next|photo)$/.test(key)) into(viewer.offsetHeight < window.innerHeight ? viewer : stg);
      else scrollToY(locate("head"));
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/iris-stage-contact-sheet-gallery/src/index.js
  var defaults = {
    "eyebrow": "The pictures",
    "heading": "Have a look around",
    "intro": "Twelve rooms, a walled garden and a kitchen that cooks what it grows. Pick a part of the house.",
    "allLabel": "Everything",
    "allNote": "Every corner we could fit in the camera, from the attic rooms to the hen house.",
    "categories": [
      {
        "name": "Rooms",
        "note": "Twelve bedrooms under the eaves and along the old corridor, no two alike.",
        "cta": {
          "text": "See the rooms",
          "link": "#"
        }
      },
      {
        "name": "The House",
        "note": "Sitting rooms with fires lit from October, a library and a boot room for muddy walks.",
        "cta": {
          "text": "About the house",
          "link": "#"
        }
      },
      {
        "name": "The Table",
        "note": "Breakfast till eleven, suppers from the garden, bread out of the oven by seven.",
        "cta": {
          "text": "See the menus",
          "link": "#"
        }
      },
      {
        "name": "The Garden",
        "note": "A walled kitchen garden, an orchard and a pond cold enough to wake you up.",
        "cta": {
          "text": "Walk the grounds",
          "link": "#"
        }
      },
      {
        "name": "Gatherings",
        "note": "Long tables in the old barn for birthdays, weddings and whole-family weekends.",
        "cta": {
          "text": "Plan an event",
          "link": "#"
        }
      },
      {
        "name": "",
        "note": "",
        "cta": {
          "text": "",
          "link": ""
        }
      }
    ],
    "photos": [
      {
        "cat": "1",
        "caption": "The Attic Room, with its round window",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "1",
        "caption": "Room 4 looks straight onto the orchard",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "1",
        "caption": "A copper bath in the Garden Suite",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "2",
        "caption": "The library fire, lit most evenings",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "2",
        "caption": "The front hall and the stairs up",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "3",
        "caption": "Eggs from our own hens, every morning",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "3",
        "caption": "Supper in the dining room",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "3",
        "caption": "The bread comes out at seven",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "4",
        "caption": "The walled garden in June",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "4",
        "caption": "The swimming pond, early",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "5",
        "caption": "The long table in the barn",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "cat": "5",
        "caption": "Drinks on the lawn before dinner",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      }
    ],
    "footnote": "Want to see a particular room before you book? Ask and we'll send a few more pictures.",
    "cta": {
      "text": "Book a stay",
      "link": "#"
    },
    "style": {
      "paper": "#e3ab45",
      "ink": "#2e1a12",
      "muted": "#5a2f1c",
      "line": "#b9842f",
      "accent": "#a3271a",
      "onAccent": "#fff4dc",
      "film": "#1f1a15",
      "filmInk": "#e8d9b8",
      "filmLine": "#5c5143",
      "stage": "#f3e3c0",
      "draw1": "#d9932b",
      "draw2": "#a8452c",
      "draw3": "#b9c2a3",
      "draw4": "#5f7a45",
      "draw5": "#ead7b0",
      "draw6": "#8fb3c4",
      "base": "#f6f2ea",
      "text": "#1f1d1a",
      "subtle": "#5f5a52",
      "rule": "#d9d2c5",
      "highlight": "#a3271a",
      "surface": "#fffcf6"
    },
    "motion": {
      "palette": "brand",
      "start": "all",
      "density": 1,
      "radius": 6,
      "iris": true,
      "develop": true,
      "frameNumbers": true,
      "showCounts": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    },
    "counts": {
      "other": "{n} photos",
      "one": "{n} photo"
    },
    "a11y": {
      "tabs": "Photo categories",
      "viewer": "Selected photo. Use the left and right arrow keys to change photo.",
      "prev": "Previous photo",
      "next": "Next photo",
      "photo": "Photo {n} of {total}"
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-iris-stage-contact-sheet-gallery",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "allLabel", "maxLength": 18 }, { "path": "allNote", "maxLength": 140 }, { "path": "categories.0.name", "maxLength": 18 }, { "path": "categories.0.note", "maxLength": 140 }, { "path": "categories.0.cta.text", "maxLength": 24 }, { "path": "categories.1.name", "maxLength": 18 }, { "path": "categories.1.note", "maxLength": 140 }, { "path": "categories.1.cta.text", "maxLength": 24 }, { "path": "categories.2.name", "maxLength": 18 }, { "path": "categories.2.note", "maxLength": 140 }, { "path": "categories.2.cta.text", "maxLength": 24 }, { "path": "categories.3.name", "maxLength": 18 }, { "path": "categories.3.note", "maxLength": 140 }, { "path": "categories.3.cta.text", "maxLength": 24 }, { "path": "categories.4.name", "maxLength": 18 }, { "path": "categories.4.note", "maxLength": 140 }, { "path": "categories.4.cta.text", "maxLength": 24 }, { "path": "categories.5.name", "maxLength": 18 }, { "path": "categories.5.note", "maxLength": 140 }, { "path": "categories.5.cta.text", "maxLength": 24 }, { "path": "photos.0.cat", "maxLength": 18 }, { "path": "photos.0.caption", "maxLength": 90 }, { "path": "photos.1.cat", "maxLength": 18 }, { "path": "photos.1.caption", "maxLength": 90 }, { "path": "photos.2.cat", "maxLength": 18 }, { "path": "photos.2.caption", "maxLength": 90 }, { "path": "photos.3.cat", "maxLength": 18 }, { "path": "photos.3.caption", "maxLength": 90 }, { "path": "photos.4.cat", "maxLength": 18 }, { "path": "photos.4.caption", "maxLength": 90 }, { "path": "photos.5.cat", "maxLength": 18 }, { "path": "photos.5.caption", "maxLength": 90 }, { "path": "photos.6.cat", "maxLength": 18 }, { "path": "photos.6.caption", "maxLength": 90 }, { "path": "photos.7.cat", "maxLength": 18 }, { "path": "photos.7.caption", "maxLength": 90 }, { "path": "photos.8.cat", "maxLength": 18 }, { "path": "photos.8.caption", "maxLength": 90 }, { "path": "photos.9.cat", "maxLength": 18 }, { "path": "photos.9.caption", "maxLength": 90 }, { "path": "photos.10.cat", "maxLength": 18 }, { "path": "photos.10.caption", "maxLength": 90 }, { "path": "photos.11.cat", "maxLength": 18 }, { "path": "photos.11.caption", "maxLength": 90 }, { "path": "footnote", "maxLength": 140 }, { "path": "cta.text", "maxLength": 24 }, { "path": "counts.other", "maxLength": 24 }, { "path": "counts.one", "maxLength": 24 }, { "path": "a11y.tabs", "maxLength": 40 }, { "path": "a11y.viewer", "maxLength": 120 }, { "path": "a11y.prev", "maxLength": 32 }, { "path": "a11y.next", "maxLength": 32 }, { "path": "a11y.photo", "maxLength": 40 }],
    links: [{ "path": "categories.0.cta.link", "maxLength": 300 }, { "path": "categories.1.cta.link", "maxLength": 300 }, { "path": "categories.2.cta.link", "maxLength": 300 }, { "path": "categories.3.cta.link", "maxLength": 300 }, { "path": "categories.4.cta.link", "maxLength": 300 }, { "path": "categories.5.cta.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }],
    slots: [{ "path": "photos.0.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.1.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.2.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.3.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.4.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.5.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.6.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.7.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.8.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.9.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.10.media", "width": 1600, "height": 1200, "fit": "cover" }, { "path": "photos.11.media", "width": 1600, "height": 1200, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 20 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
