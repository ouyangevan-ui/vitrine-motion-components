/*! shelf-rise-shop-grid · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var ShelfRiseShopGrid = (() => {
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

  // components/shelf-rise-shop-grid/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/shelf-rise-shop-grid/src/runtime/scope.js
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

  // components/shelf-rise-shop-grid/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/shelf-rise-shop-grid/src/runtime/media.js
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

  // components/shelf-rise-shop-grid/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/shelf-rise-shop-grid/src/runtime/form.js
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

  // components/shelf-rise-shop-grid/src/runtime/element.js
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

  // components/shelf-rise-shop-grid/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/shelf-rise-shop-grid/src/art.js
  var f = (n) => Number(n.toFixed(2));
  var RAD = Math.PI / 180;
  var S = 1.08;
  var BASE = 114;
  var SH_X = 4;
  var SH_Y = -1.6;
  var seq = 0;
  var P = (cls, d, extra = "") => `<path class="${cls}" d="${d}"${extra}/>`;
  var C = (cls, cx, cy, r) => `<circle class="${cls}" cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/>`;
  var E = (cls, cx, cy, rx, ry, extra = "") => `<ellipse class="${cls}" cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}"${extra}/>`;
  var H = (d) => `<path class="h" d="${d}"/>`;
  var c = (n) => `c${n}`;
  var k = (n) => `k${n}`;
  var mk = (g) => [1, 2, 4].includes(g) ? "c5" : k(g);
  var sinc = (a, th, kk) => {
    const p = (a - kk * th) * RAD;
    return [Math.sin(p), Math.cos(p)];
  };
  function xfOf(d, th) {
    switch (d.t) {
      case "m": {
        const [s, co] = sinc(d.a, th, d.k);
        return co > 0.02 ? `translate(${f(d.x + d.r * s)} 0) scale(${f(co)} 1)` : "scale(0 1)";
      }
      case "hf":
      case "hd":
      case "hb": {
        const [s, co] = sinc(d.a, th, d.k);
        const front = d.t !== "hb";
        if (front ? co <= 0 : co > 0) return "scale(0 1)";
        const sx = front ? Math.sign(s || 1) * Math.max(Math.abs(s), 0.18) : s;
        return `translate(${f(d.x + (d.r + d.w / 2) * s)} 0) scale(${f(sx)} 1)`;
      }
      case "g":
        return `rotate(${f(d.k * th)} ${f(d.x)} ${f(d.y)})`;
      case "s":
        return `rotate(${f(d.amp * Math.sin(th * RAD))} ${f(d.x)} ${f(d.y)})`;
      default:
        return "";
    }
  }
  function waveOf(d, th) {
    let out = `M${f(d.x - d.r)} ${f(d.y0)}H${f(d.x + d.r)}`;
    for (let i = 0; i <= 24; i++) {
      const phi = 90 - i * 7.5;
      const y = d.yb + d.amp * Math.sin((d.n * (phi + d.k * th) + d.ph) * RAD);
      out += `L${f(d.x + d.r * Math.sin(phi * RAD))} ${f(y)}`;
    }
    return out + "Z";
  }
  var attrsOf = (d) => Object.entries(d).filter(([key]) => key !== "body" && key !== "cls").map(([key, v]) => ` data-${key}="${v}"`).join("");
  var shadeOf = (d, th) => f(Math.min(1, Math.max(0, (sinc(d.a, th, d.k)[1] - 0.12) / 0.35)));
  function dyn(d, th) {
    if (d.t === "w") return `<path class="${d.cls}"${attrsOf(d)} d="${waveOf(d, th)}"/>`;
    if (d.t === "hd") return `<g${attrsOf(d)} transform="${xfOf(d, th)}" opacity="${shadeOf(d, th)}">${d.body}</g>`;
    return `<g${attrsOf(d)} transform="${xfOf(d, th)}">${d.body}</g>`;
  }
  function bezProfile(cx, p0, p1, p2, p3) {
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20, u = 1 - t;
      const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
      const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
      pts.push([y, x - cx]);
    }
    pts.sort((a, b) => a[0] - b[0]);
    return (y) => {
      if (y <= pts[0][0]) return pts[0][1];
      for (let i = 1; i < pts.length; i++) if (y <= pts[i][0]) {
        const [y0, r0] = pts[i - 1], [y1, r1] = pts[i];
        return r0 + (r1 - r0) * (y - y0) / (y1 - y0 || 1);
      }
      return pts[pts.length - 1][1];
    };
  }
  var lin = (y0, r0, y1, r1) => (y) => r0 + (r1 - r0) * (Math.min(Math.max(y, y0), y1) - y0) / (y1 - y0);
  var flat = (r) => () => r;
  function sidePart({ cx = 50, sil, prof, top, bot, fill, under = "", over = "", marks = [], waves = [], handle = null, kk = 1, hi = null }) {
    const id = `sa${++seq}`;
    const list = [];
    for (const m of marks) list.push({ t: "m", a: m.a, x: cx, r: f(prof(m.y)), k: m.k ?? kk, body: m.body });
    for (const w of waves) list.push({ t: "w", cls: w.cls, x: cx, r: f(w.r ?? prof(w.yb)), y0: w.y0, yb: w.yb, amp: w.amp, n: w.n, ph: w.ph ?? 0, k: kk });
    let dk = "";
    {
      const ys = [];
      for (let i = 0; i <= 8; i++) ys.push(top + (bot - top) * i / 8);
      dk = `M${ys.map((y) => `${f(cx + prof(y) + 1)} ${f(y)}`).join("L")}L${[...ys].reverse().map((y) => `${f(cx + prof(y) * 0.8)} ${f(y)}`).join("L")}Z`;
    }
    let hl = hi;
    if (hl === null) {
      const ys = [];
      for (let i = 0; i <= 6; i++) ys.push(top + (bot - top) * (0.18 + 0.44 * i / 6));
      hl = `M${ys.map((y) => `${f(cx - prof(y) * 0.72)} ${f(y)}`).join("L")}`;
    }
    const h = handle ? { a: 90, x: cx, r: f(prof((handle.y0 + handle.y1) / 2)), w: handle.w, k: kk, body: handle.body } : null;
    return {
      sh: P("sh", sil),
      clip: `<clipPath id="${id}"><path d="${sil}"/></clipPath>`,
      list,
      h,
      id,
      fill,
      under,
      over,
      dk,
      hl,
      sil
    };
  }
  function renderSide(part, th) {
    const marks = part.list.map((d) => dyn(d, th)).join("");
    const hc = part.hcls || [part.fill, part.fill];
    const back = part.h ? dyn({ t: "hb", ...part.h, body: part.h.body.replace('class="X"', `class="${hc[1]}"`) }, th) : "";
    const front = part.h ? dyn({ t: "hf", ...part.h, body: part.h.body.replace('class="X"', `class="${hc[0]}"`) }, th) + dyn({ t: "hd", ...part.h, body: part.h.body.replace('class="X"', `class="${hc[1]}"`) }, th) : "";
    return back + P(part.fill, part.sil) + `<g clip-path="url(#${part.id})">${part.under}${marks}${P("dk", part.dk)}</g>` + part.over + (part.hl ? H(part.hl) : "") + front;
  }
  function handlePath(y0, y1, w, t, rr) {
    const l = -w / 2 - 1.5, r = w / 2;
    const outer = `M${f(l)} ${f(y0)}H${f(r - rr)}A${rr} ${rr} 0 0 1 ${f(r)} ${f(y0 + rr)}V${f(y1 - rr)}A${rr} ${rr} 0 0 1 ${f(r - rr)} ${f(y1)}H${f(l)}Z`;
    const ir = rr - t;
    const inner = `M${f(l)} ${f(y0 + t)}H${f(r - rr)}A${f(ir)} ${f(ir)} 0 0 1 ${f(r - t)} ${f(y0 + rr)}V${f(y1 - rr)}A${f(ir)} ${f(ir)} 0 0 1 ${f(r - rr)} ${f(y1 - t)}H${f(l)}Z`;
    return `<path class="X" fill-rule="evenodd" d="${outer}${inner}"/>`;
  }
  var dot = (y, r, cls) => `<circle class="${cls}" cx="0" cy="${f(y)}" r="${f(r)}"/>`;
  var blob = (y, rx, ry, cls) => `<ellipse class="${cls}" cx="0" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"/>`;
  var drip = (y, len, w, cls) => `<rect class="${cls}" x="${f(-w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(len)}" rx="${f(w / 2)}"/>`;
  var stamp = (y, s = 1) => `<circle class="st" cx="0" cy="${f(y)}" r="${f(2.5 * s)}"/><circle class="cb" cx="0" cy="${f(y)}" r="${f(1.1 * s)}"/>`;
  function piece(parts, top) {
    return { parts, top };
  }
  var cupSil = (cx, R, top, bot, rr) => `M${f(cx - R)} ${f(top)}H${f(cx + R)}V${f(bot - rr)}a${rr} ${rr} 0 0 1-${rr} ${rr}H${f(cx - R + rr)}a${rr} ${rr} 0 0 1-${rr}-${rr}Z`;
  function mug(g, { cx = 50, R = 20, top = 42, bot = 83, hw = 13, s = 1 } = {}) {
    const at = (fr) => top + fr * (bot - top);
    const m = mk(g), hy0 = at(8 / 41), hy1 = at(32 / 41);
    const part = sidePart({
      cx,
      prof: flat(R),
      top,
      bot,
      fill: c(g),
      sil: cupSil(cx, R, top, bot, f(5 * s)),
      under: `<rect class="cb" x="${f(cx - R)}" y="${f(top)}" width="${f(2 * R)}" height="${f(4.5 * s)}"/>`,
      marks: [
        ...[[25, 9], [120, 5], [205, 12], [300, 7]].map(([a, len]) => ({ a, y: top + 3 * s, body: drip(top + 3 * s, len * s, 3 * s, "cb") })),
        ...[[70, 0.54], [160, 0.68], [250, 0.49], [340, 0.66], [10, 0.78], [215, 0.8]].map(([a, fr]) => ({ a, y: at(fr), body: dot(at(fr), 1.4 * s, m) })),
        { a: 180, y: bot - 5.5 * s, body: stamp(bot - 5.5 * s, s) }
      ],
      handle: { y0: hy0, y1: hy1, w: hw, body: handlePath(hy0, hy1, hw, 4.5 * s, Math.min(8 * s, hw - 1)) },
      hi: s === 1 ? null : ""
    });
    part.hcls = [c(g), k(g)];
    return part;
  }
  function tumbler(g) {
    const cx = 50, R = 20, top = 52, bot = 83, yb = 66, amp = 2.2, n = 5;
    const edge = (a) => yb + amp * Math.sin(n * a * RAD) - 1;
    const part = sidePart({
      cx,
      prof: flat(R),
      top,
      bot,
      fill: "cb",
      sil: cupSil(cx, R, top, bot, 5),
      waves: [{ cls: c(g), y0: top, yb, amp, n }],
      marks: [
        ...[[30, 5], [105, 7], [190, 4], [260, 8], [330, 6]].map(([a, len]) => ({ a, y: edge(a), body: drip(edge(a), len, 3.2, c(g)) })),
        ...[0, 60, 120, 180, 240, 300].map((a) => ({ a: a + 25, y: 58, body: dot(57.5 + (a % 120 ? 0 : 1.5), 1, k(g)) })),
        { a: 180, y: 78, body: stamp(78) }
      ],
      hi: "M36 56v8"
    });
    return part;
  }
  var CUP_SIL = "M22 50H78C78 66 70 78 60 78H40C30 78 22 66 22 50Z";
  function cup(g) {
    const prof = bezProfile(50, [78, 50], [78, 66], [70, 78], [60, 78]);
    const foot = sidePart({ cx: 50, prof: flat(10), top: 76, bot: 83, fill: "cb", sil: "M40 76h20v7H40Z", hi: "" });
    const body = sidePart({
      cx: 50,
      prof,
      top: 50,
      bot: 78,
      fill: c(g),
      sil: CUP_SIL,
      over: E(k(g), 50, 50, 28, 5),
      marks: [
        ...[15, 55, 95, 135, 175, 215, 255, 295, 335].map((a, i) => {
          const y = [57, 63, 69][i % 3];
          return { a, y, body: dot(y, 1.1, mk(g)) };
        }),
        { a: 180, y: 73, body: stamp(73) }
      ],
      handle: { y0: 53, y1: 66, w: 10, body: handlePath(53, 66, 10, 3.6, 6) },
      hi: "M28 57Q30 67 38 72"
    });
    body.hcls = [c(g), k(g)];
    return [foot, body];
  }
  function sideBowl(g) {
    const prof = lin(46, 30, 78, 18);
    const foot = sidePart({ cx: 50, prof: flat(12), top: 77, bot: 83, fill: "cb", sil: "M38 77h24v6H38Z", hi: "" });
    const body = sidePart({
      cx: 50,
      prof,
      top: 46,
      bot: 78,
      fill: c(g),
      sil: "M20 46H80L68 78H32Z",
      waves: [{ cls: "cb", y0: 46, yb: 49.4, amp: 1.1, n: 7, r: 30 }],
      marks: [
        ...[20, 65, 110, 155, 200, 245, 290, 335].map((a, i) => {
          const y = [56, 63, 69][i % 3];
          return { a, y, body: blob(y, 2.6, 1.7, mk(g)) };
        }),
        { a: 180, y: 73.5, body: stamp(73.5) }
      ],
      hi: "M27 55L32 70"
    });
    return [foot, body];
  }
  function topPlate({ r, cy, full = "", inner, ir, speck = "", n = 0, ring = "", ticks = "", nt = 0, cx = 50 }) {
    let specks = "";
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996, rr = Math.sqrt((i + 0.5) / n) * ir * 0.82;
      specks += C(speck, cx + rr * Math.cos(a), cy + rr * Math.sin(a), 1.25);
    }
    for (let i = 0; i < nt; i++) {
      const a = i / nt * Math.PI * 2, rr = (ir + r) / 2;
      specks += E(ticks, cx + rr * Math.cos(a), cy + rr * Math.sin(a), 1.6, 1, ` transform="rotate(${f(a * 180 / Math.PI)} ${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))})"`);
    }
    const grp = { t: "g", x: f(cx), y: f(cy), k: 0.5, body: specks };
    return {
      flatPart: true,
      sh: C("sh", cx, cy + 2.6, r),
      clip: "",
      render: (th) => C("kb", cx, cy + 2.6, r) + C("cb", cx, cy, r) + (full ? C(full, cx, cy, r) : "") + C(inner, cx, cy, ir) + (ring ? C(ring, cx, cy, ir - 1.6) : "") + dyn(grp, th) + H(`M${f(cx - r * 0.8)} ${f(cy - r * 0.22)}A${f(r * 0.82)} ${f(r * 0.82)} 0 0 1 ${f(cx - r * 0.26)} ${f(cy - r * 0.78)}`)
    };
  }
  function platter(g) {
    const id = `sa${++seq}`, sy = 8.8 / 25;
    let marks = "";
    for (let i = 0; i < 10; i++) {
      const a = i * 36 * RAD, rr = i % 2 ? 17 : 11;
      marks += C(i % 2 ? "c5" : k(g), rr * Math.cos(a), rr * Math.sin(a), i % 2 ? 1.6 : 2.2);
    }
    marks += P("c5", "M-4 -1.2Q0 -3.4 4 -1.2Q0 1 -4 -1.2Z");
    const grp = { t: "g", x: 0, y: 0, k: 0.5, body: marks };
    return {
      flatPart: true,
      sh: E("sh", 50, 71, 30, 12),
      clip: `<clipPath id="${id}"><ellipse cx="50" cy="68.5" rx="25" ry="8.8"/></clipPath>`,
      render: (th) => E("kb", 50, 71, 30, 12) + E("cb", 50, 68.5, 30, 12) + E(c(g), 50, 68.5, 25, 8.8) + `<g clip-path="url(#${id})"><g transform="translate(50 68.5) scale(1 ${f(sy)})">${dyn(grp, th)}</g></g>` + H("M30 66Q36 61 46 60")
    };
  }
  var VASE_SIL = "M35 68a15 15 0 1 0 30 0a15 15 0 1 0-30 0ZM46 44h8v14h-8ZM43.5 41h13v4h-13Z";
  function budVase(g, stem = true) {
    const prof = (y) => y < 54 ? y < 45 ? 6.5 : 4 : Math.sqrt(Math.max(0, 225 - (y - 68) ** 2));
    const body = sidePart({
      cx: 50,
      prof,
      top: 41,
      bot: 83,
      fill: c(g),
      sil: VASE_SIL,
      marks: [
        ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => ({ a: a + 20, y: 68, body: blob(68, 1.3, 11, k(g)) })),
        { a: 180, y: 79, body: stamp(79) }
      ],
      hi: "M40 64A11 11 0 0 1 45 57.5"
    });
    if (!stem) return [body];
    const sway = { t: "s", x: 50, y: 42, amp: 5, body: P("s3", "M50 42C50 33 47 27 49 17") + E("c3", 44, 30, 5.2, 2.2, ' transform="rotate(-35 44 30)"') + E("c3", 54.5, 24, 5, 2.1, ' transform="rotate(32 54.5 24)"') };
    return [{ flatPart: true, sh: "", clip: "", render: (th) => dyn(sway, th) }, body];
  }
  var BOTTLE = "M40 83C34 83 33 74 33 66C33 54 42 50 45 44V25H55V44C58 50 67 54 67 66C67 74 66 83 60 83Z";
  function bottle(g) {
    const prof = (y) => y < 44 ? 5 : y < 54 ? 5 + (y - 44) / 10 * 10 : 17 - Math.max(0, y - 74) * 0.35;
    const lip = sidePart({ cx: 50, prof: flat(7), top: 21, bot: 25, fill: c(g), sil: "M43 21h14v4H43Z", hi: "" });
    const body = sidePart({
      cx: 50,
      prof,
      top: 25,
      bot: 83,
      fill: c(g),
      sil: BOTTLE,
      marks: [
        ...[[-25, 14], [10, 22], [45, 9], [150, 12], [230, 18], [300, 7]].map(([a, len]) => ({ a, y: 30, body: drip(25, len, 3, "c5") })),
        ...[[20, 64], [95, 70], [170, 66], [245, 71], [320, 65]].map(([a, y]) => ({ a, y, body: dot(y, 1.3, "c5") })),
        { a: 180, y: 79, body: stamp(79) }
      ],
      hi: "M38.5 62Q38.5 72 42 78"
    });
    return [lip, body];
  }
  var bowlPath = (cx, top, w, h) => {
    const l = cx - w / 2, r = cx + w / 2;
    return `M${f(l)} ${f(top)}H${f(r)}C${f(r)} ${f(top + h * 0.75)} ${f(cx + w * 0.28)} ${f(top + h)} ${f(cx + w * 0.18)} ${f(top + h)}H${f(cx - w * 0.18)}C${f(cx - w * 0.28)} ${f(top + h)} ${f(l)} ${f(top + h * 0.75)} ${f(l)} ${f(top)}Z`;
  };
  function stack(a, b, s) {
    const bowls = [[44, 32, 15, s, 0.6], [54, 44, 17, b, -0.8], [64, 56, 19, a, 1]];
    return bowls.map(([top, w, h, g, kk], j) => {
      const prof = bezProfile(50, [50 + w / 2, top], [50 + w / 2, top + h * 0.75], [50 + w * 0.28, top + h], [50 + w * 0.18, top + h]);
      const marks = [0, 72, 144, 216, 288].map((al, i) => {
        const y = top + h * (i % 2 ? 0.42 : 0.6);
        return { a: al + j * 23, y, body: dot(y, 1.3, mk(g)) };
      });
      if (j === 2) marks.push({ a: 180, y: top + h * 0.82, body: stamp(top + h * 0.82) });
      return sidePart({ cx: 50, prof, top, bot: top + h, fill: c(g), sil: bowlPath(50, top, w, h), kk, marks, hi: `M${f(50 - w / 2 + 4)} ${f(top + 1.6)}H${f(50 + w / 2 - 4)}` });
    });
  }
  function tableForTwo() {
    const plate = topPlate({ r: 19, cy: 61.4, inner: "ko", ir: 13, speck: "c2", n: 7 });
    const bowl = sidePart({
      cx: 27,
      prof: lin(66, 14, 80, 9),
      top: 66,
      bot: 80,
      fill: "c2",
      sil: "M13 66H41L36 80H18Z",
      under: '<rect class="cb" x="13" y="66" width="28" height="2.5"/>',
      marks: [30, 120, 210, 300].map((a) => ({ a, y: 73, body: dot(73, 1.1, "c5") }))
    });
    const bfoot = sidePart({ cx: 27, prof: flat(5), top: 79, bot: 83, fill: "cb", sil: "M22 79h10v4H22Z", hi: "" });
    const m = mug(1, { cx: 70, R: 8, top: 61, bot: 83, hw: 6, s: 0.45 });
    return [plate, bfoot, bowl, m];
  }
  function jar(g) {
    const body = sidePart({
      cx: 50,
      prof: flat(19),
      top: 50,
      bot: 83,
      fill: c(g),
      sil: cupSil(50, 19, 50, 83, 5),
      marks: [...[0, 60, 120, 180, 240, 300].map((a, i) => ({ a: a + 15, y: i % 2 ? 62 : 70, body: dot(i % 2 ? 62 : 70, 1.5, mk(g)) })), { a: 180, y: 78, body: stamp(78) }]
    });
    const lid = sidePart({
      cx: 50,
      prof: flat(22),
      top: 44,
      bot: 50,
      fill: c(g),
      sil: "M28 44h44v6H28Z",
      hi: "",
      marks: [0, 72, 144, 216, 288].map((a) => ({ a, y: 47, body: dot(47, 1.1, mk(g)) }))
    });
    const knob = sidePart({
      cx: 50,
      prof: flat(5),
      top: 38,
      bot: 44,
      fill: k(g),
      sil: "M45 38h10v6H45Z",
      hi: "",
      marks: [0, 120, 240].map((a) => ({ a, y: 41, body: drip(38.6, 4.8, 1.4, "c5") }))
    });
    return [body, lid, knob];
  }
  var DEFAULT_ART = [
    () => piece([mug(1)], 42),
    () => piece([tumbler(3)], 52),
    () => piece(cup(4), 45),
    () => piece(sideBowl(2), 46),
    () => piece([topPlate({ r: 26, cy: 54.4, inner: "ko", ir: 19, speck: "c4", n: 9 })], 28.4),
    () => piece(stack(1, 5, 2), 44),
    () => piece([topPlate({ r: 28, cy: 52.4, inner: "ko", ir: 20, speck: "c1", n: 12 })], 24.4),
    () => piece([topPlate({ r: 22, cy: 58.4, full: "c3", inner: "k3", ir: 14, ring: "c3", ticks: "k3", nt: 10 })], 36.4),
    () => piece([platter(4)], 56.5),
    () => piece(budVase(6), 15),
    () => piece(bottle(1), 21),
    () => piece(tableForTwo(), 42.4)
  ];
  var byCat = (n, g) => {
    const next = (x) => x % 6 + 1;
    switch (n) {
      case 0:
        return piece([mug(g)], 42);
      case 1:
        return piece(sideBowl(g), 46);
      case 2:
        return piece([topPlate({ r: 26, cy: 54.4, full: c(g), inner: k(g), ir: 17, ring: c(g), speck: mk(g), n: 8 })], 28.4);
      case 3:
        return piece(budVase(g, false), 41);
      case 4:
        return piece(stack(g, next(g), next(next(g))), 44);
      default:
        return piece(jar(g), 38);
    }
  };
  function artOf(index, cat) {
    return index < DEFAULT_ART.length ? DEFAULT_ART[index]() : byCat(cat, index % 6 + 1);
  }
  var THETA0 = 0;
  var VB = 'viewBox="0 0 100 115" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"';
  var riseUnits = (shape) => 115 - (BASE - (83 - shape.top) * S) - SH_Y;
  function artHtml(shape, theta = THETA0) {
    const parts = shape.parts;
    const clips = parts.map((p) => p.clip).join("");
    const sh = parts.map((p) => p.sh).join("");
    const body = parts.map((p) => p.flatPart ? p.render(theta) : renderSide(p, theta)).join("");
    return `<div class="obj" aria-hidden="true"><div class="hold"><svg class="art" ${VB}><defs>${clips}</defs><g transform="translate(50 ${BASE}) scale(${S}) translate(-50 -83)"><g class="shd" transform="translate(${SH_X} ${SH_Y})"><g class="shm">${sh}</g></g><g class="pc">${body}</g></g></svg></div></div>`;
  }
  function spinner(root) {
    const list = [];
    for (const el of root.querySelectorAll("[data-t]")) {
      const d = { el };
      for (const [key, v] of Object.entries(el.dataset)) d[key] = key === "t" || key === "cls" ? v : Number(v);
      list.push(d);
    }
    if (!list.length) return null;
    return (th) => {
      for (const d of list) {
        if (d.t === "w") {
          d.el.setAttribute("d", waveOf(d, th));
          continue;
        }
        d.el.setAttribute("transform", xfOf(d, th));
        if (d.t === "hd") d.el.setAttribute("opacity", shadeOf(d, th));
      }
    };
  }
  var EMPTY_JAR = '<svg class="eart" viewBox="0 0 64 60" aria-hidden="true" focusable="false"><path class="eo" d="M14 22h36v32a5 5 0 0 1-5 5H19a5 5 0 0 1-5-5Z"/><path class="eo" d="M10 15h44v7H10Z"/><path class="eo" d="M26 8h12v7H26Z"/></svg>';

  // components/shelf-rise-shop-grid/src/effect.js
  var CATS = 6;
  var SORTS = 3;
  var MAX_PRODUCTS = 24;
  var SLOTS = 12;
  var SPANS = [["head", 0, 0.43], ["shelf", 0.43, 1.93], ["foot", 1.93, 2.14]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { grid: ["shelf", 0.2], filtered: ["shelf", 0.25], sorted: ["shelf", 0.3], "card-hover": ["shelf", 0.2], empty: ["shelf", 0.25] };
  var R_AT = 0.98;
  var R_TO = 0.62;
  var T_SPAN = 1.6;
  var STAG = 0.34;
  var U_FROM = 0.22;
  var U_LEN = 0.4;
  var SWING = 70;
  var FLIP_AT = 140;
  var FLIP_MS = 420;
  var LIFT_PX = 8;
  var LEAVE_MS = 200;
  var ENTER_AT = 220;
  var ENTER_MS = 520;
  var ENTER_STEP = 40;
  var ENTER_SPREAD = 360;
  var BOARD_MS = 260;
  var PLANK_OUT = 220;
  var PLANK_IN = 260;
  var PLANK_AT = 160;
  var SPIN_IN = 900;
  var SPIN_OUT = 700;
  var SWAY_MS = 600;
  var HEIGHT_MS = 340;
  var COUNT_MS = 240;
  var SLAB_MS = 300;
  var SLAB_OVER = 2;
  var SORT_STEP = 20;
  var SORT_MAX = 300;
  var UL_MS = 260;
  var IN_STEP = 70;
  var IN_MS = 480;
  var IN_PX = 14;
  var ROW_IN_STEP = 35;
  var ROW_IN_PX = 12;
  var LITE_MS = 400;
  var LITE_PX = 12;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var SHOW_AT = { head: 0.2, shelf: 0.15, foot: 0.2 };
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var SINK_EASE = "cubic-bezier(.42,0,1,1)";
  var FLIP_EASE = "cubic-bezier(.45,0,.2,1)";
  var SLAB_EASE = "cubic-bezier(.3,.9,.3,1)";
  var PLANK = { wide: { top: 7, front: 20, edge: 2, out: 12, bw: 18, bh: 22 }, narrow: { top: 5, front: 14, edge: 2, out: 8, bw: 12, bh: 14 } };
  var KNOTS = [0.22, 0.63, 0.41, 0.78, 0.3, 0.55];
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var smooth = (t) => t * t * (3 - 2 * t);
  var spinEase = /* @__PURE__ */ (() => {
    const x1 = 0.45, y1 = 0, x2 = 0.2, y2 = 1;
    const bx = (t) => 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
    const by = (t) => 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
    return (x) => {
      let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) {
        const mid = (lo + hi) / 2;
        if (bx(mid) < x) lo = mid;
        else hi = mid;
      }
      return by((lo + hi) / 2);
    };
  })();
  var WOBBLE = [[0.72, 0], [0.8, 3], [0.88, -1.6], [0.95, 0.6], [1, 0]];
  var wobbleAt = (u) => {
    if (u <= 0.72 || u >= 1) return 0;
    for (let i = 1; i < WOBBLE.length; i++) if (u <= WOBBLE[i][0]) {
      const [a, va] = WOBBLE[i - 1], [b, vb] = WOBBLE[i];
      return va + (vb - va) * (u - a) / (b - a);
    }
    return 0;
  };
  var BRACKET_L = '<svg viewBox="0 0 18 22" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="bkp" d="M0 0h18v3H3v17.5a1.5 1.5 0 0 1-3 0Z"/><path class="bks" d="M2.5 16.5 15.5 2.5"/></svg>';
  var BRACKET_R = '<svg viewBox="0 0 18 22" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="bkp" d="M18 0H0v3h15v17.5a1.5 1.5 0 0 0 3 0Z"/><path class="bks" d="M15.5 16.5 2.5 2.5"/></svg>';
  function grainSvg(w, h, ri, narrow) {
    let d = "";
    [0.35, 0.7].forEach((p, j) => {
      const y0 = +(h * p).toFixed(2);
      d += `M0 ${y0}`;
      for (let x = 0; x < w; x += 96) {
        const x1 = Math.min(w, x + 96), amp = 1.1 * Math.sin(x / 96 * 1.3 + ri * 1.7 + j * 2.3);
        d += `Q${((x + x1) / 2).toFixed(1)} ${(y0 + amp).toFixed(2)} ${x1.toFixed(1)} ${y0}`;
      }
    });
    const kx = (KNOTS[ri % KNOTS.length] * w).toFixed(1), rx = narrow ? 4 : 5, ry = narrow ? 2 : 2.5;
    return `<svg width="${w.toFixed(1)}" height="${h}" viewBox="0 0 ${w.toFixed(1)} ${h}" aria-hidden="true" focusable="false"><path class="pgr" d="${d}"/><ellipse class="pgr" cx="${kx}" cy="${(h * 0.52).toFixed(2)}" rx="${rx}" ry="${ry}"/></svg>`;
  }
  var DEF = {
    paper: "#f5f0e8",
    ink: "#221d18",
    muted: "#6a6057",
    tile: "#ebe3d6",
    tileDim: "#e0dbd3",
    tileShadow: "#d6ccbd",
    shelf: "#9c6a43",
    tint: "#e6dccb",
    line: "#d8cdbd",
    line2: "#a89c8c",
    accent: "#b9472a",
    onAccent: "#fbf7f1",
    glaze1: "#2a48b0",
    glaze2: "#e36a3c",
    glaze3: "#93b39c",
    glaze4: "#8e3b26",
    glaze5: "#e9dfcd",
    glaze6: "#e8c25a",
    glazeDim: "#c9c2b8",
    base: "#f7f5f0",
    text: "#1d1b20",
    subtle: "#5e5a63",
    rule: "#ddd8cf",
    highlight: "#b4532a",
    surface: "#fffdf9"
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
  var room = (bg, fg, min) => lift(bg, fg, min);
  var liftAll = (colour, bgs, min) => {
    let x = colour;
    for (let i = 0; i < 3; i++) for (const bg of bgs) x = lift(x, bg, min);
    return x;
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
  var deriveGlazes = (acc, tx, pg) => [acc, hueTurn(acc, 35), desat(hueTurn(acc, -60), 0.5), mixRgb(tx, acc, 0.35), mixRgb(tx, pg, 0.16), mixRgb(pg, hueTurn(acc, 70), 0.25)];
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, tl, td, ts, ti, ln, l2, acc, oa0, gl, gd, sh;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const light = luminance(pg) > 0.4;
      tl = mixRgb(tx, pg, 0.07);
      td = mixRgb(tx, pg, 0.11);
      ts = light ? mixRgb(tx, tl, 0.14) : mixRgb(BLACK, tl, 0.3);
      acc = get("highlight");
      ti = mixRgb(acc, pg, 0.14);
      ln = mixRgb(tx, pg, 0.15);
      l2 = mixRgb(tx, pg, 0.36);
      mu = mixRgb(tx, pg, 0.6);
      oa0 = best(acc, [tx, pg]);
      gl = deriveGlazes(acc, tx, pg);
      gd = mixRgb(tx, pg, 0.24);
      sh = lift(lift(mixRgb(tx, acc, 0.4), pg, 2.4), tl, 1.6);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      tl = get("tile");
      if (contrast(tl, pg) < 1.04) tl = mixRgb(tx, pg, 0.07);
      td = get("tileDim");
      ts = get("tileShadow");
      if (contrast(ts, tl) < 1.04) ts = mixRgb(tx, tl, 0.14);
      ti = get("tint");
      ln = get("line");
      l2 = get("line2");
      if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.36);
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.15);
      mu = get("muted");
      acc = get("accent");
      if (contrast(acc, pg) < 1.6) acc = lift(acc, pg, 3);
      oa0 = get("onAccent");
      gl = [1, 2, 3, 4, 5, 6].map((n) => get(`glaze${n}`));
      gd = get("glazeDim");
      if (gl.filter((g) => contrast(g, tl) < 1.12).length >= 3) {
        gl = deriveGlazes(contrast(gl[0], tl) >= 1.6 ? gl[0] : lift(gl[0], tl, 2.2), tx, pg).map((g) => contrast(g, tl) >= 1.18 ? g : lift(g, tl, 1.3));
      }
      if (contrast(gd, tl) < 1.08) gd = mixRgb(tx, tl, 0.25);
      sh = get("shelf");
    }
    tl = room(tl, tx, 7);
    if (dist(sh, tl) < 40) {
      const s0 = sh;
      for (let p = 0.1; p <= 1.001 && dist(sh, tl) < 40; p += 0.1) sh = mixRgb(tx, s0, p);
    }
    const dark = luminance(pg) <= 0.4;
    const pt = dark ? mixRgb(WHITE, sh, 0.18) : mixRgb(pg, sh, 0.32);
    const pe = mixRgb(dark ? BLACK : tx, sh, 0.3);
    const pgr = mixRgb(tx, sh, 0.14);
    const pgl = mixRgb(dark ? WHITE : pg, sh, 0.55);
    td = room(td, tx, 7);
    ti = room(ti, tx, 7);
    mu = liftAll(mu, [pg, ti, td, tl], 4.5);
    const bf = lift(best(tx, [pg, tl]), tx, 4.5);
    const oa = best(acc, [oa0, tx, pg]);
    const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
    const hb = mixRgb(tx, ac, 0.12);
    const hf = lift(best(hb, [oa, tx, pg]), hb, 4.5);
    const hl = luminance(pg) > 0.4 ? pg : mixRgb(WHITE, tl, 0.7);
    const out = { pg, tx, mu, tl, td, ts, ti, ln, l2, ac, oa, hb, hf, ad: acc, bf, hl, gd, sh, pt, pe, pgr, pgl };
    gl.forEach((g, i) => {
      out[`g${i + 1}`] = g;
    });
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var GLAZE_CSS = [1, 2, 3, 4, 5, 6].map((n) => `.c${n}{fill:var(--k-g${n})}.k${n}{fill:color-mix(in srgb,var(--k-g${n}) 72%,#000)}`).join("");
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(64px,8cqi,120px) * var(--k-d)) clamp(16px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--tile)}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1240px;margin:0 auto;border:0 solid var(--tile-dim);border-left-color:var(--tile-shadow);border-right-color:var(--tint);border-bottom-color:var(--line)}
.head{max-inline-size:760px;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--on-accent);border-bottom-color:var(--glaze1)}
.eb{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;color:var(--k-tx)}
.ebt{display:block;min-inline-size:0;text-transform:uppercase;overflow-wrap:anywhere}
.sq{flex:none;inline-size:10px;block-size:10px;border-radius:2px;background:var(--k-ad)}
.heading{margin:0;font:400 clamp(36px,4cqi,60px)/1.04 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:16px 0 0;max-inline-size:560px;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .heading{font-size:32px;line-height:1.08}
.narrow .intro{font-size:15.5px}
.shelf{display:grid;grid-template-columns:216px minmax(0,1fr);column-gap:40px;align-items:start;margin-top:calc(48px * var(--k-d));
  border:0 solid var(--glaze2);border-left-color:var(--glaze3);border-right-color:var(--glaze4);border-bottom-color:var(--glaze5)}
.shelf.norail,.narrow .shelf{grid-template-columns:minmax(0,1fr)}
.narrow .shelf{row-gap:22px}
.main{min-inline-size:0;border:0 solid var(--glaze6);border-left-color:var(--glaze-dim);border-right-color:var(--base);border-bottom-color:var(--text)}
.rail{position:sticky;top:max(96px,12vh);min-inline-size:0}
.rail.free,.still .rail,.narrow .rail{position:static}
.fl{display:block;padding-bottom:14px;border-bottom:1px solid var(--k-ln);font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.cats{position:relative;display:flex;flex-direction:column}
.slab{position:absolute;left:0;right:0;top:0;block-size:44px;border-radius:var(--k-r10);background:var(--k-ti);pointer-events:none;transform-origin:0 50%;will-change:transform}
.cat{position:relative;z-index:1;display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;min-block-size:44px;padding:10px;margin:0;border:0;border-bottom:1px solid var(--k-ln);
  background:transparent;color:var(--k-tx);font:500 15px/1.3 ${BODY};text-align:left;cursor:pointer;transition:transform 90ms}
.cat .cn{flex:1 1 7em;min-inline-size:0;overflow-wrap:anywhere;transition:transform .2s}
.hv .cat:hover .cn{transform:translateX(4px)}
.dot{position:relative;flex:none;inline-size:9px;block-size:9px;border-radius:50%;border:1.5px solid var(--k-l2);transition:border-color .16s}
.dot b{position:absolute;inset:-1.5px;border-radius:50%;background:var(--k-tx);transform:scale(0);transition:transform 160ms cubic-bezier(.4,0,.6,1)}
.cat[aria-checked="true"] .dot,.hv .cat:hover .dot{border-color:var(--k-tx)}
.cat[aria-checked="true"] .dot b{transform:none;transition:transform 220ms cubic-bezier(.2,.9,.3,1.25) 80ms}
.cc{flex:none;margin-inline-start:auto;font:500 12px/1.2 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-mu);white-space:nowrap}
.cat[aria-checked="true"] .cc{color:var(--k-tx)}
.narrow .fl{border-bottom:0;padding-bottom:10px}
.narrow .cats{flex-direction:row;flex-wrap:wrap;gap:8px}
.narrow .slab{display:none}
.narrow .cat{min-block-size:36px;padding:6px 12px;border:1px solid var(--k-l2);border-radius:var(--k-r6);font-size:14px;transition:background-color 160ms,border-color 160ms,transform 90ms}
.narrow .cat[aria-checked="true"]{background:var(--k-ti);border-color:var(--k-tx)}
.narrow .cat .cn{flex:0 1 auto}
.narrow .cc{font-size:11px}
.bar{position:relative;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 24px;min-block-size:40px;margin-bottom:28px;border-bottom:1px solid var(--k-ln)}
.count{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .45em;margin:0;padding:10px 0;font:500 13px/1.3 ${MONO};color:var(--k-tx)}
.cw{position:relative;display:inline-block;overflow:hidden;block-size:1.3em;vertical-align:bottom;font-variant-numeric:tabular-nums}
.cw>span{display:block;white-space:nowrap}
.cw>span+span{position:absolute;left:0;top:0}
.sn{color:var(--k-mu);white-space:nowrap}
.sn .snl{text-transform:lowercase}
.bar.nocount{justify-content:flex-end}
.bar .keep{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0;pointer-events:none}
.sn.off{display:inline-block;inline-size:0;margin-inline-start:-.45em;overflow:hidden;vertical-align:bottom;clip-path:inset(50%)}
.cnn.off{display:inline-block;inline-size:0;overflow:hidden;vertical-align:bottom;white-space:nowrap;clip-path:inset(50%)}
.sort{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}
.sl{font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu)}
.sorts{position:relative;display:flex;gap:18px}
.so{margin:0;padding:10px 0;border:0;background:none;color:var(--k-mu);font:500 14px/1.2 ${BODY};cursor:pointer;white-space:nowrap;transition:color .16s,transform 90ms}
.so[aria-checked="true"],.hv .so:hover{color:var(--k-tx)}
.ul{position:absolute;left:0;bottom:4px;inline-size:100px;block-size:2px;background:var(--k-tx);transform-origin:0 50%;pointer-events:none}
.narrow .bar{display:block;padding-bottom:4px}
.narrow .sort{display:block}
.narrow .sl{display:block;margin-top:2px}
.narrow .sorts{display:grid;grid-template-columns:repeat(var(--ns,3),minmax(0,1fr));gap:0 8px}
.narrow .so{font-size:13.5px;white-space:normal;text-align:center}

