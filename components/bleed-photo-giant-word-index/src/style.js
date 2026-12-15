const css = `
:host{container-type:inline-size}
.root{background-color:var(--paper);color:var(--ink)}
.spread{
  --margin:clamp(24px,4.2cqw,72px);--axis:66%;--pad-foot:clamp(36px,7svh,72px);
  --tag-gap:clamp(14px,1.6cqw,24px);--word-limit:62cqw;
  position:relative;isolation:isolate;overflow:hidden;height:clamp(600px,100svh,1100px);
  min-height:var(--content-height,0px);background:#8b867d;color:var(--letter,var(--light));
  font-family:var(--chosen-body,var(--site-font-body,"Segoe UI")),Arial,sans-serif;
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility
}
.spread[data-size="large"]{--word-limit:46cqw}
.photo.slot{position:absolute;inset:0;overflow:visible;background:#8b867d}
.photo>img,.photo>video{position:absolute;left:0;top:calc(-1 * var(--bleed));width:100%;height:calc(100% + 2 * var(--bleed))}
.photo img:not([src]),.photo img.failed{content:linear-gradient(#8b867d,#8b867d)}
.photo.is-picked~:is(.wordblock,.caption,.contents){pointer-events:none}
.photo.is-picked~:is(.caption,.contents) :is(a,.entry){pointer-events:auto}
.veil,.veil i{position:absolute;inset:0;pointer-events:none}
.veil{--d:var(--veil-ink,var(--shade));color:var(--shade)}
.veil i{color:var(--d)}
.wordblock{color:var(--light)}
.word,.kicker{color:var(--letter,var(--light))}
.wash{background-color:currentColor;opacity:var(--wash,.4)}
.left-fall{background:linear-gradient(to right,currentColor,color-mix(in srgb,currentColor 90%,transparent) 11.6%,color-mix(in srgb,currentColor 65%,transparent) 23.2%,color-mix(in srgb,currentColor 35%,transparent) 34.8%,color-mix(in srgb,currentColor 10%,transparent) 46.4%,transparent 58%);
  mask-image:linear-gradient(transparent 16%,black 28%,black 80%,transparent 92%);opacity:var(--left,.62)}
.corner-fall{background:radial-gradient(circle 55cqw at 100% 100%,currentColor,transparent);opacity:var(--corner,.66)}
.index-fall{background:radial-gradient(circle 260px at var(--nav-x,90%) var(--nav-y,24%),currentColor,transparent);opacity:var(--index,.5)}
.wordblock{position:absolute;left:var(--margin);bottom:calc(100% - var(--axis) - var(--descent,0px));max-width:var(--word-limit)}
.read-block,.mask{position:relative}
@container(min-width:720px){
 .read-block::before{content:"";position:absolute;inset:-55% -5cqw;pointer-events:none;background-image:var(--title-band,none);
   mask-image:linear-gradient(to bottom,transparent,black 25%,black 75%,transparent)}
}
.mask.rising{clip-path:inset(-.20em -.07em -.20em -.07em);font-size:var(--size,15.5cqw)}
.word{position:relative;margin:0;width:max-content;max-width:none;font:300 var(--size,clamp(112px,15.5cqw,280px))/.82 var(--chosen-serif,var(--site-font-serif,"Times New Roman")),Times,serif;
  letter-spacing:-.02em;white-space:nowrap;font-kerning:normal}
.word.wrap{box-sizing:border-box;max-width:var(--word-limit);white-space:normal;line-height:1.12;overflow-wrap:anywhere;padding-inline-start:6cqw;text-indent:-6cqw}
.pin{display:inline-block;width:0;height:0;vertical-align:baseline}
.spread.heavy .word{text-shadow:0 0 40px color-mix(in srgb,var(--veil-ink) 35%,transparent)}
.kicker,.entries,.nav-title,.small-link{text-transform:uppercase}
.kicker{position:absolute;top:calc(100% - var(--descent,0px) + var(--tag-gap));left:1.2cqw;width:max-content;max-width:calc(var(--word-limit) - 1.2cqw);
  margin:0;font-size:clamp(11px,.85cqw,13px);line-height:1.45;font-weight:500;letter-spacing:.16em;overflow-wrap:anywhere}
.contents{position:absolute;right:var(--margin);top:max(112px,16%);width:max-content;max-width:28%;text-align:right}
.nav-title{display:flex;flex-direction:column;align-items:flex-end;gap:8px;margin:0 0 14px;color:var(--secondary);font-size:10px;letter-spacing:.16em;line-height:1.35;overflow-wrap:anywhere}
.nav-title:after{content:"";height:24px;width:1px;background:currentColor}
.entries{position:relative;list-style:none;display:flex;flex-direction:column;align-items:flex-end;gap:clamp(10px,1.1cqw,16px);padding:0;margin:0;
  font-size:clamp(12px,.9cqw,14px);line-height:1.3;letter-spacing:.14em}
.entries li{position:relative;max-width:100%;display:flex;align-items:center;justify-content:flex-end;min-width:0}
.entry,.small-link{color:inherit;text-decoration:none}
.entry{display:inline-block;min-width:24px;color:var(--secondary);overflow-wrap:anywhere}
.word.wrap:lang(de),.entry:lang(de){hyphens:auto}
.entry[aria-current]{color:var(--letter)}
.indicator{position:absolute;left:0;top:0;pointer-events:none;width:22px;height:1px;background-color:var(--accent);transform-origin:left center}
.moving-line .indicator{transition:transform 220ms cubic-bezier(.3,.7,.2,1)}
.dot{display:none}
.caption{--corner-offset:clamp(0px,calc(var(--margin) - 36px),24px);position:absolute;isolation:isolate;
  right:calc(var(--margin) - var(--corner-offset));bottom:calc(var(--pad-foot) - var(--corner-offset));width:max-content;
  max-width:min(34ch,30cqw,calc(100% - 2 * var(--margin) - var(--word-limit) - 16px));font-size:clamp(15px,1.15cqw,18px);line-height:1.45;overflow-wrap:anywhere}
.caption:not(:empty)::before{content:"";position:absolute;inset:-12px -16px;z-index:-1;pointer-events:none;
  background:color-mix(in srgb,var(--veil-ink,var(--shade)) 94%,transparent)}
.caption p{margin:0;text-wrap:pretty}
.small-link{display:inline-flex;align-items:baseline;gap:.65em;min-width:24px;min-height:24px;max-width:100%;padding-block:3px;font-size:13px;line-height:1.4;font-weight:500;letter-spacing:.12em}
.small-link [data-field]{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}
.caption p+.small-link{margin-top:18px}
.arrow{font:400 1.25em/1 serif;letter-spacing:0}
@container(max-width:719.98px){
 .spread{--margin:20px;--axis:60%;--word-limit:calc(100cqw - 40px);--tag-gap:12px;--pad-foot:calc(32px + env(safe-area-inset-bottom,0px));height:clamp(640px,100svh,960px)}
 .spread[data-size="large"]{--word-limit:calc(100cqw - 40px)}
 .left-fall{display:none}
 .corner-fall{background:linear-gradient(to top,currentColor,transparent 55%)}
 .index-fall{background:linear-gradient(to bottom,currentColor,transparent 22%)}
 .contents{left:var(--margin);right:var(--margin);width:auto;max-width:none;top:88px;text-align:left}
 .nav-title{display:block;margin-bottom:8px}
 .nav-title:after{display:none}
 .entries{flex-flow:row wrap;align-items:flex-start;column-gap:12px;row-gap:4px;font-size:11px;letter-spacing:.12em}
 .entries.compact{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start}
 .entries li{justify-content:flex-start;align-items:baseline;gap:12px}
 .entry{min-height:24px;padding-block:5px}
 .dot{display:block;align-self:flex-start;flex:0 0 4px;height:4px;margin-top:10px;border-radius:50%;background:var(--secondary)}
 .indicator{width:1px}
 .kicker{left:0;max-width:var(--word-limit)}
 .caption{--corner-offset:0px;left:var(--margin);right:auto;max-width:calc(100% - 2 * var(--margin));font-size:15px}
 .caption p+.small-link{margin-top:14px}
}
@media(max-height:519px){.spread{height:520px}}
@media print{
 .spread{print-color-adjust:exact;-webkit-print-color-adjust:exact}
 .spread *{transform:none!important;transition:none!important}
 .mask.rising{clip-path:none}
 .spread .indicator{display:none}
 .entry[aria-current]{text-decoration:underline;text-decoration-color:var(--accent)}
 .mask,.word,.kicker,.nav-title,.entries li,.caption,.photo img{opacity:1!important}
}
`;
export {
  css
};
