const css = `
:host{container-type:inline-size}
.viewer{
  --height:clamp(640px,100svh,1080px);--margin:clamp(24px,4.2cqw,72px);
  --tile:clamp(48px,4.6cqw,76px);--rail-space:calc(var(--tile) + var(--margin) + 34px);
  --numeral:clamp(150px,19cqw,340px);--cut:8.5cqw;--lift:0px;
  --ground:var(--paper);--type:var(--ink);--sub:var(--muted);--inverse:var(--paper);
  --serif:var(--site-font-serif,"Times New Roman"),serif;--body:var(--site-font-body,Arial),sans-serif;
  display:grid;grid-template-columns:41.5% 14.5% minmax(0,1fr) var(--rail-space);
  grid-template-rows:minmax(min-content,1fr) auto minmax(min-content,1fr);
  min-height:var(--height);position:relative;isolation:isolate;overflow:hidden;
  font:400 16px/1.5 var(--body);background:var(--ground);color:var(--type);
  border:0 solid var(--base);outline-color:var(--text);caret-color:var(--subtle)
}
.viewer[hidden],.viewer [hidden]{display:none!important}
.stage{position:absolute;inset:0 50% 0 0;background:#c9c1b4;overflow:hidden;touch-action:pan-y;isolation:isolate}
.pictures,.frame,.photo,.image-zoom,.wash,.shade{position:absolute;inset:0}
.pictures{overflow:hidden}
.frame,.photo{background:#c9c1b4}
.frame{overflow:hidden}
.photo.slot{position:absolute;inset:0;overflow:hidden}
.photo.slot>img{position:absolute;top:calc(-1 * var(--bleed,32px));height:calc(100% + 2 * var(--bleed,32px));
  transform:translateY(var(--drift,0px)) scale(var(--reveal-scale,1))}
/* Cover the browser's missing-image icon without hiding the image drop target. */
.slot:has(>img:not([src]),>img.broken)::after{content:"";position:absolute;inset:0;background:#c9c1b4;pointer-events:none}
.wash{background:var(--type);opacity:0;pointer-events:none}
.shade{inset:25% 0 25% auto;width:22%;pointer-events:none;
  background:linear-gradient(to left,var(--veil,var(--shade)) 0%,var(--veil,var(--shade)) 22%,transparent 100%);
  mask-image:linear-gradient(to bottom,transparent,#000 24%,#000 76%,transparent);opacity:var(--density,0)}
.head,.caption{grid-column:3;position:relative;min-width:0;width:min(100%,28cqw);overflow-wrap:anywhere}
.head{grid-row:1;align-self:start;margin-block:clamp(48px,12svh,130px) 16px}
.viewer p,.viewer h2{margin:0}
.head .kicker{color:var(--sub);font:500 11px/1.4 var(--body);letter-spacing:.16em;text-transform:uppercase}
.head .kicker+h2{margin-top:12px}
.head h2{font:400 clamp(26px,2.5cqw,42px)/1.05 var(--serif);letter-spacing:-.025em;text-wrap:balance}
.caption{grid-row:3;align-self:end;max-width:36ch;margin-block:16px clamp(42px,9svh,98px)}
.copy .name{font:italic 400 clamp(22px,1.9cqw,30px)/1.13 var(--serif);letter-spacing:-.018em}
.copy .note{font:400 clamp(14px,1.05cqw,16px)/1.5 var(--body);margin-top:10px}
.copy .link{display:inline-flex;align-items:center;min-height:26px;max-width:100%;margin-top:13px;color:inherit;
  font:500 13px/1.4 var(--body);letter-spacing:.12em;text-transform:uppercase;text-underline-offset:4px}
.index{position:relative;grid-column:2/5;grid-row:2;align-self:center;width:max-content;pointer-events:none;
  font:300 var(--numeral)/.8 var(--serif);font-variant-numeric:lining-nums tabular-nums;direction:ltr;
  display:flex;align-items:flex-start;gap:10px;transform:translateY(var(--lift))}
.dial{position:relative;display:grid;line-height:.8;height:.92em}
.face{grid-area:1/1;display:flex;align-items:center;overflow:hidden}
.face.ink{clip-path:inset(0 0 0 var(--cut))}
.face.light{color:var(--inverse);clip-path:inset(0 calc(100% - var(--cut)) 0 0);
  text-shadow:0 0 .11em color-mix(in srgb,var(--veil,var(--shade)) var(--shadow,0%),transparent)}
.roll{display:flex;transform:translateY(var(--rise,0em))}
.cell{position:relative;display:grid;place-items:center;width:.48em;height:.92em;overflow:hidden}
.cell>span{grid-area:1/1;display:grid;place-items:center;height:100%;letter-spacing:-.03em}
.of{align-self:flex-start;margin-top:.08em;color:var(--sub);white-space:nowrap}
.of span{display:block;font:400 13px/1.3 var(--body);font-variant-numeric:tabular-nums;letter-spacing:.03em}
.rail{grid-column:4;grid-row:1/4;align-self:center;justify-self:end;margin-right:var(--margin);position:relative}
.track{position:relative;display:flex;flex-direction:column;gap:10px;width:max-content}
.thumb{appearance:none;position:relative;margin:0;padding:0;border:0;background:transparent;color:var(--type);
  width:var(--tile);height:calc(var(--tile) * 4 / 3);cursor:pointer;scroll-snap-align:center}
.thumb .slot{display:block;width:100%;height:100%;background:#c9c1b4;opacity:.55;transition:opacity var(--half,380ms)}
.thumb:hover .slot,.thumb:focus-visible .slot{opacity:.9}
.thumb[aria-pressed=true] .slot{opacity:1}
.tick{position:absolute;right:calc(100% + 10px);top:50%;transform:translateY(-50%);font:500 10px/1 var(--body);
  font-variant-numeric:tabular-nums;letter-spacing:.025em;color:var(--sub)}
.thumb[aria-pressed=true] .tick{color:var(--type)}
.ring{position:absolute;top:-4px;left:-4px;width:calc(var(--tile) + 8px);height:calc(var(--tile) * 4 / 3 + 8px);
  border:1px solid var(--type);pointer-events:none;transition:transform var(--half,380ms) cubic-bezier(.2,.7,.1,1)}
:host([data-reduced]) .viewer,.viewer.instant,.viewer.jump{--half:0ms!important}
@container (min-width:720px) and (max-width:1023px){
  .viewer{--margin:24px;--rail-space:calc(var(--tile) + 56px)}
  .head,.caption{width:100%;padding-right:8px}
}
@container (max-width:719.98px){
  .viewer{--numeral:clamp(88px,28cqw,140px);--margin:20px;--stage-height:min(125cqw,62svh);
    min-height:100svh;align-content:start;grid-template-columns:max-content minmax(0,1fr);
    grid-template-rows:auto auto auto auto;padding-bottom:36px}
  .stage{position:relative;inset:auto;grid-column:1/-1;grid-row:1;height:var(--stage-height)}
  .shade{inset:auto 0 0;width:100%;height:22%;background:linear-gradient(to top,var(--veil,var(--shade)) 22%,transparent);
    mask-image:linear-gradient(to right,#000,#000 40%,transparent 65%)}
  .index{grid-column:1;grid-row:2;align-self:start;margin-left:20px;margin-top:-.46em;gap:6px}
  .face.ink{clip-path:inset(calc(50% - var(--lift)) 0 0)}
  .face.light{clip-path:inset(0 0 calc(50% + var(--lift)))}
  .of{align-self:flex-end;margin:0 0 .09em}
  .of span{font-size:11px}
  .rail{grid-column:2;grid-row:2;min-width:0;width:calc(100% - 28px);margin:9px 15px 0 13px;justify-self:stretch;
    align-self:start;padding:5px;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}
  .rail::-webkit-scrollbar{display:none}
  .track{flex-direction:row;gap:8px}
  .thumb{width:44px;height:58px}
  .tick{display:none}
  .ring{width:52px;height:66px}
  .head,.caption{width:auto;max-width:none;margin-inline:20px;grid-column:1/-1}
  .head{grid-row:3;margin-block:8px 0}
  .head h2{font-size:clamp(24px,7cqw,32px)}
  .caption{grid-row:4;margin-block:18px 0}
  .copy .name{font-size:22px}
  .copy .note{font-size:15px}
}
@media(max-height:559px){
  .viewer{min-height:max(560px,100svh);--numeral:min(32svh,19cqw)}
  .head{margin-block-start:28px}.caption{margin-block-end:28px}
}
@media print{
  .viewer{min-height:0;break-inside:avoid;--height:180mm;print-color-adjust:exact}
  .stage{clip-path:none!important}.rail{visibility:hidden}
}
`;
export {
  css
};