.gbox{position:relative;border:0 solid var(--shelf)}
.planks{position:absolute;left:0;right:0;top:0;bottom:0;z-index:0;pointer-events:none}
.prow{position:absolute;left:calc(var(--po) * -1);right:calc(var(--po) * -1);top:0;block-size:calc(var(--pkh) + var(--bh) + 8px)}
.prow.mv{transition:transform ${FLIP_MS}ms ${FLIP_EASE}}
.plank{position:relative;z-index:1;block-size:var(--pkh);border-radius:3px;box-shadow:0 14px 18px -14px color-mix(in srgb,var(--k-tx) 40%,transparent)}
.pt{block-size:var(--ptop);border-radius:3px 3px 0 0;background:var(--k-pt)}
.pf{position:relative;block-size:var(--pfr);background-color:var(--k-sh);overflow:hidden}
.pf svg{position:absolute;left:0;top:0;display:block}
.pgr{fill:none;stroke:var(--k-pgr);stroke-width:1}
.pe{block-size:2px;border-radius:0 0 3px 3px;background:var(--k-pe)}
.bk{position:absolute;top:calc(var(--pkh) - 1px);display:block;inline-size:var(--bw);block-size:var(--bh)}
.bk.l{left:14px;transform-origin:0 0}
.bk.r{right:14px;transform-origin:100% 0}
.bk svg{display:block;inline-size:100%;block-size:100%;overflow:visible}
.bkp{fill:var(--k-l2)}
.bks{fill:none;stroke:var(--k-l2);stroke-width:2.2px;stroke-linecap:round;vector-effect:non-scaling-stroke}
.narrow .bks{stroke-width:1.6px}
.grid{position:relative;z-index:1;display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));align-items:start;column-gap:24px;row-gap:calc(48px * var(--k-d));margin:0;padding:0;list-style:none;
  border:0 solid var(--subtle);border-left-color:var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.narrow .grid{column-gap:12px;row-gap:calc(32px * var(--k-d))}
