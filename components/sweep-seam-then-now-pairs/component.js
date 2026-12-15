/*! sweep-seam-then-now-pairs · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SweepSeamThenNowPairs = (() => {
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

  // components/sweep-seam-then-now-pairs/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/sweep-seam-then-now-pairs/src/runtime/scope.js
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

  // components/sweep-seam-then-now-pairs/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/sweep-seam-then-now-pairs/src/runtime/media.js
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

  // components/sweep-seam-then-now-pairs/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/sweep-seam-then-now-pairs/src/runtime/form.js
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

  // components/sweep-seam-then-now-pairs/src/runtime/element.js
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

  // components/sweep-seam-then-now-pairs/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var inOutQuad = (t) => t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/sweep-seam-then-now-pairs/src/art.js
  var rgbOf = (value) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return [128, 128, 128];
    return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  };
  var hexOf = (rgb) => "#" + rgb.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  var mix = (a, b, p) => {
    const x = rgbOf(a), y = rgbOf(b);
    return hexOf(x.map((v, i) => v * p + y[i] * (1 - p)));
  };
  function pen(outline, ink) {
    const out = [];
    const paint = (fill2, o = {}) => {
      if (outline) return o.ol === false ? null : `fill="none" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"`;
      let s = `fill="${fill2}"`;
      if (o.stroke) s += ` stroke="${o.stroke}" stroke-width="${o.sw ?? 2}" stroke-linejoin="round"`;
      if (o.op !== void 0) s += ` opacity="${o.op}"`;
      return s;
    };
    const stroke = (color, width, o = {}) => outline ? o.ol === false ? null : `fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"` : `fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}`;
    const tf = (o) => o.t ? ` transform="${o.t}"` : "";
    const add = (tag, attrs, a) => {
      if (a) out.push(`<${tag} ${attrs} ${a}/>`);
    };
    return {
      rect(x, y, w, h, fill2, o = {}) {
        add("rect", `x="${x}" y="${y}" width="${w}" height="${h}"${o.r ? ` rx="${o.r}"` : ""}${tf(o)}`, paint(fill2, o));
      },
      poly(pts, fill2, o = {}) {
        add("polygon", `points="${pts}"${tf(o)}`, paint(fill2, o));
      },
      path(d, fill2, o = {}) {
        add("path", `d="${d}"${tf(o)}`, paint(fill2, o));
      },
      circle(cx, cy, r, fill2, o = {}) {
        add("circle", `cx="${cx}" cy="${cy}" r="${r}"${tf(o)}`, paint(fill2, o));
      },
      ellipse(cx, cy, rx, ry, fill2, o = {}) {
        add("ellipse", `cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${tf(o)}`, paint(fill2, o));
      },
      line(x1, y1, x2, y2, color, width = 2, o = {}) {
        add("line", `x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${tf(o)}`, stroke(color, width, o));
      },
      pline(pts, color, width = 2, o = {}) {
        add("polyline", `points="${pts}"${tf(o)}`, stroke(color, width, o));
      },
      curve(d, color, width = 2, o = {}) {
        add("path", `d="${d}"${tf(o)}`, stroke(color, width, o));
      },
      raw(text) {
        if (!outline) out.push(text);
      },
      open(t) {
        out.push(`<g transform="${t}">`);
      },
      close() {
        out.push("</g>");
      },
      done() {
        return out.join("");
      }
    };
  }
  function livingRoom(d, before, c) {
    const wall = before ? c.a1 : c.a3;
    const floor = before ? mix(c.a2, c.a1, 0.55) : mix(c.a2, c.accent, 0.78);
    d.rect(0, 0, 600, 400, wall);
    d.rect(0, 400, 600, 100, floor);
    d.rect(0, 392, 600, 8, before ? mix(c.ink, c.a2, 0.22) : c.paper);
    const frame = before ? mix(c.ink, c.a2, 0.18) : c.paper;
    if (!before) d.line(286, 80, 544, 80, c.ink, 3);
    if (!before) {
      d.rect(298, 82, 28, 236, mix(c.a5, c.paper, 0.5));
      d.rect(504, 82, 28, 236, mix(c.a5, c.paper, 0.5));
    }
    d.rect(330, 90, 170, 210, frame);
    d.rect(340, 100, 150, 190, before ? mix(c.a2, c.paper, 0.6) : c.a4);
    d.rect(410, 100, 10, 190, frame);
    d.rect(340, 190, 150, 10, frame);
    if (before) {
      const stain = mix(c.ink, wall, 0.1);
      d.path("M452 300c18-14 44-10 52 6 8 18-6 34-24 30-10 18-40 14-44-4-12-8-6-26 16-32z", stain);
      d.path("M96 262c20-10 46-2 48 18 2 16-16 22-28 18-12 12-36 6-36-10-6-12 4-22 16-26z", stain);
      d.path("M236 46c22-6 40 8 34 24-4 12-20 14-30 10-14 8-32-2-28-16 0-10 10-16 24-18z", stain);
      d.poly("60,40 180,40 168,96 156,88 146,132 134,120 124,176 112,168 104,214 90,200 72,212 58,194 40,200", c.a2);
      d.pline("360,120 385,150 372,170 420,205", c.ink, 2);
      d.line(210, 0, 210, 108, c.ink, 2);
      d.circle(210, 120, 11, c.paper, { stroke: c.ink, sw: 2 });
      const rung = mix(c.ink, wall, 0.4);
      d.line(70, 398, 122, 178, rung, 5);
      d.line(112, 398, 162, 182, rung, 5);
      for (let i = 1; i <= 5; i++) {
        const t = i / 6;
        d.line(70 + 52 * t, 398 - 220 * t, 112 + 50 * t, 398 - 216 * t, rung, 4);
      }
      const seam = mix(c.ink, floor, 0.28);
      d.line(0, 432, 600, 424, seam, 1.5);
      d.line(0, 456, 600, 467, seam, 1.5);
      d.line(0, 484, 600, 477, seam, 1.5);
      d.line(180, 400, 168, 432, seam, 1.5);
      d.line(430, 425, 446, 460, seam, 1.5);
      d.rect(476, 418, 52, 54, mix(c.paper, c.a1, 0.5), { stroke: c.ink, sw: 2 });
      d.ellipse(502, 418, 26, 6, mix(c.paper, c.a1, 0.3), { stroke: c.ink, sw: 2 });
      d.curve("M480 422 Q502 392 524 422", c.ink, 2);
      d.path("M490 424c0 10 6 12 6 22s-6 8-6 0z", c.a2);
    } else {
      d.rect(90, 120, 140, 100, c.paper, { stroke: c.ink, sw: 3 });
      d.poly("102,210 148,150 188,210", c.a5);
      d.poly("146,210 186,166 220,210", c.a6);
      d.circle(198, 142, 10, c.accent);
      d.ellipse(285, 238, 74, 58, mix(c.accent, c.paper, 0.22), { ol: false });
      d.ellipse(300, 466, 196, 26, mix(c.accent, c.paper, 0.3));
      d.rect(40, 330, 210, 110, mix(c.a6, c.paper, 0.65), { r: 20 });
      d.rect(58, 304, 84, 58, mix(c.a6, c.paper, 0.5), { r: 16 });
      d.rect(150, 304, 84, 58, mix(c.a6, c.paper, 0.5), { r: 16 });
      d.rect(52, 372, 186, 40, mix(c.a6, c.paper, 0.75), { r: 12 });
      d.rect(52, 440, 10, 16, c.ink);
      d.rect(228, 440, 10, 16, c.ink);
      d.ellipse(285, 470, 30, 7, c.ink);
      d.line(285, 470, 285, 252, c.ink, 3);
      d.poly("265,220 305,220 316,255 254,255", c.paper, { stroke: c.ink, sw: 2 });
      d.poly("424,342 468,342 460,392 432,392", mix(c.a2, c.accent, 0.6));
      for (const [cx, cy, a] of [[446, 300, 0], [426, 312, -38], [466, 312, 38], [414, 330, -62], [478, 330, 62]]) d.ellipse(cx, cy, 10, 30, c.a5, { t: `rotate(${a} ${cx} ${cy})` });
      const seam = mix(c.ink, floor, 0.16);
      d.line(0, 428, 600, 428, seam, 1.5);
      d.line(0, 456, 600, 456, seam, 1.5);
      d.line(0, 484, 600, 484, seam, 1.5);
      for (const [x, y] of [[120, 400], [340, 428], [80, 456], [470, 456], [260, 484]]) d.line(x, y, x, y + 28, seam, 1.5);
    }
  }
  function porch(d, before, c) {
    const wall = before ? c.a1 : c.a3;
    d.rect(0, 0, 600, 450, wall);
    const lap = mix(c.ink, wall, 0.14);
    for (let y = 24; y < 450; y += 24) d.line(0, y, 600, y, lap, 1.5);
    d.rect(0, 450, 600, 50, before ? mix(c.a2, c.ink, 0.88) : mix(c.a5, c.a1, 0.55));
    d.rect(56, 146, 118, 138, before ? mix(c.ink, c.a2, 0.2) : c.paper);
    d.rect(66, 156, 98, 118, before ? mix(c.a2, c.paper, 0.6) : c.a4);
    d.rect(218, 108, 164, 312, before ? mix(c.ink, c.a2, 0.25) : c.paper);
    d.rect(230, 120, 140, 300, before ? c.a2 : c.a6);
    d.rect(200, 420, 200, 30, before ? mix(c.a1, c.ink, 0.85) : mix(c.paper, c.a1, 0.5));
    if (before) {
      const peel = mix(c.paper, wall, 0.12);
      d.poly("84,40 140,32 150,70 120,90 96,76", peel, { stroke: c.a2, sw: 1.5 });
      d.poly("440,300 500,292 512,330 470,352 446,336", peel, { stroke: c.a2, sw: 1.5 });
      d.poly("470,60 540,52 548,96 500,108", peel, { stroke: c.a2, sw: 1.5 });
      d.line(250, 170, 300, 210, mix(c.ink, c.a2, 0.35), 2);
      d.line(320, 300, 356, 330, mix(c.ink, c.a2, 0.35), 2);
      d.rect(344, 262, 8, 30, c.ink, { t: "rotate(15 348 277)" });
      d.pline("230,428 262,436 250,444 290,448", c.ink, 2);
      d.poly("376,420 400,420 400,440 386,432", mix(c.a2, c.ink, 0.88));
      d.line(410, 170, 430, 156, c.ink, 3);
      d.circle(434, 166, 9, c.paper, { stroke: c.ink, sw: 2 });
      const weed = mix(c.a5, c.ink, 0.7);
      for (const x of [150, 420, 548]) d.pline(`${x},452 ${x + 6},430 ${x + 10},450 ${x + 18},424 ${x + 22},452 ${x + 30},434 ${x + 34},452`, weed, 2.5);
      const slat = mix(c.ink, c.a2, 0.5);
      for (const [y, a] of [[176, 0], [196, 8], [216, -6], [236, 0], [256, 12]]) d.line(72, y, 158, y, slat, 2, { t: `rotate(${a} 115 ${y})` });
    } else {
      const panel = mix(c.paper, c.a6, 0.08);
      d.rect(246, 140, 48, 110, panel, { r: 3 });
      d.rect(306, 140, 48, 110, panel, { r: 3 });
      d.rect(246, 270, 48, 116, panel, { r: 3 });
      d.rect(306, 270, 48, 116, panel, { r: 3 });
      d.circle(352, 266, 7, c.accent);
      d.rect(230, 396, 140, 24, mix(c.accent, c.paper, 0.6));
      d.rect(250, 418, 100, 8, mix(c.accent, c.paper, 0.4), { r: 3 });
      d.ellipse(424, 176, 34, 34, mix(c.accent, c.paper, 0.2), { ol: false });
      d.line(406, 150, 424, 150, c.ink, 3);
      d.poly("412,154 436,154 432,196 416,196", c.paper, { stroke: c.ink, sw: 2 });
      for (const x0 of [140, 392]) {
        d.rect(x0, 384, 66, 36, mix(c.a2, c.accent, 0.75), { r: 4 });
        d.circle(x0 + 16, 376, 18, c.a5);
        d.circle(x0 + 36, 366, 21, mix(c.a5, c.a6, 0.7));
        d.circle(x0 + 54, 378, 16, c.a5);
      }
      d.rect(56, 286, 118, 22, mix(c.a2, c.accent, 0.7), { r: 3 });
      for (const x of [82, 114, 146]) {
        d.line(x, 286, x, 266, c.a5, 3);
        d.circle(x, 262, 8, c.accent);
      }
      d.line(116, 156, 116, 274, c.paper, 6);
      d.line(66, 214, 164, 214, c.paper, 6);
    }
  }
  function frontBed(d, before, c) {
    d.rect(0, 0, 600, 220, before ? mix(c.a4, c.a1, 0.6) : c.a4);
    if (!before) d.circle(500, 70, 34, mix(c.paper, c.accent, 0.82));
    const picket = before ? c.a2 : c.a3;
    const rail = before ? mix(c.a2, c.ink, 0.8) : mix(c.a3, c.ink, 0.86);
    d.rect(0, 236, 600, 12, rail);
    d.rect(0, 296, 600, 12, rail);
    const lift2 = [0, 12, -4, 20, 0, 8, 0, 16, -6, 0, 10, 4, 18, 0];
    for (let i = 0; i < 14; i++) {
      const x = 6 + i * 42;
      if (before && (i === 4 || i === 9)) continue;
      const top = 200 + (before ? lift2[i] : 0);
      const o = before && i === 6 ? { t: `rotate(8 ${x + 17} 330)` } : {};
      d.poly(`${x},${top + 12} ${x + 17},${top} ${x + 34},${top + 12} ${x + 34},330 ${x},330`, picket, o);
    }
    d.rect(0, 330, 600, 90, before ? mix(c.a2, c.ink, 0.85) : mix(c.a2, c.accent, 0.8));
    d.rect(0, 420, 600, 80, before ? mix(c.a5, c.a1, 0.6) : c.a5);
    if (before) {
      const clod = mix(c.a2, c.ink, 0.7);
      for (const [x, y, r] of [[60, 360, 10], [150, 384, 8], [260, 350, 12], [340, 396, 9], [430, 366, 11], [530, 390, 8]]) d.ellipse(x, y, r * 1.4, r, clod);
      const weed = mix(c.a5, c.ink, 0.7);
      for (const x of [30, 190, 300, 400, 500]) d.pline(`${x},352 ${x + 8},322 ${x + 12},350 ${x + 22},314 ${x + 26},352 ${x + 34},330 ${x + 38},352`, weed, 2.5);
      const bald = mix(c.a2, c.a1, 0.6);
      d.path("M70 440c30-8 70-2 80 10 8 14-30 22-60 18-30-2-44-20-20-28z", bald);
      d.path("M330 460c40-10 90-2 96 12 4 14-44 18-74 14-30-4-44-18-22-26z", bald);
      d.poly("470,470 520,470 528,436 462,436", mix(c.a1, c.ink, 0.8), { t: "rotate(-14 495 453)" });
      d.ellipse(495, 437, 34, 6, mix(c.a1, c.ink, 0.7), { t: "rotate(-14 495 453)" });
    } else {
      d.rect(40, 342, 380, 62, mix(c.a2, c.accent, 0.8), { r: 4 });
      for (const y of [356, 372, 388]) d.line(40, y, 420, y, mix(c.ink, c.a2, 0.3), 1.5);
      for (const [x, r, k] of [[70, 20, 0], [108, 26, 1], [150, 18, 0], [190, 28, 1], [236, 22, 0], [276, 26, 1], [318, 18, 0], [360, 24, 1], [396, 18, 0]]) d.circle(x, 338 - r * 0.4, r, k ? c.a6 : c.a5);
      for (const x of [128, 254, 340]) {
        d.line(x, 330, x, 268, c.a6, 3);
        d.circle(x, 262, 11, c.accent);
      }
      for (const [x, y] of [[96, 486], [176, 470], [260, 458], [346, 450], [432, 444]]) d.ellipse(x, y, 30, 9, mix(c.paper, c.a1, 0.5));
      d.rect(498, 250, 14, 110, mix(c.a2, c.ink, 0.7));
      d.circle(505, 232, 42, c.a5);
      d.circle(478, 262, 30, c.a6);
      d.circle(534, 262, 32, mix(c.a5, c.a6, 0.6));
    }
  }
  function backPath(d, before, c) {
    d.rect(0, 0, 600, 200, before ? mix(c.a4, c.a1, 0.6) : c.a4);
    d.path("M0 200c80-26 160-30 240-12 90 20 180 6 260-14 40-10 70-8 100-2V200z", before ? mix(c.a6, c.a1, 0.6) : c.a6);
    d.rect(0, 200, 600, 300, before ? mix(c.a5, c.a1, 0.5) : c.a5);
    const benchCol = mix(c.a2, c.ink, 0.75);
    if (before) {
      const grass = mix(c.a5, c.ink, 0.75);
      for (const [y, a] of [[240, 0], [290, 12], [340, -8], [400, 6], [450, -4]]) d.curve(`M0 ${y} q30 -${14 + a} 60 0 t60 ${a} t60 -6 t60 8 t60 -10 t60 4 t60 -8 t60 10 t60 -4 t60 6`, grass, 2);
      d.path("M120 400c40-30 120-36 170-14 30 14 20 46-30 56-60 12-150 8-160-14-6-12 6-20 20-28z", c.a2);
      d.ellipse(220, 420, 60, 14, mix(c.a4, c.ink, 0.9));
      d.line(452, 268, 452, 298, benchCol, 5);
      d.line(552, 268, 552, 298, benchCol, 5);
      d.rect(440, 256, 124, 10, benchCol);
      d.rect(440, 236, 124, 10, benchCol, { t: "rotate(12 440 241)" });
    } else {
      const stripe = mix(c.a5, c.ink, 0.88);
      for (let i = -2; i < 8; i += 2) d.poly(`${i * 90},500 ${i * 90 + 90},500 ${i * 90 + 300},200 ${i * 90 + 210},200`, stripe);
      d.path("M0 500C80 430 160 400 230 360S330 260 380 210L420 210C380 270 330 340 270 390S150 470 150 500z", mix(c.paper, c.a1, 0.5));
      const pebble = mix(c.a1, c.ink, 0.8);
      for (const [x, y] of [[60, 476], [100, 450], [150, 430], [196, 400], [240, 376], [280, 330], [320, 292], [356, 252], [390, 224], [120, 470], [230, 396], [300, 320]]) d.circle(x, y, 2.5, pebble);
      d.line(452, 268, 452, 298, benchCol, 5);
      d.line(552, 268, 552, 298, benchCol, 5);
      d.rect(440, 256, 124, 10, benchCol);
      d.rect(440, 236, 124, 10, benchCol);
      for (const x of [430, 574]) {
        d.rect(x - 16, 280, 32, 26, mix(c.a2, c.accent, 0.7), { r: 3 });
        d.circle(x, 266, 20, c.a6);
      }
      d.curve("M0 40Q300 130 600 40", c.ink, 1.5);
      for (let i = 1; i <= 7; i++) {
        const t = i / 8, x = 600 * t, y = 40 + 2 * (1 - t) * t * 90;
        d.circle(x, y + 7, 6, mix(c.accent, c.paper, 0.7));
      }
    }
  }
  function tiles(d, before, c) {
    d.rect(0, 0, 600, 500, before ? mix(c.ink, c.a1, 0.45) : c.paper);
    for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) {
      if (before && r === 2 && k === 4) {
        d.rect(k * 100 + 2, r * 100 + 2, 96, 96, mix(c.ink, c.a1, 0.3));
        d.line(k * 100 + 6, r * 100 + 8, k * 100 + 94, r * 100 + 8, mix(c.ink, c.a1, 0.6), 3);
        continue;
      }
      const tile = before ? c.a1 : (r + k) % 2 ? mix(c.a3, c.paper, 0.7) : c.a3;
      d.rect(k * 100 + 2, r * 100 + 2, 96, 96, tile, { r: 2 });
    }
    if (before) {
      const stain = mix(c.ink, c.a1, 0.14);
      for (const [x, y, s] of [[60, 60, 1], [250, 140, 1.3], [130, 330, 0.9], [360, 380, 1.2], [520, 90, 0.8], [480, 440, 1]]) d.path(`M${x} ${y}c${18 * s} ${-10 * s} ${38 * s} ${-2 * s} ${36 * s} ${12 * s}s${-14 * s} ${22 * s} ${-30 * s} ${16 * s}s${-22 * s} ${-18 * s} ${-6 * s} ${-28 * s}z`, stain);
      d.pline("110,210 132,236 124,252 160,284", c.ink, 2);
      d.pline("320,20 336,44 330,60 352,92", c.ink, 2);
      d.path("M286 220c4 30 2 70 6 110 2 20-8 22-10 0-4-40-2-80 4-110z", mix(c.ink, c.a1, 0.22));
    } else {
      for (const [x, y] of [[200, 100], [400, 300], [100, 400], [500, 200]]) d.path(`M${x} ${y - 12}L${x + 3} ${y - 3}L${x + 12} ${y}L${x + 3} ${y + 3}L${x} ${y + 12}L${x - 3} ${y + 3}L${x - 12} ${y}L${x - 3} ${y - 3}z`, c.paper, { stroke: mix(c.paper, c.a3, 0.5), sw: 1 });
    }
  }
  function floorboards(d, before, c) {
    d.rect(0, 0, 600, 500, before ? mix(c.ink, c.a2, 0.4) : mix(c.ink, c.a3, 0.16));
    const rowH = 500 / 6, offsets = [0, 140, 60, 210, 100, 30];
    const gaps = before ? [3, 6, 2, 5, 3, 7] : [2, 2, 2, 2, 2, 2];
    for (let r = 0; r < 6; r++) {
      const y = r * rowH, g = gaps[r];
      let x = -offsets[r], n = 0;
      while (x < 600) {
        const w = 260 + (r * 3 + n) % 3 * 40;
        const board = before ? (r + n) % 2 ? c.a2 : c.a1 : (r + n) % 2 ? mix(c.a3, c.accent, 0.82) : c.a3;
        d.rect(x + g / 2, y + g / 2, w - g, rowH - g, board);
        if (!before) {
          const grain = mix(c.ink, board, 0.08);
          d.curve(`M${x + 20} ${y + rowH * 0.42}q${w * 0.3} -10 ${w * 0.6} 0`, grain, 1.5);
          d.curve(`M${x + 40} ${y + rowH * 0.66}q${w * 0.25} 8 ${w * 0.5} 0`, grain, 1.5);
        } else {
          d.circle(x + 10, y + rowH / 2, 2.5, c.ink);
          d.circle(x + w - 10, y + rowH / 2, 2.5, c.ink);
        }
        x += w;
        n++;
      }
    }
    if (before) {
      const scratch = mix(c.ink, c.a1, 0.2);
      for (const [x, y, dx, dy] of [[60, 40, 40, 8], [200, 70, 30, -6], [330, 30, 50, 10], [480, 120, 36, 6], [90, 190, 44, -8], [260, 230, 30, 4], [400, 200, 48, 9], [530, 260, 30, -5], [120, 330, 40, 6], [300, 360, 34, -7], [460, 400, 46, 8], [200, 450, 30, 5]]) d.line(x, y, x + dx, y + dy, scratch, 1.5);
      const ring = mix(c.a2, c.ink, 0.85);
      d.circle(170, 290, 30, "none", { stroke: ring, sw: 3 });
      d.circle(420, 140, 24, "none", { stroke: ring, sw: 3 });
    } else {
      d.raw(`<polygon points="120,0 260,0 60,500 -80,500" fill="${c.paper}" opacity=".25"/>`);
      d.rect(430, 380, 170, 120, mix(c.accent, c.paper, 0.5));
      d.rect(446, 396, 154, 104, "none", { stroke: mix(c.paper, c.accent, 0.6), sw: 2 });
      for (let x = 436; x <= 594; x += 9) d.line(x, 380, x, 368, mix(c.accent, c.paper, 0.5), 2);
    }
  }
  var SCENES = { home: [livingRoom, porch], garden: [frontBed, backPath], surface: [tiles, floorboards] };
  function drawArt(scene, index, phase, outline, colours) {
    const draw = (SCENES[scene] || SCENES.home)[index % 2];
    const shift = index >= 2;
    const c = { ...colours };
    if (shift) for (const key of ["a1", "a2", "a3", "a4", "a5"]) c[key] = mix(c.a6, c[key], 0.16);
    const d = pen(outline, c.ink);
    if (outline) d.raw("");
    if (shift) d.open("matrix(-1 0 0 1 600 0)");
    draw(d, phase === "before", c);
    if (shift) d.close();
    const body = d.done();
    const ground = outline ? `<rect width="600" height="500" fill="${c.paper}"/>` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 500" width="600" height="500" preserveAspectRatio="xMidYMid slice">${ground}${body}</svg>`;
  }
  var artUrl = (svg) => "data:image/svg+xml," + encodeURIComponent(svg);

  // components/sweep-seam-then-now-pairs/src/effect.js
  var MAX_PAIRS = 4;
  var DEFAULT_PAIRS = 2;
  var POLL = 150;
  var STALL = 100;
  var HALF = 58;
  var JUMP = 0.3;
  var S0 = -0.1;
  var S1 = 1.16;
  var TAN7 = Math.tan(7 * Math.PI / 180);
  var TAN4 = Math.tan(4 * Math.PI / 180);
  var COS7 = Math.cos(7 * Math.PI / 180);
  var COS4 = Math.cos(4 * Math.PI / 180);
  var BAND = 0.09;
  var BAND_N = 0.1;
  var seg = (v, a, b) => clamp((v - a) / (b - a));
  var r2 = (v) => Math.round(v * 100) / 100;
  var r4 = (v) => Math.round(v * 1e4) / 1e4;
  function plan(n) {
    const k = n <= 3 ? 1 : (2.85 - 0.3) / (0.9 * n - 0.15);
    const pre = 0.075, sweep = 0.75 * k, change = 0.15 * k, tail = 0.225;
    return { n, k, pre, sweep, change, tail, T: pre + n * sweep + Math.max(0, n - 1) * change + tail };
  }
  var startOf = (L, k) => L.pre + k * (L.sweep + L.change);
  var xDone = (L) => L.T - L.tail * 0.5;
  var xPair = (L, k) => startOf(L, k) + L.sweep;
  var PREVIEW_POINTS = (() => {
    const L = plan(DEFAULT_PAIRS);
    return { done: ["stage", r4(xDone(L) / L.T)], "pair-1": ["stage", r4(xPair(L, 0) / L.T)], "pair-2": ["stage", r4(xPair(L, 1) / L.T)] };
  })();
  var DEF = {
    paper: "#ece5d8",
    ink: "#1d1b18",
    muted: "#5c554b",
    line: "#c6bcac",
    accent: "#a9431f",
    tint: "#ddd2c0",
    art1: "#b9ae9c",
    art2: "#9c8f7b",
    art3: "#e8c9a2",
    art4: "#bcd3d0",
    art5: "#6e8b5e",
    art6: "#2f4a3f",
    base: "#f6f3ee",
    text: "#1d1f24",
    subtle: "#5b5f69",
    rule: "#dedad2",
    highlight: "#b04a2f",
    surface: "#ffffff"
  };
  var rgbOf2 = (value) => {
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
  var hexOf2 = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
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
  var fitGround = (bg, toward, pairs) => {
    const ok = (c) => pairs.every(([fg, min]) => contrast(fg, c) >= min);
    if (ok(bg)) return bg;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (ok(mixRgb(toward, bg, mid))) hi = mid;
      else lo = mid;
    }
    return mixRgb(toward, bg, hi);
  };
  var gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var toHsl = ([r, g, b]) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  };
  var fromHsl = ([h, s, l]) => {
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0), f(8), f(4)].map((v) => Math.round(v * 255));
  };
  var hueToward = (rgb, target, amount, sat) => {
    const [h, s, l] = toHsl(rgb);
    const d = (target - h + 540) % 360 - 180;
    return fromHsl([(h + d * amount + 360) % 360, sat ?? s, l]);
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf2(style[key]) || rgbOf2(DEF[key]);
    const touched = (key) => {
      const v = rgbOf2(style[key]);
      return Boolean(v) && hexOf2(v) !== DEF[key];
    };
    const theme = palette === "theme";
    let pg, tx, mu, ln, acc, tn;
    if (theme) {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.18);
      acc = get("highlight");
      tn = mixRgb(acc, pg, 0.1);
      if (contrast(tn, pg) < 1.06) tn = mixRgb(tx, pg, 0.08);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("base"), get("text")]), pg, 7);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line");
      ln = within(line, pg, 1.08, 2.6) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.18);
      acc = get("accent");
      if (gap(acc, pg) < 24) acc = hueToward(acc, 18, 0.4, 0.6);
      tn = get("tint");
      if (!sameSide(tn, tx, pg) || !within(tn, pg, 1.03, 1.8)) tn = mixRgb(acc, pg, 0.12);
    }
    mu = lift(mu, pg, 4.5);
    const ag = lift(acc, pg, 3);
    let ac = lift(acc, pg, 4.5);
    if (theme && contrast(ac, pg) < 4.5) ac = tx;
    tn = fitGround(tn, pg, [[tx, 4.5]]);
    const pf = lift(best(tx, [pg, get(theme ? "base" : "paper")]), tx, 4.5);
    const gl = mixRgb(ag, pg, 0.65);
    const lightC = luminance(pg) >= luminance(tx) ? pg : tx, darkC = lightC === pg ? tx : pg;
    const art = { ap: theme ? lightC : pg, ai: theme ? darkC : tx };
    for (let i = 1; i <= 6; i++) art[`a${i}`] = get(`art${i}`);
    if (theme) {
      if (!touched("art3")) art.a3 = mixRgb(acc, lightC, 0.45);
      if (!touched("art1")) art.a1 = mixRgb(darkC, lightC, 0.28);
      if (!touched("art2")) art.a2 = mixRgb(darkC, lightC, 0.4);
      if (!touched("art4")) {
        const sf = get("surface");
        const l = clamp(toHsl(sf)[2], 0.62, 0.86);
        art.a4 = mixRgb(fromHsl([180, 0.32, l]), contrast(sf, lightC) < 1.6 ? sf : lightC, 0.7);
      }
    }
    const out = { pg, tx, mu, ln, ac, ag, tn, pf, gl, ...art };
    for (const key of Object.keys(out)) out[key] = hexOf2(out[key]);
    return out;
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var NOISE = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 0"/></filter><rect width="160" height="160" filter="url(#n)"/></svg>')}")`;
  var css = `
:host{display:block}
.chapter{position:relative;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(72px * var(--dens,1)) var(--m,24px) calc(80px * var(--dens,1));
  border:0 solid;border-color:var(--paper) var(--ink) var(--muted) var(--line);outline:0 solid var(--accent);caret-color:var(--tint)}
.track{border:0 solid;border-color:var(--art1) var(--art2) var(--art3) var(--art4);outline:0 solid var(--art5);caret-color:var(--art6)}
.stage{border:0 solid;border-color:var(--base) var(--text) var(--subtle) var(--rule);outline:0 solid var(--highlight);caret-color:var(--surface)}
.sr{position:absolute;left:-9999px;top:auto;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.head{max-inline-size:40rem}
.eyebrow{margin:0 0 12px;font:500 12px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-ac)}
.heading{margin:0;font:400 clamp(34px,3.4vw,52px)/1.04 ${DISPLAY};color:var(--k-tx);text-wrap:balance;letter-spacing:-.01em}
.intro{margin:14px 0 0;max-inline-size:34ch;font:400 15.5px/1.5 ${BODY};color:var(--k-mu)}

.pairword{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:.18em .3em;margin:calc(28px * var(--dens,1)) 0 0;
  font:700 clamp(44px,6vw,96px)/1 ${DISPLAY};letter-spacing:-.03em;color:var(--k-tx)}
.pairword .pw-a{position:relative;padding-bottom:.12em}
.pairword .pw-arrow{inline-size:.8em;block-size:.5em;color:var(--k-ag)}
.pairword .pw-u{position:absolute;left:0;right:0;bottom:-.04em;block-size:.18em;inline-size:100%;overflow:visible}
.peekrow{margin:calc(18px * var(--dens,1)) 0 0}
.stage{display:flex;flex-direction:column;gap:calc(56px * var(--dens,1));margin-top:calc(40px * var(--dens,1))}
.pair{display:flex;flex-direction:column;gap:16px}
.pics{position:relative}
.frame{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:24px}
.zoom{display:contents}
.lay{position:relative;aspect-ratio:6/5;border-radius:var(--rad,6px);overflow:hidden;background:var(--k-tn)}
.lay>img{object-fit:cover}
.l-before{grid-column:1;grid-row:1}
.l-after{grid-column:2;grid-row:1}
.ghost{display:none;grid-column:2;grid-row:1;position:relative;aspect-ratio:6/5;border-radius:var(--rad,6px);overflow:hidden;pointer-events:none;z-index:1}
.ghost>img{display:block;inline-size:100%;block-size:100%;object-fit:cover}
.peeking .ghost{display:block}
.l-band,.edge,.backing{display:none}
.lay>.art{position:absolute;inset:0}
.aged>img:not(.art),.ghost.aged>img{filter:sepia(.42) saturate(.62) contrast(.9) brightness(1.03)}
.grain,.vig{position:absolute;inset:0;pointer-events:none;display:none}
.aged>.grain,.ghost.aged>.grain{display:block;background-image:${NOISE};background-size:160px 160px;mix-blend-mode:multiply;opacity:.14}
.aged>.vig,.ghost.aged>.vig{display:block;background:radial-gradient(ellipse at center,transparent 55%,rgb(0 0 0 / .16) 100%)}
.tag{position:absolute;left:10px;bottom:10px;padding:4px 8px;font:500 10.5px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;
  color:var(--k-tx);background:var(--k-pg);border-radius:calc(var(--rad,6px) * .5);pointer-events:none;white-space:nowrap;z-index:2}
.pill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;display:flex;align-items:center;gap:6px;block-size:24px;padding:0 10px;
  background:var(--k-tx);color:var(--k-pf);border-radius:calc(var(--rad,6px) * .6);font:500 10.5px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;
  white-space:nowrap;pointer-events:none}
.pill .tri{display:none}
.pill .parr{font-family:${BODY};letter-spacing:0;color:var(--k-pf)}
.copy{display:flex;flex-direction:column}
.numrow{order:1;display:flex;align-items:baseline;gap:8px;font:500 11px/1.3 ${MONO}}
.num{color:var(--k-ac);letter-spacing:.06em}
.place{color:var(--k-mu);letter-spacing:.1em;text-transform:uppercase}
.title{order:2;margin:8px 0 0;font:italic 400 clamp(22px,1.9vw,28px)/1.15 ${DISPLAY};color:var(--k-tx)}
.notes{order:3;display:flex;flex-direction:column;gap:8px;margin-top:10px}
.note{position:relative;display:grid;grid-template-columns:64px 1fr;align-items:baseline;font:400 15px/1.45 ${BODY}}
.lab{font:500 10.5px/1.3 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--k-mu);padding-right:8px;overflow-wrap:anywhere}
.n-a .lab{color:var(--k-ac)}
.txt{position:relative;display:block;color:color-mix(in srgb,var(--k-mu) calc(var(--mm,1) * 100%),var(--k-tx))}
.n-a .txt{color:var(--k-tx)}
.n-b .ink{background-image:linear-gradient(to right,transparent calc(var(--r,1) * 100%),var(--k-pg) 0),var(--wave);
  background-repeat:no-repeat,repeat-x;background-size:100% 100%,16px 6px;background-position:0 0,0 58%;-webkit-box-decoration-break:slice;box-decoration-break:slice}
.dirl .n-b .ink{background-image:linear-gradient(to left,transparent calc(var(--r,1) * 100%),var(--k-pg) 0),var(--wave)}
.caret{display:none}
.ctarow{margin-top:calc(28px * var(--dens,1))}
.cta{display:inline-flex;align-items:center;gap:8px;min-block-size:24px;font:500 14.5px/1.3 ${BODY};color:var(--k-tx);text-decoration:none;
  border-bottom:1px solid var(--k-ag);padding-bottom:2px}
.cta .arr{transition:transform .2s ease}
.cta:hover .arr{transform:translateX(3px)}
.peek{display:inline-flex;align-items:center;gap:8px;block-size:34px;padding:0 14px;border:1px solid var(--k-tx);border-radius:var(--rad,6px);
  background:transparent;color:var(--k-tx);font:500 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;touch-action:none;
  -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;white-space:nowrap}
.peek .pdot{inline-size:10px;block-size:10px;border-radius:50%;border:1.5px solid var(--k-tx);flex:none;transition:background-color .12s,border-color .12s}
.peek.on .pdot{background:var(--k-ag);border-color:var(--k-ag)}
.peek:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.cta:focus-visible{outline:2px solid var(--k-ac);outline-offset:4px}
.giant{position:relative;display:inline-block;justify-self:start;margin-top:calc(32px * var(--dens,1));line-height:1}
.flip{display:flex;font:700 var(--gf,96px)/1 ${DISPLAY};letter-spacing:-.03em;color:var(--k-tx);white-space:pre}
.cell{display:block;block-size:1.04em;overflow:clip;flex:none}
.rail{display:flex;flex-direction:column;transform:translateY(calc(var(--f,1) * -50%))}
.ch{display:block;block-size:1.04em;line-height:1.04;color:color-mix(in srgb,var(--k-ag) calc(var(--h,0) * 100%),var(--k-tx))}
.garrow{position:absolute;left:calc(100% + 6px);top:.1em;font:400 18px/1 ${BODY};color:var(--k-ag)}
.uline{position:absolute;left:0;bottom:calc(var(--gf,96px) * -.1);block-size:calc(var(--gf,96px) * .14);overflow:visible;pointer-events:none}
.uline path,.pw-u path{fill:none;stroke:var(--k-ag);stroke-width:4;stroke-linecap:round;vector-effect:non-scaling-stroke}
.uline path{stroke-dasharray:1 1;stroke-dashoffset:calc(1 - var(--u,1))}
.pw-arrow path{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.rulerrow{display:flex;align-items:center;gap:16px;margin-top:22px}
.ruler{display:none}
.meas{position:absolute;left:0;top:0;visibility:hidden;white-space:pre;pointer-events:none;font:700 100px/1 ${DISPLAY};letter-spacing:-.03em}
@media (max-width:719px){.frame{grid-template-columns:1fr}.l-after,.ghost{grid-column:1;grid-row:2}}
.narrow .frame{grid-template-columns:1fr}
.narrow .l-after,.narrow .ghost{grid-column:1;grid-row:2}


@media screen{
.is-live{padding:0}
.is-live .track{position:relative;block-size:calc(var(--vhpx) + var(--travel))}
.is-live .stage{position:sticky;top:0;margin:0;block-size:var(--vhpx);overflow:clip;display:grid;gap:0;align-content:stretch;
  grid-template-columns:var(--lw) 1fr;grid-template-rows:auto auto auto 1fr auto auto;
  padding:calc(11vh * var(--dens,1) * var(--fit,1)) var(--m) calc(7vh * var(--fit,1));background:var(--k-pg)}
.is-live .head{grid-column:1;grid-row:1;max-inline-size:none;will-change:transform}
.is-live.mirror .stage{grid-template-columns:1fr var(--lw)}
.is-live.mirror .head,.is-live.mirror .copy,.is-live.mirror .ctarow,.is-live.mirror .giant,.is-live.mirror .rulerrow{grid-column:2}
.is-live.mirror .giant{justify-self:end}
.is-live .pair{display:contents}
.is-live .copy{grid-column:1;grid-row:2;margin-top:calc(36px * var(--dens,1) * var(--fit,1));align-self:start;will-change:transform}
.is-live .ctarow{grid-column:1;grid-row:3;margin-top:20px}
.is-live .giant{grid-column:1;grid-row:5;margin-top:0;justify-self:start}
.is-live .rulerrow{grid-column:1;grid-row:6;margin-top:22px}
.is-live .ruler{display:flex;gap:10px;flex:1 1 auto;min-inline-size:0;align-self:flex-end;padding-top:16px}
.is-live .seg{position:relative;flex:1 1 0;block-size:2px}
.is-live .seg .sn{position:absolute;left:0;bottom:8px;font:500 10px/1 ${MONO};letter-spacing:.06em;color:var(--k-mu)}
.is-live .seg.cur .sn{color:var(--k-tx)}
.is-live .seg .bar{position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-ln)}
.is-live .seg .fill{position:absolute;left:0;right:0;top:-.5px;block-size:2px;background:var(--k-ag);transform-origin:0 50%;transform:scaleX(0)}
.is-live .seg .dot{position:absolute;left:-3.5px;top:-2.5px;inline-size:7px;block-size:7px;border-radius:50%;background:var(--k-ag);display:none}
.is-live .seg.cur .dot{display:block}
.is-live.dirl .seg .fill{transform-origin:100% 50%}
.is-live.dirl .seg .dot{left:auto;right:-3.5px}
.is-live .peek{flex:none}
.is-live .pics{position:absolute;top:var(--ftop);right:var(--m);inline-size:var(--fw);block-size:var(--fh);will-change:transform}
.is-live.mirror .pics{right:auto;left:var(--m)}
.is-live .backing{display:block;position:absolute;inset:0;background:var(--k-tn);border-radius:var(--rad,6px);will-change:transform}
.is-live .frame{position:absolute;inset:0;display:block;border-radius:var(--rad,6px);overflow:clip;box-shadow:0 0 0 1px var(--k-ln);background:var(--k-tn)}
.is-live .zoom{display:block;position:absolute;inset:0;transform-origin:50% 50%;will-change:transform}
.is-live .lay{position:absolute;inset:0;aspect-ratio:auto;border-radius:0}
.is-live .l-band{display:block;pointer-events:none;overflow:hidden}
.is-live .l-band>img{display:block;inline-size:100%;block-size:100%;object-fit:cover}
.is-live .l-band.photo>img{filter:grayscale(1) contrast(1.25) brightness(1.06)}
.is-live .l-band.drawn{background:var(--k-pg)}
.is-live .l-band>.grid{position:absolute;inset:0;background-image:repeating-linear-gradient(0deg,var(--k-gl) 0 1px,transparent 1px 16px),repeating-linear-gradient(90deg,var(--k-gl) 0 1px,transparent 1px 16px);opacity:.75}
.is-live .l-band>.wash{position:absolute;inset:0;background:color-mix(in srgb,var(--k-ag) 12%,transparent)}
.is-live.lite .l-band>.grid,.is-live.lite .grain{display:none}
.is-live .ghost{display:none}
.is-live .edge{display:block;position:absolute;left:0;top:50%;pointer-events:none;z-index:2}
.is-live .e-front{inline-size:2px;block-size:calc(var(--fh) / ${COS7.toFixed(5)} + 6px);background:var(--k-tx);margin-top:calc((var(--fh) / ${COS7.toFixed(5)} + 6px) / -2)}
.is-live .e-back{inline-size:1px;block-size:calc(var(--fh) / ${COS7.toFixed(5)} + 6px);margin-top:calc((var(--fh) / ${COS7.toFixed(5)} + 6px) / -2);
  background:repeating-linear-gradient(to bottom,var(--k-ag) 0 4px,transparent 4px 8px)}

.is-live .tag{left:4%;bottom:4.5%}
.is-live .t-a{left:auto;right:4%}
.is-live.dirl .t-b{left:auto;right:4%}
.is-live.dirl .t-a{right:auto;left:4%}
.is-live .pill{left:0;top:-36px;transform:none;opacity:0;will-change:transform,opacity}
.is-live .pill .tri{display:block;position:absolute;left:50%;top:100%;margin-left:-6px;inline-size:0;block-size:0;border:6px solid transparent;border-top-color:var(--k-tx);border-bottom:0}
.is-live .pill .parr{display:none}
.is-live .n-a .txt{clip-path:inset(0 calc((1 - var(--r,1)) * 100%) 0 0)}
.is-live.dirl .n-a .txt{clip-path:inset(0 0 0 calc((1 - var(--r,1)) * 100%))}
.is-live .caret{display:block;position:absolute;top:0;bottom:0;left:calc(64px + (100% - 64px) * var(--r,1));inline-size:1.5px;background:var(--k-ag);opacity:var(--cv,0);pointer-events:none}
.is-live.dirl .caret{left:calc(100% - (100% - 64px) * var(--r,1))}

.is-live.narrow .headwrap{padding:calc(48px * var(--dens,1)) var(--m) calc(24px * var(--dens,1))}
.is-live.narrow .heading{font-size:28px}
.is-live.narrow .intro{font-size:15px}
.is-live.narrow .stage{grid-template-columns:auto 1fr;grid-template-rows:var(--fh) auto auto auto auto 1fr;
  padding:calc(var(--ftop)) var(--m) 12px}
.is-live.narrow .pics{position:relative;top:auto;right:auto;grid-column:1 / -1;grid-row:1;justify-self:center}
.is-live.narrow .copy{grid-column:1 / -1;grid-row:2;margin-top:calc(12px * var(--fit,1))}
.is-live.narrow .title{font-size:20px}
.is-live.narrow .note{font-size:14.5px}
.is-live.narrow .giant{grid-column:1 / -1;grid-row:3;margin-top:calc(14px * var(--fit,1))}
.is-live.narrow .rulerrow{display:contents}
.is-live.narrow .ruler{grid-column:1 / -1;grid-row:4;margin-top:calc(10px * var(--fit,1))}
.is-live.narrow .peek{grid-column:1;grid-row:5;margin-top:12px;justify-self:start}
.is-live.narrow .ctarow{grid-column:2;grid-row:5;margin:12px 0 0 14px;align-self:center}
.is-live.narrow .frame .l-before,.is-live.narrow .frame .l-after{grid-column:auto;grid-row:auto}
.is-live.narrow .e-front,.is-live.narrow .e-back{left:50%;top:0;margin:0;block-size:2px;inline-size:calc(var(--fw) / ${COS4.toFixed(5)} + 6px);margin-left:calc((var(--fw) / ${COS4.toFixed(5)} + 6px) / -2)}
.is-live.narrow .e-back{block-size:1px;background:repeating-linear-gradient(to right,var(--k-ag) 0 4px,transparent 4px 8px)}
.is-live.narrow .t-a{right:auto;left:4%;bottom:auto;top:4.5%}
.is-live.narrow .t-b{right:auto;left:4%}
.is-live.narrow .pill{top:0}
.is-live.narrow .pill .tri{display:none}
}
@media print{
  .chapter *{transform:none!important;clip-path:none!important;opacity:1!important;visibility:visible!important}
  .txt{color:var(--k-mu)!important}.n-a .txt{color:var(--k-tx)!important}
}
`;
  var played = /* @__PURE__ */ new WeakSet();
  var filled = (v) => typeof v === "string" && v.trim() !== "";
  var hasMedia = (entry) => Boolean(entry && (typeof entry.src === "string" && entry.src.trim() || typeof Blob === "function" && entry.file instanceof Blob));
  var fill = (template, map) => String(template).replace(/\{(\w+)\}/g, (all, key) => key in map ? map[key] : all);
  var SVG_NS = "http://www.w3.org/2000/svg";
  function setup(ctx) {
    const { host, root, config, scope, make, mark } = ctx;
    const motion = config.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const dirLeft = motion.direction === "left";
    const mirror = Boolean(motion.mirror);
    const dens = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 40);
    const scene = ["home", "garden", "surface"].includes(motion.scene) ? motion.scene : "home";
    const agePhoto = motion.agePhoto !== false;
    const lang = document.documentElement.lang || void 0;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const text = (tag, cls, path) => ctx.text(tag, cls, path);
    const hostW = () => host.getBoundingClientRect().width || root.getBoundingClientRect().width || innerWidth;
    const narrow = hostW() < 720;
    const plan0 = colourPlan(config.style || {}, palette);
    const before = String(config.beforeLabel ?? "");
    const after = String(config.afterLabel ?? "");
    const chapter = make("section", "chapter");
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("mirror", mirror && !narrow);
    chapter.classList.toggle("dirl", dirLeft);
    chapter.classList.toggle("lite", lite);
    const vars = {
      "--k-pg": plan0.pg,
      "--k-tx": plan0.tx,
      "--k-mu": plan0.mu,
      "--k-ln": plan0.ln,
      "--k-ac": plan0.ac,
      "--k-ag": plan0.ag,
      "--k-tn": plan0.tn,
      "--k-pf": plan0.pf,
      "--k-gl": plan0.gl,
      "--dens": dens,
      "--rad": `${radius}px`,
      "--wave": `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="6" viewBox="0 0 16 6"><path d="M0 3.4C4 1.6 4 1.6 8 3S12 4.4 16 2.6" fill="none" stroke="${plan0.ag}" stroke-width="1.5"/></svg>`)}")`
    };
    for (const [k, v] of Object.entries(vars)) chapter.style.setProperty(k, String(v));
    root.append(chapter);
    const live = hidden(make("div", "sr"));
    live.removeAttribute("aria-hidden");
    live.setAttribute("aria-live", "polite");
    chapter.append(live);
    const stash = (path) => {
      const box = hidden(make("span", "stash"));
      box.append(text("span", "", path));
      return box;
    };
    for (const path of ["a11y.labelsLine", "a11y.pairOf", "a11y.peekHint"]) {
      const [a, b] = path.split(".");
      if (filled(config[a]?.[b])) chapter.append(stash(path));
    }
    const head = make("div", "head");
    head.dataset.actBlock = "head";
    if (filled(config.eyebrow)) head.append(text("p", "eyebrow", "eyebrow"));
    const h2 = text("h2", "heading", "heading");
    h2.id = "h";
    head.append(h2);
    chapter.setAttribute("aria-labelledby", "h");
    if (filled(config.intro)) head.append(text("p", "intro", "intro"));
    const labelsTemplate = filled(config.a11y?.labelsLine) ? config.a11y.labelsLine : "{before} {after}";
    const labelsLine = make("p", "sr", fill(labelsTemplate, { before, after }).trim());
    let peekBtn = null;
    if (filled(config.peekLabel)) {
      peekBtn = make("button", "peek");
      peekBtn.type = "button";
      peekBtn.append(hidden(make("i", "pdot")), text("span", "plab", "peekLabel"));
      if (filled(config.a11y?.peekHint)) {
        const hint = make("span", "sr", String(config.a11y.peekHint).trim());
        hint.id = "hint";
        chapter.append(hint);
        peekBtn.setAttribute("aria-describedby", "hint");
      }
    }
    let ctaRow = null;
    const href = ctx.href ? ctx.href("cta.link") : "";
    if (filled(config.cta?.text) && href) {
      ctaRow = make("div", "ctarow");
      const a = make("a", "cta");
      a.href = href;
      a.append(text("span", "", "cta.text"), hidden(make("span", "arr", "→")));
      ctaRow.append(a);
    }
    const pairsCfg = (Array.isArray(config.pairs) ? config.pairs : []).slice(0, MAX_PAIRS);
    const list = pairsCfg.map((p, k) => ({ p: p || {}, k })).filter(({ p, k }) => k === 0 || filled(p.title));
    const n = list.length;
    const numFmt = (() => {
      try {
        return new Intl.NumberFormat(lang, { minimumIntegerDigits: 2, useGrouping: false });
      } catch {
        return new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2 });
      }
    })();
    const artColours = { a1: plan0.a1, a2: plan0.a2, a3: plan0.a3, a4: plan0.a4, a5: plan0.a5, a6: plan0.a6, ink: plan0.ai, paper: plan0.ap, accent: plan0.ag };
    const items = list.map(({ p, k }, idx) => {
      const art = document.createElement("article");
      art.className = "pair";
      art.dataset.k = String(k);
      const photo = hasMedia(p.before?.media) && hasMedia(p.after?.media);
      const pics = make("div", "pics");
      const backing = hidden(make("div", "backing"));
      const frame2 = make("div", "frame");
      const zoom = make("div", "zoom");
      const bSlot = ctx.slot(`pairs.${k}.before.media`, { className: "lay l-before" });
      const aSlot = ctx.slot(`pairs.${k}.after.media`, { className: "lay l-after" });
      const bImg = bSlot.querySelector("img,video"), aImg = aSlot.querySelector("img,video");
      let beforeSrc, afterSrc, outlineSrc;
      if (photo) {
        beforeSrc = bImg?.currentSrc || bImg?.src || "";
        afterSrc = aImg?.currentSrc || aImg?.src || "";
        if (agePhoto) bSlot.classList.add("aged");
      } else {
        bSlot.classList.add("drawn");
        aSlot.classList.add("drawn");
        beforeSrc = artUrl(drawArt(scene, idx, "before", false, artColours));
        afterSrc = artUrl(drawArt(scene, idx, "after", false, artColours));
        outlineSrc = artUrl(drawArt(scene, idx, "after", true, artColours));
        for (const [box, src] of [[bSlot, beforeSrc], [aSlot, afterSrc]]) {
          const img = make("img", "art");
          img.alt = "";
          img.decoding = "async";
          img.draggable = false;
          img.src = src;
          hidden(img);
          box.querySelector("img,video")?.after(img);
        }
      }
      bSlot.append(hidden(make("div", "grain")), hidden(make("div", "vig")));
      const tb = text("span", "tag t-b", "beforeLabel");
      bSlot.append(tb);
      const ta = text("span", "tag t-a", "afterLabel");
      aSlot.append(ta);
      const band = hidden(make("div", `lay l-band ${photo ? "photo" : "drawn"}`));
      const bandImg = make("img");
      bandImg.alt = "";
      bandImg.decoding = "async";
      bandImg.draggable = false;
      bandImg.src = photo ? afterSrc : outlineSrc;
      if (photo && aImg) {
        bandImg.style.objectFit = aImg.style.objectFit;
        bandImg.style.objectPosition = aImg.style.objectPosition;
      }
      band.append(bandImg, make("div", "grid"), make("div", "wash"));
      const ghost = hidden(make("div", `ghost${photo && agePhoto ? " aged" : ""}`));
      const ghostImg = make("img");
      ghostImg.alt = "";
      ghostImg.src = beforeSrc;
      if (photo && bImg) {
        ghostImg.style.objectFit = bImg.style.objectFit;
        ghostImg.style.objectPosition = bImg.style.objectPosition;
      }
      ghost.append(ghostImg, make("div", "grain"), make("div", "vig"));
      zoom.append(bSlot, band, aSlot, ghost);
      const front = hidden(make("i", "edge e-front")), back = hidden(make("i", "edge e-back"));
      frame2.append(zoom, back, front);
      pics.append(backing, frame2);
      let pill = null;
      if (filled(config.seamLabel)) {
        pill = make("div", "pill");
        pill.append(text("span", "pt", "seamLabel"), hidden(make("span", "parr", "→")), hidden(make("i", "tri")));
        pics.append(pill);
      }
      const copy2 = make("div", "copy");
      const title = text("h3", "title", `pairs.${k}.title`);
      const numrow = make("div", "numrow");
      numrow.append(hidden(make("span", "num", numFmt.format(idx + 1))));
      if (filled(p.place)) numrow.append(text("span", "place", `pairs.${k}.place`));
      copy2.append(title, numrow);
      const notes = make("div", "notes");
      let nb = null, na = null;
      if (filled(p.beforeNote)) {
        nb = make("div", "note n-b");
        const txt = make("span", "txt");
        txt.append(make("span", "ink", String(p.beforeNote)));
        mark(txt, `pairs.${k}.beforeNote`);
        nb.append(text("span", "lab", "beforeLabel"), txt);
        notes.append(nb);
      }
      if (filled(p.afterNote)) {
        na = make("div", "note n-a");
        const txt = text("span", "txt", `pairs.${k}.afterNote`);
        na.append(text("span", "lab", "afterLabel"), txt, hidden(make("i", "caret")));
        notes.append(na);
      }
      if (nb || na) copy2.append(notes);
      art.append(pics, copy2);
      return { k, idx, art, pics, backing, frame: frame2, zoom, bSlot, aSlot, band, front, back, pill, copy: copy2, photo, last: {} };
    });
    const bChars = Array.from(before), aChars = Array.from(after);
    const N = Math.max(bChars.length, aChars.length, 1);
    const giant = hidden(make("div", "giant"));
    const flip = make("div", "flip");
    const cells = [];
    for (let i = 0; i < N; i++) {
      const cell = make("span", "cell");
      const rail = make("span", "rail");
      const cb = make("span", "ch b", bChars[i] ?? " "), ca = make("span", "ch a", aChars[i] ?? " ");
      cb.dataset.fieldCopy = "beforeLabel";
      ca.dataset.fieldCopy = "afterLabel";
      rail.append(cb, ca);
      cell.append(rail);
      flip.append(cell);
      cells.push({ cell, rail, last: {} });
    }
    const uline = document.createElementNS(SVG_NS, "svg");
    uline.setAttribute("class", "uline");
    uline.setAttribute("viewBox", "0 0 400 20");
    uline.setAttribute("preserveAspectRatio", "none");
    const upath = document.createElementNS(SVG_NS, "path");
    upath.setAttribute("d", "M4 12C60 4 110 18 170 10S280 3 396 11");
    upath.setAttribute("pathLength", "1");
    uline.append(upath);
    const meas = make("span", "meas");
    giant.append(flip, hidden(make("span", "garrow", "→")), uline, meas);
    const ruler = hidden(make("div", "ruler"));
    const segs = items.map((it) => {
      const s = make("div", "seg");
      const sn = make("span", "sn", numFmt.format(it.idx + 1));
      const fillEl = make("i", "fill"), dot = make("i", "dot");
      s.append(sn, make("i", "bar"), fillEl, dot);
      ruler.append(s);
      return { s, fill: fillEl, dot, last: {} };
    });
    const rulerRow = make("div", "rulerrow");
    rulerRow.append(ruler);
    if (peekBtn) rulerRow.append(peekBtn);
    const track = make("div", "track");
    const stage = make("div", "stage");
    stage.dataset.actBlock = "stage";
    track.append(stage);
    if (still) {
      const pw = hidden(make("div", "pairword"));
      const sb = make("span", "pw-b", before);
      sb.dataset.fieldCopy = "beforeLabel";
      const sa = make("span", "pw-a", after);
      sa.dataset.fieldCopy = "afterLabel";
      const arrow = document.createElementNS(SVG_NS, "svg");
      arrow.setAttribute("class", "pw-arrow");
      arrow.setAttribute("viewBox", "0 0 40 24");
      arrow.innerHTML = '<path d="M3 12h32M25 3l10 9-10 9"/>';
      const u = document.createElementNS(SVG_NS, "svg");
      u.setAttribute("class", "pw-u");
      u.setAttribute("viewBox", "0 0 400 20");
      u.setAttribute("preserveAspectRatio", "none");
      u.innerHTML = '<path d="M4 12C60 4 110 18 170 10S280 3 396 11"/>';
      sa.append(u);
      if (dirLeft) pw.append(sa, arrow, sb);
      else pw.append(sb, arrow, sa);
      chapter.append(head, labelsLine, pw);
      if (peekBtn) {
        const row = make("div", "peekrow");
        row.append(peekBtn);
        chapter.append(row);
      }
      for (const it of items) stage.append(it.art);
      chapter.append(track);
      if (ctaRow) chapter.append(ctaRow);
    } else {
      if (narrow) {
        const hw = make("div", "headwrap");
        hw.append(head);
        chapter.append(hw);
      } else stage.append(head);
      for (const it of items) stage.append(it.art);
      if (ctaRow) stage.append(ctaRow);
      stage.append(labelsLine, giant, rulerRow);
      chapter.append(track);
    }
    let peekT = 0, peekA = 0;
    const press = (on) => {
      if (!peekBtn) return;
      const next = on ? 1 : 0;
      if (next === peekT) return;
      peekT = next;
      peekBtn.classList.toggle("on", on);
      chapter.classList.toggle("peeking", on);
      if (isLive) kick();
    };
    if (peekBtn) {
      scope.listen(peekBtn, "pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.preventDefault();
        try {
          peekBtn.setPointerCapture(e.pointerId);
        } catch {
        }
        peekBtn.focus({ preventScroll: true });
        press(true);
      });
      for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) scope.listen(peekBtn, type, () => press(false));
      scope.listen(peekBtn, "keydown", (e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          press(true);
        } else if (e.key === " " || e.key === "Enter") e.preventDefault();
      });
      scope.listen(peekBtn, "keyup", (e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          press(false);
        }
      });
      scope.listen(peekBtn, "blur", () => press(false));
      scope.listen(peekBtn, "contextmenu", (e) => e.preventDefault());
      scope.listen(peekBtn, "click", (e) => e.preventDefault());
    }
    const L = plan(Math.max(1, n));
    let isLive = false;
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (still || !n) {
      const pos = (el) => Math.max(0, Math.min(maxScroll(), Math.round(docTop(el) - 0.12 * window.innerHeight)));
      const locate2 = (id) => {
        const key = String(id);
        if (key === "head") return pos(head);
        if (key === "stage" || key === "done") return pos(stage);
        const m = /^pair-(\d+)$/.exec(key);
        if (m) {
          const it = items[Number(m[1]) - 1];
          return it ? pos(it.art) : null;
        }
        return null;
      };
      const reveal2 = (path) => {
        const key = String(path || "");
        const m = /^pairs\.(\d+)\./.exec(key);
        const it = m ? items.find((x) => x.k === Number(m[1])) : null;
        const el = it ? it.art : /^(eyebrow|heading|intro)$/.test(key) ? head : stage;
        window.scrollTo({ top: pos(el), behavior: "instant" });
      };
      return { locate: locate2, reveal: reveal2, refresh() {
      } };
    }
    let vh = innerHeight, start = 0, travel = 0, maxS = 0, FW = 0, FH = 0, ftop = 0, startY = 0, pillW = [], segW = 0, cellW = [], cellB = [], cellA = [];
    const setVar = (name, value) => chapter.style.setProperty(name, value);
    function letterWidths() {
      const w = /* @__PURE__ */ new Map();
      for (const ch of /* @__PURE__ */ new Set([...bChars, ...aChars, " "])) {
        meas.textContent = ch === " " ? " " : ch;
        w.set(ch, meas.getBoundingClientRect().width);
      }
      meas.textContent = "";
      return w;
    }
    function measure() {
      vh = window.innerHeight;
      const Wc = chapter.clientWidth || hostW();
      const m = narrow ? Wc >= 360 ? 20 : 16 : clamp(Wc * 0.05, 20, 80);
      const W = Wc - 2 * m;
      setVar("--m", `${m}px`);
      setVar("--vhpx", `${vh}px`);
      travel = L.T * vh;
      setVar("--travel", `${travel}px`);
      chapter.classList.add("is-live");
      const widths = letterWidths();
      const wB = Array.from({ length: N }, (_, i) => widths.get(bChars[i] ?? " ") || 0), wA = Array.from({ length: N }, (_, i) => widths.get(aChars[i] ?? " ") || 0);
      const per = wB.map((w, i) => Math.max(w, wA[i]));
      const sum100 = per.reduce((a, b) => a + b, 0) || 1;
      let ok = false;
      for (let level = 0; level <= 6 && !ok; level++) {
        const fit = 1 - 0.08 * level;
        setVar("--fit", String(fit));
        let gf;
        if (!narrow) {
          FW = Math.min(0.58 * W, 0.84 * vh) * fit;
          FH = FW / 1.2;
          ftop = 0.47 * vh - FH / 2;
          const lw = 0.36 * W;
          const room = Math.min(0.42 * W, W - FW - 40);
          gf = clamp(room / (sum100 / 100), 72 * fit, 140 * fit);
          setVar("--lw", `${lw}px`);
        } else {
          FW = (Wc - 40) * Math.min(1, fit + 0.04);
          FH = FW / 1.2;
          if (FH > 0.46 * vh * fit) {
            FH = 0.46 * vh * fit;
            FW = FH * 1.2;
          }
          ftop = Math.max(12, 0.03 * vh);
          gf = Math.min((Wc - 40) / (sum100 / 100), 0.23 * Wc) * (level ? fit : 1);
          gf = Math.max(gf, 36);
        }
        setVar("--fw", `${FW}px`);
        setVar("--fh", `${FH}px`);
        setVar("--ftop", `${ftop}px`);
        setVar("--gf", `${gf}px`);
        cellW = per.map((w) => w * gf / 100);
        cellB = wB.map((w) => w * gf / 100);
        cellA = wA.map((w) => w * gf / 100);
        cells.forEach((c, i) => {
          c.cell.style.width = `${cellW[i].toFixed(2)}px`;
        });
        const aw = cellA.reduce((a, b) => a + b, 0);
        uline.style.width = `${aw.toFixed(1)}px`;
        const sb = stage.getBoundingClientRect();
        const rr = rulerRow.getBoundingClientRect();
        const peekBox = peekBtn ? peekBtn.getBoundingClientRect() : rr;
        const bottom = Math.max(rr.bottom, peekBox.bottom, ctaRow && narrow ? ctaRow.getBoundingClientRect().bottom : 0) - sb.top;
        if (!narrow) {
          const gb = giant.getBoundingClientRect();
          const upper = Math.max(...items.map((it) => it.copy.getBoundingClientRect().bottom), ctaRow ? ctaRow.getBoundingClientRect().bottom : 0, head.getBoundingClientRect().bottom);
          ok = upper + 24 <= gb.top + 0.5 && bottom <= vh - 4 && ftop >= 44 && ftop + FH + 30 <= vh;
        } else ok = bottom <= vh - 4;
      }
      if (!ok) {
        chapter.classList.remove("is-live");
        cells.forEach((c, i) => {
          c.cell.style.width = `${cellA[i].toFixed(2)}px`;
        });
        return false;
      }
      startY = vh - ftop + 14;
      pillW = items.map((it) => it.pill ? it.pill.getBoundingClientRect().width : 0);
      segW = segs[0] ? segs[0].s.getBoundingClientRect().width : 0;
      start = docTop(track);
      maxS = maxScroll();
      for (const it of items) it.last = {};
      for (const c of cells) c.last = {};
      for (const s of segs) s.last = {};
      lastHead = "";
      return true;
    }
    const put = (cache, el, key, value, write) => {
      if (cache[key] !== value) {
        cache[key] = value;
        write(el, value);
      }
    };
    const st = (prop) => (el, v) => {
      el.style[prop] = v;
    };
    const cv = (name) => (el, v) => {
      el.style.setProperty(name, v);
    };
    let lastHead = "", announced = -1;
    const sOf = (q) => S0 + (S1 - S0) * seg(q, 0.06, 0.94);
    function progress() {
      const y = window.scrollY;
      const reach = maxS - start;
      if (reach <= 0) return y >= maxS - 1 ? 1 : 0;
      return clamp((y - start) / Math.min(travel, reach));
    }
    function paint(p) {
      const x = p * L.T;
      const phases = items.map((_, k) => {
        const a = startOf(L, k);
        return { q: seg(x, a, a + L.sweep), t: k < n - 1 ? seg(x, a + L.sweep, a + L.sweep + L.change) : 0 };
      });
      let cur = 0;
      for (let k = 1; k < n; k++) if (phases[k - 1].t >= 0.5) cur = k;
      const pk = inOutQuad(peekA);
      let flipMode = "done", flipK = n - 1, flipT = 0;
      for (let k = 0; k < n; k++) {
        const a = startOf(L, k);
        if (x <= a + L.sweep) {
          flipMode = "sweep";
          flipK = k;
          break;
        }
        if (k < n - 1 && x < a + L.sweep + L.change) {
          flipMode = "change";
          flipK = k;
          flipT = phases[k].t;
          break;
        }
      }
      const intro = seg(x, 0, L.pre);
      items.forEach((it, k) => {
        const { q, t } = phases[k];
        const tIn = k > 0 ? phases[k - 1].t : 1;
        let s = sOf(q);
        if (k === cur && pk > 0) s += (S0 - s) * pk;
        const c = it.last;
        let ty = 0, rot = 0, sc = 1, op = 1, vis = "visible", lag = 0;
        if (k === 0 && intro < 1) {
          const e = outCubic(intro);
          sc = 0.96 + 0.04 * e;
          ty = 12 * (1 - e);
        }
        if (k > 0 && tIn < 1) {
          if (tIn <= 0) vis = "hidden";
          const e = outCubic(seg(tIn, 0, 0.9)), eb = outCubic(seg(tIn, 0.08, 0.98));
          ty = (1 - e) * startY;
          rot = narrow ? 0 : 3 * (1 - e);
          lag = (e - eb) * startY;
        }
        if (t > 0) {
          ty = -(narrow ? 0.05 : 0.07) * vh * t;
          rot = narrow ? 0 : -2.5 * t;
          sc = 1 - (narrow ? 0.08 : 0.1) * t;
          op = 1 - seg(t, 0.55, 1);
          if (t >= 1) vis = "hidden";
        }
        put(c, it.pics, "vis", vis, st("visibility"));
        if (vis === "visible") {
          put(c, it.pics, "tf", `translate3d(0,${r2(ty)}px,0) rotate(${r2(rot)}deg) scale(${r4(sc)})`, st("transform"));
          put(c, it.pics, "op", String(r4(op)), st("opacity"));
          put(c, it.backing, "bk", `translate3d(${r2(18 + 6 * p)}px,${r2(18 + 8 * p + lag)}px,0)`, st("transform"));
          put(c, it.zoom, "zm", lite ? "none" : `scale(${r4(1.06 - 0.06 * q)})`, st("transform"));
          let afterClip, bandClip, fT, bT;
          if (!narrow) {
            const X = s * FW, sk = TAN7 * FH, bw = BAND * FW;
            const xt = X + sk / 2, xb = X - sk / 2, at = xt - bw, ab = xb - bw;
            if (!dirLeft) {
              afterClip = `polygon(0px 0px,${r2(at)}px 0px,${r2(ab)}px 100%,0px 100%)`;
              bandClip = `polygon(${r2(at)}px 0px,${r2(xt)}px 0px,${r2(xb)}px 100%,${r2(ab)}px 100%)`;
              fT = `translate3d(${r2(X - 1)}px,0,0) rotate(7deg)`;
              bT = `translate3d(${r2(X - bw - 0.5)}px,0,0) rotate(7deg)`;
            } else {
              afterClip = `polygon(${r2(FW - at)}px 0px,100% 0px,100% 100%,${r2(FW - ab)}px 100%)`;
              bandClip = `polygon(${r2(FW - xt)}px 0px,${r2(FW - at)}px 0px,${r2(FW - ab)}px 100%,${r2(FW - xb)}px 100%)`;
              fT = `translate3d(${r2(FW - X - 1)}px,0,0) rotate(-7deg)`;
              bT = `translate3d(${r2(FW - X + bw - 0.5)}px,0,0) rotate(-7deg)`;
            }
            if (it.pill) {
              const a = seg(q, 0.04, 0.1) * (1 - seg(q, 0.9, 0.96)) * (1 - pk);
              const px = (dirLeft ? FW - xt : xt) - pillW[k] / 2;
              put(c, it.pill, "pt", `translate3d(${r2(px)}px,${r2(-6 * (1 - seg(q, 0.04, 0.1)))}px,0)`, st("transform"));
              put(c, it.pill, "po", String(r4(a)), st("opacity"));
            }
          } else {
            const Y = s * FH, sk = TAN4 * FW, bh = BAND_N * FH;
            const yl = Y - sk / 2, yr = Y + sk / 2;
            afterClip = `polygon(0px 0px,100% 0px,100% ${r2(yr - bh)}px,0px ${r2(yl - bh)}px)`;
            bandClip = `polygon(0px ${r2(yl - bh)}px,100% ${r2(yr - bh)}px,100% ${r2(yr)}px,0px ${r2(yl)}px)`;
            fT = `translate3d(0,${r2(Y - 1)}px,0) rotate(4deg)`;
            bT = `translate3d(0,${r2(Y - bh - 0.5)}px,0) rotate(4deg)`;
            if (it.pill) {
              const a = seg(q, 0.04, 0.1) * (1 - seg(q, 0.9, 0.96)) * (1 - pk);
              put(c, it.pill, "pt", `translate3d(8px,${r2(clamp(yl - 12, 8, FH - 32))}px,0)`, st("transform"));
              put(c, it.pill, "po", String(r4(a)), st("opacity"));
            }
          }
          put(c, it.aSlot, "ac", afterClip, st("clipPath"));
          put(c, it.band, "bc", bandClip, st("clipPath"));
          put(c, it.front, "ft", fT, st("transform"));
          put(c, it.back, "bt", bT, st("transform"));
        }
        let cty = 0, clip = "none";
        if (k < cur) clip = "inset(100% 0px 0px 0px)";
        else if (k > cur) clip = "inset(0px 0px 100% 0px)";
        if (k < n - 1 && t > 0 && t < 1) {
          const e1 = seg(t, 0.2, 0.6);
          cty = -28 * e1;
          clip = e1 >= 1 ? "inset(100% 0px 0px 0px)" : `inset(${r2(e1 * 100)}% 0px 0px 0px)`;
        }
        if (k > 0 && tIn > 0 && tIn < 1) {
          const e2 = seg(tIn, 0.4, 0.8);
          cty = 28 * (1 - e2);
          clip = e2 <= 0 ? "inset(0px 0px 100% 0px)" : `inset(0px 0px ${r2((1 - e2) * 100)}% 0px)`;
        }
        put(c, it.copy, "cc", clip, st("clipPath"));
        put(c, it.copy, "ct", cty ? `translate3d(0,${r2(cty)}px,0)` : "none", st("transform"));
        const rr = seg(s, 0.15, 0.85);
        put(c, it.copy, "r", String(r4(rr)), cv("--r"));
        put(c, it.copy, "mm", String(r4(seg(rr, 0.3, 1))), cv("--mm"));
        put(c, it.copy, "cv", rr > 0 && rr < 1 ? "1" : "0", cv("--cv"));
        const sg = segs[k];
        if (sg) {
          put(sg.last, sg.fill, "f", `scaleX(${r4(q)})`, st("transform"));
          put(sg.last, sg.s, "cur", k === cur ? "cur" : "", (el, v) => el.classList.toggle("cur", Boolean(v)));
          if (k === cur) put(sg.last, sg.dot, "d", `translate3d(${r2((dirLeft ? -1 : 1) * q * segW)}px,0,0)`, st("transform"));
        }
      });
      let sFlip = 0;
      if (flipMode === "sweep") {
        sFlip = sOf(phases[flipK].q);
        if (flipK === cur && pk > 0) sFlip += (S0 - sFlip) * pk;
      }
      cells.forEach((cl, i) => {
        let f, h = 0;
        if (flipMode === "change") {
          const j = dirLeft ? i : N - 1 - i;
          const l = seg(flipT, 0.1 + 0.6 * j / N, 0.1 + 0.6 * j / N + 0.3);
          f = (1 - inOutCubic(l)) * (1 - pk);
        } else {
          const j = dirLeft ? N - 1 - i : i;
          const s = flipMode === "done" ? pk > 0 ? S1 + (S0 - S1) * pk : S1 : sFlip;
          const a = 0.08 + 0.7 * j / N;
          const l = seg(s, a, a + 0.22);
          f = inOutCubic(l);
          if (l > 0 && l < 1) h = clamp((0.5 - Math.abs(l - 0.5)) / 0.15);
        }
        put(cl.last, cl.cell, "f", String(r4(f)), cv("--f"));
        put(cl.last, cl.cell, "w", `${(cellB[i] + (cellA[i] - cellB[i]) * f).toFixed(1)}px`, st("width"));
        put(cl.last, cl.cell, "h", String(r4(h)), cv("--h"));
      });
      const u = seg(phases[n - 1].q, 0.82, 1);
      if (cells.length) put(cells[0].last, uline, "u", String(r4(u)), cv("--u"));
      if (!narrow) {
        const v = `translate3d(0,${r2(-28 * p)}px,0)`;
        if (v !== lastHead) {
          lastHead = v;
          head.style.transform = v;
        }
      }
      if (announced === -1) announced = cur;
      else if (cur !== announced) {
        announced = cur;
        if (filled(config.a11y?.pairOf)) live.textContent = fill(config.a11y.pairOf, { n: String(cur + 1), total: String(n) });
      }
    }
    let target = 0, shown = 0, stopLoop = null, lastFrame = 0, paintedY = -1, lastEventAt = 0;
    const frame = (_, dt) => {
      lastFrame = performance.now();
      shown = approach(shown, target, dt, HALF);
      if (Math.abs(shown - target) < 5e-4) shown = target;
      if (peekA !== peekT) peekA = peekT ? Math.min(1, peekA + dt / 220) : Math.max(0, peekA - dt / 260);
      paint(shown);
      if (shown === target && peekA === peekT) {
        stopLoop?.();
        stopLoop = null;
      }
    };
    function kick() {
      if (!isLive) return;
      if (!stopLoop) {
        lastFrame = performance.now();
        stopLoop = scope.loop(frame);
      }
    }
    function schedule() {
      if (!isLive) return;
      paintedY = window.scrollY;
      target = progress();
      if (Math.abs(target - shown) * L.T > JUMP) {
        shown = target;
        paint(shown);
      }
      if (shown !== target || peekA !== peekT) kick();
    }
    function lockAt(y) {
      paintedY = y;
      target = shown = clamp((y - start) / Math.max(1, Math.min(travel, maxS - start)));
      if (maxS - start <= 0) target = shown = y >= maxS - 1 ? 1 : 0;
      paint(shown);
    }
    function relayout() {
      const y = window.scrollY;
      isLive = measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (isLive) {
        target = shown = progress();
        paintedY = window.scrollY;
        paint(shown);
      }
    }
    isLive = measure();
    if (isLive) {
      target = shown = progress();
      paintedY = window.scrollY;
      paint(shown);
      played.add(host.parentNode);
    }
    scope.listen(window, "scroll", () => {
      lastEventAt = performance.now();
      schedule();
    }, { passive: true });
    let ticks = 0;
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (isLive) {
        if (y !== paintedY && now - lastEventAt > 120) schedule();
        else if (stopLoop && now - lastFrame > STALL) {
          shown = target;
          peekA = peekT;
          paint(shown);
          stopLoop?.();
          stopLoop = null;
        }
        if (++ticks % 4 === 0 && (Math.abs(docTop(track) - start) > 1 || Math.abs(maxScroll() - maxS) > 1)) relayout();
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    scope.listen(window, "resize", () => {
      if (hostW() < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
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
    const yOfX = (x) => start + x / L.T * Math.max(1, Math.min(travel, maxS - start));
    function posFor(key) {
      if (!isLive) return null;
      if (key === "head") return narrow ? docTop(head) - 0.1 * vh : start - 0.3 * vh;
      if (key === "stage") return start;
      if (key === "done") return yOfX(xDone(L));
      const m = /^pair-(\d+)$/.exec(key);
      if (m) {
        const k = Number(m[1]) - 1;
        return k >= 0 && k < n ? yOfX(xPair(L, k)) : null;
      }
      return null;
    }
    function settle(y) {
      press(false);
      peekA = 0;
      stopLoop?.();
      stopLoop = null;
      lockAt(y);
      lastEventAt = performance.now();
    }
    function locate(id) {
      const key = String(id);
      if (!isLive) {
        if (key === "head") return clampY(docTop(head) - 0.12 * vh);
        const m = /^pair-(\d+)$/.exec(key);
        if (m) {
          const it = items[Number(m[1]) - 1];
          return it ? clampY(docTop(it.art) - 0.12 * vh) : null;
        }
        return key === "stage" || key === "done" ? clampY(docTop(stage) - 0.12 * vh) : null;
      }
      const raw = posFor(key);
      if (raw === null) return null;
      const y = clampY(raw);
      settle(y);
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      const m = /^pairs\.(\d+)\.(.+)$/.exec(key);
      const idx = m ? items.findIndex((it) => it.k === Number(m[1])) : -1;
      let y;
      if (!isLive) {
        const el = idx >= 0 ? items[idx].art : /^(eyebrow|heading|intro)$/.test(key) ? head : stage;
        y = clampY(docTop(el) - 0.12 * vh);
        window.scrollTo({ top: y, behavior: "instant" });
        return;
      }
      if (idx >= 0 && m[2] === "before.media") y = yOfX(startOf(L, idx));
      else if (idx >= 0) y = yOfX(xPair(L, idx));
      else if (/^(beforeLabel|afterLabel)$/.test(key)) y = yOfX(xPair(L, 0));
      else if (key === "seamLabel") y = yOfX(startOf(L, 0) + (0.06 + 0.88 * ((0.5 - S0) / (S1 - S0))) * L.sweep);
      else if (/^(eyebrow|heading|intro)$/.test(key)) y = posFor("head");
      else y = yOfX(xDone(L));
      y = clampY(y);
      window.scrollTo({ top: y, behavior: "instant" });
      settle(y);
    };
    return { locate, reveal, refresh() {
      relayout();
    } };
  }

  // components/sweep-seam-then-now-pairs/src/index.js
  var defaults = {
    "eyebrow": "Before & after",
    "heading": "Same rooms, better days",
    "intro": "Scroll slowly. Each project starts the way we found it and ends the way we left it.",
    "beforeLabel": "Before",
    "afterLabel": "After",
    "seamLabel": "Work in progress",
    "peekLabel": "Hold to see before",
    "cta": {
      "text": "See more projects",
      "link": "#"
    },
    "a11y": {
      "labelsLine": "{before} to {after}",
      "pairOf": "Project {n} of {total}",
      "peekHint": "Shows the before picture while pressed"
    },
    "pairs": [
      {
        "title": "Front room, repainted and relit",
        "place": "Sample project · Living room",
        "beforeNote": "Scuffed walls, one ceiling bulb and a window nobody opened.",
        "afterNote": "Warm white walls, two lamps and a window seat that gets used.",
        "before": {
          "media": {
            "type": "image",
            "src": "",
            "alt": "",
            "fitMode": "cover",
            "focalX": 50,
            "focalY": 50
          }
        },
        "after": {
          "media": {
            "type": "image",
            "src": "",
            "alt": "",
            "fitMode": "cover",
            "focalX": 50,
            "focalY": 50
          }
        }
      },
      {
        "title": "Front door and porch",
        "place": "Sample project · Entrance",
        "beforeNote": "Peeling paint, a loose step and a light that flickered.",
        "afterNote": "A deep green door, a solid step and a warm lamp by the frame.",
        "before": {
          "media": {
            "type": "image",
            "src": "",
            "alt": "",
            "fitMode": "cover",
            "focalX": 50,
            "focalY": 50
          }
        },
        "after": {
          "media": {
            "type": "image",
            "src": "",
            "alt": "",
            "fitMode": "cover",
            "focalX": 50,
            "focalY": 50
          }
        }
      }
    ],
    "style": {
      "paper": "#ece5d8",
      "ink": "#1d1b18",
      "muted": "#5c554b",
      "line": "#c6bcac",
      "accent": "#a9431f",
      "tint": "#ddd2c0",
      "art1": "#b9ae9c",
      "art2": "#9c8f7b",
      "art3": "#e8c9a2",
      "art4": "#bcd3d0",
      "art5": "#6e8b5e",
      "art6": "#2f4a3f",
      "base": "#f6f3ee",
      "text": "#1d1f24",
      "subtle": "#5b5f69",
      "rule": "#dedad2",
      "highlight": "#b04a2f",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "direction": "right",
      "mirror": false,
      "density": 1,
      "radius": 6,
      "scene": "home",
      "agePhoto": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-sweep-seam-then-now-pairs",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 28 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "intro", "maxLength": 150 }, { "path": "beforeLabel", "maxLength": 10, "required": true }, { "path": "afterLabel", "maxLength": 10, "required": true }, { "path": "seamLabel", "maxLength": 22 }, { "path": "peekLabel", "maxLength": 24 }, { "path": "cta.text", "maxLength": 26 }, { "path": "a11y.labelsLine", "maxLength": 40 }, { "path": "a11y.pairOf", "maxLength": 40 }, { "path": "a11y.peekHint", "maxLength": 60 }, { "path": "pairs.0.title", "maxLength": 44, "required": true }, { "path": "pairs.0.place", "maxLength": 32 }, { "path": "pairs.0.beforeNote", "maxLength": 110 }, { "path": "pairs.0.afterNote", "maxLength": 110 }, { "path": "pairs.1.title", "maxLength": 44, "required": true }, { "path": "pairs.1.place", "maxLength": 32 }, { "path": "pairs.1.beforeNote", "maxLength": 110 }, { "path": "pairs.1.afterNote", "maxLength": 110 }],
    links: [{ "path": "cta.link", "maxLength": 300 }],
    slots: [{ "path": "pairs.0.before.media", "width": 600, "height": 500, "fit": "cover", "resize": false }, { "path": "pairs.0.after.media", "width": 600, "height": 500, "fit": "cover", "resize": false }, { "path": "pairs.1.before.media", "width": 600, "height": 500, "fit": "cover", "resize": false }, { "path": "pairs.1.after.media", "width": 600, "height": 500, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
