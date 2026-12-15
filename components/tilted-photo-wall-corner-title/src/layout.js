const css = `
:host{container-type:inline-size}
.stage{--margin:clamp(24px,4.2cqw,72px);--bottom:7.5%;--title-max:62cqw;--title-size:clamp(56px,8.6cqw,156px);
  position:relative;isolation:isolate;overflow:hidden;width:100%;height:clamp(600px,100svh,1100px);
  background-color:var(--wall-ground,var(--ground));color:var(--wall-light,var(--light));
  font-family:var(--body-face,var(--site-font-body,Arial)),sans-serif;--ink-rgb:27 32 26}
.image-plane,.wash,.act-plane{position:absolute;inset:0}
.image-plane{overflow:hidden;pointer-events:auto}
.stage{border-color:var(--ink) var(--accent) var(--paper) var(--ground);caret-color:var(--light)}
.axis{position:absolute;left:44%;top:46%;transform:rotate(var(--angle));width:0;height:0}
.wall{position:absolute;left:0;top:0;width:0;height:0}
.tile{position:absolute;overflow:hidden;width:var(--tile-width);height:var(--tile-height);border-radius:clamp(4px,.45cqw,8px);
  background-repeat:no-repeat;background-size:cover;background-position:center}
.tile .slot{position:absolute;inset:0;border-radius:inherit}
.tile .slot img:not([src]),.tile .slot img[data-failed]{display:none}
.tile .is-picked{outline:2px solid var(--wall-light);outline-offset:-3px}
.wash{pointer-events:none;background-color:rgb(var(--ink-rgb) / var(--uniform,.3));
  background-image:linear-gradient(to bottom,rgb(var(--ink-rgb) / .45),transparent 120px),
    linear-gradient(to bottom right,transparent,rgb(var(--ink-rgb) / var(--corner,.55)))}
.exit-wash{position:absolute;inset:0;background:var(--wall-ground);opacity:0;pointer-events:none}
.act-plane{pointer-events:none}
.act-plane[data-act-block="rest"]{z-index:0}
.act-plane[data-act-block="enter"],.act-plane[data-act-block="leave"]{z-index:1}
.pause{z-index:2}
.corner{position:absolute;right:var(--margin);bottom:var(--bottom);width:max-content;max-width:var(--title-max);text-align:right}
h1,h2,p{margin:0}
.heading{font-family:var(--serif-face,var(--site-font-serif,"Times New Roman")),Georgia,serif;
  font-size:var(--fitted,var(--title-size));font-weight:300;line-height:.90;letter-spacing:-.015em;
  text-shadow:0 0 36px rgb(var(--ink-rgb) / .4);font-kerning:normal}
.line{display:block;width:max-content;margin-inline-start:auto;white-space:pre}
.kicker,.link{font-weight:500;text-transform:uppercase;overflow-wrap:anywhere}
.kicker{display:flex;justify-content:flex-end;align-items:center;gap:12px;margin:0 0 clamp(14px,1.4cqw,22px) auto;
  width:fit-content;max-width:100%;font-size:clamp(11px,.85cqw,13px);line-height:1.35;letter-spacing:.16em;
  text-shadow:0 1px 6px rgb(var(--ink-rgb) / .85)}
.kicker::before{content:"";flex:0 0 28px;height:1px;background-color:var(--accent);transform:scaleX(var(--rule,1));transform-origin:right}
.copy{position:absolute;left:16%;top:45%;width:fit-content;max-width:min(32ch,30cqw);isolation:isolate;
  font-size:clamp(15px,1.15cqw,18px);line-height:1.4}
.copy::before{content:"";position:absolute;z-index:-1;inset:-13px -18px;background:rgb(var(--ink-rgb) / .86);
  box-shadow:0 0 14px 4px rgb(var(--ink-rgb) / .24);border-radius:2px}
.lede{overflow-wrap:anywhere}
.link{display:block;pointer-events:auto;width:fit-content;max-width:100%;min-height:24px;min-width:24px;
  align-content:center;margin-top:18px;color:inherit;font-size:13px;line-height:1.45;letter-spacing:.12em;
  text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--accent);text-decoration-thickness:1px}
.link:first-child{margin-top:0}
a.link:hover{text-decoration-thickness:2px}
.pause{position:absolute;left:var(--margin);bottom:var(--bottom);width:44px;height:44px;border-radius:50%;display:grid;
  place-items:center;cursor:pointer;color:inherit;border:1px solid color-mix(in srgb,currentColor 60%,transparent);
  background:rgb(var(--ink-rgb) / .65);padding:0}
.pause[hidden],.pause i[hidden]{display:none}
.pause-bars{width:10px;height:12px;border-inline:3px solid currentColor}
.play-arrow{width:0;height:0;margin-left:2px;border-block:6px solid transparent;border-left:9px solid currentColor}
@container(max-width:719.98px){
  .stage{--margin:20px;--bottom:calc(7% + env(safe-area-inset-bottom,0px));--title-max:calc(100cqw - 40px);
    --title-size:clamp(42px,13.5cqw,72px);height:clamp(640px,100svh,960px)}
  .stage:has(.pause:not([hidden])){--title-max:calc(100cqw - 96px)}
  .axis{left:40%;top:48%}
  .wash{background-image:linear-gradient(to bottom,rgb(var(--ink-rgb) / .62),transparent 40%),
    linear-gradient(to top,rgb(var(--ink-rgb) / var(--foot,.70)),transparent 45%)}
  .copy{left:20px;top:max(96px,14%);max-width:calc(100cqw - 64px);font-size:15px}
  .copy::before{inset:-11px -12px}
  .link{margin-top:14px}
  .line,.kicker{min-width:min-content;overflow-wrap:normal;word-break:normal;hyphens:manual}
  .kicker{margin-bottom:12px;background-color:var(--wall-ground);box-shadow:0 0 0 4px var(--wall-ground)}
}
@media(max-height:519.98px){.stage{height:520px}}
@media print{
  .pause{display:none!important}.tile,.line,.kicker,.copy,.wall,.corner{opacity:1!important;clip-path:none!important}
  .line,.kicker,.copy,.corner,.wall,.tile{transform:none!important}.exit-wash{opacity:0!important}
  .stage{print-color-adjust:exact}
}
`;
export {
  css
};
