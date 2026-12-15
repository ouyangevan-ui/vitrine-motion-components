const css = `
.root { container-type:inline-size }
.spread {
  --margin:clamp(24px,4.2cqw,72px);
  --plate-width:clamp(380px,33cqw,520px);
  --plate-start:7.5%;
  --type-size:clamp(30px,2.9cqw,48px);
  position:relative; isolation:isolate; overflow:hidden; width:100%;
  height:max(clamp(640px,100svh,1080px),var(--needed,0px));
  background:var(--paper); color:var(--ink);
  font:400 15px/1.55 var(--body-face,var(--site-font-body,Arial,sans-serif));
}
.spread :is(h2,p,dl,dd) { margin:0 }
.frame.slot { position:absolute; inset:0 0 auto 22%; height:86%; background:#a39c90; border-radius:var(--radius) 0 0 var(--radius); overflow:hidden }
.frame.slot > :is(img,video) { position:absolute; top:calc(-1 * var(--bleed)); height:calc(100% + 2 * var(--bleed)); transform-origin:right top }
.frame.slot > :not([src]) { visibility:hidden }
.frame.slot > .contained { top:0; height:100% }
.marks { position:absolute; inset:0; pointer-events:none }
.mark { position:absolute; display:block; background:var(--line) }
.mark-x { left:var(--margin); right:78%; top:86%; height:1px; transform-origin:right }
.mark-y { top:86%; bottom:calc(var(--margin) * .6); left:22%; width:1px; transform-origin:top }
.mark::after { content:""; position:absolute; background:inherit; opacity:var(--tick,1) }
.mark-x::after { left:0; top:-2px; width:1px; height:5px }
.mark-y::after { left:-2px; bottom:0; width:5px; height:1px }
.plate {
  position:absolute; bottom:6%; left:var(--plate-start); width:var(--plate-width); min-height:10%;
  padding:calc(clamp(32px,3.2cqw,52px) * var(--density)); border-radius:var(--radius);
  background:var(--stock); color:var(--letter); caret-color:var(--plate-ink); overflow-wrap:anywhere;
}
.kicker { display:flex; align-items:center; gap:12px; font-size:clamp(11px,.8cqw,12px); font-weight:500; line-height:1.4; letter-spacing:.18em; text-transform:uppercase; color:var(--minor-letter) }
.kicker::before { content:""; flex:0 0 24px; height:1px; background:var(--rule-accent) }
.heading,.specs dd,.figure-mark { font-family:var(--serif-face,var(--site-font-serif,Georgia,"Times New Roman",serif)) }
.heading { font-size:var(--fit-size,var(--type-size)); font-weight:400; letter-spacing:-.012em; line-height:1.04 }
.heading > * { display:block }
.heading em { font-style:italic; font-weight:400 }
.body-copy { font-size:clamp(14px,1.05cqw,16px); line-height:1.55; color:var(--body-letter) }
.spread .plate > * + * { margin-top:calc(18px * var(--density)) }
.plate > :is(.specs,.link-row):not(:first-child) { margin-top:calc(24px * var(--density)) }
.specs > div { display:grid; grid-template-columns:minmax(0,.92fr) minmax(0,1.35fr); gap:12px; align-items:center; min-height:40px; padding-block:5px; border-top:1px solid var(--hairline) }
.specs dt,.side-note { text-transform:uppercase; font-size:11px; line-height:1.45 }
.specs dt { letter-spacing:.16em; color:var(--minor-letter) }
.specs dd { font-size:clamp(16px,1.16cqw,17px); line-height:1.25; text-align:end }
.link-row { display:flex }
.plate-link { display:inline-flex; gap:10px; align-items:center; max-width:100%; min-height:24px; padding:3px 0; color:inherit; font-size:13px; font-weight:500; line-height:1.45; letter-spacing:.12em; text-transform:uppercase; text-decoration:none }
.plate-link span { min-width:0; text-decoration:underline; text-underline-offset:4px; text-decoration-thickness:1px }
.plate-link i { position:relative; flex:0 0 13px; height:1px; background:currentColor; transition:transform 160ms ease-out }
.plate-link i::after { content:""; position:absolute; right:0; top:-3px; width:7px; height:7px; border:solid currentColor; border-width:1px 1px 0 0; transform:rotate(45deg) }
a.plate-link:is(:hover,:focus-visible) i { transform:translateX(4px) }
.folio { display:contents; color:var(--margin-ink); caret-color:var(--muted) }
.side-note { position:absolute; left:var(--margin); top:max(112px,14%); writing-mode:vertical-rl; transform:rotate(180deg); display:flex; align-items:center; gap:12px; letter-spacing:.22em; overflow-wrap:anywhere }
.side-note::after { content:""; width:1px; height:36px; flex:none; background:var(--line) }
@container (min-width:720px) {
  .side-note.upright-note { transform:none; text-orientation:upright }
  .side-note.upright-note::after { order:-1 }
}
.caption { position:absolute; top:calc(86% + 14px); right:var(--margin); left:calc(var(--plate-start) + var(--plate-width) + 20px); text-align:right; font-size:12px; line-height:1.45; letter-spacing:.04em; overflow-wrap:anywhere }
.figure-mark { font-style:italic; color:var(--ink); font-size:13px }
.figure-mark + span { margin-inline-start:.8em }
.mirror .frame { inset-inline:0 22%; border-radius:0 var(--radius) var(--radius) 0 }
.mirror .frame > * { transform-origin:left top }
.mirror .plate { left:auto; right:var(--plate-start) }
.mirror .mark-x { left:78%; right:var(--margin); transform-origin:left }
.mirror .mark-x::after { left:auto; right:0 }
.mirror .mark-y { left:auto; right:22% }
.mirror .side-note { left:auto; right:var(--margin) }
.mirror .caption { left:var(--margin); right:calc(var(--plate-start) + var(--plate-width) + 20px); text-align:left }
.still .plate-link i { transition:none; transform:none!important }
.still a.plate-link:is(:hover,:focus-visible) span { text-decoration-thickness:2px }
@container (max-width:1023px) { .spread { --plate-width:clamp(340px,33cqw,520px) } }
@media (max-height:559px) { .spread { height:max(560px,var(--needed,0px)) } }
@container (max-width:719.98px) {
  .spread { --type-size:clamp(26px,7.4cqw,34px); height:auto; min-height:clamp(640px,100svh,1000px); padding-bottom:24px }
  .spread .frame { position:relative; inset:auto; width:100%; height:min(118cqw,60svh); border-radius:0 }
  .spread .plate { position:relative; inset:auto; margin:-88px 0 0 20px; width:calc(100% - 20px); min-height:0; padding:calc(28px * var(--density)) calc(24px * var(--density)) }
  .mirror .plate { margin-left:0; margin-right:20px }
  .body-copy { font-size:15px }
  .specs > div { min-height:44px }
  .marks { display:none }
  .folio { position:relative; margin:24px 20px 0; padding-top:10px; display:flex; align-items:baseline; justify-content:space-between; flex-wrap:wrap; gap:6px 16px }
  .folio::before { content:""; position:absolute; inset:0 0 auto; height:1px; background:var(--line); transform:scaleX(var(--closing,1)); transform-origin:left }
  .mirror .folio { flex-direction:row-reverse }
  .mirror .folio::before { transform-origin:right }
  .spread .side-note,.spread .caption { position:static; max-width:100%; overflow-wrap:anywhere }
  .spread .side-note { display:block; writing-mode:horizontal-tb; transform:none; letter-spacing:.14em }
  .side-note::after { display:none }
  .spread .caption { margin-inline-start:auto }
  .mirror .caption { margin-inline:0 auto }
}
@media (max-height:559px) {
  @container (max-width:719.98px) { .spread { min-height:560px } }
}
@media print {
  .spread,.plate { print-color-adjust:exact; -webkit-print-color-adjust:exact }
  .spread :is(.frame,.frame > *, .plate,.plate > *, .mark,.caption,.side-note) { clip-path:none!important; opacity:1!important; translate:none!important }
  .spread :is(.frame > *, .plate,.plate > *, .mark) { transform:none!important }
  .spread,.folio { --closing:1!important; --tick:1!important }
}
`;
export {
  css
};
