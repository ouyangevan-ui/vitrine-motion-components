# Bleed photo giant word index

A full-bleed picture with one giant word, a tiny index and a short note set around it.

![Bleed photo giant word index](../../screenshots/bleed-photo-giant-word-index.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/guesthouse.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  BleedPhotoGiantWordIndex.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

Demo pictures are 3D renders made by the Vitrine team (Blender / three.js), in `media/`; other pictures are drawn in code. No stock photos, no AI-generated images. MIT License.

---

满版大图上一个巨大的词、一列极小的目录和一句说明。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
