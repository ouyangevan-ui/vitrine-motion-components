# Crossing speed marquee

Two crossing bands of words that run in opposite directions, speed up with scroll speed and reverse when you scroll back.

![Crossing speed marquee](../../screenshots/crossing-speed-marquee.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/relay.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  CrossingSpeedMarquee.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

Pictures are drawn in code (SVG). No photos, no AI-generated images. MIT License.

---

两条交叉的文字带反向流动，滚得越快流得越快，往回滚就反向。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
