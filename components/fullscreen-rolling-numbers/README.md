# Fullscreen rolling numbers

Pinned figures, one full screen each, sliding in sideways while their digits roll into place.

![Fullscreen rolling numbers](../../screenshots/fullscreen-rolling-numbers.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/cornerstore.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  FullscreenRollingNumbers.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

Demo pictures are 3D renders made by the Vitrine team (Blender / three.js), in `media/`; other pictures are drawn in code. No stock photos, no AI-generated images. MIT License.

---

固定住的数字展示，每个数字占一整屏，横着换屏，数字逐位滚到位。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
