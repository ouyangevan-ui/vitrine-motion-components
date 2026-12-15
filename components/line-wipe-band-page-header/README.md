# Line wipe band page header

Inner-page header band. The title wipes in line by line, a small square lands after it, and a progress rule runs along the bottom as you scroll.

![Line wipe band page header](../../screenshots/line-wipe-band-page-header.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/workbench.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  LineWipeBandPageHeader.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

Pictures are drawn in code (SVG). No photos, no AI-generated images. MIT License.

---

内页顶部的深色页头。页名逐行擦开、方块落地，滚动时底线上的进度线跟着走。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