.cell{position:relative;overflow:hidden;min-inline-size:0;margin:-4px;padding:4px}
.cell.moving{overflow:visible;z-index:2}
.cell.leaving{position:absolute;margin:0;z-index:0}

.cell.gone{display:none;clip-path:inset(0 0 100% 0)}
.emptyc{grid-column:span var(--es,2)}
.card{position:relative}
.lift{display:flex;flex-direction:column}

.tile{order:1;position:relative;cursor:pointer;overflow:hidden;aspect-ratio:1/1.15;border-radius:var(--k-r) var(--k-r) 0 0;background:var(--k-tl);transition:background-color .2s}
.narrow .tile{aspect-ratio:1/1.2}
.pk{order:2;position:relative;block-size:var(--pkh)}
.pk i{position:absolute;left:0;right:0;top:2px;block-size:2px;background:var(--k-pgl);transform:scaleX(0);transform-origin:100% 50%;transition:transform 360ms cubic-bezier(.4,0,.2,1)}
.hov .pk i{transform:none;transform-origin:0 50%}
.still .pk i{transition:none}
.txt{order:3;position:relative;padding-top:28px}
.narrow .txt{padding-top:20px}
.r1{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.nm{flex:1 1 auto;min-inline-size:0;margin:0;padding-top:1px;font:500 15.5px/1.3 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;transition:color .2s}
.nl{color:inherit;text-decoration:none}
a.nl{padding-block:3px}
a.nl::after{content:"";position:absolute;inset:0;z-index:1}

.pr{position:relative;flex:none;display:inline-flex;align-items:center;block-size:24px;padding:0 10px 0 20px;border:1px solid var(--k-l2);border-radius:4px;background:var(--k-tl);
  white-space:nowrap;font:500 14px/1 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-tx);rotate:-2deg;transform-origin:9px 50%;transition:background-color .2s,color .2s}
