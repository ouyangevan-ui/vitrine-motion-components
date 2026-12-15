/*! sleeve-pull-product-detail · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SleevePullProductDetail = (() => {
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

  // components/sleeve-pull-product-detail/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/sleeve-pull-product-detail/src/runtime/scope.js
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

  // components/sleeve-pull-product-detail/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/sleeve-pull-product-detail/src/runtime/media.js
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

  // components/sleeve-pull-product-detail/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/sleeve-pull-product-detail/src/runtime/form.js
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

  // components/sleeve-pull-product-detail/src/runtime/element.js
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

  // components/sleeve-pull-product-detail/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/sleeve-pull-product-detail/src/art.js
  var n = (v) => Number(v.toFixed(2));
  var DEG = Math.PI / 180;
  var clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
  var seq = 0;
  var halfAt = (m, t) => {
    const tt = m.flip ? 1 - t : t, w = m.w;
    return w / 2 + (w * 0.46 - w / 2) * tt - w * 0.022 * Math.sin(Math.PI * tt);
  };
  var yAt = (m, t) => m.y + m.h * t;
  var pt = (m, t, s) => `${n(m.cx + s * halfAt(m, t))} ${n(yAt(m, t))}`;
  var run = (m, t0, t1, s) => Array.from({ length: 9 }, (_, i) => pt(m, t0 + (t1 - t0) * i / 8, s));
  var arc = (r, k, sweep, to) => `A${n(r)} ${n(Math.max(k * r, 0.01))} 0 0 ${sweep} ${to}`;
  var bodyD = (m) => `M${run(m, 0, 1, 1).join("L")}${arc(halfAt(m, 1), m.k, 1, pt(m, 1, -1))}L${run(m, 1, 0, -1).join("L")}${arc(halfAt(m, 0), m.k, 1, pt(m, 0, 1))}Z`;
  var bandD = (m, tA, tB) => `M${run(m, tA, tB, 1).join("L")}${arc(halfAt(m, tB), m.k, 1, pt(m, tB, -1))}L${run(m, tB, tA, -1).join("L")}${arc(halfAt(m, tA), m.k, 0, pt(m, tA, 1))}Z`;
  var ringD = (rx, ry, w) => `M${n(-rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0ZM${n(-rx + w)} 0a${n(rx - w)} ${n(ry - w)} 0 1 0 ${n(2 * (rx - w))} 0a${n(rx - w)} ${n(ry - w)} 0 1 0 ${n(-2 * (rx - w))} 0Z`;
  var dripD = (len, dw, dir) => `M${n(-dw)} ${n(-1.4 * dir)}L${n(-dw)} 0Q${n(-dw)} ${n(len * dir)} 0 ${n(len * dir)}Q${n(dw)} ${n(len * dir)} ${n(dw)} 0L${n(dw)} ${n(-1.4 * dir)}Z`;
  function partsOf(m) {
    const out = [];
    const dir = m.dripDir || 1, dripAt = dir > 0 ? m.tB : m.tA, bumpAt = dir > 0 ? m.tA : m.tB;
    for (const [a, t0, t1, w] of m.streaks || []) out.push({ a, t: t0, el: `<rect class="lt2" x="${n(-w)}" y="0" width="${n(2 * w)}" height="${n((t1 - t0) * m.h)}" rx="${n(w)}"/>` });
    for (const [a, t, r] of m.specks || []) out.push({ a, t, el: `<ellipse class="f5" rx="${n(r)}" ry="${n(r)}"/>` });
    for (const [a, len, dw] of m.drips || []) out.push({ a, t: dripAt, el: `<path class="${m.glaze}" d="${dripD(len, dw, dir)}"/>` });
    for (const [a, len, dw] of m.bumps || []) if (bumpAt > 1e-3) out.push({ a, t: bumpAt, el: `<path class="${m.glaze}" d="${dripD(len, dw, -dir)}"/>` });
    if (m.stamp) out.push({ a: m.stamp.a, t: m.stamp.t, el: `<circle class="fk" r="${m.stamp.r}"/><circle class="f4" r="${n(m.stamp.r * 0.42)}"/>` });
    return out;
  }
  function partTf(m, p, theta) {
    const b = (p.a - theta) * DEG, cb = Math.cos(b);
    if (cb <= 0.02) return null;
    const R = halfAt(m, p.t);
    return `translate(${n(m.cx + R * Math.sin(b))} ${n(yAt(m, p.t) + m.k * R * cb)}) scale(${n(cb)} 1)`;
  }
  function handleTf(m, theta) {
    const h = m.handle, b = (90 - theta) * DEG, sb = Math.sin(b), cb = Math.cos(b), front = cb > 1e-3;
    const sx = front && Math.abs(sb) < 0.18 ? sb < 0 ? -0.18 : 0.18 : sb;
    const R = halfAt(m, h.t) + h.off;
    const tf = `translate(${n(m.cx + R * sb)} ${n(yAt(m, h.t) + m.k * R * cb)}) scale(${n(Math.abs(sx) < 5e-3 ? 5e-3 : sx)} 1)`;
    return front ? [tf, null] : [null, tf];
  }
  var vis = (tf) => tf ? "" : ' visibility="hidden"';
  function mugHtml(m, theta, idp) {
    const h = m.handle, ring = ringD(h.rx, h.ry, h.w), [hf, hb] = handleTf(m, theta);
    const R0 = halfAt(m, 0), Rm = m.w / 2, top = m.y - m.k * R0 - 1, bottom = m.y + m.h + m.k * halfAt(m, 1) + 1;
    const parts = partsOf(m).map((p) => {
      const tf = partTf(m, p, theta);
      return `<g class="pp" transform="${tf || "scale(0)"}"${vis(tf)}>${p.el}</g>`;
    }).join("");
    let topHtml = "";
    if (m.top === "open") {
      topHtml = `<ellipse class="f4" cx="${m.cx}" cy="${m.y}" rx="${n(R0)}" ry="${n(m.k * R0)}"/><ellipse class="${m.glaze}" cx="${m.cx}" cy="${n(m.y + 0.15)}" rx="${n(R0 - 1.3)}" ry="${n(m.k * (R0 - 1.3))}"/><ellipse class="dk2" cx="${m.cx}" cy="${n(m.y + 0.15)}" rx="${n(R0 - 1.3)}" ry="${n(m.k * (R0 - 1.3))}"/>`;
    } else if (m.top === "coffee") {
      const rc = R0 - 2.4;
      topHtml = `<ellipse class="${m.glaze}" cx="${m.cx}" cy="${m.y}" rx="${n(R0)}" ry="${n(m.k * R0)}"/><ellipse class="f5" cx="${m.cx}" cy="${n(m.y + 0.8)}" rx="${n(rc)}" ry="${n(m.k * rc)}"/><g class="foam" transform="translate(${m.cx} ${n(m.y + 0.8)}) scale(1 ${m.k}) rotate(${n(theta)})"><path class="f6" d="M-11.4 -1.6Q0 -16.8 11.4 -1.6Q0 -9.6 -11.4 -1.6Z"/></g>`;
    } else if (m.top === "foot") {
      const rg = R0 - 2.2;
      topHtml = `<ellipse class="f4" cx="${m.cx}" cy="${m.y}" rx="${n(R0)}" ry="${n(m.k * R0)}"/><ellipse class="dk2" cx="${m.cx}" cy="${m.y}" rx="${n(rg)}" ry="${n(m.k * rg)}"/><ellipse class="f4" cx="${m.cx}" cy="${n(m.y + 0.2)}" rx="${n(rg - 1)}" ry="${n(m.k * (rg - 1))}"/><g class="fst" transform="${footStampTf(m, theta)}"><circle class="fk" r="3"/><rect class="f4" x="-1.9" y="-.45" width="3.8" height=".9" rx=".45"/></g>`;
    }
    return `<g data-m="1"><g class="hb" transform="${hb || "scale(0)"}"${vis(hb)}><path class="${m.glaze}" d="${ring}" fill-rule="evenodd"/></g><path class="f4" d="${bodyD(m)}"/><clipPath id="${idp}"><path d="${bodyD(m)}"/></clipPath><g clip-path="url(#${idp})"><path class="${m.glaze}" d="${bandD(m, m.tA, m.tB)}"/>${parts}<rect class="lt" x="${n(m.cx - 0.53 * Rm)}" y="${n(top)}" width="${n(0.18 * Rm)}" height="${n(bottom - top)}"/><rect class="dk" x="${n(m.cx + 0.76 * Rm)}" y="${n(top)}" width="${n(0.3 * Rm)}" height="${n(bottom - top)}"/></g>${topHtml}<g class="hf" transform="${hf || "scale(0)"}"${vis(hf)}><path class="dk2" d="${ring}" fill-rule="evenodd" transform="translate(1.3 .7)"/><path class="${m.glaze}" d="${ring}" fill-rule="evenodd"/><path class="lt2" d="${ring}" fill-rule="evenodd"/></g></g>`;
  }
  function footStampTf(m, theta) {
    const R0 = halfAt(m, 0), rs = R0 * 0.5, b = (20 - theta) * DEG;
    return `translate(${n(m.cx + rs * Math.sin(b))} ${n(m.y + 0.2 + m.k * rs * Math.cos(b))}) scale(1 ${m.k}) rotate(${n(-theta)})`;
  }
  var mug = (o) => ({ k: 0.1, tA: 0.07, tB: 0.8, top: "open", handle: { t: 0.42, off: 3.2, rx: 7.4, ry: 11, w: 3.4 }, ...o });
  var small = (cx, y, h, w, glaze, hr, extra = {}) => mug({ cx, y, h, w, glaze, handle: { t: 0.42, off: 3.2 * hr, rx: 7.4 * hr, ry: 11 * hr * (h / 52), w: 3.4 * hr }, ...extra });
  var SPECKS = [
    [8, 0.2, 0.7],
    [34, 0.42, 0.6],
    [57, 0.27, 0.8],
    [83, 0.6, 0.6],
    [104, 0.18, 0.7],
    [128, 0.48, 0.9],
    [151, 0.33, 0.6],
    [176, 0.62, 0.7],
    [199, 0.24, 0.8],
    [222, 0.52, 0.6],
    [246, 0.36, 0.7],
    [292, 0.2, 0.6],
    [318, 0.55, 0.8],
    [341, 0.4, 0.6]
  ];
  var MODELS = [
    [mug({
      cx: 50,
      y: 24,
      h: 50,
      w: 40,
      glaze: "f1",
      drips: [[18, 4, 1.6], [62, 6.5, 1.8], [108, 3, 1.3], [158, 5.2, 1.5], [206, 3.6, 1.4], [244, 6, 1.7], [312, 4.2, 1.5], [348, 2.8, 1.2]],
      bumps: [[40, 1.6, 1.4], [136, 2.2, 1.6], [226, 1.4, 1.2], [298, 2, 1.5]],
      streaks: [[48, 0.14, 0.62, 1.5], [186, 0.12, 0.56, 1.2], [282, 0.1, 0.64, 1.4]],
      stamp: { a: 270, t: 0.9, r: 2 }
    })],
    [mug({
      cx: 50,
      y: 24,
      h: 50,
      w: 39,
      glaze: "f2",
      drips: [[30, 5, 1.7], [100, 3.4, 1.4], [170, 5.6, 1.6], [232, 3, 1.3], [320, 4.4, 1.5]],
      bumps: [[70, 1.8, 1.4], [200, 1.5, 1.3], [345, 2, 1.5]],
      specks: SPECKS,
      stamp: { a: 270, t: 0.9, r: 2 }
    })],
    [mug({
      cx: 50,
      y: 28,
      h: 40,
      w: 38,
      k: 0.38,
      glaze: "f3",
      tA: 0,
      tB: 0.82,
      top: "coffee",
      handle: { t: 0.42, off: 3, rx: 7.6, ry: 10, w: 3.4 },
      drips: [[14, 4, 1.6], [64, 6, 1.8], [122, 3.4, 1.4], [178, 5, 1.6], [236, 3.6, 1.4], [300, 5.4, 1.7]],
      streaks: [[36, 0.06, 0.6, 1.6], [150, 0.08, 0.52, 1.3], [258, 0.05, 0.58, 1.5]]
    })],
    [
      small(64, 44, 18, 18, "fm", 0.5, { drips: [[60, 2.2, 1], [200, 1.8, 0.9], [300, 2, 1]] }),
      small(64, 56, 18, 19, "f3", 0.5, { drips: [[40, 2.6, 1], [140, 1.8, 0.9], [250, 2.2, 1]] }),
      small(36, 31, 24, 20, "f2", 0.62, { drips: [[30, 2.4, 1], [110, 3.2, 1.1], [220, 2.6, 1], [320, 2, 0.9]], specks: SPECKS.filter((_, i) => i % 2).map(([a, t]) => [a, t, 0.45]) }),
      small(36, 50, 24, 21, "f1", 0.62, { drips: [[25, 3, 1.1], [95, 2, 1], [170, 2.8, 1.1], [290, 2.4, 1]] })
    ],
    [mug({
      cx: 50,
      y: 27,
      h: 46,
      w: 38,
      k: 0.31,
      flip: true,
      glaze: "f1",
      tA: 0.14,
      tB: 0.93,
      dripDir: -1,
      top: "foot",
      handle: { t: 0.58, off: 3.2, rx: 7.4, ry: 11, w: 3.4 },
      drips: [[20, 4.2, 1.6], [76, 6, 1.8], [140, 3.2, 1.4], [204, 5.4, 1.6], [262, 3.6, 1.4], [322, 5, 1.6]],
      bumps: [[50, 1.4, 1.3], [170, 1.8, 1.4], [290, 1.3, 1.2]],
      streaks: [[110, 0.2, 0.8, 1.4], [240, 0.25, 0.85, 1.2]]
    })],
    [mug({
      cx: 50,
      y: 32,
      h: 40,
      w: 34,
      glaze: "f1",
      handle: { t: 0.42, off: 2.8, rx: 6.6, ry: 8.6, w: 3 },
      drips: [[22, 3.6, 1.4], [80, 5, 1.6], [150, 3, 1.3], [214, 4.4, 1.5], [258, 3.2, 1.3], [330, 4, 1.4]],
      bumps: [[48, 1.4, 1.2], [190, 1.8, 1.4], [300, 1.5, 1.2]],
      streaks: [[64, 0.12, 0.6, 1.2], [230, 0.14, 0.56, 1.1]],
      stamp: { a: 270, t: 0.9, r: 1.7 }
    })]
  ];
  function paramsOf(k, t, still) {
    switch (k) {
      case 0:
        return { th: [still ? 30 : 75 * t] };
      case 1:
        return { th: [still ? 30 : 75 + 175 * t] };
      case 2:
        return { th: [still ? 30 : 120 * t] };
      case 3: {
        const u = still ? 0.5 : t;
        return { th: [40 * u, 0, 40 * u, 0], dxB: 6 - 12 * u, dxF: -12 + 24 * u, card: -5 + 8 * u };
      }
      case 4:
        return { th: [still ? 30 : 90 * t] };
      default: {
        const u = still ? 1 : t;
        return { th: [still ? 30 : 30 + 80 * t], dash: 1 - clamp01(u / 0.6), lift: -8 * clamp01((u - 0.6) / 0.4) };
      }
    }
  }
  var GROUND = '<rect class="fb" width="100" height="100"/><rect class="fl" y="66" width="100" height="34"/><rect class="fs" y="66" width="100" height=".7"/>';
  var shadow = (cx, y, rx, ry = 2.4) => `<ellipse class="fs" cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
  var STEAM = ["M43 27q-3-5 0-9t0-8", "M50 26q-3-5.4 0-9.6t0-8.6", "M57 27q-3-5 0-9t0-8"];
  function artHtml(k, className = "art") {
    const kk = (k % 6 + 6) % 6, models = MODELS[kk], p = paramsOf(kk, 0, true), idp = `mg${++seq}`;
    const mugs = models.map((m, i) => mugHtml(m, p.th[i], `${idp}-${i}`));
    let inner;
    if (kk === 3) {
      inner = `<g class="card" transform="rotate(${p.card} 86 66)"><g transform="translate(0 -3)"><path class="f6" d="M80 58.6l10.6-1.4 2.2 16.6-10.6 1.4z"/><path class="fs" d="M82.6 63.2l5.6-.8.2 1-5.6.8zM83.2 66.4l4.2-.6.2 1-4.2.6z"/></g></g><g class="stB" transform="translate(${p.dxB} 0)"><g transform="translate(6.4 2.4) scale(.9)">${shadow(64, 75.4, 13, 2)}${mugs[0]}${mugs[1]}</g></g><g class="stF" transform="translate(${p.dxF} 0)">${shadow(36, 75.4, 16)}${mugs[2]}${mugs[3]}</g>`;
    } else if (kk === 5) {
      inner = shadow(50, 77, 31, 3) + '<ellipse class="f2" cx="50" cy="73.4" rx="30" ry="5.6"/><ellipse class="dk2" cx="50" cy="72.8" rx="17" ry="2.8"/><ellipse class="f2" cx="50" cy="72.4" rx="15.4" ry="2.2"/>' + mugs[0] + `<g class="steam" transform="translate(0 ${n(p.lift)})">${STEAM.map((d) => `<path class="st6" d="${d}" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="${n(p.dash)}"/>`).join("")}</g>`;
    } else {
      const sy = kk === 2 ? 75.4 : kk === 4 ? 78.6 : 75.8;
      inner = shadow(50, sy, kk === 2 ? 23 : 22) + mugs[0];
    }
    return `<svg class="${className}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" data-art="${kk}">${GROUND}${inner}</svg>`;
  }
  function bindArt(svg) {
    if (!svg) return null;
    const kk = Number(svg.dataset.art), models = MODELS[kk];
    const last = /* @__PURE__ */ new WeakMap();
    const put = (el, tf) => {
      if (!el) return;
      const want = tf || "scale(0)";
      if (last.get(el) === want) return;
      last.set(el, want);
      el.setAttribute("transform", want);
      if (tf) el.removeAttribute("visibility");
      else el.setAttribute("visibility", "hidden");
    };
    const mugs = [...svg.querySelectorAll("[data-m]")].map((g, i) => ({
      m: models[i],
      parts: partsOf(models[i]),
      pp: [...g.querySelectorAll(":scope > g[clip-path] > .pp")],
      hf: g.querySelector(":scope > .hf"),
      hb: g.querySelector(":scope > .hb"),
      foam: g.querySelector(".foam"),
      fst: g.querySelector(".fst")
    }));
    const extra = { stB: svg.querySelector(".stB"), stF: svg.querySelector(".stF"), card: svg.querySelector(".card"), steam: svg.querySelector(".steam"), sp: [...svg.querySelectorAll(".st6")] };
    let lastDash = null;
    return function pose(t, still = false) {
      const p = paramsOf(kk, clamp01(t), still);
      mugs.forEach((x, i) => {
        const th = p.th[i];
        x.parts.forEach((part, j) => put(x.pp[j], partTf(x.m, part, th)));
        const [hf, hb] = handleTf(x.m, th);
        put(x.hf, hf);
        put(x.hb, hb);
        if (x.foam) put(x.foam, `translate(${x.m.cx} ${n(x.m.y + 0.8)}) scale(1 ${x.m.k}) rotate(${n(th)})`);
        if (x.fst) put(x.fst, footStampTf(x.m, th));
      });
      if (kk === 3) {
        put(extra.stB, `translate(${n(p.dxB)} 0)`);
        put(extra.stF, `translate(${n(p.dxF)} 0)`);
        put(extra.card, `rotate(${n(p.card)} 86 66)`);
      }
      if (kk === 5) {
        put(extra.steam, `translate(0 ${n(p.lift)})`);
        const dash = n(p.dash);
        if (dash !== lastDash) {
          lastDash = dash;
          for (const el of extra.sp) el.setAttribute("stroke-dashoffset", String(dash));
        }
      }
    };
  }

  // components/sleeve-pull-product-detail/src/effect.js
  var SLOTS = 4;
  var GROUPS = { gallery: [1, 6, 4], options: [0, 6, 4], details: [1, 6, 4] };
  var SPANS = [["product", 0.13, 1.97], ["details", 1.97, 2.41]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { pulling: ["product", 0.45], detail: ["product", 0.15], set: ["product", 0.15], "all-open": ["details", 0.3] };
  var PULL_MS = 620;
  var BUMP_MS = 140;
  var LITE_PULL = 500;
  var THUMB_EASE_MS = 240;
  var CLIP_MS = 260;
  var CLIP_OFF = 200;
  var SQUASH_MS = 140;
  var NOTE_MS = 240;
  var ROLL_MS = 300;
  var OPEN_MS = 360;
  var CARD_MS = 420;
  var CLOSE_MS = 240;
  var RZ_AT = 120;
  var RZ_STEP = 60;
  var RZ_MS = 420;
  var RZ_PX = 12;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var SWIPE = 40;
  var SHOW_AT = 0.2;
  var PULL_EASE = "cubic-bezier(.6,0,.2,1)";
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var CLIP_EASE = "cubic-bezier(.3,1.5,.5,1)";
  var ROLL_EASE = "cubic-bezier(.4,0,.2,1)";
  var CARD_EASE = "cubic-bezier(.2,.85,.25,1)";
  var CAP_H = 32;
  var D_PER = 0.28;
  var D_MAX = 1.2;
  var PIN_MAX = 2.4;
  var PIECE_MAX = 0.6;
  var SHORT_VH = 600;
  var MIN_W = 360;
  var REST = [-0.8, 0.6, -0.4, 0.9, -0.6, 0.3];
  var WIDE = { tw: 84, extra: 30, over: 16, front: 38, notch: 36, vis: 0.64, gap: 12, raise: 12, rise: 26, top: 0.88 };
  var PHONE = { tw: 64, extra: 26, over: 12, front: 30, notch: 28, vis: 0.62, gap: 8, raise: 8, rise: 18, top: 0.86 };
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
  var DEF = {
    paper: "#f6f1e9",
    ink: "#26211d",
    muted: "#61584f",
    line: "#e1d6c7",
    line2: "#c2b29e",
    stage: "#eadfd0",
    sheet: "#fffcf6",
    sleeve: "#c98f5c",
    chip: "#efe6d8",
    chipOn: "#fdf8ef",
    clip: "#b8902c",
    card: "#eee4d4",
    accent: "#8a2f44",
    onAccent: "#fff6ee",
    draw1: "#6d7b48",
    draw2: "#e6d8bd",
    draw3: "#2e4868",
    draw4: "#b86b46",
    draw5: "#4a2f22",
    draw6: "#f5ecdc",
    base: "#f7f4ee",
    text: "#1f2024",
    subtle: "#5d5b60",
    rule: "#dcd7cd",
    highlight: "#8a2f44",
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
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var apart = (list, min) => list.filter((c, i) => list.some((o, j) => j !== i && dist(c, o) < min)).length;
  var deriveDraws = (acc, tx, pg) => [acc, mixRgb(tx, pg, 0.12), mixRgb(acc, tx, 0.3), mixRgb(hueTurn(acc, 25), pg, 0.7), mixRgb(acc, tx, 0.2), mixRgb(WHITE, pg, 0.5)];
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, l2, st, sh, sv, cp, co, cl, cd, acc, oa0, dr;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const dark = luminance(pg) < 0.18;
      mu = mixRgb(tx, pg, 0.38);
      ln = mixRgb(tx, pg, 0.14);
      l2 = mixRgb(tx, pg, 0.3);
      acc = get("highlight");
      if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
      st = dark ? mixRgb(WHITE, pg, 0.08) : mixRgb(tx, pg, 0.08);
      sh = dark ? mixRgb(WHITE, pg, 0.12) : mixRgb(WHITE, pg, 0.7);
      sv = mixRgb(hueTurn(acc, 30), pg, 0.6);
      for (let p = 0.2; dist(sv, pg) < 36 && p <= 1; p += 0.2) sv = mixRgb(acc, mixRgb(hueTurn(acc, 30), pg, 0.6), p);
      cp = mixRgb(tx, pg, 0.06);
      co = sh;
      cl = mixRgb(tx, hueTurn(acc, 50), 0.2);
      cd = mixRgb(tx, pg, 0.08);
      oa0 = best(acc, [tx, pg]);
      dr = deriveDraws(acc, tx, pg);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      mu = get("muted");
      ln = get("line");
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.14);
      l2 = get("line2");
      if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.3);
      acc = get("accent");
      if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
      st = get("stage");
      sh = get("sheet");
      sv = get("sleeve");
      cp = get("chip");
      co = get("chipOn");
      cl = get("clip");
      cd = get("card");
      oa0 = get("onAccent");
      dr = [1, 2, 3, 4, 5, 6].map((i) => get(`draw${i}`));
      if (apart(dr, 28) >= 3) dr = deriveDraws(contrast(dr[0], st) >= 1.6 ? dr[0] : lift(dr[0], st, 2.2), tx, pg);
    }
    if (dist(st, pg) < 10) st = luminance(pg) > 0.18 ? mixRgb(tx, pg, 0.07) : mixRgb(WHITE, pg, 0.08);
    if (dist(sv, st) < 28) sv = mixRgb(tx, sv, 0.2);
    if (dist(sv, st) < 28 || dist(sv, sh) < 28) sv = mixRgb(tx, st, 0.35);
    if (dist(co, cp) < 28) {
      co = luminance(cp) > 0.4 ? mixRgb(WHITE, cp, 0.75) : mixRgb(acc, cp, 0.4);
      if (dist(co, cp) < 28) co = mixRgb(acc, cp, 0.45);
    }
    if (dist(cl, co) < 28 || dist(cl, cp) < 28) cl = mixRgb(tx, cl, 0.4);
    mu = lift(mu, pg, 4.5);
    const oa = best(acc, [oa0, tx, pg]);
    const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
    const darkPage = luminance(pg) < 0.18;
    const out = {
      pg,
      tx,
      mu,
      ln,
      l2,
      st,
      sh,
      sv,
      cp,
      co,
      cl,
      cd,
      ac,
      oa,
      ct: lift(best(cp, [tx, pg]), cp, 7),
      cm: lift(mu, cp, 4.5),
      cot: lift(best(co, [tx, pg]), co, 7),
      com: lift(mu, co, 4.5),
      qt: lift(best(cd, [tx, pg]), cd, 7),
      qm: lift(mu, cd, 4.5),
      ss: mixRgb(tx, pg, 0.25),
      sd: mixRgb(tx, pg, 0.35),
      se: mixRgb(tx, sh, 0.1),
      svf: darkPage ? mixRgb(WHITE, sv, 0.1) : mixRgb(tx, sv, 0.12),
      svl: mixRgb(sh, sv, 0.35),
      ah: mixRgb(tx, ac, 0.12)
    };
    if (contrast(oa, out.ah) < 4.5) out.ah = ac;
    dr.forEach((d, i) => {
      out[`d${i + 1}`] = d;
    });
    out.dm = mixRgb(dr[2], dr[1], 0.5);
    out.dk = mixRgb(tx, dr[3], 0.3);
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var FILL_CSS = [1, 2, 3, 4, 5, 6].map((i) => `.f${i}{fill:var(--k-d${i})}`).join("") + ".fm{fill:var(--k-dm)}.fk{fill:var(--k-dk)}.fb{fill:var(--k-st)}.fl{fill:var(--k-ln)}.fs{fill:var(--k-l2)}.lt{fill:var(--k-sh);fill-opacity:.45}.lt2{fill:var(--k-sh);fill-opacity:.22}.dk{fill:var(--k-tx);fill-opacity:.18}.dk2{fill:var(--k-tx);fill-opacity:.32}";
  var RAW = [
    "paper",
    "ink",
    "muted",
    "line",
    "line2",
    "stage",
    "sheet",
    "sleeve",
    "chip",
    "chip-on",
    "clip",
    "card",
    "accent",
    "on-accent",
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
  var rawUse = (sel, list) => `${sel}{border:0 solid var(--${list[0]});border-left-color:var(--${list[1]});border-right-color:var(--${list[2]});border-bottom-color:var(--${list[3]});outline-color:var(--${list[4]});caret-color:var(--${list[5]});${list[6] ? `text-decoration-color:var(--${list[6]})` : ""}}`;
  var RAW_CSS = [[".chapter", 0], [".wrap", 7], [".prod", 14], [".gal", 21]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
  var notch = (r) => {
    const pts = Array.from({ length: 15 }, (_, i) => {
      const a = Math.PI - Math.PI * i / 14;
      return `calc(50% + ${(r * Math.cos(a)).toFixed(2)}px) ${(r * Math.sin(a)).toFixed(2)}px`;
    });
    return `polygon(0 0,${pts.join(",")},100% 0,100% 100%,0 100%)`;
  };
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(64px,8cqi,120px) * var(--k-d)) clamp(16px,6cqi,96px);overflow-x:clip}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1240px;margin:0 auto}
.prod{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start}
.gal{grid-column:1/8;grid-row:1;min-inline-size:0}
.info{grid-column:8/13;grid-row:1;min-inline-size:0;padding-inline-start:12px}
.mir .gal{grid-column:6/13}.mir .info{grid-column:1/6;padding-inline:0 12px}
.galin{position:relative;display:flex;flex-direction:column;align-items:flex-start}
.mir .galin{align-items:flex-end}
.infoin{position:relative}

