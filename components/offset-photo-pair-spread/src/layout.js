const css = `
.root { container-type:inline-size; background:var(--base); color:var(--ink) }
.spread {
  --h:clamp(680px,100svh,1100px);
  --margin:calc(clamp(24px,4.2cqw,72px) * var(--density));
  --print-w:clamp(200px,19cqw,380px);
  --print-x:min(calc(12cqw * var(--density)),calc(41cqw - var(--print-w) - 10px));
  --pad:clamp(8px,.85cqw,14px);
  --pivot:max(33%,calc(var(--print-x) + var(--print-w) + 9px));
  --slant:calc(-1 * var(--tilt));
  background:var(--ground); color:var(--ink);
  font-family:var(--body-font,var(--site-font-body,"Segoe UI")),Arial,sans-serif;
  position:relative; isolation:isolate; overflow:clip;
}
.spread.mirror { --slant:var(--tilt) }
.page {
  position:relative; display:grid; grid-template-columns:minmax(0,1fr);
  grid-template-rows:calc(.12 * var(--h)) calc(.38 * var(--h)) calc(.28 * var(--h)) auto;
  min-height:var(--h); align-content:start; padding-bottom:calc(28px * var(--density));
}
.page > *, .scene > * { grid-column:1 }
h2,p,figure,figcaption { margin:0 }
.head,.detail,.notes,.wide-caption { align-self:start; justify-self:start; position:relative }
.head {
  grid-row:2; margin-left:var(--margin); width:min(36%,calc(41% - var(--margin))); z-index:2;
  color:var(--type);
}
.kicker {
  display:flex; gap:calc(10px * var(--density)); align-items:center; position:absolute; bottom:100%;
  margin-bottom:calc(18px * var(--density)); font:500 clamp(11px,.8cqw,12px)/1.35 var(--body-font,var(--site-font-body,"Segoe UI")),Arial,sans-serif;
  color:var(--sub); text-transform:uppercase; letter-spacing:.18em; overflow-wrap:anywhere;
}
.kicker i { width:24px; flex:none; height:1px; background:var(--mark); transform-origin:left }
h2,.index { font-family:var(--serif-font,var(--site-font-serif,"Times New Roman")),Times,serif; font-weight:300 }
h2 { font-size:clamp(46px,6.2cqw,112px); line-height:.94; letter-spacing:-.02em; overflow-wrap:anywhere }
.phrase,.line-mask,.line-ink { display:block }
.phrase { padding-inline:.035em }
.phrase.italic { font-style:italic }
.line-ink { white-space:pre; white-space-collapse:collapse }
.scene { display:contents }
.landscape {
  grid-row:2 / 4; align-self:stretch; justify-self:end; width:58%; position:relative;
  overflow:hidden; background:#b8b1a5; border-radius:var(--round) 0 0 var(--round); z-index:1;
}
.landscape::after { content:""; position:absolute; inset:0; pointer-events:none; border-radius:inherit; box-shadow:inset 0 0 0 1px rgb(0 0 0 / .06) }
.slot:not(:has([src])) > :is(img,video) { visibility:hidden }
.landscape > :is(img,video) { position:absolute; top:calc(-1 * var(--bleed)); height:calc(100% + 2 * var(--bleed)); transform-origin:right center }
.landscape.contained > :is(img,video) { top:0; height:100% }
.detail { grid-row:3 / 5; margin-left:var(--print-x); width:var(--print-w); color:var(--muted); z-index:2 }
.print { position:relative; padding:var(--pad) var(--pad) calc(2.4 * var(--pad)); background:var(--mount);
  box-shadow:0 1px 0 rgb(0 0 0 / .06),0 5px 8px -6px rgb(0 0 0 / .20); transform:rotate(var(--slant)) }
.cast { position:absolute; inset:0; box-shadow:0 22px 44px -26px rgb(0 0 0 / var(--shadow,.38)); pointer-events:none }
.portrait { aspect-ratio:4/5; background:#b8b1a5; border-radius:calc(.5 * var(--round)) }
figcaption { display:flex; gap:calc(8px * var(--density)); align-items:baseline; color:var(--sub); font-size:12px; line-height:1.45 }
figcaption [data-field] { min-width:0; overflow-wrap:anywhere }
.index { color:var(--spot); font-size:13px; font-style:italic; flex:none }
.wide-caption { grid-row:4; margin:calc(12px * var(--density)) 0 0 42%; width:14% }
.print-caption { margin-top:calc(14px * var(--density)) }
.notes { grid-row:4; margin:calc(clamp(20px,2.4cqw,32px) * var(--density)) 0 0 58%; width:min(36ch,28%); z-index:2;
  font-size:clamp(14px,1.05cqw,16px); line-height:1.55; overflow-wrap:anywhere; color:var(--type) }
.link { display:inline-flex; align-items:baseline; max-width:100%; min-height:24px; min-width:24px; gap:.65em;
  color:inherit; text-decoration:none; font-size:13px; font-weight:500; text-transform:uppercase; letter-spacing:.12em; line-height:1.5 }
.notes p + .link { margin-top:calc(16px * var(--density)) }
.link span:first-child { text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:4px; min-width:0 }
.arrow { transition:transform .16s ease-out }
.root .link,.root .link:focus-visible { outline-color:var(--highlight) }
a.link:is(:hover,:focus-visible) .arrow { transform:translateX(4px) }
.horizon { align-self:start; position:relative; grid-row:3; margin-top:calc(.08 * var(--h)); height:1px; display:flex; pointer-events:none }
.horizon i { height:1px; background:var(--rule) }
.before { width:var(--pivot); transform-origin:right }
.after { flex:1; transform-origin:left }
.diamond { position:absolute; left:var(--pivot); top:50%; width:7px; height:7px; background:var(--mark); transform:translate(-50%,-50%) rotate(45deg) }
.mirror .head,.mirror .detail,.mirror .notes,.mirror .wide-caption { justify-self:end; margin-left:0; text-align:right }
.mirror .head { margin-right:var(--margin) }
.mirror .detail { margin-right:var(--print-x) }
.mirror .wide-caption { margin-right:42% }
.mirror .notes { margin-right:58% }
.mirror .landscape { justify-self:start; border-radius:0 var(--round) var(--round) 0 }
.mirror .landscape > :is(img,video) { transform-origin:left center }
.mirror .horizon { transform:scaleX(-1) }
.mirror .kicker { right:0; flex-direction:row-reverse }
.mirror figcaption { flex-direction:row-reverse }
@container (max-width:719.98px) {
  .spread { --margin:calc(20px * var(--density)); --print-x:var(--margin); --print-w:46cqw; --pad:8px; --pivot:calc(100% - 28px) }
  .page { grid-template-rows:auto auto auto auto; min-height:100svh; padding-top:max(88px,10svh); padding-bottom:calc(32px * var(--density)) }
  .head { grid-row:1; width:calc(100% - 2 * var(--margin)); margin-bottom:calc(28px * var(--density)) }
  .kicker { position:static; margin-bottom:calc(12px * var(--density)) }
  h2 { font-size:clamp(38px,11cqw,56px); line-height:.99 }
  .landscape { grid-row:2; width:84%; aspect-ratio:4/3 }
  .detail { grid-row:3; margin-top:-56px }
  .horizon { grid-row:3; margin-top:calc(-56px + .625 * (var(--print-w) - 2 * var(--pad)) + 1.7 * var(--pad)) }
  .wide-caption { grid-row:3; --cap-start:calc(var(--print-x) + var(--print-w) + 14px);
    margin:calc(10px * var(--density)) 0 0 var(--cap-start); width:calc(100% - var(--cap-start) - var(--margin));
    background:var(--ground); z-index:1 }
  .mirror .wide-caption { margin-right:var(--cap-start) }
  .print-caption { margin-top:calc(12px * var(--density)) }
  .notes { grid-row:4; margin:calc(24px * var(--density)) 0 0 16%; width:calc(84% - var(--margin)); font-size:15px }
  .mirror .notes { margin-right:16% }
  .notes p + .link { margin-top:calc(14px * var(--density)) }
}
@media (max-height:599.98px) {
  .spread { --h:600px }
  .page { min-height:600px }
}
.spread.still .arrow { transition:none }
.spread.still a.link:is(:hover,:focus-visible) .arrow { transform:none }
.spread.still a.link:is(:hover,:focus-visible) span:first-child { text-decoration-thickness:2px }
@media print {
  .spread * { opacity:1!important; clip-path:none!important; transform:none!important; transition:none!important; box-shadow:none!important }
  .spread .print { transform:rotate(var(--slant))!important }
  .spread .diamond { transform:translate(-50%,-50%) rotate(45deg)!important }
  .spread.mirror .horizon { transform:scaleX(-1)!important }
}
`;
export {
  css
};
