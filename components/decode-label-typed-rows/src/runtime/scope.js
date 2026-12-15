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
export {
  createScope
};