.pin .prod{grid-template-rows:var(--k-rows,auto)}
.pin .gal{block-size:var(--k-galbox,auto)}
.pin .info{align-self:stretch}
.pin .galin{position:sticky;top:var(--k-top,24px)}
.pin .infoin{position:sticky;top:var(--k-itop,24px)}
.narrow .prod{display:flex;flex-direction:column;align-items:stretch}
.narrow .gal{margin-top:24px}
.narrow .galin{align-items:stretch}
.narrow .rest{margin-top:28px}
.narrow .rest>:first-child{margin-top:0}

.win{position:relative;overflow:hidden;inline-size:var(--k-w,100%);max-inline-size:100%;aspect-ratio:1/1;border-radius:var(--k-r);background-color:var(--k-st);touch-action:pan-y;isolation:isolate;flex:none}
.portrait .win{aspect-ratio:4/5}
.win::after{content:"";position:absolute;left:0;right:0;bottom:0;block-size:44px;z-index:45;pointer-events:none;background:linear-gradient(to bottom,rgba(0,0,0,0),var(--k-ss));opacity:.22}
.sheet{position:absolute;left:6%;right:6%;top:5%;bottom:0;padding:10px;border-radius:2px;background-color:var(--k-sh);
  box-shadow:0 0 0 1px var(--k-se),0 14px 28px -16px var(--k-sd);transform-origin:50% 100%;z-index:var(--zs);transform:rotate(var(--rest))}