.pr::before{content:"";position:absolute;left:6px;top:calc(50% - 2.5px);inline-size:5px;block-size:5px;border-radius:50%;background:var(--k-pg);box-shadow:inset 0 0 0 1px var(--k-l2)}
.pr::after{content:"";position:absolute;right:calc(100% - 9px);bottom:calc(50% + 2px);inline-size:10px;block-size:18px;border:solid var(--k-l2);border-width:1px 1px 0 0;border-radius:0 10px 0 0}
.pr.wrap{display:inline-block;max-inline-size:100%;block-size:auto;min-block-size:24px;padding-block:4px;white-space:normal;line-height:1.3;overflow-wrap:anywhere}
.r1.stack{display:block}
.r1.stack .pr{margin-top:8px}
.note{margin:6px 0 0;font:400 13.5px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .r1{display:block}
.narrow .pr{block-size:22px;margin-top:8px;font-size:13px}
.narrow .note{font-size:12.5px}
.film{display:flex;inline-size:200%;block-size:100%;transition:transform 480ms cubic-bezier(.65,0,.25,1)}
.ph{flex:0 0 50%;block-size:100%}
.ph.solo{position:relative;flex-basis:100%;inline-size:100%}
.hov.alt .film,.peek .film{transform:translateX(-50%)}
.ph>img{transition:transform 600ms cubic-bezier(0,0,.2,1),filter .2s}
.hov.zoom .ph1>img{transform:scale(1.04)}
.art{position:absolute;inset:0;inline-size:100%;block-size:100%;pointer-events:none}
.obj{position:absolute;inset:0;pointer-events:none;transform-origin:50% calc(100% - 2px)}
.hold{position:absolute;inset:0;transition:transform 420ms cubic-bezier(.3,1.3,.5,1)}
.shm{transition:transform 420ms cubic-bezier(.3,1.3,.5,1)}
.hov.drawn .ph1 .hold{transform:translateY(-6px)}
.hov.drawn .ph1 .shm{transform:translate(2.6px,-2.6px)}
.still .film,.still .hold,.still .shm,.still .ph>img{transition:none}
.still .hov.drawn .ph1 .hold,.still .hov.drawn .ph1 .shm,.still .hov.zoom .ph1>img{transform:none}
.sh{fill:var(--k-ts)}
${GLAZE_CSS}
.cb{fill:var(--k-g5)}.kb{fill:color-mix(in srgb,var(--k-g5) 80%,#3a2a18)}.ko{fill:color-mix(in srgb,var(--k-g5) 90%,#5a4430)}
.s3{fill:none;stroke:var(--k-g3);stroke-width:1.6;stroke-linecap:round}
.h{fill:none;stroke:var(--k-hl);stroke-width:2.2;stroke-linecap:round}
.dk{fill:var(--k-tx);opacity:.15}
.st{fill:color-mix(in srgb,var(--k-g4) 70%,var(--k-tx))}
.sold .tile{background:var(--k-td)}
.sold .ph>img{filter:grayscale(.75)}
.sold .pc [class^="c"]{fill:var(--k-gd)}
.sold .pc [class^="k"],.sold .pc .st{fill:color-mix(in srgb,var(--k-gd) 84%,#000)}
.sold .pc .s3{stroke:var(--k-gd)}
.sold .nm{color:var(--k-mu)}
.sold .pr{background:var(--k-td);color:var(--k-mu)}
.tag{position:absolute;left:12px;top:12px;z-index:2;pointer-events:none;display:inline-flex;align-items:center;max-inline-size:calc(62% - 12px);min-block-size:24px;padding:3px 9px;border-radius:3px;
  background:var(--k-pg);color:var(--k-tx);font:500 10.5px/1.2 ${MONO};letter-spacing:.1em;text-transform:uppercase;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.sold .tag{background:var(--k-tx);color:var(--k-bf)}
.cnum{position:absolute;right:12px;top:17px;z-index:2;pointer-events:none;max-inline-size:calc(34% - 12px);font:500 10.5px/1.2 ${MONO};letter-spacing:.08em;color:var(--k-mu);text-align:right;overflow-wrap:anywhere}
.cnum.num::before{content:"0"}
.narrow .tag{left:8px;top:8px;min-block-size:20px;padding:2px 7px;font-size:9.5px}
.narrow .cnum{right:8px;top:12px;font-size:9.5px}
.bw{position:absolute;left:12px;right:12px;bottom:12px;z-index:2;pointer-events:none}
.bw .add{pointer-events:auto}
.add{position:relative;display:flex;align-items:center;justify-content:center;gap:7px;min-block-size:40px;padding:4px 12px;border-radius:var(--k-r);background:var(--k-tx);color:var(--k-bf);
  font:600 14px/1.2 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transform:translateY(calc(100% + 12px));transition:transform 320ms cubic-bezier(.2,.8,.2,1)}
.hov .add{transform:none;transition-delay:60ms}
.add svg{flex:none;inline-size:10px;block-size:10px}
.bw.below{position:static;margin-top:12px}
.bw.below .add{transform:none;transition:transform 90ms}
.narrow .bw.below .add{min-block-size:36px;font-size:13px}

.ebox{display:flex;flex-direction:column;align-items:center;gap:12px;min-block-size:var(--th,260px);padding:28px 22px 0;border:1.5px dashed var(--k-l2);border-bottom:0;
  border-radius:var(--k-r) var(--k-r) 0 0;background:var(--k-td);text-align:center}
.eart{display:block;flex:none;inline-size:64px;block-size:auto;margin-top:auto}
.eo{fill:none;stroke:var(--k-l2);stroke-width:1.5;stroke-dasharray:4 4}
.et{margin:0;max-inline-size:440px;font:400 24px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.ecta{position:relative;display:inline-flex;align-items:center;gap:8px;min-block-size:40px;padding:6px 18px;border:1.5px solid var(--k-tx);border-radius:var(--k-r);color:var(--k-tx);
  font:600 14px/1.2 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .16s,transform 90ms}
.ecta svg{flex:none;inline-size:14px;block-size:14px}
.hv .ecta:hover{background:var(--k-pg)}
.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:calc(64px * var(--k-d));padding-top:28px;border-top:1px solid var(--k-ln)}
.foot.bare{padding-top:0;min-block-size:2px}
.fnote{flex:0 1 560px;min-inline-size:0;margin:0;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cta{position:relative;display:inline-flex;align-items:center;gap:10px;min-block-size:48px;padding:8px 24px;border-radius:var(--k-r);background:var(--k-ac);color:var(--k-oa);
  font:600 15px/1.2 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s,transform 90ms}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
.hv .cta:hover{background:var(--k-hb);color:var(--k-hf)}
.hv .cta:hover svg{transform:translateX(4px)}
.narrow .foot{display:block}
.narrow .cta{display:flex;justify-content:center;inline-size:100%;margin-top:18px}
.cat:active,.so:active,.ecta:active,.cta:active,.bw.below .add:active,.hov .add:active{transform:scale(.97)}
.head.pend .ein{opacity:0}
.shelf.pend .cat,.shelf.pend .fl,.shelf.pend .slab,.shelf.pend .bar>*{opacity:0}
.foot.pend{opacity:0}
.pendl{opacity:0}
@media print{.ph>img,.obj,.pr,.prow,.bk{translate:none!important;rotate:none!important;scale:none!important;clip-path:none!important}.pr{rotate:-2deg!important}}
`;
  var PLUS = '<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M5 1.2v7.6M1.2 5h7.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var priceOf = (value) => {
    const m = /\d[\d,]*(?:\.\d+)?/.exec(String(value ?? ""));
    return m ? parseFloat(m[0].replace(/,/g, "")) : Infinity;
  };
  var hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
  var matrixOf = (el) => {
    const t = getComputedStyle(el).transform;
    return t && t !== "none" ? new DOMMatrixReadOnly(t) : null;
  };
  var tyOf = (el) => matrixOf(el)?.m42 ?? 0;
  var txOf = (el) => matrixOf(el)?.m41 ?? 0;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 24);
    const railOn = motion.rail !== false, sortOn = motion.sort !== false, countsWanted = motion.counts === true;
    const colCap = String(motion.columns) === "3" ? 3 : 4;
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const PK = narrow ? PLANK.narrow : PLANK.wide;
    const pkh = PK.top + PK.front + PK.edge;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `sr${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const noun = String(config.countNoun ?? "").trim();
    const nounOne = String(config.countNounOne ?? "").trim();
    const pageLang = document.documentElement.lang || void 0;
    const plural = (() => {
      try {
        return new Intl.PluralRules(pageLang);
      } catch {
        return new Intl.PluralRules();
      }
    })();
    const numFmt = (() => {
      try {
        return new Intl.NumberFormat(pageLang);
      } catch {
        return new Intl.NumberFormat();
      }
    })();
    const wordFor = (n) => plural.select(n) === "one" && nounOne || noun || nounOne;
    const countLine = (n) => `${numFmt.format(n)} ${wordFor(n)}`.trim();
    const cats = [];
    for (let n = 0; n < CATS; n++) {
      const name = String(config.categories?.[n]?.name ?? "");
      if (filled(name)) cats.push({ n, name: name.trim() });
    }
    const products = (Array.isArray(config.products) ? config.products : []).slice(0, MAX_PRODUCTS);
    const sampleNames = ctx.sampleNames instanceof Set ? ctx.sampleNames : /* @__PURE__ */ new Set();
    const named = products.map((p) => String(p?.name ?? "").trim()).filter(Boolean);
    const ownShelf = named.length > 0 && named.every((name) => !/^sample\b/i.test(name) && !sampleNames.has(name.toLowerCase()));
    const countsOn = countsWanted && ownShelf && Boolean(noun || nounOne);
    const catOf = (p) => {
      const v = String(p?.cat ?? "").trim();
      if (/^[1-6]$/.test(v)) return cats.some((x) => x.n === Number(v) - 1) ? Number(v) - 1 : null;
      const hit = cats.find((x) => x.name.toLowerCase() === v.toLowerCase());
      return v && hit ? hit.n : null;
    };
    const soldWord = String(config.soldLabel ?? "").trim().toLowerCase();
    const isSold = (p) => Boolean(soldWord) && String(p?.tag ?? "").trim().toLowerCase() === soldWord;
    const options = [];
    const rail = railOn && cats.length > 0;
    if (rail) {
      if (filled(config.allLabel)) options.push({ key: "all", name: String(config.allLabel).trim(), path: "allLabel", n: null });
      for (const x of cats) options.push({ key: x.n, name: x.name, path: `categories.${x.n}.name`, n: x.n });
    }
    const sorts = [];
    for (let n = 0; n < SORTS; n++) {
      const label = String(config.sorts?.[n]?.label ?? "");
      if (filled(label)) sorts.push({ n, label: label.trim() });
    }
    const sortUi = sortOn && sorts.length >= 2;
    const startKey = options.length ? options[0].key : "all";
    const startSort = sortUi ? sorts[0].n : 0;
    let filter = startKey, sortMode = startSort, previewEmpty = false;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.style.setProperty("--k-r6", `${Math.min(radius, 6)}px`);
    chapter.style.setProperty("--k-r10", `${Math.min(radius, 10)}px`);
    for (const [key, value] of [["--pkh", pkh], ["--ptop", PK.top], ["--pfr", PK.front], ["--po", PK.out], ["--bw", PK.bw], ["--bh", PK.bh]]) chapter.style.setProperty(key, `${value}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const headIn = [];
    if (filled(config.eyebrow)) {
      const eb = make("p", "eb");
      const sq = hidden(make("i", "sq ein"));
      const ebt = ctx.text("span", "ebt ein", "eyebrow");
      eb.append(sq, ebt);
      head.append(eb);
      headIn.push(sq, ebt);
    }
    const heading = ctx.text("h2", "heading ein", "heading");
    heading.id = `${id}-h`;
    head.append(heading);
    headIn.push(heading);
    if (filled(config.intro)) {
      const intro = ctx.text("p", "intro ein", "intro");
      head.append(intro);
      headIn.push(intro);
    }
    const shelf = make("div", "shelf");
    shelf.dataset.actBlock = "shelf";
    let railEl = null, catsBox = null, slab = null, fl = null;
    if (rail) {
      railEl = make("aside", "rail");
      let labelId = null;
      if (filled(config.filterLabel)) {
        fl = ctx.text("span", "fl", "filterLabel");
        fl.id = labelId = `${id}-fl`;
        railEl.append(fl);
      }
      catsBox = make("div", "cats");
      catsBox.setAttribute("role", "radiogroup");
      if (labelId) catsBox.setAttribute("aria-labelledby", labelId);
      slab = hidden(make("span", "slab"));
      catsBox.append(slab);
      for (const option of options) {
        const btn = make("button", "cat");
        btn.type = "button";
        btn.setAttribute("role", "radio");
        const dot2 = hidden(make("i", "dot"));
        dot2.append(make("b"));
        btn.append(dot2, ctx.text("span", "cn", option.path));
        option.count = option.key === "all" ? products.length : products.filter((p) => catOf(p) === option.n).length;
        if (countsOn && option.count > 0) btn.append(hidden(make("span", "cc", countLine(option.count))));
        if (countsOn && option.count > 0) btn.setAttribute("aria-label", `${option.name}, ${countLine(option.count)}`);
        option.el = btn;
        catsBox.append(btn);
      }
      railEl.append(catsBox);
      shelf.append(railEl);
    } else shelf.classList.add("norail");
    const main = make("div", "main");
    const bar = make("div", "bar");
    const count = make("p", "count");
    const countMain = make("span", "cm");
    const cw = make("span", "cw");
    countMain.append(cw);
    const nounEls = [];
    if (filled(noun) || filled(nounOne)) countMain.append(document.createTextNode(" "));
    if (filled(noun)) {
      const el = ctx.text("span", "cnn", "countNoun");
      countMain.append(el);
      nounEls.push({ el, one: false });
    }
    if (filled(nounOne)) {
      const el = ctx.text("span", "cnn", "countNounOne");
      countMain.append(el);
      nounEls.push({ el, one: true });
    }
    count.append(countMain);
    const soldNote = make("span", "sn");
    const soldNum = make("span", "snn");
    soldNote.append(hidden(make("span", "sdot", "· ")), soldNum, document.createTextNode(" "), ctx.text("span", "snl", "soldLabel"));
    count.append(soldNote);
    if (countsOn) bar.append(count);
    else {
      bar.classList.add("nocount");
      for (const path of ["countNoun", "countNounOne", "soldLabel"]) if (filled(config[path])) {
        const keep = ctx.text("span", "keep", path);
        keep.setAttribute("aria-hidden", "true");
        bar.append(keep);
      }
    }
    const sortBtns = [];
    let sortsBox = null, underline = null;
    if (sortUi) {
      const sortEl = make("div", "sort");
      let labelId = null;
      if (filled(config.sortLabel)) {
        const sl = ctx.text("span", "sl", "sortLabel");
        sl.id = labelId = `${id}-sl`;
        sortEl.append(sl);
      }
      sortsBox = make("div", "sorts");
      sortsBox.setAttribute("role", "radiogroup");
      if (labelId) sortsBox.setAttribute("aria-labelledby", labelId);
      sortsBox.style.setProperty("--ns", String(sorts.length));
      for (const s of sorts) {
        const btn = make("button", "so");
        btn.type = "button";
        btn.setAttribute("role", "radio");
        const label = ctx.text("span", "sot", `sorts.${s.n}.label`);
        btn.append(label);
        s.el = btn;
        s.label_ = label;
        sortBtns.push(btn);
        sortsBox.append(btn);
      }
      underline = hidden(make("span", "ul"));
      sortsBox.append(underline);
      sortEl.append(sortsBox);
      bar.append(sortEl);
    }
    const live = make("div", "sr-only");
    live.setAttribute("aria-live", "polite");
    bar.append(live);
    if (filled(config.a11y?.sorted)) {
      const keep = ctx.text("span", "keep", "a11y.sorted");
      keep.setAttribute("aria-hidden", "true");
      bar.append(keep);
    }
    main.append(bar);
    const gbox = make("div", "gbox");
    const planks = hidden(make("div", "planks"));
    const grid = make("ul", "grid");
    grid.setAttribute("aria-label", String(config.heading ?? ""));
    gbox.append(planks, grid);
    main.append(gbox);
    shelf.append(main);
    const below = narrow || still;
    const items = [];
    const newItem = (extra) => ({ state: "in", mode: null, links: [], rz: [], pr: null, paint: null, spinOk: false, done: false, tw: null, sp: null, spin: 0, lastU: -1, lastTh: NaN, tagAmp: 1, row: null, col: 0, riseObj: 0, riseImg: 0, shds: [], ...extra });
    products.forEach((p, k2) => {
      const base = `products.${k2}`;
      const n = catOf(p);
      const sold = isSold(p);
      const li = make("li", "cell");
      const card = make("div", "card");
      const lift2 = make("div", "lift");
      card.append(lift2);
      li.append(card);
      const it = newItem({ k: k2, n, li, card, lift: lift2, sold, price: priceOf(p?.price) });
      const txt = make("div", "txt");
      const r1 = make("div", "r1");
      const h3 = make("h3", "nm");
      const href = ctx.href(`${base}.link`);
      const name = String(p?.name ?? "").trim();
      const nl = ctx.text(href ? "a" : "span", "nl", `${base}.name`);
      if (href) {
        nl.href = href;
        it.links.push([nl, href]);
        nl.setAttribute("aria-label", filled(p?.price) ? `${name}, ${String(p.price).trim()}` : name);
      }
      h3.append(nl);
      r1.append(h3);
      if (filled(p?.price)) {
        it.pr = ctx.text("span", "pr", `${base}.price`);
        r1.append(it.pr);
      }
      txt.append(r1);
      if (filled(p?.note)) txt.append(ctx.text("p", "note", `${base}.note`));
      it.txt = txt;
      it.r1 = r1;
      const tile = make("div", "tile");
      const has1 = k2 < SLOTS && hasImg(p?.media), has2 = k2 < SLOTS && hasImg(p?.media2);
      it.riseU = riseUnits(artOf(k2, n));
      const prep = (slot, has, entry, theta) => {
        const img = slot.querySelector("img");
        if (!has) {
          slot.insertAdjacentHTML("afterbegin", artHtml(artOf(k2, n), theta));
          if (img) img.alt = "";
          it.rz.push({ el: slot.querySelector(".obj"), kind: "obj" });
        } else {
          if (img && !filled(entry?.alt)) img.alt = "";
          if (img) it.rz.push({ el: img, kind: "img" });
        }
      };
      let front;
      if (k2 < SLOTS) {
        const film = make("div", "film");
        const s1 = ctx.slot(`${base}.media`, { className: "ph ph1" });
        const s2 = ctx.slot(`${base}.media2`, { className: "ph ph2" });
        prep(s1, has1, p?.media, THETA0);
        prep(s2, has2, p?.media2, THETA0 + 180);
        hidden(s2);
        film.append(s1, s2);
        tile.append(film);
        front = has1 ? null : s1;
      } else {
        const ph = make("div", "ph ph1 solo");
        ph.innerHTML = artHtml(artOf(k2, n), THETA0);
        tile.append(ph);
        it.rz.push({ el: ph.querySelector(".obj"), kind: "obj" });
        front = ph;
      }
      if (front) {
        const svg = front.querySelector("svg.art");
        it.paint = svg ? spinner(svg) : null;
        it.shds = [...front.querySelectorAll(".shd")];
      }
      const drawn = !has1 && !has2;
      card.classList.add(has2 ? "alt" : has1 ? "zoom" : "drawn");
      it.spinOk = drawn && Boolean(it.paint) && hoverable && !still && !lite;
      if (sold) card.classList.add("sold");
      if (filled(p?.tag)) tile.append(ctx.text("span", "tag", `${base}.tag`));
      if (filled(p?.cat)) {
        const cn = hidden(ctx.text("span", "cnum", `${base}.cat`));
        if (/^\d$/.test(String(p.cat).trim())) cn.classList.add("num");
        tile.append(cn);
      }
      if (filled(p?.cta?.text)) {
        const h2 = ctx.href(`${base}.cta.link`);
        const btn = make(h2 ? "a" : "span", "add");
        btn.append(ctx.text("span", "at", `${base}.cta.text`));
        btn.insertAdjacentHTML("beforeend", PLUS);
        if (h2) {
          btn.href = h2;
          it.links.push([btn, h2]);
          btn.setAttribute("aria-label", `${String(p.cta.text).trim()}: ${name}`);
        }
        const bw = make("div", below ? "bw below" : "bw");
        bw.append(btn);
        (below ? txt : tile).append(bw);
      }
      if (href) scope.listen(tile, "click", (event) => {
        if (!event.target.closest(".add")) nl.click();
      });
      const pk = hidden(make("div", "pk"));
      it.glint = make("i");
      pk.append(it.glint);
      lift2.append(txt, tile, pk);
      it.tileEl = tile;
      grid.append(li);
      items.push(it);
    });
    const emptyLi = make("li", "cell emptyc");
    const emptyCard = make("div", "card");
    const emptyLift = make("div", "lift");
    const ebox = make("div", "ebox");
    ebox.append(ctx.text("p", "et", "emptyText"));
    const empty = newItem({ k: -1, n: null, li: emptyLi, card: emptyCard, lift: emptyLift, sold: false, empty: true, tileEl: ebox, txt: null });
    if (filled(config.emptyCta?.text)) {
      const href = ctx.href("emptyCta.link");
      const btn = make(href ? "a" : "span", "ecta");
      if (href) {
        btn.href = href;
        empty.links.push([btn, href]);
      }
      btn.append(ctx.text("span", "bt", "emptyCta.text"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      ebox.append(btn);
    }
    ebox.insertAdjacentHTML("beforeend", EMPTY_JAR);
    const epk = hidden(make("div", "pk"));
    epk.append(make("i"));
    emptyLift.append(ebox, epk);
    emptyCard.append(emptyLift);
    emptyLi.append(emptyCard);
    grid.append(emptyLi);
    const all = [...items, empty];
    const foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
    if (filled(config.cta?.text)) {
      const href = ctx.href("cta.link");
      const btn = make(href ? "a" : "span", "cta");
      if (href) btn.href = href;
      btn.append(ctx.text("span", "bt", "cta.text"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      foot.append(btn);
    }
    if (!foot.childElementCount) foot.classList.add("bare");
    wrap.append(head, shelf, foot);
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), tickOff = null, frameOff = null;
    const active = () => running.size > 0 || items.some((it) => it.tw || it.sp);
    const busy = () => running.size > 0;
    function tick() {
      lastFrame = performance.now();
      if (tickOff) return;
      tickOff = scope.loop((time) => {
        lastFrame = performance.now();
        compute();
        if (!active()) {
          tickOff?.();
          tickOff = null;
        }
      });
    }
    function animate(el, frames, duration, delay = 0, easing = EASE, fill = "backwards") {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill });
      running.add(anim);
      scope.animation(anim);
      const end = () => running.delete(anim);
      anim.addEventListener("finish", end);
      anim.addEventListener("cancel", end);
      tick();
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
      for (const it of items) {
        if (it.tw) {
          it.tw = null;
          it.done = true;
        }
        if (it.sp) {
          it.spin = it.sp.to;
          it.sp = null;
        }
      }
      compute();
    }
    const groups = { cards: /* @__PURE__ */ new Set(), grid: /* @__PURE__ */ new Set(), slab: /* @__PURE__ */ new Set(), ul: /* @__PURE__ */ new Set(), count: /* @__PURE__ */ new Set(), planks: /* @__PURE__ */ new Set() };
    const track = (group, anim) => {
      if (anim) {
        groups[group].add(anim);
        const off = () => groups[group].delete(anim);
        anim.addEventListener("finish", off);
        anim.addEventListener("cancel", off);
      }
      return anim;
    };
    const stopGroup = (group) => {
      for (const anim of [...groups[group]]) anim.cancel();
      groups[group].clear();
    };
    const finishGroup = (group) => {
      for (const anim of [...groups[group]]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      groups[group].clear();
    };
    const onEnd = (anim, fn) => {
      if (!anim) {
        fn();
        return;
      }
      anim.addEventListener("finish", fn);
      anim.addEventListener("cancel", fn);
    };
    let countText = null;
    function paintNoun(value) {
      const useOne = nounOne && (plural.select(value) === "one" || !noun);
      for (const { el, one } of nounEls) {
        const off = one !== Boolean(useOne);
        el.classList.toggle("off", off);
        if (off) el.setAttribute("aria-hidden", "true");
        else el.removeAttribute("aria-hidden");
      }
    }
    function setCount(value, instant) {
      paintNoun(value);
      const text = numFmt.format(value);
      if (text === countText) return;
      const old = cw.firstElementChild;
      finishGroup("count");
      const row = make("span", "", text);
      countText = text;
      if (instant || still || lite || !old) {
        cw.replaceChildren(row);
        return;
      }
      cw.append(row);
      track("count", animate(old, [{ transform: "none" }, { transform: "translateY(-100%)" }], COUNT_MS, 0, EASE, "forwards"));
      const anim = track("count", animate(row, [{ transform: "translateY(100%)" }, { transform: "none" }], COUNT_MS, 0, EASE));
      onEnd(anim, () => {
        if (old.isConnected) old.remove();
      });
    }
    function setSoldNote(n) {
      soldNum.textContent = String(n);
      soldNote.classList.toggle("off", n === 0);
      if (n === 0) soldNote.setAttribute("aria-hidden", "true");
      else soldNote.removeAttribute("aria-hidden");
    }
    let slabNow = null;
    function moveSlab(instant) {
      const option = optionOf(filter);
      if (!slab || !option || narrow) return;
      const to = { y: option.el.offsetTop, h: option.el.offsetHeight };
      const from = slabNow ? { y: tyOf(slab), h: slab.getBoundingClientRect().height || slabNow.h } : null;
      stopGroup("slab");
      slab.style.transform = `translateY(${to.y}px)`;
      slab.style.height = `${to.h}px`;
      slabNow = to;
      if (instant || still || !from || Math.abs(from.y - to.y) < 0.5 && Math.abs(from.h - to.h) < 0.5) return;
      const dir = Math.sign(to.y - from.y);
      track("slab", animate(slab, [
        { transform: `translateY(${from.y}px)`, height: `${from.h}px` },
        { transform: `translateY(${to.y + dir * SLAB_OVER}px)`, height: `${to.h}px`, offset: 0.78 },
        { transform: `translateY(${to.y}px)`, height: `${to.h}px` }
      ], SLAB_MS, 0, SLAB_EASE));
    }
    let ulNow = null;
    function moveUnderline(instant) {
      const s = sorts.find((x) => x.n === sortMode);
      if (!underline || !s) return;
      const label = s.label_;
      const to = { x: label.offsetLeft, w: label.offsetWidth };
      const from = ulNow ? { x: txOf(underline), w: underline.getBoundingClientRect().width || ulNow.w } : null;
      stopGroup("ul");
      const tf = (g) => `translateX(${g.x.toFixed(2)}px) scaleX(${(g.w / 100).toFixed(4)})`;
      underline.style.transform = tf(to);
      ulNow = to;
      if (instant || still || !from || Math.abs(from.x - to.x) < 0.5) return;
      track("ul", animate(underline, [{ transform: tf(from) }, { transform: tf(to) }], UL_MS, 0, SLAB_EASE));
    }
    const plankEls = [];
    function makePlank() {
      const row = make("div", "prow");
      const bl = make("i", "bk l"), br = make("i", "bk r");
      bl.innerHTML = BRACKET_L;
      br.innerHTML = BRACKET_R;
      const plank = make("div", "plank");
      const pf = make("div", "pf");
      plank.append(make("div", "pt"), pf, make("div", "pe"));
      row.append(bl, br, plank);
      planks.append(row);
      const pl = { row, bl, br, pf, w: -1, ri: -1, y: null, shown: true, R: -1 };
      plankEls.push(pl);
      return pl;
    }
    let rows = [], vh = window.innerHeight, maxS = 0, gTop = 0, cols = 4;
    function measureRows() {
      vh = window.innerHeight;
      maxS = Math.max(0, document.documentElement.scrollHeight - vh);
      gTop = grid.getBoundingClientRect().top + window.scrollY;
      const list = all.filter((it) => it.state === "in");
      const found = [];
      for (const it of list) {
        const top = it.li.offsetTop;
        let g = found.find((r) => Math.abs(r.top - top) < 2);
        if (!g) found.push(g = { top, items: [] });
        g.items.push(it);
      }
      found.sort((a, b) => a.top - b.top);
      rows = found.map((g, ri) => {
        g.items.sort((a, b) => a.li.offsetLeft - b.li.offsetLeft);
        let py = 0, th = 0;
        for (const it of g.items) {
          const t = it.tileEl, y = it.li.offsetTop + it.card.offsetTop + t.offsetTop + t.offsetHeight;
          if (y > py) {
            py = y;
            th = t.offsetHeight;
          }
        }
        const row = { ri, items: g.items, py, th, docY: gTop + py, tileDocY: gTop + py - th, pl: null };
        g.items.forEach((it, i) => {
          it.row = row;
          it.col = i;
          const w = it.tileEl.offsetWidth, h = it.tileEl.offsetHeight;
          it.riseObj = it.riseU * w / 100 + 8;
          it.riseImg = h + 8;
          it.lastU = -1;
        });
        return row;
      });
    }
    function placePlanks(mode) {
      const gw = grid.clientWidth, w = gw + 2 * PK.out;
      const animated = mode === "filter" && !still && !lite;
      rows.forEach((row, i) => {
        const pl = plankEls[i] || makePlank();
        row.pl = pl;
        const wasHidden = !pl.shown;
        if (pl.out) {
          pl.out.cancel();
          pl.out = null;
        }
        pl.row.style.display = "";
        const moved = pl.y !== null && Math.abs(pl.y - row.py) > 0.5;
        pl.row.classList.toggle("mv", animated && !wasHidden && moved);
        pl.row.style.transform = `translateY(${(row.py - 0.5).toFixed(2)}px)`;
        pl.y = row.py;
        if (Math.abs(pl.w - w) > 0.5 || pl.ri !== i) {
          pl.pf.innerHTML = grainSvg(w, PK.front, i, narrow);
          pl.w = w;
          pl.ri = i;
        }
        pl.shown = true;
        pl.R = -1;
        pl.fresh = wasHidden;
      });
      for (let i = rows.length; i < plankEls.length; i++) {
        const pl = plankEls[i];
        if (!pl.shown) continue;
        pl.shown = false;
        pl.R = -1;
        if (animated) {
          const anim = track("planks", animate(pl.row, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }], PLANK_OUT, 0, SINK_EASE, "forwards"));
          pl.out = anim;
          onEnd(anim, () => {
            if (!pl.shown) pl.row.style.display = "none";
            if (pl.out === anim) {
              pl.out = null;
              anim.cancel();
            }
          });
        } else pl.row.style.display = "none";
      }
      if (animated) scope.later(() => {
        for (const pl of plankEls) pl.row.classList.remove("mv");
      }, FLIP_MS + 60);
    }
    function markDoneUpTo(line) {
      for (const row of rows) if (row.docY < line) for (const it of row.items) it.done = true;
    }
    const thetaAmp = narrow ? 0.7 : 1;
    let exact = false;
    function paintPlank(row, R) {
      const pl = row.pl;
      if (!pl || pl.R >= 0 && (R === pl.R || !exact && Math.abs(R - pl.R) < 2e-3 && R > 0 && R < 1)) return;
      pl.R = R;
      const e = outCubic(clamp(R / 0.28));
      pl.row.style.clipPath = e >= 0.999 ? "" : `inset(0 ${((1 - e) * 100).toFixed(2)}% 0 0)`;
      const a = (1 - outCubic(clamp((R - 0.18) / 0.18))) * 80;
      pl.bl.style.rotate = a > 0.05 ? `${(-a).toFixed(2)}deg` : "";
      pl.br.style.rotate = a > 0.05 ? `${a.toFixed(2)}deg` : "";
    }
    function paintItem(it, u) {
      if (u === it.lastU || !exact && it.lastU >= 0 && Math.abs(u - it.lastU) < 2e-3 && u > 0 && u < 1) return;
      it.lastU = u;
      const e = outCubic(clamp(u / 0.72));
      const wob = lite ? 0 : wobbleAt(u);
      for (const r of it.rz) {
        const ty = (1 - e) * (r.kind === "img" ? it.riseImg : it.riseObj);
        r.el.style.translate = ty > 0.05 ? `0 ${ty.toFixed(2)}px` : "";
        if (lite) continue;
        if (r.kind === "obj") r.el.style.rotate = Math.abs(wob) > 5e-3 ? `${wob.toFixed(3)}deg` : "";
        else {
          const sc = u < 0.72 ? 1.035 : 1.035 - 0.035 * (u - 0.72) / 0.28;
          r.el.style.scale = sc > 1.0005 ? sc.toFixed(4) : "";
        }
      }
      if (it.pr && !lite) {
        const p = clamp((u - 0.55) / 0.15);
        it.pr.style.clipPath = p >= 1 ? "" : p <= 0 ? "inset(50%)" : `inset(-12px ${((1 - p) * 100).toFixed(1)}% -2px -2px)`;
        let ang = u < 0.7 ? -16 : u < 0.85 ? -16 + 21 * smooth((u - 0.7) / 0.15) : 5 - 7 * smooth((u - 0.85) / 0.15);
        ang = -2 + (ang + 2) * it.tagAmp;
        it.pr.style.rotate = Math.abs(ang + 2) < 0.01 ? "" : `${ang.toFixed(2)}deg`;
      }
    }
    function compute() {
      if (still) return;
      const now = performance.now(), y = window.scrollY;
      for (const row of rows) {
        const done = row.items.some((it) => it.done);
        let R = 1;
        if (!done) {
          const s0 = row.docY - R_AT * vh;
          const s1 = Math.min(row.docY - R_TO * vh, maxS);
          R = s0 >= maxS ? 1 : clamp((y - s0) / Math.max(1, s1 - s0));
        }
        const T = clamp((y - (row.tileDocY - R_AT * vh)) / (T_SPAN * vh));
        paintPlank(row, lite ? 1 : R);
        for (const it of row.items) {
          let u;
          if (it.tw) {
            u = clamp((now - it.tw.start) / it.tw.dur);
            if (u >= 1) {
              it.tw = null;
              it.done = true;
            }
          } else if (it.done) u = 1;
          else u = clamp((R - U_FROM - STAG * it.col / Math.max(cols - 1, 1)) / U_LEN);
          paintItem(it, u);
          if (!it.paint || lite) continue;
          if (it.sp) {
            const q = clamp((now - it.sp.start) / it.sp.dur);
            it.spin = it.sp.from + (it.sp.to - it.sp.from) * spinEase(q);
            if (q >= 1) it.sp = null;
          }
          const th = THETA0 - SWING * thetaAmp + 2 * SWING * thetaAmp * T + it.spin;
          if (!(Math.abs(th - it.lastTh) < (exact ? 1e-6 : 0.3))) {
            it.paint(th);
            it.lastTh = th;
          }
        }
      }
    }
    const request = () => {
      if (tickOff || frameOff) return;
      frameOff = scope.frame(() => {
        frameOff = null;
        compute();
      });
    };
    function spinTo(it, to, dur) {
      if (!it.spinOk) return;
      if (Math.abs(it.spin - to) < 0.01 && !it.sp) return;
      it.sp = { from: it.spin, to, start: performance.now(), dur };
      tick();
    }
    const optionOf = (key) => options.find((o) => o.key === key) || null;
    const inFilter = (it, key) => key === "all" || it.n === key;
    function sortList(list) {
      if (sortMode === 0) return list.slice();
      const up = sortMode === 1;
      return list.slice().sort((a, b) => {
        const fa = Number.isFinite(a.price), fb = Number.isFinite(b.price);
        if (fa !== fb) return fa ? -1 : 1;
        if (!fa) return a.k - b.k;
        return (up ? a.price - b.price : b.price - a.price) || a.k - b.k;
      });
    }
    function wantList() {
      if (previewEmpty) return [empty];
      const list = items.filter((it) => inFilter(it, filter));
      return list.length ? sortList(list) : [empty];
    }
    const park = (it, on) => {
      it.state = on ? "in" : "gone";
      it.li.classList.toggle("gone", !on);
      it.li.classList.remove("leaving", "moving");
      it.li.style.left = it.li.style.top = it.li.style.width = it.li.style.height = "";
      it.li.inert = !on;
      if (on) it.li.removeAttribute("aria-hidden");
      else it.li.setAttribute("aria-hidden", "true");
      for (const [el, href] of it.links) {
        if (on) el.setAttribute("href", href);
        else el.removeAttribute("href");
      }
      if (!on) {
        it.card.classList.remove("hov", "peek");
        it.tw = null;
        it.sp = null;
        it.spin = 0;
        it.lastTh = NaN;
      }
    };
    const byPlace = (a, b) => a.li.offsetTop - b.li.offsetTop || a.li.offsetLeft - b.li.offsetLeft;
    const cardPos = (it) => ({ x: it.li.offsetLeft + it.card.offsetLeft, y: it.li.offsetTop + it.card.offsetTop });
    function announce(kind) {
      if (kind === "sort") {
        const s = sorts.find((x) => x.n === sortMode);
        const tpl = String(config.a11y?.sorted ?? "").trim();
        live.textContent = s ? tpl ? tpl.split("{label}").join(s.label) : s.label : "";
        return;
      }
      const option = optionOf(filter);
      const n = previewEmpty ? 0 : items.filter((it) => inFilter(it, filter)).length;
      live.textContent = countsOn ? `${option ? option.name : ""}: ${countLine(n)}`.trim() : option ? option.name : "";
    }
    function paintControls() {
      const current = optionOf(filter);
      for (const o of options) {
        const on = o === current;
        o.el.setAttribute("aria-checked", String(on));
        o.el.tabIndex = on ? 0 : -1;
      }
      for (const s of sorts) if (s.el) {
        const on = s.n === sortMode;
        s.el.setAttribute("aria-checked", String(on));
        s.el.tabIndex = on ? 0 : -1;
      }
    }
    function apply({ instant = false, kind = "filter" } = {}) {
      const wanted = wantList();
      const wantSet = new Set(wanted);
      paintControls();
      setCount(wanted[0] === empty ? 0 : wanted.length, instant);
      setSoldNote(wanted.filter((it) => it.sold).length);
      if (kind === "filter") moveSlab(instant);
      else moveUnderline(instant);
      if (instant || still) {
        stopGroup("cards");
        stopGroup("grid");
        stopGroup("planks");
        wanted.forEach((it, i) => {
          it.li.style.order = String(i);
        });
        for (const it of all) {
          it.card.style.transform = "";
          it.mode = null;
          park(it, wantSet.has(it));
        }
        grid.style.height = "";
        layoutGrid();
        measureRows();
        placePlanks("instant");
        markDoneUpTo(window.scrollY + vh);
        compute();
        return;
      }
      const gbox0 = grid.getBoundingClientRect(), h0 = gbox0.height;
      const first = /* @__PURE__ */ new Map();
      for (const it of all) if (it.state !== "gone") {
        const r = it.card.getBoundingClientRect();
        first.set(it, { x: r.left - gbox0.left, y: r.top - gbox0.top, lx: it.li.offsetLeft, ly: it.li.offsetTop, lw: it.li.offsetWidth, lh: it.li.offsetHeight, state: it.state });
      }
      stopGroup("cards");
      stopGroup("grid");
      for (const it of all) {
        it.card.style.transform = "";
        it.li.classList.remove("moving");
        it.mode = null;
      }
      const leaving = [], staying = [], entering = [];
      for (const it of all) {
        const f2 = first.get(it), on = wantSet.has(it);
        if (on) {
          if (f2 && f2.state === "in") staying.push(it);
          else entering.push(it);
          park(it, true);
        } else if (f2 && f2.state === "in") leaving.push({ it, f: f2 });
        else park(it, false);
      }
      wanted.forEach((it, i) => {
        it.li.style.order = String(i);
      });
      for (const { it, f: f2 } of leaving) {
        it.state = "leaving";
        it.li.classList.remove("gone");
        it.li.classList.add("leaving");
        Object.assign(it.li.style, { left: `${f2.lx}px`, top: `${f2.ly}px`, width: `${f2.lw}px`, height: `${f2.lh}px` });
        it.li.inert = true;
        it.li.setAttribute("aria-hidden", "true");
        it.card.classList.remove("hov", "peek");
        it.tw = null;
        it.sp = null;
        for (const [el] of it.links) el.removeAttribute("href");
      }
      layoutGrid();
      measureRows();
      placePlanks("filter");
      const h1 = grid.offsetHeight;
      staying.sort(byPlace);
      staying.forEach((it, i) => {
        const f2 = first.get(it), now = cardPos(it);
        const dx = f2.x - now.x, dy = f2.y - now.y;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
        const delay = lite ? 0 : kind === "sort" ? Math.min(i * SORT_STEP, SORT_MAX) : FLIP_AT;
        it.li.classList.add("moving");
        it.mode = "flip";
        const anim = track("cards", animate(it.card, [{ transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)` }, { transform: "none" }], FLIP_MS, delay, FLIP_EASE));
        onEnd(anim, () => {
          it.li.classList.remove("moving");
          if (it.mode === "flip") it.mode = null;
        });
        if (lite) return;
        track("cards", animate(it.lift, [{ transform: "none" }, { transform: `translateY(-${LIFT_PX}px)`, offset: 0.5 }, { transform: "none" }], FLIP_MS, delay, "ease-in-out"));
        for (const g of it.shds) track("cards", animate(g, [{ opacity: 1 }, { opacity: 0.4, offset: 0.5 }, { opacity: 1 }], FLIP_MS, delay, "ease-in-out"));
      });
      for (const { it } of leaving) {
        const done = () => {
          if (it.state === "leaving") park(it, false);
        };
        if (lite) {
          done();
          continue;
        }
        const list = [];
        for (const r of it.rz) list.push(track("cards", animate(r.el, [{ translate: "0 110%" }], LEAVE_MS, 0, SINK_EASE, "forwards")));
        if (it.txt) list.push(track("cards", animate(it.txt, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], LEAVE_MS, 0, SINK_EASE, "forwards")));
        const last = track("cards", animate(it.tileEl, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(100% 0 0 0)" }], LEAVE_MS, 40, SINK_EASE, "forwards"));
        list.push(last);
        if (last) last.addEventListener("finish", () => {
          done();
          for (const a of list) a?.cancel();
        });
        else done();
      }
      const line = window.scrollY + vh;
      entering.sort(byPlace);
      const show = entering.filter((it) => it.row && it.row.docY < line);
      const step = show.length > 1 ? Math.min(ENTER_STEP, ENTER_SPREAD / (show.length - 1)) : 0;
      const t0 = performance.now();
      show.forEach((it, i) => {
        if (lite) return;
        const delay = ENTER_AT + i * step;
        track("cards", animate(it.tileEl, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], BOARD_MS, delay, EASE));
        if (it.txt) track("cards", animate(it.txt, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], BOARD_MS, delay, EASE));
        it.tw = { start: t0 + delay + 60, dur: ENTER_MS };
      });
      for (const it of entering) if (!show.includes(it)) {
        it.done = false;
        it.lastU = -1;
      }
      for (const row of rows) {
        if (!row.pl?.fresh || row.docY >= line || lite) continue;
        track("planks", animate(row.pl.row, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], PLANK_IN, PLANK_AT, "cubic-bezier(.25,.8,.3,1)"));
        track("planks", animate(row.pl.bl, [{ rotate: "-80deg" }, { rotate: "0deg" }], PLANK_IN, PLANK_AT + 120, "cubic-bezier(.3,1.25,.5,1)"));
        track("planks", animate(row.pl.br, [{ rotate: "80deg" }, { rotate: "0deg" }], PLANK_IN, PLANK_AT + 120, "cubic-bezier(.3,1.25,.5,1)"));
      }
      markDoneUpTo(line);
      if (Math.abs(h1 - h0) > 0.5) {
        const anim = track("grid", animate(grid, [{ height: `${h0}px` }, { height: `${h1}px` }], HEIGHT_MS, h1 < h0 && !lite ? FLIP_AT : 0, EASE));
        if (anim) anim.addEventListener("finish", () => relayout());
      } else scope.later(() => {
        if (!groups.grid.size) relayout();
      }, FLIP_AT + FLIP_MS + 40);
      compute();
    }
    function setFilter(key, { instant = false, say = false } = {}) {
      if (key !== "all" && !optionOf(key)) return;
      filter = key;
      apply({ instant, kind: "filter" });
      if (say) announce("filter");
    }
    function setSort(mode, { instant = false, say = false } = {}) {
      sortMode = mode;
      apply({ instant, kind: "sort" });
      if (say) announce("sort");
    }
    function roving(list, onPick) {
      list.forEach((btn, i) => {
        scope.listen(btn, "click", () => onPick(i));
        scope.listen(btn, "keydown", (event) => {
          const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
          let to = null;
          if (event.key in keys) to = clamp(i + keys[event.key], 0, list.length - 1);
          else if (event.key === "Home") to = 0;
          else if (event.key === "End") to = list.length - 1;
          if (to === null) return;
          event.preventDefault();
          if (to !== i) {
            onPick(to);
            list[to].focus();
          }
        });
      });
    }
    roving(options.map((o) => o.el), (i) => {
      const was = previewEmpty;
      previewEmpty = false;
      if (options[i].key !== filter || was) setFilter(options[i].key, { say: true });
    });
    roving(sortBtns, (i) => {
      if (sorts[i].n !== sortMode) setSort(sorts[i].n, { say: true });
    });
    const setHov = (it, on) => {
      if (on && it.state !== "in") return;
      const was = it.card.classList.contains("hov");
      it.card.classList.toggle("hov", on);
      if (was === on) return;
      spinTo(it, on ? 180 : 0, on ? SPIN_IN : SPIN_OUT);
      if (on && it.pr && !still && !lite && it.lastU >= 1) {
        animate(it.pr, [{ transform: "rotate(0deg)" }, { transform: `rotate(${(8 * it.tagAmp).toFixed(2)}deg)`, offset: 0.35 }, { transform: `rotate(${(-2 * it.tagAmp).toFixed(2)}deg)`, offset: 0.72 }, { transform: "rotate(0deg)" }], SWAY_MS, 0, "ease-in-out", "none");
      }
    };
    for (const it of items) {
      if (hoverable) {
        scope.listen(it.card, "pointerenter", (event) => {
          if (event.pointerType === "mouse" || event.pointerType === "pen") setHov(it, true);
        });
        scope.listen(it.card, "pointerleave", () => setHov(it, false));
      }
      if (!narrow) {
        scope.listen(it.card, "focusin", () => setHov(it, true));
        scope.listen(it.card, "focusout", (event) => {
          if (!it.card.contains(event.relatedTarget)) setHov(it, false);
        });
      }
    }
    const rise14 = (el, delay, dur = IN_MS) => animate(el, [
      { opacity: 0, transform: `translateY(${IN_PX}px)` },
      { opacity: 1, transform: `translateY(${IN_PX * 0.4}px)`, offset: 0.4 },
      { opacity: 1, transform: "none" }
    ], dur, delay, EASE);
    const liteIn = (el) => animate(el, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
    function playHead(instant) {
      if (instant || still) return;
      if (lite) {
        liteIn(head);
        return;
      }
      headIn.forEach((el, i) => rise14(el, i * IN_STEP));
    }
    function playShelf(instant) {
      if (instant || still) return;
      if (lite) {
        liteIn(shelf);
        return;
      }
      if (fl) animate(fl, [{ opacity: 0, transform: `translateX(-${ROW_IN_PX}px)` }, { opacity: 1, transform: `translateX(-${ROW_IN_PX * 0.4}px)`, offset: 0.4 }, { opacity: 1, transform: "none" }], 420, 0, EASE);
      options.forEach((o, i) => animate(o.el, [
        { opacity: 0, transform: `translateX(-${ROW_IN_PX}px)` },
        { opacity: 1, transform: `translateX(-${ROW_IN_PX * 0.4}px)`, offset: 0.4 },
        { opacity: 1, transform: "none" }
      ], 420, (i + 1) * ROW_IN_STEP, EASE));
      if (slab && slabNow && !narrow) {
        const y = `translateY(${slabNow.y}px)`;
        animate(slab, [{ opacity: 0, transform: `${y} scaleX(0)` }, { opacity: 1, transform: `${y} scaleX(.3)`, offset: 0.25 }, { opacity: 1, transform: `${y} scaleX(1)` }], 380, 120 + options.findIndex((o) => o.key === filter) * ROW_IN_STEP, "cubic-bezier(.25,.8,.3,1)");
      }
      for (const el of bar.children) if (el !== live && !el.classList.contains("keep")) rise14(el, 60, 420);
    }
    function playFoot(instant) {
      if (instant || still) return;
      if (lite) {
        liteIn(foot);
        return;
      }
      rise14(foot, 0);
    }
    const pendCls = lite ? "pendl" : "pend";
    const entries = [
      { key: "head", el: head, pend: head, play: playHead, top: 0, h: 0 },
      { key: "shelf", el: grid, pend: shelf, play: playShelf, top: 0, h: 0 },
      { key: "foot", el: foot, pend: foot, play: playFoot, top: 0, h: 0 }
    ];
    for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
    function begin(entry, instant) {
      entry.state = "done";
      memo.add(entry.key);
      entry.pend.classList.remove(pendCls);
      entry.play(instant);
    }
    function measureEntries() {
      const y = window.scrollY;
      for (const entry of entries) {
        const r = entry.el.getBoundingClientRect();
        entry.top = r.top + y;
        entry.h = r.height;
      }
    }
    function prime() {
      if (still) {
        for (const entry of entries) {
          entry.state = "done";
          memo.add(entry.key);
        }
        return;
      }
      for (const entry of entries) {
        if (entry.state === "done") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          entry.pend.classList.add(pendCls);
        } else if (r.bottom > 0) begin(entry, false);
        else {
          entry.state = "done";
          memo.add(entry.key);
        }
      }
    }
    function triggers(instant) {
      const y = window.scrollY;
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const top = entry.top - y;
        if (top + entry.h <= 0) begin(entry, true);
        else if (vh - top >= SHOW_AT[entry.key] * Math.min(entry.h || 1, vh)) begin(entry, instant);
      }
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") begin(entry, true);
      finishAll();
      for (const it of all) it.mode = null;
    }
    function layoutGrid() {
      const w = grid.clientWidth || main.clientWidth;
      cols = narrow ? 2 : Math.min(colCap, w >= 900 ? 4 : w >= 640 ? 3 : 2);
      const gap = narrow ? 12 : 24, cwid = Math.max(100, (w - gap * (cols - 1)) / cols);
      grid.style.setProperty("--cols", String(cols));
      grid.style.setProperty("--cw", `${cwid.toFixed(1)}px`);
      grid.style.setProperty("--th", `${(cwid * (narrow ? 1.2 : 1.15)).toFixed(1)}px`);
      emptyLi.style.setProperty("--es", String(Math.min(2, cols)));
      for (const it of items) if (it.pr) it.pr.classList.remove("wrap");
      for (const it of items) if (it.pr && it.pr.offsetWidth > cwid) it.pr.classList.add("wrap");
      for (const it of items) {
        if (!it.pr) continue;
        const tw = Math.min(it.pr.offsetWidth, cwid);
        const stack2 = narrow || tw > 0.4 * cwid;
        if (!narrow) it.r1.classList.toggle("stack", stack2);
        it.tagAmp = stack2 ? clamp(Math.asin(Math.min(1, 6 / Math.max(tw, 1))) * (180 / Math.PI) / 14, 0.25, 1) : 1;
      }
    }
    function layout() {
      layoutGrid();
      if (railEl) railEl.classList.toggle("free", window.innerHeight < 520 || railEl.offsetHeight > window.innerHeight - 120);
      if (!groups.slab.size) moveSlab(true);
      if (!groups.ul.size) moveUnderline(true);
      measureRows();
      placePlanks("instant");
      measureEntries();
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * vh;
      prevY = eventY = y;
      lastEventAt = performance.now();
      settled = false;
      if (!still) {
        if (jump) {
          triggers(true);
          finishAll();
        } else triggers(false);
      }
      request();
    }, { passive: true });
    let settled = true;
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (!settled && now - lastEventAt > 120 && !active()) {
        settled = true;
        exact = true;
        compute();
        exact = false;
      }
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        lastEventAt = now;
        if (!still) {
          triggers(true);
          finishAll();
        }
        compute();
      } else if (active() && now - lastFrame > STALL) finishAll();
      else if (now - lastEventAt > 300 && !busy() && !still) {
        const ms = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const gt = grid.getBoundingClientRect().top + y;
        if (Math.abs(ms - maxS) > 1 || Math.abs(gt - gTop) > 1 || window.innerHeight !== vh) relayout();
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      const y = window.scrollY;
      if (!groups.grid.size) grid.style.height = "";
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
      compute();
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
          if (!busy()) relayout();
        }
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive && !busy()) relayout();
    });
    lastW = chapter.clientWidth;
    layoutGrid();
    apply({ instant: true });
    layout();
    markDoneUpTo(window.scrollY + vh);
    prime();
    compute();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clearHover = () => {
      for (const it of items) {
        it.card.classList.remove("hov", "peek");
        it.sp = null;
        it.spin = 0;
      }
    };
    const snapHover = (it, peek = false) => {
      chapter.classList.add("now");
      it.card.classList.add("hov");
      if (peek) it.card.classList.add("peek");
      if (it.spinOk && !peek) {
        it.sp = null;
        it.spin = 180;
      }
      void it.card.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 60);
    };
    function resetState({ key = startKey, sort = startSort, emptyPreview = false } = {}) {
      settleAll();
      clearHover();
      previewEmpty = emptyPreview;
      sortMode = sort;
      filter = key === "all" || optionOf(key) ? key : startKey;
      apply({ instant: true, kind: "filter" });
      moveUnderline(true);
      layout();
    }
    const settleAt = (y) => {
      markDoneUpTo(y + window.innerHeight);
      for (const it of all) it.lastU = -1;
      for (const it of items) it.lastTh = NaN;
      compute();
    };
    const firstCatWithItems = (wantN) => optionOf(wantN) && items.some((it) => it.n === wantN) ? wantN : cats.find((x) => optionOf(x.n) && items.some((it) => it.n === x.n))?.n ?? startKey;
    function posFor(key) {
      const h = window.innerHeight;
      let y;
      if (key === "head") y = docTop(chapter);
      else if (key === "foot") y = docTop(foot) - 0.45 * h;
      else if (key === "shelf" || key === "grid" || key === "card-hover") y = docTop(shelf) - 0.1 * h;
      else y = docTop(shelf) - 0.08 * h;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - h));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      if (key === "filtered") resetState({ key: options.length ? firstCatWithItems(1) : startKey });
      else if (key === "sorted") resetState({ sort: sorts.length >= 2 && sortUi ? sorts[1].n : startSort });
      else if (key === "empty") {
        const lonely = cats.find((x) => optionOf(x.n) && !items.some((it) => it.n === x.n));
        if (lonely) resetState({ key: lonely.n });
        else resetState({ emptyPreview: true });
      } else resetState();
      if (key === "card-hover") {
        const it = items.find((x) => x.state === "in");
        if (it) snapHover(it);
      }
      const y = posFor(key);
      settleAt(y);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const scrollToY = (y) => {
      if (y !== null) {
        settleAt(y);
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastEventAt = performance.now();
        compute();
      }
    };
    const reveal = (path) => {
      const key = String(path || "");
      const pm = /^products\.(\d+)(?:\.(.+))?$/.exec(key);
      const cm = /^categories\.(\d+)\./.exec(key);
      const sm = /^sorts\.(\d+)\./.exec(key);
      if (pm && items[Number(pm[1])]) {
        const it = items[Number(pm[1])];
        resetState({ key: optionOf("all") ? "all" : it.n !== null && optionOf(it.n) ? it.n : startKey });
        if (it.state === "in") snapHover(it, pm[2] === "media2");
        const h = window.innerHeight;
        const y = it.row ? it.row.docY - 0.55 * h : docTop(it.card) + it.card.offsetHeight / 2 - h / 2;
        scrollToY(Math.min(maxScroll(), Math.max(0, y)));
      } else if (cm) {
        const n = Number(cm[1]);
        resetState({ key: optionOf(n) ? n : startKey });
        scrollToY(posFor("filtered"));
      } else if (sm) {
        const n = Number(sm[1]);
        resetState({ sort: sortUi && sorts.some((s) => s.n === n) ? n : startSort });
        scrollToY(posFor("sorted"));
      } else if (/^(emptyText|emptyCta)(\.|$)/.test(key)) scrollToY(locate("empty"));
      else if (/^(footnote|cta)(\.|$)/.test(key)) scrollToY(locate("foot"));
      else if (/^(filterLabel|allLabel|countNoun|countNounOne|sortLabel|soldLabel)$/.test(key) || key === "a11y.sorted") scrollToY(locate("shelf"));
      else scrollToY(locate("head"));
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/shelf-rise-shop-grid/src/index.js
  var defaults = {
    "eyebrow": "Shop the studio",
    "heading": "Made by hand, fired twice, ready for your table",
    "intro": "Small batches from our two-wheel studio. Every glaze runs a little differently, so no two pieces are quite the same.",
    "filterLabel": "Shop by",
    "allLabel": "All",
    "categories": [
      {
        "name": "Mugs & Cups"
      },
      {
        "name": "Bowls"
      },
      {
        "name": "Plates"
      },
      {
        "name": "Vases"
      },
      {
        "name": "Sets"
      },
      {
        "name": ""
      }
    ],
    "countNoun": "pieces",
    "countNounOne": "piece",
    "sortLabel": "Sort",
    "sorts": [
      {
        "label": "Featured"
      },
      {
        "label": "Price, low"
      },
      {
        "label": "Price, high"
      }
    ],
    "soldLabel": "Sold out",
    "products": [
      {
        "name": "Morning Mug",
        "cat": "1",
        "price": "$38",
        "note": "Cobalt · 12 oz",
        "tag": "New",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Short Tumbler",
        "cat": "1",
        "price": "$30",
        "note": "Celadon · 8 oz",
        "tag": "",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Latte Cup",
        "cat": "1",
        "price": "$34",
        "note": "Iron red · 10 oz",
        "tag": "Last few",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Ramen Bowl",
        "cat": "2",
        "price": "$56",
        "note": "Persimmon · 7 in",
        "tag": "",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Cereal Bowl",
        "cat": "2",
        "price": "$42",
        "note": "Oat speckle · 6 in",
        "tag": "",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Nesting Bowls, set of 3",
        "cat": "5",
        "price": "$118",
        "note": "Cobalt, oat & persimmon",
        "tag": "",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Dinner Plate",
        "cat": "3",
        "price": "$48",
        "note": "Oat speckle · 10.5 in",
        "tag": "",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Side Plate",
        "cat": "3",
        "price": "$36",
        "note": "Celadon · 8 in",
        "tag": "Sold out",
        "link": "#",
        "cta": {
          "text": "Notify me",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Serving Platter",
        "cat": "3",
        "price": "$95",
        "note": "Iron red · 14 in",
        "tag": "",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Bud Vase",
        "cat": "4",
        "price": "$44",
        "note": "Butter yellow · 5 in tall",
        "tag": "",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Bottle Vase",
        "cat": "4",
        "price": "$78",
        "note": "Cobalt drip · 11 in tall",
        "tag": "New",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "name": "Table for Two",
        "cat": "5",
        "price": "$210",
        "note": "2 plates, 2 bowls, 2 mugs",
        "tag": "",
        "link": "#",
        "cta": {
          "text": "Add",
          "link": "#"
        },
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        },
        "media2": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      }
    ],
    "emptyText": "Nothing on this shelf right now.",
    "emptyCta": {
      "text": "Ask about a custom piece",
      "link": "#"
    },
    "footnote": "Pieces ship in 3–5 days, wrapped in recycled paper. Free studio pickup on Saturdays.",
    "cta": {
      "text": "Visit the studio",
      "link": "#"
    },
    "a11y": {
      "sorted": "Sorted: {label}"
    },
    "style": {
      "paper": "#f5f0e8",
      "ink": "#221d18",
      "muted": "#6a6057",
      "tile": "#ebe3d6",
      "tileDim": "#e0dbd3",
      "tileShadow": "#d6ccbd",
      "shelf": "#9c6a43",
      "tint": "#e6dccb",
      "line": "#d8cdbd",
      "line2": "#a89c8c",
      "accent": "#b9472a",
      "onAccent": "#fbf7f1",
      "glaze1": "#2a48b0",
      "glaze2": "#e36a3c",
      "glaze3": "#93b39c",
      "glaze4": "#8e3b26",
      "glaze5": "#e9dfcd",
      "glaze6": "#e8c25a",
      "glazeDim": "#c9c2b8",
      "base": "#f7f5f0",
      "text": "#1d1b20",
      "subtle": "#5e5a63",
      "rule": "#ddd8cf",
      "highlight": "#b4532a",
      "surface": "#fffdf9"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 6,
      "rail": true,
      "sort": true,
      "counts": false,
      "columns": "auto"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = { "sampleNames": /* @__PURE__ */ new Set(["morning mug", "short tumbler", "latte cup", "ramen bowl", "cereal bowl", "nesting bowls, set of 3", "dinner plate", "side plate", "serving platter", "bud vase", "bottle vase", "table for two", "espresso cup", "pasta bowl", "salad plate", "ikebana dish", "pour-over set", "stacking mug", "rice bowl", "butter dish", "pitcher vase", "dipping bowls, set of 4", "travel cup", "large fruit bowl"]) };
  var { tagName, mount } = defineElement({
    tag: "vt-shelf-rise-shop-grid",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 180 }, { "path": "filterLabel", "maxLength": 20 }, { "path": "allLabel", "maxLength": 14 }, { "path": "categories.0.name", "maxLength": 20 }, { "path": "categories.1.name", "maxLength": 20 }, { "path": "categories.2.name", "maxLength": 20 }, { "path": "categories.3.name", "maxLength": 20 }, { "path": "categories.4.name", "maxLength": 20 }, { "path": "categories.5.name", "maxLength": 20 }, { "path": "countNoun", "maxLength": 16 }, { "path": "countNounOne", "maxLength": 16 }, { "path": "sortLabel", "maxLength": 12 }, { "path": "sorts.0.label", "maxLength": 16 }, { "path": "sorts.1.label", "maxLength": 16 }, { "path": "sorts.2.label", "maxLength": 16 }, { "path": "soldLabel", "maxLength": 16 }, { "path": "products.0.name", "maxLength": 48, "required": true }, { "path": "products.0.cat", "maxLength": 20 }, { "path": "products.0.price", "maxLength": 16 }, { "path": "products.0.note", "maxLength": 48 }, { "path": "products.0.tag", "maxLength": 14 }, { "path": "products.0.cta.text", "maxLength": 14 }, { "path": "products.1.name", "maxLength": 48, "required": true }, { "path": "products.1.cat", "maxLength": 20 }, { "path": "products.1.price", "maxLength": 16 }, { "path": "products.1.note", "maxLength": 48 }, { "path": "products.1.tag", "maxLength": 14 }, { "path": "products.1.cta.text", "maxLength": 14 }, { "path": "products.2.name", "maxLength": 48, "required": true }, { "path": "products.2.cat", "maxLength": 20 }, { "path": "products.2.price", "maxLength": 16 }, { "path": "products.2.note", "maxLength": 48 }, { "path": "products.2.tag", "maxLength": 14 }, { "path": "products.2.cta.text", "maxLength": 14 }, { "path": "products.3.name", "maxLength": 48, "required": true }, { "path": "products.3.cat", "maxLength": 20 }, { "path": "products.3.price", "maxLength": 16 }, { "path": "products.3.note", "maxLength": 48 }, { "path": "products.3.tag", "maxLength": 14 }, { "path": "products.3.cta.text", "maxLength": 14 }, { "path": "products.4.name", "maxLength": 48, "required": true }, { "path": "products.4.cat", "maxLength": 20 }, { "path": "products.4.price", "maxLength": 16 }, { "path": "products.4.note", "maxLength": 48 }, { "path": "products.4.tag", "maxLength": 14 }, { "path": "products.4.cta.text", "maxLength": 14 }, { "path": "products.5.name", "maxLength": 48, "required": true }, { "path": "products.5.cat", "maxLength": 20 }, { "path": "products.5.price", "maxLength": 16 }, { "path": "products.5.note", "maxLength": 48 }, { "path": "products.5.tag", "maxLength": 14 }, { "path": "products.5.cta.text", "maxLength": 14 }, { "path": "products.6.name", "maxLength": 48, "required": true }, { "path": "products.6.cat", "maxLength": 20 }, { "path": "products.6.price", "maxLength": 16 }, { "path": "products.6.note", "maxLength": 48 }, { "path": "products.6.tag", "maxLength": 14 }, { "path": "products.6.cta.text", "maxLength": 14 }, { "path": "products.7.name", "maxLength": 48, "required": true }, { "path": "products.7.cat", "maxLength": 20 }, { "path": "products.7.price", "maxLength": 16 }, { "path": "products.7.note", "maxLength": 48 }, { "path": "products.7.tag", "maxLength": 14 }, { "path": "products.7.cta.text", "maxLength": 14 }, { "path": "products.8.name", "maxLength": 48, "required": true }, { "path": "products.8.cat", "maxLength": 20 }, { "path": "products.8.price", "maxLength": 16 }, { "path": "products.8.note", "maxLength": 48 }, { "path": "products.8.tag", "maxLength": 14 }, { "path": "products.8.cta.text", "maxLength": 14 }, { "path": "products.9.name", "maxLength": 48, "required": true }, { "path": "products.9.cat", "maxLength": 20 }, { "path": "products.9.price", "maxLength": 16 }, { "path": "products.9.note", "maxLength": 48 }, { "path": "products.9.tag", "maxLength": 14 }, { "path": "products.9.cta.text", "maxLength": 14 }, { "path": "products.10.name", "maxLength": 48, "required": true }, { "path": "products.10.cat", "maxLength": 20 }, { "path": "products.10.price", "maxLength": 16 }, { "path": "products.10.note", "maxLength": 48 }, { "path": "products.10.tag", "maxLength": 14 }, { "path": "products.10.cta.text", "maxLength": 14 }, { "path": "products.11.name", "maxLength": 48, "required": true }, { "path": "products.11.cat", "maxLength": 20 }, { "path": "products.11.price", "maxLength": 16 }, { "path": "products.11.note", "maxLength": 48 }, { "path": "products.11.tag", "maxLength": 14 }, { "path": "products.11.cta.text", "maxLength": 14 }, { "path": "emptyText", "maxLength": 60 }, { "path": "emptyCta.text", "maxLength": 28 }, { "path": "footnote", "maxLength": 140 }, { "path": "cta.text", "maxLength": 26 }, { "path": "a11y.sorted", "maxLength": 40 }],
    links: [{ "path": "products.0.link", "maxLength": 300 }, { "path": "products.0.cta.link", "maxLength": 300 }, { "path": "products.1.link", "maxLength": 300 }, { "path": "products.1.cta.link", "maxLength": 300 }, { "path": "products.2.link", "maxLength": 300 }, { "path": "products.2.cta.link", "maxLength": 300 }, { "path": "products.3.link", "maxLength": 300 }, { "path": "products.3.cta.link", "maxLength": 300 }, { "path": "products.4.link", "maxLength": 300 }, { "path": "products.4.cta.link", "maxLength": 300 }, { "path": "products.5.link", "maxLength": 300 }, { "path": "products.5.cta.link", "maxLength": 300 }, { "path": "products.6.link", "maxLength": 300 }, { "path": "products.6.cta.link", "maxLength": 300 }, { "path": "products.7.link", "maxLength": 300 }, { "path": "products.7.cta.link", "maxLength": 300 }, { "path": "products.8.link", "maxLength": 300 }, { "path": "products.8.cta.link", "maxLength": 300 }, { "path": "products.9.link", "maxLength": 300 }, { "path": "products.9.cta.link", "maxLength": 300 }, { "path": "products.10.link", "maxLength": 300 }, { "path": "products.10.cta.link", "maxLength": 300 }, { "path": "products.11.link", "maxLength": 300 }, { "path": "products.11.cta.link", "maxLength": 300 }, { "path": "emptyCta.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }],
    slots: [{ "path": "products.0.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.0.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.1.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.1.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.2.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.2.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.3.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.3.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.4.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.4.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.5.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.5.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.6.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.6.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.7.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.7.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.8.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.8.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.9.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.9.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.10.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.10.media2", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.11.media", "width": 800, "height": 920, "fit": "cover" }, { "path": "products.11.media2", "width": 800, "height": 920, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
