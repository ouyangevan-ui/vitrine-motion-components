const percent = (entry, axis) => {
  const point = entry?.focalPoint;
  if (point && Number.isFinite(point[axis])) return Math.min(100, Math.max(0, point[axis] * 100));
  const raw = entry?.[axis === "x" ? "focalX" : "focalY"];
  return Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : 50;
};
const fitOf = (entry, slot) => {
  const wanted = entry?.fitMode;
  if (wanted === "contain" || wanted === "cover") return wanted;
  return slot?.fit === "contain" ? "contain" : "cover";
};
const assetRatioOf = (entry, slot) => {
  if (!slot?.resize || entry?.geometryMode !== "asset") return null;
  const width = Number(entry.assetWidth), height = Number(entry.assetHeight);
  return width > 0 && height > 0 ? [width, height] : null;
};
function buildSlot(scope, entry, path, { className = "", label = "", still = false, slot = null } = {}) {
  const box = document.createElement("div");
  box.className = className ? `slot ${className}` : "slot";
  box.dataset.mediaPath = path;
  box.dataset.slot = path;
  const ratio = assetRatioOf(entry, slot);
  if (ratio) {
    box.classList.add("follows-asset");
    box.style.setProperty("--asset-ratio", `${ratio[0]} / ${ratio[1]}`);
  }
  const video = entry?.type === "video";
  const node = document.createElement(video ? "video" : "img");
  let address = typeof entry?.src === "string" ? entry.src : "";
  if (typeof Blob === "function" && entry?.file instanceof Blob) {
    const local = URL.createObjectURL(entry.file);
    address = local;
    scope.add(() => URL.revokeObjectURL(local));
  }
  node.style.objectFit = fitOf(entry, slot);
  node.style.objectPosition = `${percent(entry, "x")}% ${percent(entry, "y")}%`;
  if (video) {
    node.muted = true;
    node.defaultMuted = true;
    node.loop = true;
    node.playsInline = true;
    node.preload = "auto";
    node.setAttribute("aria-label", typeof entry?.alt === "string" && entry.alt ? entry.alt : "Video");
    if (address) node.src = address;
    if (!still && address) node.play()?.catch(() => {
    });
    scope.add(() => {
      node.pause();
      node.removeAttribute("src");
      node.load();
    });
  } else {
    node.alt = typeof entry?.alt === "string" ? entry.alt : "Image";
    node.decoding = "async";
    node.draggable = false;
    if (address) node.src = address;
    scope.add(() => node.removeAttribute("src"));
  }
  box.append(node);
  return box;
}
const GREY = "#d7d7d7";
const greyPicture = (width, height) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${GREY}"/></svg>`;
export {
  GREY,
  assetRatioOf,
  buildSlot,
  fitOf,
  greyPicture
};