.narrow .sheet{left:4%;right:4%;top:4%;padding:6px}
.bare .sheet{inset:0;padding:0;border-radius:0;box-shadow:none}
.live .sheet{z-index:var(--zl);transform:translateY(calc((1 - var(--p,1)) * (100% + 8px))) rotate(calc(var(--rest) - (1 - var(--p,1)) * 2.4deg))}
.live.narrow .sheet,.live.lite .sheet{transform:translateY(calc((1 - var(--p,1)) * (100% + 8px))) rotate(var(--rest))}
.sheet.man{z-index:40}.sheet.man2{z-index:39}
.lift{position:absolute;left:0;right:0;bottom:100%;block-size:18px;background:linear-gradient(to top,var(--k-ss),rgba(0,0,0,0));opacity:var(--lift,0);pointer-events:none}
.pic{position:absolute;inset:10px;overflow:hidden;border-radius:1px;background-color:var(--k-st)}
.narrow .pic{inset:6px}
.bare .pic{inset:0;border-radius:0}
.pd,.hz,.pk{position:absolute;inset:0}
.live .pd{transform:translateY(calc((1 - var(--p,1)) * -6%))}
.live.narrow .pd,.live.lite .pd{transform:none}
.hz{transition:transform 800ms cubic-bezier(.2,.7,.2,1)}
.hv .win:hover .sheet.cur .hz{transform:scale(1.03);transition-duration:1400ms}
.pk{transform:translateY(calc(var(--z,0) * -2%)) scale(calc(1 + var(--z,0) * .04))}
.pk>.ph{position:absolute;inset:0;inline-size:100%;block-size:100%}
.art{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block;pointer-events:none}
${FILL_CSS}
.st6{fill:none;stroke:var(--k-d6);stroke-width:1.6;stroke-linecap:round}

.bag{position:relative;z-index:2;inline-size:var(--k-w,100%);max-inline-size:100%;block-size:var(--k-bagh,114px);margin-top:calc(-1 * var(--k-over,16px));flex:none;
  clip-path:inset(-24px -24px 0 -24px)}
.bk,.lb{position:absolute;left:0;right:0;top:0;background-color:var(--k-sv)}
.bk{bottom:0;border-radius:0 0 var(--k-r2) var(--k-r2)}
.lb{block-size:calc(var(--k-over,16px) + 4px);transform:translateY(calc(var(--bump,0) * -2px))}
.lip{position:absolute;left:0;right:0;top:0;block-size:3px;background-color:var(--k-svl);transform-origin:0 50%;transform:scaleX(var(--u,1))}
.fr{position:absolute;left:0;right:0;bottom:0;block-size:${WIDE.front}px;background-color:var(--k-svf);border-top:1px solid var(--k-svl);
  border-radius:0 0 var(--k-r2) var(--k-r2);clip-path:${notch(WIDE.notch / 2)};pointer-events:none;z-index:3}
.narrow .fr{block-size:${PHONE.front}px;clip-path:${notch(PHONE.notch / 2)}}
.bag.solo .fr{block-size:calc(100% - var(--k-over,16px) - 3px);clip-path:none}
.thumbs{position:absolute;left:16px;right:16px;top:var(--k-tt,22px);display:flex;gap:${WIDE.gap}px;z-index:1}
.narrow .thumbs{gap:${PHONE.gap}px}
.th{position:relative;flex:none;inline-size:var(--k-tw,84px);block-size:var(--k-th,84px);padding:4px;margin:0;border:0;border-radius:2px;background-color:var(--k-sh);
  outline:1px solid var(--k-cd);outline-offset:0;cursor:pointer;color:inherit;font:inherit;transform-origin:50% 100%;
  transform:translateY(calc(var(--e,0) * 1px - var(--r,0) * var(--k-raise,12px))) rotate(var(--tr,0deg));transition:translate 200ms ease,scale 120ms ease}
