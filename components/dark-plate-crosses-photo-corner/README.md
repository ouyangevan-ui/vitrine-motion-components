# Dark plate crosses photo corner

A large picture with a dark text plate crossing its corner, for introducing a room, a dish or a project.

![Dark plate crosses photo corner](../../screenshots/dark-plate-crosses-photo-corner.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/guesthouse.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  DarkPlateCrossesPhotoCorner.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

Demo pictures are 3D renders made by the Vitrine team (Blender / three.js), in `media/`; other pictures are drawn in code. No stock photos, no AI-generated images. MIT License.

---

一张大图，深色文字板跨过图角，用来介绍空间、菜品或作品。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
