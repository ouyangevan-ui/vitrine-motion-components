/*! crossing-speed-marquee · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var CrossingSpeedMarquee = (() => {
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

  // components/crossing-speed-marquee/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/crossing-speed-marquee/src/runtime/scope.js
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

  // components/crossing-speed-marquee/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/crossing-speed-marquee/src/runtime/media.js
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
  function buildSlot(scope, entry, path, { className = "", label = "", still: still2 = false, slot = null } = {}) {
    const box = document.createElement("div");
    box.className = className ? `slot ${className}` : "slot";
    box.dataset.mediaPath = path;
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
      node.setAttribute("aria-label", typeof entry?.alt === "string" && entry.alt ? entry.alt : "Video");
      if (address) node.src = address;
      if (!still2 && address) node.play()?.catch(() => {
      });
      scope.add(() => {
        node.pause();
        node.removeAttribute("src");
        node.load();
      });
    } else {
      node.alt = typeof entry?.alt === "string" ? entry.alt : "Image";
      node.decoding = "async";
      node.draggable = false;
      if (address) node.src = address;
      scope.add(() => node.removeAttribute("src"));
    }
    box.append(node);
    return box;
  }

  // components/crossing-speed-marquee/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/crossing-speed-marquee/src/runtime/form.js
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

  // components/crossing-speed-marquee/src/runtime/element.js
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

  // components/crossing-speed-marquee/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/crossing-speed-marquee/src/runtime/scroll-progress.js
  function follow(scope, element, read, apply, smooth) {
    let target = 0, shown = -1, queued = false, stopLoop = null, stopped = false;
    const emit = (value) => {
      if (value === shown) return;
      shown = value;
      apply(value);
    };
    const chase = () => {
      if (stopLoop) return;
      stopLoop = scope.loop((_, delta) => {
        const next = approach(shown < 0 ? target : shown, target, delta, smooth);
        if (Math.abs(next - target) < 5e-4) {
          emit(target);
          stopLoop?.();
          stopLoop = null;
        } else emit(next);
      });
    };
    const measure = () => {
      queued = false;
      if (stopped) return;
      target = read();
      if (smooth > 0 && shown >= 0) chase();
      else emit(target);
    };
    const request = () => {
      if (queued || stopped) return;
      queued = true;
      scope.frame(measure);
    };
    const offScroll = scope.listen(window, "scroll", request, { passive: true });
    const offResize = scope.listen(window, "resize", request);
    const sizeWatch = new ResizeObserver(request);
    sizeWatch.observe(element);
    const offSize = scope.observe(sizeWatch);
    measure();
    return {
      get value() {
        return shown < 0 ? target : shown;
      },
      refresh() {
        target = read();
        shown = -1;
        emit(target);
      },
      stop() {
        stopped = true;
        offScroll();
        offResize();
        offSize();
        stopLoop?.();
        stopLoop = null;
      }
    };
  }
  function passProgress(scope, element, apply, { smooth = 0 } = {}) {
    const read = () => {
      const box = element.getBoundingClientRect();
      return clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
    };
    return follow(scope, element, read, apply, smooth);
  }
  function scrollVelocity(scope, apply, { halfLife = 120 } = {}) {
    let lastY = window.scrollY, speed = 0, stopLoop = null;
    const wake = () => {
      if (stopLoop) return;
      stopLoop = scope.loop((_, delta) => {
        const y = window.scrollY;
        const instant = (y - lastY) / Math.max(delta, 1) * 1e3;
        lastY = y;
        speed = approach(speed, instant, delta, halfLife);
        if (Math.abs(speed) < 1 && instant === 0) {
          speed = 0;
          apply(0);
          stopLoop?.();
          stopLoop = null;
        } else apply(speed);
      });
    };
    const off = scope.listen(window, "scroll", wake, { passive: true });
    return { get value() {
      return speed;
    }, stop() {
      off();
      stopLoop?.();
      stopLoop = null;
    } };
  }

  // components/crossing-speed-marquee/src/runtime/in-view.js
  function whenInView(scope, element, { amount = 0.2, once = true, margin = "0px", enter, leave } = {}) {
    let inside = false;
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const now = entry.isIntersecting && entry.intersectionRatio >= Math.min(amount, 0.999);
        if (now === inside) continue;
        inside = now;
        if (now) {
          enter?.(entry);
          if (once) stop();
        } else leave?.(entry);
      }
    }, { threshold: [0, amount], rootMargin: margin });
    watcher.observe(element);
    const stop = scope.observe(watcher);
    return { get inside() {
      return inside;
    }, stop };
  }

  // components/crossing-speed-marquee/src/effect.js
  var PATHS = ["media.0", "media.1"];
  var TOP_SCROLL = 2400;
  var TURN = 220;
  var NUDGE = 40;
  var CLOSED = 0.3;
  var OPEN_BY = 0.55;
  var OVERHANG = 1.12;
  var css = `
.root{container-type:inline-size}
.cross,.plain{--u:1vw;background:var(--ground,#111317)}
@supports (width:1cqw){.cross,.plain{--u:1cqw}}
.cross{position:relative;overflow:hidden}
.band{font-size:clamp(40px,calc(9*var(--u)),150px);font-weight:800;line-height:1;letter-spacing:-.02em;white-space:nowrap}
.cross .band{position:absolute;inset-inline-start:-6%;inline-size:112%;inset-block-start:50%;padding-block:.14em .16em;overflow:hidden;will-change:transform}
.band-top{z-index:1;background:var(--accent,#f2b84b);color:var(--ink,#14161a)}
.band-under{background:var(--ground,#111317);color:transparent;-webkit-text-stroke:1.5px var(--line,#f5f4f0)}
.lane{display:inline-flex;will-change:transform}
.unit,.pair{display:inline-flex;align-items:center;flex:none}
.word{flex:none}
.dot{flex:none;inline-size:.2em;block-size:.2em;margin-inline:.3em;border-radius:50%;background:currentColor}
.band-under .dot{background:var(--line,#f5f4f0)}
.slot.chip{flex:none;inline-size:1.3em;block-size:.62em;margin-inline:.22em;border-radius:999px}
.plain{display:grid}
.plain .band{padding:.2em clamp(18px,calc(4*var(--u)),56px);white-space:normal}
.plain .unit{flex-wrap:wrap;row-gap:.12em}
.plain .pair,.plain .word{flex:0 1 auto;min-inline-size:0}
.plain .word{overflow-wrap:anywhere}
@media (max-width:760px){.band{font-size:calc(15*var(--u))}}
@container (max-width:760px){.band{font-size:calc(15*var(--u))}}
`;
  var wordsOf = (config) => ["wordA", "wordB", "wordC", "wordD"].filter((path) => config[path] && config[path].trim()).map((path) => ({ path, text: config[path] }));
  function buildUnit({ make, text, slot }, words, withPictures, plain = false) {
    const unit = make("span", "unit");
    const list = withPictures ? words : [...words].reverse();
    list.forEach((word, index) => {
      const pair = make("span", "pair");
      pair.append(text("span", "word", word.path));
      if (withPictures && index % 2) pair.append(slot(PATHS[(index - 1) / 2 % PATHS.length], { className: "chip" }));
      else if (!(plain && index === list.length - 1)) pair.append(make("i", "dot"));
      unit.append(pair);
    });
    if (withPictures) for (let index = Math.floor(list.length / 2); index < PATHS.length; index++) unit.append(slot(PATHS[index], { className: "chip" }));
    return unit;
  }
  function still(context) {
    const { root, config, make } = context, block = make("section", "plain"), words = wordsOf(config);
    const top = make("div", "band band-top"), under = make("div", "band band-under");
    top.append(buildUnit(context, words, true, true));
    under.append(buildUnit(context, words, false, true));
    under.setAttribute("aria-hidden", "true");
    block.append(top, under);
    root.append(block);
    return {};
  }
  function moving(context) {
    const { root, config, scope, motion, make, slot } = context;
    const cross = make("section", "cross"), words = wordsOf(config);
    const lanes = [true, false].map((isTop) => {
      const band = make("div", isTop ? "band band-top" : "band band-under"), lane = make("div", "lane");
      lane.setAttribute("aria-hidden", "true");
      lane.append(buildUnit(context, words, isTop));
      band.append(lane);
      return { band, lane, isTop, heading: isTop ? 1 : -1, offset: 0, unit: 0 };
    });
    cross.append(make("p", "sr-only", words.map((word) => word.text).join(", ")), lanes[1].band, lanes[0].band);
    root.append(cross);
    function arrange() {
      const wide = cross.clientWidth;
      if (!wide) return;
      const bandTall = lanes[0].band.offsetHeight;
      cross.style.blockSize = `${Math.ceil(bandTall + wide * OVERHANG * Math.tan(motion.tilt * Math.PI / 180) + Math.max(32, wide * 0.05))}px`;
      for (const item of lanes) {
        item.unit = item.lane.firstElementChild.getBoundingClientRect().width;
        const need = item.unit > 0 ? Math.ceil(wide * OVERHANG / item.unit) + 1 : 1;
        while (item.lane.childElementCount < need) item.lane.append(buildUnit(context, words, item.isTop));
        while (item.lane.childElementCount > need) item.lane.lastElementChild.remove();
      }
    }
    let scrolling = 0, direction = 1, pace = motion.speed, stopLoop = null, held = false, heldAt = 0;
    scrollVelocity(scope, (value) => {
      scrolling = value;
      if (Math.abs(value) > NUDGE) direction = value < 0 ? -1 : 1;
      if (held && Math.abs(window.scrollY - heldAt) > 4) held = false;
    });
    const place = (item) => {
      item.lane.style.transform = `translate3d(${(-item.offset).toFixed(2)}px,0,0)`;
    };
    const flow = (_, delta) => {
      if (held) return;
      const wanted = direction * (motion.speed + Math.min(TOP_SCROLL, Math.abs(scrolling)) * motion.boost);
      pace = approach(pace, wanted, delta, TURN);
      for (const item of lanes) {
        if (!item.unit) continue;
        item.offset = ((item.offset + item.heading * pace * delta / 1e3) % item.unit + item.unit) % item.unit;
        place(item);
      }
    };
    whenInView(scope, cross, {
      amount: 0.01,
      once: false,
      enter: () => {
        stopLoop ??= scope.loop(flow);
      },
      leave: () => {
        stopLoop?.();
        stopLoop = null;
      }
    });
    const open = (progress) => {
      const angle = motion.tilt * (CLOSED + (1 - CLOSED) * outCubic(clamp(progress / OPEN_BY)));
      lanes[0].band.style.transform = `translateY(-50%) rotate(${(-angle).toFixed(3)}deg)`;
      lanes[1].band.style.transform = `translateY(-50%) rotate(${angle.toFixed(3)}deg)`;
    };
    arrange();
    const pass = passProgress(scope, cross, open);
    let known = cross.clientWidth;
    const sizeWatch = new ResizeObserver(() => {
      if (cross.clientWidth === known) return;
      known = cross.clientWidth;
      arrange();
      pass.refresh();
    });
    sizeWatch.observe(cross);
    scope.observe(sizeWatch);
    return {
      refresh() {
        arrange();
        pass.refresh();
      },
      reveal(path) {
        const top = lanes[0], chip = top.lane.querySelector(`[data-media-path="${path}"]`);
        cross.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
        pass.refresh();
        if (!chip || !top.unit) return;
        const middle = chip.offsetLeft + chip.offsetWidth / 2 - top.band.clientWidth / 2;
        top.offset = middle > 0 ? middle % top.unit : 0;
        place(top);
        held = true;
        heldAt = window.scrollY;
        pace = 0;
      }
    };
  }
  var setup = (context) => context.reduced ? still(context) : moving(context);

  // components/crossing-speed-marquee/src/index.js
  var defaults = {
    "wordA": "Strategy",
    "wordB": "Identity",
    "wordC": "Motion",
    "wordD": "Launch",
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22840%22%20height%3D%22400%22%20viewBox%3D%220%200%20840%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22840%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22336%22%20cy%3D%22144%22%20r%3D%2264%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20264%20C%20184.8%20208%2C%20352.8%20231.99999999999997%2C%20504%20256%20S%20739.2%20216%2C%20840%20240%20L%20840%20400%20L%200%20400%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20320%20C%20252%20280%2C%20504%20360%2C%20840%20304%20L%20840%20400%20L%200%20400%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20420%20400%20C%20436.8%20368%2C%20487.2%20344%2C%20520.8%20328%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2210%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22840%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22840%22%20height%3D%22400%22%20viewBox%3D%220%200%20840%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22840%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22462.00000000000006%22%20cy%3D%22144%22%20r%3D%2264%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20264%20C%20184.8%20208%2C%20352.8%20231.99999999999997%2C%20504%20256%20S%20739.2%20216%2C%20840%20240%20L%20840%20400%20L%200%20400%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20320%20C%20252%20280%2C%20504%20360%2C%20840%20304%20L%20840%20400%20L%200%20400%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20420%20400%20C%20436.8%20368%2C%20487.2%20344%2C%20520.8%20328%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2210%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22840%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#111317",
      "accent": "#f2b84b",
      "ink": "#14161a",
      "line": "#f5f4f0"
    },
    "motion": {
      "speed": 80,
      "boost": 0.3,
      "tilt": 5
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-crossing-speed-marquee",
    defaults,
    fields: [{ "path": "wordA", "maxLength": 32 }, { "path": "wordB", "maxLength": 32 }, { "path": "wordC", "maxLength": 32 }, { "path": "wordD", "maxLength": 32 }],
    links: [],
    slots: [{ "path": "media.0", "width": 840, "height": 400, "fit": "cover" }, { "path": "media.1", "width": 840, "height": 400, "fit": "cover" }],
    motions: [{ "path": "motion.speed", "type": "range", "min": 0, "max": 400 }, { "path": "motion.boost", "type": "range", "min": 0, "max": 1.5 }, { "path": "motion.tilt", "type": "range", "min": 0, "max": 12 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