.narrow .th{padding:3px}
.th[aria-pressed="true"]{box-shadow:0 6px 0 -2px var(--k-l2)}
.th:focus-visible{outline:2px solid var(--k-tx);outline-offset:2px}
.hv .th:hover{translate:0 -4px}
.th:active{scale:.97}
.ease .th{transition:transform ${THUMB_EASE_MS}ms cubic-bezier(.3,1.4,.5,1),translate 200ms ease,scale 120ms ease}
.ti{position:relative;display:block;inline-size:100%;block-size:100%;overflow:hidden;background-color:var(--k-st)}
.ti>img{display:block;inline-size:100%;block-size:100%;object-fit:cover}
.tcap{position:absolute;left:0;top:0;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}

.caprow{display:flex;justify-content:space-between;align-items:baseline;gap:16px;inline-size:var(--k-w,100%);max-inline-size:100%;min-block-size:${CAP_H}px;padding-top:12px;
  font:500 12px/1.4 ${MONO};letter-spacing:.1em;color:var(--k-mu)}
.capt{text-transform:uppercase;overflow-wrap:anywhere;min-inline-size:0}
.count{flex:none;font-variant-numeric:tabular-nums}

.eb{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.nm{margin:0;font:400 clamp(36px,3.6cqi,56px)/1.04 ${DISPLAY};letter-spacing:-.005em;color:var(--k-tx);overflow-wrap:anywhere}
.narrow .nm{font-size:32px;line-height:1.08}
.prow{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin-top:16px}
.pwin{display:inline-grid;overflow:hidden;align-items:end;flex:none;max-inline-size:100%}
.pv{grid-area:1/1;display:block;font:400 28px/1.2 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-tx);white-space:nowrap}
.pv.gone{clip-path:inset(50%)}
.pn{font:400 14px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;min-inline-size:0}
.bl{margin:18px 0 0;max-inline-size:460px;font:400 17px/1.6 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.narrow .bl{font-size:16px;margin-top:0}
.opts{margin-top:28px}
.ol{margin:0 0 12px;font:500 12px/1.4 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.osel{color:var(--k-mu)}
.chips{position:relative;display:flex;flex-wrap:wrap;gap:14px 10px;padding-top:8px}
.chip{position:relative;display:inline-flex;align-items:center;gap:6px;min-block-size:44px;max-inline-size:100%;padding:6px 18px;margin:0;border-radius:4px;border:1.5px solid var(--k-tx);
  background-color:var(--k-cp);color:var(--k-ct);font:500 15px/1.25 ${BODY};text-align:left;cursor:pointer;user-select:none;transform-origin:50% 100%;transition:background-color 160ms ease,box-shadow 160ms ease}
.chip.on{background-color:var(--k-co);color:var(--k-cot)}
.hv .chip:hover{box-shadow:0 2px 0 var(--k-tx)}
.cn{overflow-wrap:anywhere;min-inline-size:0}
.cpr{flex:none;color:var(--k-cm);white-space:nowrap}
.chip.on .cpr{color:var(--k-com)}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.clip{position:absolute;left:0;top:0;z-index:2;inline-size:20px;block-size:16px;overflow:visible;pointer-events:none;transform-origin:50% 0}
.clip .cb{fill:var(--k-cl)}
.clip .cm{stroke:var(--k-tx);stroke-width:1;fill:none}
.clip .ch{fill:var(--k-co)}
.onw{overflow:hidden;margin-top:12px}
.onw.none{display:none}
.onote{display:flex;align-items:baseline;gap:9px;margin:0;font:400 14px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.dot{flex:none;inline-size:7px;block-size:7px;border-radius:50%;background-color:var(--k-ac);transform:translateY(-1px)}
.cta{display:flex;align-items:center;justify-content:center;gap:10px;inline-size:100%;min-block-size:56px;padding:10px 20px;margin-top:28px;border-radius:var(--k-r);
  background-color:var(--k-ac);color:var(--k-oa);font:600 16px/1.25 ${BODY};text-decoration:none;text-align:center;overflow-wrap:anywhere;transition:background-color 160ms ease,transform 80ms ease}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform 160ms ease}
a.cta:hover{background-color:var(--k-ah)}
a.cta:hover svg{transform:translateX(3px)}
a.cta:active{transform:translateY(1px)}
.c2w{margin:14px 0 0;text-align:center}
.cta2{font:500 15px/1.4 ${BODY};color:var(--k-tx);text-decoration:underline 1px;text-decoration-color:var(--k-tx);text-underline-offset:4px;overflow-wrap:anywhere}
.qt{margin:32px 0 0;padding:20px 22px;border-radius:var(--k-r);background-color:var(--k-cd)}
.qq{margin:0;font:italic 400 19px/1.4 ${DISPLAY};color:var(--k-qt);overflow-wrap:anywhere}
.qb{display:flex;align-items:center;gap:10px;margin:10px 0 0;font:500 12px/1.4 ${MONO};letter-spacing:.06em;color:var(--k-qm);overflow-wrap:anywhere}
.qb i{flex:none;inline-size:16px;block-size:1px;background-color:var(--k-qm)}
.made{display:flex;align-items:center;gap:12px;margin-top:20px}
.made.solo{margin-top:32px}
.stamp{flex:none;inline-size:28px;block-size:28px}
.stamp .sr{fill:none;stroke:var(--k-ac);stroke-width:1.5}
.stamp .sw{fill:var(--k-ac)}
.mn{margin:0;font:400 14px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;min-inline-size:0}

.det{position:relative;margin-top:calc(88px * var(--k-d))}
.drule{display:block;block-size:1px;background-color:var(--k-ln);transform-origin:0 50%;transform:scaleX(var(--s,1))}
.dr{position:relative}
.rl{position:absolute;left:0;right:0;bottom:0;block-size:1px;background-color:var(--k-ln);transform-origin:0 50%;transform:scaleX(var(--s,1))}
.dhw{margin:0;font:inherit}
.dh{display:flex;align-items:center;justify-content:space-between;gap:24px;inline-size:100%;min-block-size:72px;padding:14px 0;margin:0;border:0;background:none;
  color:var(--k-tx);font:400 24px/1.25 ${DISPLAY};text-align:left;cursor:pointer}
.dt{overflow-wrap:anywhere;min-inline-size:0}
.ico{flex:none;inline-size:18px;block-size:14px;overflow:visible}
.ico .fr2{fill:var(--k-pg);stroke:var(--k-tx);stroke-width:1.5}
.ico .cd{fill:var(--k-tx);transition:transform 260ms ease}
.open .ico .cd{transform:translateY(5px)}
.ans{display:grid;grid-template-rows:0fr;overflow:hidden;transition:grid-template-rows ${CLOSE_MS}ms ${EASE}}
.open .ans{grid-template-rows:1fr;transition-duration:${OPEN_MS}ms}
.ain{min-block-size:0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.card{grid-column:5/12;padding-bottom:28px;min-inline-size:0}
.db{margin:0;max-inline-size:62ch;font:400 17px/1.65 ${BODY};color:var(--k-tx);white-space:pre-line;overflow-wrap:anywhere}
.narrow .dh{font-size:20px;min-block-size:64px}
.narrow .ain{display:block}
.narrow .db{font-size:16px}
.still .ans,.still .ico .cd,.still .th,.still .chip,.still .hz,.still .cta,.still .cta svg{transition:none!important}

.pend .rz{clip-path:inset(0 0 100% 0)}
.pend .clip{opacity:0}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CLIP = '<svg class="clip" viewBox="0 0 20 16" aria-hidden="true" focusable="false"><path class="cb" d="M3.4 0h13.2l2.6 8.6H.8z"/><rect class="cb" x=".6" y="7.6" width="18.8" height="8.4" rx="1.6"/><path class="cm" d="M1.4 12.2h17.2"/><circle class="ch" cx="10" cy="4.4" r="1.8"/></svg>';
  var ICON = '<svg class="ico" viewBox="0 0 18 14" aria-hidden="true" focusable="false"><rect class="fr2" x=".75" y=".75" width="16.5" height="12.5" rx="1.5"/><rect class="cd" x="4.5" y="3.4" width="9" height="4.6" rx=".8"/></svg>';
  var STAMP = '<svg class="stamp" viewBox="0 0 28 28" aria-hidden="true" focusable="false"><circle class="sr" cx="14" cy="14" r="12.6"/><rect class="sw" x="7" y="16.6" width="14" height="2.4" rx="1.2"/><path class="sw" d="M10.4 16.2c-.6-2.4-.2-4.6 1.2-6.2h4.8c1.4 1.6 1.8 3.8 1.2 6.2z"/><rect class="sw" x="13.2" y="19" width="1.6" height="3.4"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
  var picOf = (option, count) => {
    const p = parseInt(String(option?.pic ?? "").trim(), 10);
    return Number.isFinite(p) && p >= 1 && p <= count ? p - 1 : -1;
  };
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 20);
    const portrait = motion.ratio === "portrait", border = motion.border !== false, detailsOn = motion.details !== false;
    const single = motion.single !== false, mirror = motion.mirror === true;
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const P = narrow ? PHONE : WIDE;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `sp${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const stash = (path, readable = false) => {
      const box = make("span", "stash");
      if (!readable) hidden(box);
      box.append(ctx.text("span", "", path));
      return box;
    };
    const copyOf = (cls, path, value) => {
      const el = hidden(make("span", cls, value));
      el.dataset.fieldCopy = path;
      return el;
    };
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter now");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["portrait", portrait], ["bare", !border], ["mir", mirror && !narrow]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.style.setProperty("--k-r2", `${Math.max(radius - 2, 0)}px`);
    chapter.style.setProperty("--k-r3", `${Math.max(radius - 4, 0)}px`);
    chapter.style.setProperty("--k-raise", `${P.raise}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const gallery = (Array.isArray(config.gallery) ? config.gallery : []).slice(0, GROUPS.gallery[1]);
    const G = Math.max(1, gallery.length);
    const options = (Array.isArray(config.options) ? config.options : []).slice(0, GROUPS.options[1]).filter((o) => o && typeof o === "object");
    const details = detailsOn ? (Array.isArray(config.details) ? config.details : []).slice(0, GROUPS.details[1]).filter((d) => d && (filled(d.title) || filled(d.body))) : [];
    const name = String(config.name ?? "").trim();
    const prod = make("div", "prod");
    prod.dataset.actBlock = "product";
    const rz = [];
    const ihead = make("div", "ihead");
    if (filled(config.eyebrow)) {
      const eb = ctx.text("p", "eb rz", "eyebrow");
      ihead.append(eb);
      rz.push(eb);
    }
    const nm = ctx.text("h2", "nm rz", "name");
    nm.id = `${id}-h`;
    ihead.append(nm);
    rz.push(nm);
    const basePrice = String(config.price ?? "").trim();
    let pwin = null, pvBase = null;
    const pvAlt = [];
    if (basePrice) {
      const prow = make("div", "prow rz");
      pwin = make("span", "pwin");
      pvBase = ctx.text("span", "pv", "price");
      pwin.append(pvBase);
      options.forEach((o, k) => {
        if (!filled(o.price)) return;
        const alt = copyOf("pv gone", `options.${k}.price`, String(o.price));
        pvAlt[k] = alt;
        pwin.append(alt);
      });
      prow.append(pwin);
      if (filled(config.priceNote)) prow.append(ctx.text("span", "pn", "priceNote"));
      ihead.append(prow);
      rz.push(prow);
    }
    const gal = make("div", "gal");
    const galin = make("div", "galin");
    gal.append(galin);
    const win = make("div", "win");
    const sheets = [];
    for (let k = 0; k < G; k++) {
      const g = gallery[k] || {};
      const sheet = make("div", "sheet");
      sheet.style.setProperty("--rest", `${border ? REST[k % 6] : 0}deg`);
      sheet.style.setProperty("--zs", String(G - k));
      sheet.style.setProperty("--zl", String(k + 1));
      const lifted = hidden(make("i", "lift"));
      const pic = make("div", "pic");
      const pd = make("div", "pd"), hz = make("div", "hz"), pk = make("div", "pk");
      pd.append(hz);
      hz.append(pk);
      pic.append(pd);
      let photo = null, svg = null;
      if (k < SLOTS && gallery[k]) {
        const box = ctx.slot(`gallery.${k}.media`, { className: "ph" });
        const img = box.querySelector("img");
        if (hasImg(g.media)) {
          photo = img;
          if (img && !filled(g.media?.alt)) img.alt = String(g.caption ?? "").trim() || name || "";
        } else {
          box.insertAdjacentHTML("afterbegin", artHtml(k));
          if (img) img.alt = "";
          svg = box.querySelector("svg.art");
        }
        pk.append(box);
      } else {
        pk.innerHTML = artHtml(k);
        svg = pk.querySelector("svg.art");
      }
      sheet.append(lifted, pic);
      win.append(sheet);
      sheets.push({ k, el: sheet, pd, lift: lifted, photo, pose: svg ? bindArt(svg) : null, tPose: null });
    }
    galin.append(win);
    const bag = make("div", G > 1 ? "bag" : "bag solo");
    const lb = hidden(make("div", "lb"));
    lb.append(make("i", "lip"));
    bag.append(hidden(make("div", "bk")), lb);
    const thumbs = [];
    const thumbTpl = String(config.a11y?.thumb ?? "").trim();
    if (G > 1) {
      const row = make("div", "thumbs");
      row.setAttribute("role", "group");
      if (filled(config.a11y?.thumbs)) row.setAttribute("aria-label", String(config.a11y.thumbs).trim());
      for (let k = 0; k < G; k++) {
        const g = gallery[k] || {};
        const btn = make("button", "th");
        btn.type = "button";
        btn.setAttribute("aria-pressed", "false");
        btn.style.setProperty("--tr", `${k % 2 ? -1.2 : 1.2}deg`);
        const ti = hidden(make("span", "ti"));
        const src = sheets[k].photo;
        let tsvg = null;
        if (src) {
          const img = make("img");
          img.alt = "";
          img.decoding = "async";
          img.draggable = false;
          img.src = src.currentSrc || src.src;
          img.style.objectPosition = src.style.objectPosition;
          ti.append(img);
        } else {
          ti.innerHTML = artHtml(k);
          tsvg = ti.querySelector("svg");
        }
        btn.append(ti);
        btn.append(ctx.text("span", "tcap", `gallery.${k}.caption`));
        if (!filled(g.caption)) btn.setAttribute("aria-label", thumbTpl ? thumbTpl.replace(/{n}/g, String(k + 1)).replace(/{total}/g, String(G)) : `${k + 1} / ${G}`);
        row.append(btn);
        thumbs.push(btn);
        sheets[k].tpose = tsvg ? bindArt(tsvg) : null;
      }
      bag.append(row);
    }
    bag.append(hidden(make("div", "fr")));
    galin.append(bag);
    const caprow = make("div", "caprow");
    const capt = copyOf("capt", "gallery.0.caption", String(gallery[0]?.caption ?? ""));
    caprow.append(capt);
    let count = null;
    if (G > 1) {
      count = hidden(make("span", "count", `1 / ${G}`));
      caprow.append(count);
    }
    galin.append(caprow);
    for (const key of ["thumbs", "thumb"]) if (filled(config.a11y?.[key])) galin.append(stash(`a11y.${key}`));
    if (G === 1 && gallery[0]) caprow.append(stash("gallery.0.caption"));
    const rest = make("div", "rest");
    if (filled(config.blurb)) {
      const bl = ctx.text("p", "bl rz", "blurb");
      rest.append(bl);
      rz.push(bl);
    }
    const chips = [];
    let clip = null, chipBox = null, osel = null, onw = null, onote = null, optsBox = null;
    if (options.length) {
      optsBox = make("div", "opts rz");
      const groupName = String(config.optionLabel ?? "").trim();
      if (groupName) {
        const ol = make("p", "ol");
        ol.id = `${id}-ol`;
        ol.append(ctx.text("span", "", "optionLabel"), hidden(make("span", "sep", ": ")));
        osel = copyOf("osel", "options.0.name", String(options[0]?.name ?? ""));
        ol.append(osel);
        optsBox.append(ol);
      }
      chipBox = make("div", "chips");
      chipBox.setAttribute("role", "radiogroup");
      if (groupName) chipBox.setAttribute("aria-labelledby", `${id}-ol`);
      else if (name) chipBox.setAttribute("aria-label", name);
      options.forEach((o, k) => {
        const chip = make("div", "chip");
        chip.setAttribute("role", "radio");
        chip.setAttribute("aria-checked", "false");
        chip.tabIndex = -1;
        chip.append(ctx.text("span", "cn", `options.${k}.name`));
        if (filled(o.price)) {
          const pr = make("span", "cpr");
          pr.append(hidden(make("span", "", "· ")), ctx.text("span", "", `options.${k}.price`));
          chip.append(pr);
        }
        if (filled(o.note)) chip.append(stash(`options.${k}.note`));
        if (filled(o.pic)) chip.append(stash(`options.${k}.pic`));
        chipBox.append(chip);
        chips.push(chip);
      });
      chipBox.insertAdjacentHTML("beforeend", CLIP);
      clip = chipBox.querySelector(".clip");
      optsBox.append(chipBox);
      onw = make("div", "onw");
      onote = make("p", "onote");
      onote.append(hidden(make("i", "dot")));
      onote.append(make("span", "ont"));
      onw.append(onote);
      optsBox.append(onw);
      rest.append(optsBox);
      rz.push(optsBox);
    }
    if (filled(config.cta?.text)) {
      const href = ctx.href("cta.link");
      const btn = make(href ? "a" : "span", "cta rz");
      if (href) btn.href = href;
      btn.append(ctx.text("span", "bt", "cta.text"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      rest.append(btn);
      rz.push(btn);
    }
    if (filled(config.cta2?.text)) {
      const href = ctx.href("cta2.link");
      const p = make("p", "c2w rz");
      const a = ctx.text(href ? "a" : "span", "cta2", "cta2.text");
      if (href) a.href = href;
      p.append(a);
      rest.append(p);
      rz.push(p);
    }
    let quoteBox = null;
    if (filled(config.quote)) {
      quoteBox = make("figure", "qt rz");
      const bq = make("blockquote", "qw");
      bq.style.margin = "0";
      bq.append(ctx.text("p", "qq", "quote"));
      quoteBox.append(bq);
      if (filled(config.quoteBy)) {
        const fc = make("figcaption", "qb");
        fc.append(hidden(make("i")), ctx.text("span", "", "quoteBy"));
        quoteBox.append(fc);
      }
      rest.append(quoteBox);
      rz.push(quoteBox);
    }
    if (filled(config.madeNote)) {
      const made = make("div", quoteBox ? "made rz" : "made solo rz");
      made.insertAdjacentHTML("afterbegin", STAMP);
      made.append(ctx.text("p", "mn", "madeNote"));
      rest.append(made);
      rz.push(made);
    }
    let info = null, infoin = null;
    if (narrow) prod.append(ihead, gal, rest);
    else {
      info = make("div", "info");
      infoin = make("div", "infoin");
      infoin.append(ihead, rest);
      info.append(infoin);
      prod.append(gal, info);
    }
    wrap.append(prod);
    const rows = [];
    let det = null, drule = null;
    if (details.length) {
      det = make("div", "det");
      det.dataset.actBlock = "details";
      drule = hidden(make("i", "drule"));
      det.append(drule);
      details.forEach((d, k) => {
        const dr = make("div", "dr");
        const hw = make("h3", "dhw");
        const btn = make("button", "dh");
        btn.type = "button";
        btn.id = `${id}-d${k}`;
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-controls", `${id}-a${k}`);
        btn.append(ctx.text("span", "dt", `details.${k}.title`));
        btn.insertAdjacentHTML("beforeend", ICON);
        hw.append(btn);
        const ans = make("div", "ans");
        ans.id = `${id}-a${k}`;
        ans.setAttribute("role", "region");
        ans.setAttribute("aria-labelledby", btn.id);
        const ain = make("div", "ain");
        const card = make("div", "card");
        card.append(ctx.text("p", "db", `details.${k}.body`));
        ain.append(card);
        ans.append(ain);
        ans.inert = true;
        const rl = hidden(make("i", "rl"));
        dr.append(hw, ans, rl);
        det.append(dr);
        rows.push({ k, dr, btn, ans, card, rl, on: false, timer: null });
      });
      wrap.append(det);
    }
    const running = /* @__PURE__ */ new Map();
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
      anim.addEventListener("finish", end, { once: true });
      anim.addEventListener("cancel", end, { once: true });
      startLoop();
      return anim;
    }
    function finishAll() {
      for (const [anim, end] of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
        end();
      }
      running.clear();
    }
    const lastVar = /* @__PURE__ */ new Map();
    const setVar = (el, name2, value, eps = 2e-3) => {
      let rec = lastVar.get(el);
      if (!rec) {
        rec = {};
        lastVar.set(el, rec);
      }
      const old = rec[name2];
      if (old !== void 0 && Math.abs(old - value) < eps && !(value === 0 || value === 1)) return;
      if (old === value) return;
      rec[name2] = value;
      el.style.setProperty(name2, String(Math.round(value * 1e4) / 1e4));
    };
    const state = { img: 0, opt: options.length ? 0 : -1 };
    function markThumbs(k) {
      thumbs.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      const g = gallery[k] || {};
      capt.textContent = String(g.caption ?? "");
      capt.dataset.fieldCopy = `gallery.${k}.caption`;
      if (count) count.textContent = `${k + 1} / ${G}`;
      sheets.forEach((s) => {
        s.el.classList.toggle("cur", s.k === k);
        s.el.classList.toggle("top", s.k === k);
      });
    }
    function setCurrent(k) {
      if (k === state.img) return;
      state.img = k;
      markThumbs(k);
    }
    function stillLook() {
      for (const s of sheets) {
        s.el.style.removeProperty("--p");
        s.el.style.removeProperty("--lift");
        s.el.style.removeProperty("--z");
      }
      thumbs.forEach((b, i) => {
        b.style.setProperty("--e", "0");
        b.style.setProperty("--r", i === state.img ? "1" : "0");
      });
      lastVar.clear();
    }
    let geo = null, lock = null;
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function measure() {
      if (!scope.alive) return;
      const vh = window.innerHeight, colW = gal.clientWidth || wrap.clientWidth;
      const f = portrait ? 1.25 : 1, top = Math.max(24, 0.05 * vh);
      const thumbsFor = (W2) => {
        const cap = portrait ? 72 : P.tw;
        const tw = G > 1 ? Math.max(28, Math.min(cap, (W2 - 32 - (G - 1) * P.gap) / G)) : 0;
        const th = portrait ? tw * 1.25 : tw;
        return { tw, th, bagH: G > 1 ? th + P.extra : P.extra };
      };
      let W, t, short = false;
      if (narrow) {
        W = colW;
        t = thumbsFor(W);
      } else {
        t = thumbsFor(Math.min(colW, 680));
        W = Math.min(colW, (vh - 2 * top - (t.bagH - P.over) - CAP_H) / f);
        t = thumbsFor(W);
        W = Math.min(colW, (vh - 2 * top - (t.bagH - P.over) - CAP_H) / f);
        if (vh < SHORT_VH || W < MIN_W) {
          short = true;
          W = Math.max(Math.min(colW, 200), Math.min(colW, vh - 140));
          t = thumbsFor(W);
        }
      }
      const pin = !narrow && !short && !still;
      chapter.classList.toggle("short", short);
      chapter.classList.toggle("pin", pin);
      const cs = chapter.style;
      cs.setProperty("--k-w", `${Math.floor(W)}px`);
      cs.setProperty("--k-tw", `${t.tw.toFixed(1)}px`);
      cs.setProperty("--k-th", `${t.th.toFixed(1)}px`);
      cs.setProperty("--k-bagh", `${t.bagH.toFixed(1)}px`);
      cs.setProperty("--k-over", `${P.over}px`);
      cs.setProperty("--k-tt", `${(t.bagH - P.front - P.vis * t.th).toFixed(1)}px`);
      cs.setProperty("--k-top", `${top.toFixed(1)}px`);
      if (!pin) {
        cs.removeProperty("--k-rows");
        cs.removeProperty("--k-galbox");
      }
      const galH = galin.offsetHeight, infoH = infoin ? infoin.offsetHeight : 0;
      let D = 0, galbox = galH, itop = top;
      if (pin) {
        const extra = Math.max(0, infoH - galH);
        D = G > 1 ? Math.min(D_MAX, D_PER * (G - 1)) * vh : 0;
        if (extra + D > PIN_MAX * vh) D = Math.max(0, PIN_MAX * vh - extra);
        const track = Math.max(galH, infoH) + D;
        galbox = Math.min(track, galH + PIN_MAX * vh);
        itop = infoH <= vh - 2 * top ? top : vh - infoH - top;
        cs.setProperty("--k-rows", `minmax(${Math.ceil(track)}px, auto)`);
        cs.setProperty("--k-galbox", `${Math.ceil(galbox)}px`);
        cs.setProperty("--k-itop", `${itop.toFixed(1)}px`);
      }
      const y0 = window.scrollY, M = maxScroll();
      const colTop = gal.getBoundingClientRect().top + y0;
      const winOff = win.offsetTop, bagOff = bag.offsetTop, winH = win.offsetHeight;
      const winTop = colTop + winOff, bagTop = colTop + bagOff;
      const pinStart = colTop - top, pinEnd = colTop + (galbox - galH) - top;
      let A = bagTop - 0.96 * vh;
      let B = pin ? pinEnd : winTop + 0.2 * vh;
      const starts = [], lens = [];
      if (pin && G > 1) {
        A = Math.min(winTop - 0.8 * vh, pinStart - 0.3 * vh);
        if (B - pinStart < 0.2 * vh * (G - 1)) B = pinStart + 0.2 * vh * (G - 1);
        const Lp = Math.min(PIECE_MAX * vh, (B - pinStart) / (G - 1));
        starts.push(A);
        lens.push(pinStart - A);
        for (let k = 1; k < G; k++) {
          starts.push(pinStart + (k - 1) * Lp);
          lens.push(Lp);
        }
      } else {
        A = Math.min(winTop - 0.8 * vh, A);
        if (B - A < 0.3 * vh) B = A + 0.3 * vh;
        const L2 = Math.min(PIECE_MAX * vh, (B - A) / G);
        for (let k = 0; k < G; k++) {
          starts.push(A + k * L2);
          lens.push(L2);
        }
      }
      const allDone = A >= M;
      const E = starts[G - 1] + lens[G - 1];
      if (!allDone && E > M) {
        const r = (M - A) / (E - A);
        for (let k = 0; k < G; k++) {
          starts[k] = A + (starts[k] - A) * r;
          lens[k] *= r;
        }
      }
      if (B > M) B = M;
      const L = lens[G - 1];
      const tEnd = Math.max(starts[G - 1] + 0.18 * lens[G - 1] + 1, Math.min(B + 0.5 * vh, M));
      const emA = bagTop - vh, emB = bagTop - P.top * vh;
      const lines = [];
      if (det) {
        const all = [drule, ...rows.map((r) => r.rl)];
        for (const el of all) {
          const y = el.getBoundingClientRect().top + y0;
          lines.push({ el, a: y - 0.96 * vh, b: y - 0.8 * vh });
        }
      }
      const prodTop = prod.getBoundingClientRect().top + y0, prodH = prod.offsetHeight;
      geo = { vh, top, pin, short, W, winH, winTop, bagTop, pinStart, pinEnd, A, B, L, starts, lens, tEnd, emA, emB, M, allDone, lines, prodTop, prodH, D, galH, infoH, galbox, itop };
      if (lock === null) {
        const winV = winTopAt(y0);
        lock = winV < vh;
      }
      if (!still) chapter.classList.add("live");
    }
    function winTopAt(y) {
      if (!geo) return 0;
      if (!geo.pin) return geo.winTop - y;
      if (y < geo.pinStart) return geo.winTop - y;
      if (y <= geo.pinEnd) return geo.top + (geo.winTop - geo.pinStart - geo.top);
      return geo.winTop + (geo.pinEnd - geo.pinStart) - y;
    }
    const winSeen = (y) => {
      const t = winTopAt(y);
      return t < geo.vh && t + geo.winH > 0;
    };
    function prog(y, a, b) {
      const M = geo.M;
      if (b > M) {
        b = M;
        if (a > b - 1) a = b - 1;
      }
      if (b <= a) return y >= b ? 1 : 0;
      return clamp((y - a) / (b - a), 0, 1);
    }
    let manual = -1, lastY = null, manualHome = null;
    function render(force = false) {
      if (still || !geo) return;
      const y = window.scrollY;
      if (!force && y === lastY) return;
      lastY = y;
      if (manual >= 0 && manualHome === null && !winSeen(y)) cancelManual();
      const { A, starts, lens } = geo;
      const u = lock || geo.allDone || lite ? 1 : prog(y, geo.emA, geo.emB);
      setVar(bag, "--u", u);
      thumbs.forEach((b, j) => setVar(b, "--e", P.rise * (1 - outCubic(clamp((u - 0.08 * j) / 0.5, 0, 1))), 0.05));
      if (manual < 0) {
        let cur = 0, bump = 0;
        const pulled = sheets.map((s, k) => {
          const q = geo.allDone ? 1 : prog(y, starts[k], starts[k] + lens[k]);
          const fixed = k === 0 && lock;
          const lin = fixed ? 1 : clamp((q - 0.18) / 0.64, 0, 1);
          if (fixed || q >= 0.5) cur = k;
          if (!fixed && q > 0.8 && q < 0.9) bump = Math.sin(Math.PI * (q - 0.8) / 0.1);
          const shade = fixed || lite ? 0 : q < 0.18 ? 0 : q < 0.62 ? 1 : q < 0.76 ? 1 - (q - 0.62) / 0.14 : 0;
          setVar(s.el, "--p", inOutCubic(lin));
          setVar(s.el, "--lift", shade, 0.01);
          return outCubic(lin);
        });
        thumbs.forEach((b, k) => setVar(b, "--r", clamp(pulled[k] - (pulled[k + 1] || 0), 0, 1)));
        setVar(bag, "--bump", lite ? 0 : bump, 0.01);
        setCurrent(cur);
      }
      for (const s of sheets) {
        let t;
        if (manual >= 0) {
          if (s.k !== manual) continue;
          t = prog(y, A - 0.5 * geo.vh, geo.B + 0.5 * geo.vh);
        } else {
          const start = starts[s.k] + 0.18 * lens[s.k], end = s.k < G - 1 ? starts[s.k + 1] + 0.82 * lens[s.k + 1] : geo.tEnd;
          t = prog(y, start, end);
        }
        if (s.tPose !== null && Math.abs(s.tPose - t) < 2e-3 && !(t === 0 || t === 1)) continue;
        if (s.tPose === t) continue;
        s.tPose = t;
        if (s.pose) {
          s.pose(t, lite);
          s.tpose?.(t, lite);
        } else if (s.photo && !lite) setVar(s.el, "--z", t);
      }
      for (const ln of geo.lines) setVar(ln.el, "--s", prog(y, ln.a, ln.b), 4e-3);
    }
    function finishPull() {
      for (const [anim, end] of [...running]) {
        const t = anim.effect?.target;
        if (t && (t.classList?.contains("sheet") || t.classList?.contains("pd") || t.classList?.contains("lift") || t.classList?.contains("lb"))) {
          try {
            anim.finish();
          } catch {
            anim.cancel();
          }
          end();
        }
      }
    }
    function settleThumbs(k, mode) {
      if (mode === "pull" && !still) {
        bag.classList.add("ease");
        scope.later(() => bag.classList.remove("ease"), THUMB_EASE_MS + 60);
      }
      thumbs.forEach((b, i) => setVar(b, "--r", i === k ? 1 : 0));
    }
    function show(k, mode = "pull") {
      k = clamp(k, 0, G - 1);
      if (manual === k) return;
      if (manual < 0 && state.img === k && (still || !geo || sheetOut(k))) {
        if (!still && geo) {
          manual = k;
          sheets[k].el.classList.add("man");
          sheets[k].tPose = null;
        }
        return;
      }
      finishPull();
      const prev = manual;
      for (const s2 of sheets) s2.el.classList.remove("man", "man2");
      if (prev >= 0 && prev !== k) sheets[prev].el.classList.add("man2");
      manual = still ? -1 : k;
      const s = sheets[k];
      s.el.classList.add("man");
      state.img = k;
      markThumbs(k);
      settleThumbs(k, mode);
      if (still || !geo) return;
      setVar(s.el, "--p", 1);
      setVar(s.el, "--lift", 0, 0.01);
      s.tPose = null;
      render(true);
      if (mode !== "pull") {
        if (prev >= 0) sheets[prev].el.classList.remove("man2");
        return;
      }
      const rest2 = border ? REST[k % 6] : 0, H = s.el.offsetHeight + 8;
      const done = () => {
        if (manual === k) {
          for (const o of sheets) if (o !== s) o.el.classList.remove("man2");
        }
      };
      if (lite || narrow) {
        animate(s.el, [{ transform: `translateY(${H}px) rotate(${rest2}deg)` }, { transform: `rotate(${rest2}deg)` }], lite ? LITE_PULL : PULL_MS, 0, PULL_EASE, done);
        if (!lite) animate(s.lift, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], PULL_MS, 0, "linear");
        return;
      }
      const total = PULL_MS + BUMP_MS, at = PULL_MS / total;
      animate(s.el, [
        { transform: `translateY(${H}px) rotate(${rest2 - 2.4}deg)`, easing: PULL_EASE },
        { transform: `translateY(0px) rotate(${rest2}deg)`, offset: at, easing: "ease-out" },
        { transform: `translateY(3px) rotate(${rest2}deg)`, offset: at + (1 - at) * 0.45, easing: "ease-in-out" },
        { transform: `translateY(0px) rotate(${rest2}deg)` }
      ], total, 0, "linear", done);
      animate(s.pd, [{ transform: "translateY(-6%)" }, { transform: "none" }], PULL_MS + 80, 0, PULL_EASE);
      animate(s.lift, [{ opacity: 1 }, { opacity: 1, offset: 0.82 }, { opacity: 0 }], PULL_MS, 0, "linear");
      animate(lb, [{ transform: "none" }, { transform: "translateY(-2px)", offset: 0.5 }, { transform: "none" }], BUMP_MS, PULL_MS, "ease-in-out");
    }
    const sheetOut = (k) => {
      const rec = lastVar.get(sheets[k].el);
      return !rec || rec["--p"] === void 0 || rec["--p"] >= 0.999;
    };
    function cancelManual() {
      if (manual < 0) return;
      finishPull();
      manual = -1;
      manualHome = null;
      for (const s of sheets) {
        s.el.classList.remove("man", "man2");
        s.tPose = null;
      }
      if (geo) {
        lastY = null;
        render(true);
      }
    }
    let clipAt = null;
    function clipSpot(k) {
      const chip = chips[k];
      return chip ? { x: chip.offsetLeft + chip.offsetWidth / 2 - 10, y: chip.offsetTop - 8 } : null;
    }
    function placeClip() {
      if (!clip || state.opt < 0) return;
      const p = clipSpot(state.opt);
      clipAt = p;
      clip.style.left = `${Math.round(p.x)}px`;
      clip.style.top = `${Math.round(p.y)}px`;
    }
    function currentPrice() {
      return state.opt >= 0 && pvAlt[state.opt] ? pvAlt[state.opt] : pvBase;
    }
    function syncPrice(to) {
      for (const el of [pvBase, ...pvAlt]) if (el) el.classList.toggle("gone", el !== to);
    }
    function setPrice(from, mode) {
      if (!pwin) return;
      const to = currentPrice();
      if (to === from || mode !== "pull" || still || from.textContent.trim() === to.textContent.trim()) {
        syncPrice(to);
        return;
      }
      for (const el of [pvBase, ...pvAlt]) if (el && el !== to && el !== from) el.classList.add("gone");
      to.classList.remove("gone");
      from.classList.remove("gone");
      animate(from, [{ transform: "none" }, { transform: "translateY(-100%)" }], ROLL_MS, 0, ROLL_EASE, () => {
        if (currentPrice() !== from) from.classList.add("gone");
      });
      animate(to, [{ transform: "translateY(100%)" }, { transform: "none" }], ROLL_MS, 0, ROLL_EASE);
    }
    function setNote(k, mode) {
      if (!onw) return;
      const o = options[k] || {};
      const text = String(o.note ?? "").trim();
      const t = onote.querySelector(".ont");
      t.textContent = text;
      if (text) t.dataset.fieldCopy = `options.${k}.note`;
      else delete t.dataset.fieldCopy;
      t.setAttribute("aria-hidden", "true");
      onw.classList.toggle("none", !text);
      if (text && mode === "pull" && !still) animate(onote, [{ transform: "translateY(8px)" }, { transform: "none" }], NOTE_MS, 0, EASE);
    }
    function pick(k, mode = "pull", { focus = false, image = true } = {}) {
      if (!chips.length) return;
      k = clamp(k, 0, chips.length - 1);
      const prev = state.opt, fromPrice = currentPrice();
      state.opt = k;
      chips.forEach((c, i) => {
        const on = i === k;
        c.setAttribute("aria-checked", String(on));
        c.classList.toggle("on", on);
        c.tabIndex = on ? 0 : -1;
      });
      if (focus) chips[k].focus({ preventScroll: true });
      if (osel) {
        osel.textContent = String(options[k]?.name ?? "");
        osel.dataset.fieldCopy = `options.${k}.name`;
      }
      setNote(k, prev === k ? "now" : mode);
      if (fromPrice) setPrice(fromPrice, mode);
      const to = clipSpot(k);
      if (clip && to) {
        const from = clipAt;
        clipAt = to;
        clip.style.left = `${Math.round(to.x)}px`;
        clip.style.top = `${Math.round(to.y)}px`;
        if (mode === "pull" && !still && prev !== k) {
          if (from && prev >= 0) {
            const ghost = clip.cloneNode(true);
            ghost.style.left = `${Math.round(from.x)}px`;
            ghost.style.top = `${Math.round(from.y)}px`;
            chipBox.append(ghost);
            animate(ghost, [{ transform: "none", opacity: 1 }, { transform: "translateY(-12px) rotate(10deg)", opacity: 0 }], CLIP_OFF, 0, "cubic-bezier(.4,0,.6,1)", () => ghost.remove());
          }
          animate(clip, [{ transform: "translateY(-16px) rotate(-14deg)" }, { transform: "none" }], lite ? 200 : CLIP_MS, 0, lite ? EASE : CLIP_EASE);
          if (!lite) animate(chips[k], [{ transform: "none" }, { transform: "scale(1.02, .92)", offset: 0.4 }, { transform: "none" }], SQUASH_MS, CLIP_MS * 0.62, "ease-out");
        }
      }
      if (image) {
        const p = picOf(options[k], G);
        if (p >= 0) show(p, mode);
      }
    }
    function setOpen(row, on, mode = "pull") {
      if (row.on === on) return;
      row.on = on;
      row.dr.classList.toggle("open", on);
      row.btn.setAttribute("aria-expanded", String(on));
      if (row.timer) {
        row.timer();
        row.timer = null;
      }
      if (on) {
        row.ans.inert = false;
        if (mode === "pull" && !still) animate(row.card, [{ transform: "translateY(-28px)" }, { transform: "none" }], CARD_MS, 0, CARD_EASE);
      } else if (mode === "pull" && !still) {
        animate(row.card, [{ transform: "none" }, { transform: "translateY(-28px)" }], CLOSE_MS, 0, "cubic-bezier(.4,0,.6,1)");
        row.timer = scope.later(() => {
          row.timer = null;
          if (!row.on) row.ans.inert = true;
        }, CLOSE_MS + 20);
      } else row.ans.inert = true;
    }
    function defaultOpen(mode) {
      rows.forEach((row, i) => setOpen(row, still || i === 0, mode));
    }
    for (const row of rows) {
      scope.listen(row.btn, "click", () => {
        const on = !row.on;
        if (on && single && !still) {
          for (const other of rows) if (other !== row) setOpen(other, false, "pull");
        }
        setOpen(row, on, "pull");
        scope.later(remeasure, OPEN_MS + 60);
      });
    }
    thumbs.forEach((btn, k) => {
      scope.listen(btn, "click", () => show(k, "pull"));
      scope.listen(btn, "keydown", (event) => {
        const keys = { ArrowRight: k + 1, ArrowDown: k + 1, ArrowLeft: k - 1, ArrowUp: k - 1, Home: 0, End: G - 1 };
        if (!(event.key in keys)) return;
        event.preventDefault();
        const next = clamp(keys[event.key], 0, G - 1);
        thumbs[next].focus({ preventScroll: true });
        show(next, "pull");
      });
    });
    chips.forEach((chip, k) => {
      scope.listen(chip, "click", () => {
        if (state.opt !== k) pick(k, "pull");
      });
      scope.listen(chip, "keydown", (event) => {
        const keys = { ArrowRight: k + 1, ArrowDown: k + 1, ArrowLeft: k - 1, ArrowUp: k - 1, Home: 0, End: chips.length - 1 };
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          if (state.opt !== k) pick(k, "pull");
          return;
        }
        if (!(event.key in keys)) return;
        event.preventDefault();
        const next = clamp(keys[event.key], 0, chips.length - 1);
        if (next !== state.opt) pick(next, "pull", { focus: true });
        else chips[next].focus();
      });
    });
    if (G > 1 && narrow) {
      let sx = 0, sy = 0, down = false;
      scope.listen(win, "pointerdown", (event) => {
        down = true;
        sx = event.clientX;
        sy = event.clientY;
      }, { passive: true });
      scope.listen(win, "pointerup", (event) => {
        if (!down) return;
        down = false;
        const dx = event.clientX - sx, dy = event.clientY - sy;
        if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) show((state.img + (dx < 0 ? 1 : -1) + G) % G, "pull");
      }, { passive: true });
      scope.listen(win, "pointercancel", () => {
        down = false;
      });
    }
    const rise = (el, delay) => animate(el, [
      { transform: `translateY(${RZ_PX}px)`, clipPath: "inset(0 0 100% 0)" },
      { transform: "none", clipPath: "inset(0 0 -10% 0)" }
    ], RZ_MS, delay, EASE);
    let intro = memo.has("product") || still ? "done" : "idle";
    function playProduct(instant) {
      if (instant || still) return;
      rz.forEach((el, i) => rise(el, RZ_AT + i * RZ_STEP));
      if (clip) {
        const at = RZ_AT + Math.max(0, rz.indexOf(optsBox)) * RZ_STEP + RZ_MS;
        animate(clip, [{ transform: "translateY(-16px) rotate(-14deg)", opacity: 0 }, { transform: "translateY(-10px) rotate(-10deg)", opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }], lite ? 200 : CLIP_MS + 60, at, lite ? EASE : CLIP_EASE);
        if (!lite && chips[state.opt]) animate(chips[state.opt], [{ transform: "none" }, { transform: "scale(1.02, .92)", offset: 0.4 }, { transform: "none" }], SQUASH_MS, at + CLIP_MS * 0.7, "ease-out");
      }
    }
    function begin(instant) {
      intro = "done";
      memo.add("product");
      prod.classList.remove("pend");
      playProduct(instant);
    }
    function prime() {
      if (intro !== "idle" || !geo) return;
      const y = window.scrollY, vh = geo.vh, trig = geo.prodTop + SHOW_AT * Math.min(geo.prodH, vh) - vh;
      if (geo.prodTop - y >= vh && trig <= geo.M) {
        intro = "pending";
        prod.classList.add("pend");
      } else if (geo.prodTop + geo.prodH - y > 0) begin(false);
      else {
        intro = "done";
        memo.add("product");
      }
    }
    function triggers(instant) {
      if (intro !== "pending" || !geo) return;
      const y = window.scrollY, trig = geo.prodTop + SHOW_AT * Math.min(geo.prodH, geo.vh) - geo.vh;
      if (y > geo.prodTop + geo.prodH) begin(true);
      else if (y >= trig) begin(instant);
    }
    function settleAll() {
      if (intro === "pending") begin(true);
      finishAll();
    }
    markThumbs(0);
    stillLook();
    if (chips.length) pick(0, "now", { image: false });
    defaultOpen("now");
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), queued = false;
    const frame = () => {
      queued = false;
      render();
    };
    const home = (y) => {
      if (manualHome === null) return;
      if (Math.abs(y - manualHome) < 2) manualHome = null;
      else cancelManual();
    };
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (still) return;
      home(y);
      if (jump) {
        triggers(true);
        finishAll();
        render();
      } else {
        triggers(false);
        if (!queued) {
          queued = true;
          scope.frame(frame);
        }
      }
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        if (!still) {
          home(y);
          triggers(true);
          finishAll();
          render();
        }
      } else if (busy() && now - lastFrame > STALL) finishAll();
      else if (!still && y !== lastY) render();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    let mq = false;
    function remeasure() {
      if (!scope.alive) return;
      const y = window.scrollY;
      placeClip();
      measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      lastY = null;
      render(true);
      if (!still) triggers(false);
    }
    const later = () => {
      if (mq) return;
      mq = true;
      scope.frame(() => {
        mq = false;
        remeasure();
      });
    };
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
    let lastW = -1, lastVh = window.innerHeight;
    scope.listen(window, "resize", () => {
      if (narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      if (narrow && Math.abs(window.innerHeight - lastVh) < 0.15 * lastVh && chapter.clientWidth === lastW) return;
      lastVh = window.innerHeight;
      later();
    });
    if (typeof ResizeObserver === "function") {
      const seen = /* @__PURE__ */ new Map();
      const watch = new ResizeObserver((entries) => {
        let changed = false, widthChanged = false;
        for (const e of entries) {
          const box = e.borderBoxSize && e.borderBoxSize[0];
          const w = box ? box.inlineSize : e.contentRect.width, h = box ? box.blockSize : e.contentRect.height;
          const old = seen.get(e.target);
          if (!old) {
            seen.set(e.target, [w, h]);
            continue;
          }
          if (Math.abs(w - old[0]) < 1 && Math.abs(h - old[1]) < 1.5) continue;
          if (e.target === chapter && Math.abs(w - old[0]) >= 1) widthChanged = true;
          seen.set(e.target, [w, h]);
          changed = true;
        }
        if (!changed) return;
        if (widthChanged && narrowNow() !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        later();
      });
      watch.observe(chapter);
      for (const el of [ihead, rest]) watch.observe(el);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) later();
    });
    lastW = chapter.clientWidth;
    placeClip();
    measure();
    if (!still) {
      render(true);
      prime();
    }
    scope.frame(() => scope.frame(() => chapter.classList.remove("now")));
    const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
    const natTop = (el) => {
      let shift = 0;
      if (infoin && infoin.contains(el)) shift = infoin.getBoundingClientRect().top - info.getBoundingClientRect().top;
      else if (galin.contains(el)) shift = galin.getBoundingClientRect().top - gal.getBoundingClientRect().top;
      return el.getBoundingClientRect().top + window.scrollY - shift;
    };
    const doneAt = (k) => geo ? Math.min(geo.M, Math.max(0, k < G - 1 ? geo.starts[k + 1] + 0.04 * geo.lens[k + 1] : geo.starts[k] + geo.lens[k])) : null;
    function resetState() {
      settleAll();
      cancelManual();
      chapter.classList.add("now");
      if (chips.length) pick(0, "now", { image: false });
      if (still) {
        for (const s of sheets) s.el.classList.remove("man", "man2");
        state.img = -1;
        setCurrent(0);
        stillLook();
      }
      defaultOpen("now");
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 60);
    }
    function posFor(key) {
      const vh = window.innerHeight, M = maxScroll();
      let y;
      if (key === "details" || key === "all-open") y = det ? docTop(det) - (key === "all-open" ? 0.15 : 0.3) * vh : docTop(prod) + prod.offsetHeight - 0.5 * vh;
      else if (still || !geo) y = docTop(prod) - 0.08 * vh;
      else y = doneAt(key === "pulling" ? Math.min(2, G - 1) : 0);
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, chapterEnd());
      return Math.min(M, y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      if (!still) measure();
      resetState();
      const y = posFor(key);
      if (key === "set" && chips.length) {
        if (!still && Math.abs(window.scrollY - y) >= 2) manualHome = y;
        pick(chips.length - 1 >= 3 ? 3 : chips.length - 1, "now");
        if (manual < 0) manualHome = null;
      }
      if (key === "all-open") for (const row of rows) setOpen(row, true, "now");
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const scrollToY = (y) => {
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastEventAt = performance.now();
        lastY = null;
        render(true);
      }
    };
    const into = (el) => scrollToY(Math.min(maxScroll(), Math.max(0, natTop(el) + el.offsetHeight / 2 - window.innerHeight / 2)));
    const toWin = () => {
      if (geo && geo.pin) scrollToY(doneAt(0));
      else scrollToY(Math.min(maxScroll(), Math.max(0, natTop(win) + win.offsetHeight / 2 - window.innerHeight / 2)));
    };
    const reveal = (path) => {
      const key = String(path || "");
      settleAll();
      let m;
      if ((m = /^gallery\.(\d+)(?:\.(.+))?$/.exec(key)) && sheets[Number(m[1])]) {
        toWin();
        show(Number(m[1]), m[2] === "media" ? "now" : "pull");
      } else if ((m = /^options\.(\d+)/.exec(key)) && chips[Number(m[1])]) {
        into(chipBox);
        pick(Number(m[1]), "pull");
      } else if ((m = /^details\.(\d+)/.exec(key)) && rows[Number(m[1])]) {
        const row = rows[Number(m[1])];
        if (single && !still) {
          for (const other of rows) if (other !== row) setOpen(other, false, "now");
        }
        setOpen(row, true, "now");
        remeasure();
        into(row.dr);
      } else if (/^(price|priceNote)$/.test(key) && pwin) {
        if (pvAlt[state.opt]) {
          const plain = options.findIndex((o) => !filled(o.price));
          pick(plain >= 0 ? plain : 0, "now", { image: false });
        }
        into(pwin);
      } else {
        const el = root.querySelector(`[data-field="${CSS.escape(key)}"]`);
        if (el && prod.contains(el)) into(el);
        else scrollToY(locate("product"));
      }
    };
    return { reveal, refresh() {
      remeasure();
    }, locate };
  }

  // components/sleeve-pull-product-detail/src/index.js
  var defaults = {
    "eyebrow": "Mugs & cups",
    "name": "The Everyday Mug",
    "price": "$38",
    "priceNote": "Free shipping over $100",
    "blurb": "Our most-used shape: straight-sided, a little waisted, with a handle that fits three fingers. Thrown one at a time, so the drips are never quite the same twice.",
    "gallery": [
      {
        "caption": "Moss glaze",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "caption": "Oat glaze",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "caption": "Ink glaze",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "caption": "Set of four, mixed",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      }
    ],
    "optionLabel": "Glaze",
    "options": [
      {
        "name": "Moss",
        "price": "",
        "note": "In stock, ships in 2 days",
        "pic": "1"
      },
      {
        "name": "Oat",
        "price": "",
        "note": "In stock, ships in 2 days",
        "pic": "2"
      },
      {
        "name": "Ink",
        "price": "",
        "note": "Made to order, ships in 3 weeks",
        "pic": "3"
      },
      {
        "name": "Mixed set of 4",
        "price": "$140",
        "note": "One of each glaze, plus a surprise",
        "pic": "4"
      }
    ],
    "cta": {
      "text": "Buy from our shop",
      "link": "#"
    },
    "cta2": {
      "text": "Ask us a question",
      "link": "#"
    },
    "quote": "I drink everything out of this now. It's the right weight in the hand.",
    "quoteBy": "Priya, Leeds",
    "madeNote": "Thrown, trimmed and glazed by hand in our studio. Each one is a little different.",
    "details": [
      {
        "title": "How it's made",
        "body": "Each mug is thrown on the wheel from a stoneware clay dug forty miles from the studio, trimmed by hand the next day and fired twice. Small drips and specks in the glaze are part of it, not faults."
      },
      {
        "title": "Size",
        "body": "Holds 12 oz (350 ml). About 3.5 in tall and 3.25 in across the rim. Weighs around 380 g."
      },
      {
        "title": "Shipping & returns",
        "body": "Packed in a recycled box with paper padding. Free shipping over $100. Unused pieces can come back within 30 days, and if anything arrives broken, send us a photo and we'll replace it."
      },
      {
        "title": "Care",
        "body": "Dishwasher and microwave safe. Avoid sudden jumps in temperature, like going straight from the freezer into a hot oven."
      }
    ],
    "a11y": {
      "thumbs": "Product images",
      "thumb": "Image {n} of {total}"
    },
    "style": {
      "paper": "#f6f1e9",
      "ink": "#26211d",
      "muted": "#61584f",
      "line": "#e1d6c7",
      "line2": "#c2b29e",
      "stage": "#eadfd0",
      "sheet": "#fffcf6",
      "sleeve": "#c98f5c",
      "chip": "#efe6d8",
      "chipOn": "#fdf8ef",
      "clip": "#b8902c",
      "card": "#eee4d4",
      "accent": "#8a2f44",
      "onAccent": "#fff6ee",
      "draw1": "#6d7b48",
      "draw2": "#e6d8bd",
      "draw3": "#2e4868",
      "draw4": "#b86b46",
      "draw5": "#4a2f22",
      "draw6": "#f5ecdc",
      "base": "#f7f4ee",
      "text": "#1f2024",
      "subtle": "#5d5b60",
      "rule": "#dcd7cd",
      "highlight": "#8a2f44",
      "surface": "#fffdf8"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 6,
      "ratio": "square",
      "border": true,
      "details": true,
      "single": true,
      "mirror": false
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-sleeve-pull-product-detail",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "name", "maxLength": 60, "required": true }, { "path": "price", "maxLength": 16 }, { "path": "priceNote", "maxLength": 48 }, { "path": "blurb", "maxLength": 240 }, { "path": "gallery.0.caption", "maxLength": 40 }, { "path": "gallery.1.caption", "maxLength": 40 }, { "path": "gallery.2.caption", "maxLength": 40 }, { "path": "gallery.3.caption", "maxLength": 40 }, { "path": "optionLabel", "maxLength": 20 }, { "path": "options.0.name", "maxLength": 20, "required": true }, { "path": "options.0.price", "maxLength": 16 }, { "path": "options.0.note", "maxLength": 60 }, { "path": "options.0.pic", "maxLength": 1 }, { "path": "options.1.name", "maxLength": 20, "required": true }, { "path": "options.1.price", "maxLength": 16 }, { "path": "options.1.note", "maxLength": 60 }, { "path": "options.1.pic", "maxLength": 1 }, { "path": "options.2.name", "maxLength": 20, "required": true }, { "path": "options.2.price", "maxLength": 16 }, { "path": "options.2.note", "maxLength": 60 }, { "path": "options.2.pic", "maxLength": 1 }, { "path": "options.3.name", "maxLength": 20, "required": true }, { "path": "options.3.price", "maxLength": 16 }, { "path": "options.3.note", "maxLength": 60 }, { "path": "options.3.pic", "maxLength": 1 }, { "path": "cta.text", "maxLength": 28 }, { "path": "cta2.text", "maxLength": 32 }, { "path": "quote", "maxLength": 160 }, { "path": "quoteBy", "maxLength": 32 }, { "path": "madeNote", "maxLength": 120 }, { "path": "details.0.title", "maxLength": 40, "required": true }, { "path": "details.0.body", "maxLength": 600, "required": true }, { "path": "details.1.title", "maxLength": 40, "required": true }, { "path": "details.1.body", "maxLength": 600, "required": true }, { "path": "details.2.title", "maxLength": 40, "required": true }, { "path": "details.2.body", "maxLength": 600, "required": true }, { "path": "details.3.title", "maxLength": 40, "required": true }, { "path": "details.3.body", "maxLength": 600, "required": true }, { "path": "a11y.thumbs", "maxLength": 32 }, { "path": "a11y.thumb", "maxLength": 40 }],
    links: [{ "path": "cta.link", "maxLength": 300 }, { "path": "cta2.link", "maxLength": 300 }],
    slots: [{ "path": "gallery.0.media", "width": 1e3, "height": 1e3, "fit": "cover" }, { "path": "gallery.1.media", "width": 1e3, "height": 1e3, "fit": "cover" }, { "path": "gallery.2.media", "width": 1e3, "height": 1e3, "fit": "cover" }, { "path": "gallery.3.media", "width": 1e3, "height": 1e3, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 20 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
