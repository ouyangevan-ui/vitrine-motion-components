const css = `
:host { container-type:inline-size }
.folio {
  --page-h:clamp(680px,100svh,1100px);
  --margin:clamp(24px,4.2cqw,72px);
  --serif:var(--folio-serif,var(--site-font-serif,Georgia,"Times New Roman",serif));
  --body:var(--folio-body,var(--site-font-body,"Segoe UI",Arial,sans-serif));
  font-family:var(--body); background:var(--paper); color:var(--ink);
  overflow:clip; position:relative; font-weight:400;
  border:0 solid var(--background); outline-color:var(--ground);
  caret-color:var(--text); text-decoration-color:var(--light)
}
.folio * { min-inline-size:0 }
.upper { border:0 solid var(--accent); outline-color:var(--muted) }
.folio :is(p,h2,ol) { margin:0 }
.folio [hidden] { display:none !important }
.spoken-field { position:absolute; width:1px; height:1px; padding:0; overflow:hidden; clip-path:inset(50%); white-space:nowrap; font-size:0; line-height:0 }
.inactive-fields { position:absolute; width:0; height:0; overflow:hidden; clip-path:inset(50%); font-size:0; line-height:0 }
.upper {
  min-height:calc(var(--page-h) * (1 - var(--band)));
  padding:max(96px,calc(.11 * var(--page-h))) var(--margin) calc(22px * var(--density));
  display:flex; flex-direction:column
}
.index-scroll { position:relative }
.index-track { position:relative }
.index-list { padding:0; list-style:none; display:flex; align-items:flex-end; justify-content:space-between; gap:clamp(10px,1.7cqw,28px) }
.index-entry { display:flex; align-items:baseline; gap:8px; font-weight:500; color:var(--secondary);
  font-size:clamp(11px,.85cqw,13px); letter-spacing:.16em; text-transform:uppercase; text-decoration:none }
.index-entry[aria-current], a.index-entry:is(:hover,:focus-visible) { color:var(--ink) }
a.index-entry:is(:hover,:focus-visible) .index-word { text-decoration:underline; text-underline-offset:3px }
.index-numeral { flex:none; font-size:10px; letter-spacing:.06em; font-weight:400; font-variant-numeric:tabular-nums; color:var(--secondary) }
.index-word { overflow-wrap:anywhere }
.rails { position:relative; height:2px; margin-top:calc(16px * var(--density)) }
.rule,.here { position:absolute; inset-inline-start:0; bottom:0; background:var(--line); height:1px; width:100%; transform-origin:left center }
.here { width:1px; height:2px; background:var(--marker) }
.spread {
  display:grid; grid-template-columns:minmax(0,21.8%) minmax(0,1fr);
  column-gap:6.4%; grid-template-areas:"identity lead" "notes lead";
  grid-template-rows:auto 1fr; align-items:start;
  margin-top:calc(clamp(24px,6svh,64px) * var(--density)); overflow-wrap:anywhere
}
.mirror .spread { grid-template-columns:minmax(0,1fr) minmax(0,21.8%); grid-template-areas:"lead identity" "lead notes" }
.identity { grid-area:identity }
.number { font:300 clamp(52px,5.6cqw,100px)/.93 var(--serif); letter-spacing:-.02em; font-variant-numeric:lining-nums tabular-nums }
.number-window { display:inline-flex; width:max-content; white-space:nowrap; vertical-align:top; align-items:start; overflow:clip }
.digit-mask { display:block; height:1em; overflow:hidden }
.digit-strip,.digit { display:block; line-height:1; height:1em }
.literal { display:block; line-height:1 }
.name-block { margin-top:calc(10px * var(--density)) }
.name,.caption { font:500 12px/1.32 var(--body); letter-spacing:.18em; text-transform:uppercase }
.ornament { position:relative; width:56px; height:5px; margin-top:calc(10px * var(--density)); display:grid; place-items:center }
.hairline { position:absolute; width:100%; height:1px; background:var(--line); transform-origin:left }
.diamond { width:4px; height:4px; transform:rotate(45deg); background:var(--marker) }
.notes { grid-area:notes; max-width:min(32ch,21cqw); margin-top:calc(15px * var(--density)) }
.lede { font-size:clamp(14px,1cqw,15px); line-height:1.5; color:var(--secondary) }
.jump { display:inline-flex; align-items:baseline; gap:.55em; font:500 12px/1.6 var(--body);
  letter-spacing:.12em; text-transform:uppercase; color:var(--ink); text-decoration:none }
.lede + .jump { margin-top:calc(12px * var(--density)) }
.jump-label { text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:4px }
.arrow { font:normal 1.15em/1 var(--body) }
.lead { grid-area:lead; padding-right:.04em }
.mirror .lead { text-align:right }
.intro { color:var(--secondary); font:italic 400 clamp(16px,1.3cqw,20px)/1.15 var(--serif); margin-bottom:calc(10px * var(--density)) !important }
.headline { font:300 clamp(42px,5.4cqw,98px)/1.01 var(--serif); letter-spacing:-.023em; text-wrap:wrap }
.head-field { display:block; padding-inline:.035em; margin-inline:-.035em }
.head-field.italic { font-style:italic }
.line-mask,.line-ink { display:block }
.line-mask { overflow:visible }
.rising { clip-path:inset(0 -.13em -.07em) }
.with-figure { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); column-gap:4%; align-items:start }
.figure-block { display:grid; grid-row:1 / 4; grid-template-rows:subgrid }
.with-figure { grid-template-rows:auto auto auto }
.figure-intro { grid-row:1 }
.figure { display:grid; grid-row:2 / 4; grid-template-rows:subgrid }
.figure-row { display:flex; align-items:flex-start; gap:6px; grid-row:1; font-family:var(--serif) }
.figure-mask { flex:0 1 auto }
.figure-value { display:block; width:max-content; font:300 clamp(96px,12cqw,216px)/.88 var(--serif); font-variant-numeric:lining-nums tabular-nums; letter-spacing:-.045em; white-space:pre }
.unit { flex:none; font:400 clamp(18px,1.6cqw,28px)/1.05 var(--serif); padding-top:.22em; max-width:38% }
.caption { grid-row:2; margin-top:calc(12px * var(--density)); color:var(--secondary) }
.with-figure .headline { grid-column:2; grid-row:2; align-self:end; font-size:clamp(26px,2.6cqw,44px); line-height:1.06 }
.mirror .figure-row { justify-content:flex-end }
.band { height:calc(var(--page-h) * var(--band)); background:#57524a; box-shadow:0 -1px 0 var(--line); overflow:hidden }
.band > :is(img,video) { position:absolute; inset:calc(-1 * var(--travel)) 0 auto; height:calc(100% + 2 * var(--travel)); width:100% }
.band > .contained { inset:0; height:100% }
.band.empty-photo::after { content:""; position:absolute; inset:0; background:inherit; pointer-events:none }
@container (max-width:719.98px) {
  .folio { --margin:20px; min-height:100svh; display:flex; flex-direction:column }
  .upper { min-height:0; flex:1 0 auto; padding:max(84px,10svh) 20px calc(32px * max(1,var(--density))) }
  .index-scroll { overflow-x:auto; scrollbar-width:none; scroll-snap-type:x proximity; overscroll-behavior-inline:contain }
  .index-scroll::-webkit-scrollbar { display:none }
  .index-scroll.more { mask-image:linear-gradient(to right,#000 calc(100% - 28px),transparent) }
  .index-track { width:max-content; min-width:100% }
  .index-list { gap:22px }
  .index-list li { scroll-snap-align:start }
  .index-entry { min-height:32px; min-width:24px; align-items:center; font-size:11px }
  :host([data-reduced]) .index-scroll { overflow:visible; mask-image:none; scroll-snap-type:none }
  :host([data-reduced]) .index-track { width:100% }
  :host([data-reduced]) .index-list { flex-wrap:wrap; justify-content:flex-start; gap:8px 16px }
  :host([data-reduced]) .index-list li { max-width:100% }
  .rails { margin-top:calc(8px * var(--density)) }
  .spread,.mirror .spread { grid-template-columns:100%; grid-template-rows:auto auto auto;
    grid-template-areas:"identity" "lead" "notes"; margin-top:calc(27px * var(--density)) }
  .identity { display:flex; align-items:flex-end; gap:14px }
  .number { font-size:clamp(44px,12cqw,60px) }
  .identity .number { flex:none }
  .name-block { margin:0; padding-bottom:2px }
  .ornament { margin-top:6px }
  .lead { margin-top:calc(22px * var(--density)); padding:0 }
  .mirror .lead { text-align:start }
  .intro { margin-bottom:calc(8px * var(--density)) !important }
  .headline { font-size:clamp(34px,9.6cqw,48px); line-height:1.04 }
  .with-figure,.figure-block,.figure { display:block }
  .figure-value { font-size:clamp(84px,26cqw,128px) }
  .mirror .figure-row { justify-content:flex-start }
  .caption { display:block }
  .with-figure .headline { font-size:clamp(24px,6.6cqw,30px); margin-top:calc(18px * var(--density)) }
  .notes { max-width:none; margin-top:calc(20px * var(--density)) }
  .lede { font-size:15px; line-height:1.52 }
  .jump { min-height:24px; font-size:13px }
  .band { flex:none; height:max(300px,40svh) }
}
@media (max-height:599.98px) {
  .folio { --page-h:600px; min-height:600px; display:grid; grid-template-rows:minmax(auto,var(--upper-fr)) minmax(240px,var(--band-fr)) }
  .upper { padding-top:36px; min-height:0 }
  .band { height:auto }
}
@media print {
  .folio { print-color-adjust:exact }
  .folio :is(.band,.band > img,.rule,.line-ink,.spread,.index-list li,.notes,.literal,.hairline,.figure-value) { transform:none !important }
  .folio :is(.band,.rising) { clip-path:none !important }
  .folio :is(.index-list li,.notes,.name,.intro,.unit,.caption) { opacity:1 !important }
  .folio .here { transform:translateX(var(--rest-x)) scaleX(var(--rest-width)) !important }
  .folio .diamond { transform:rotate(45deg) !important }
  .folio .digit-mask { display:none !important }
  .folio .literal[hidden] { display:block !important }
}
`;
export {
  css
};
