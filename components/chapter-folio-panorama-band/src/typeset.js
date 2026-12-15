function fitSize(node, minimum, fits) {
  node.style.removeProperty("font-size");
  const natural = parseFloat(getComputedStyle(node).fontSize);
  if (fits()) return;
  let low = Math.min(minimum, natural), high = natural;
  for (let step = 0; step < 9; step++) {
    const size = (low + high) / 2;
    node.style.fontSize = size + "px";
    if (fits()) low = size;
    else high = size;
  }
  node.style.fontSize = low + "px";
}
function wrapLines(node, make) {
  const source = node.firstChild;
  if (!source || !source.length) return [];
  const range = document.createRange();
  const lineStep = parseFloat(getComputedStyle(node).lineHeight) / 2;
  const slices = [];
  let start = 0, offset = 0, lastTop;
  const chars = typeof Intl.Segmenter === "function" ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(source.data), (entry) => entry.segment) : Array.from(source.data);
  for (const char of chars) {
    range.setStart(source, offset);
    range.setEnd(source, offset + char.length);
    const rect = range.getBoundingClientRect();
    if (rect.width && char.trim()) {
      if (lastTop !== void 0 && Math.abs(rect.top - lastTop) > lineStep) {
        slices.push(source.data.slice(start, offset));
        start = offset;
      }
      lastTop = rect.top;
    }
    offset += char.length;
  }
  slices.push(source.data.slice(start));
  const rows = slices.map((value) => {
    const mask = make("span", "line-mask");
    mask.append(make("span", "line-ink", value));
    return mask;
  });
  node.replaceChildren(...rows);
  return rows;
}
function typeset({ number, identity, headline, arms, figureValue, upper, narrow, make }) {
  const numberWindow = number.querySelector(".number-window");
  fitSize(number, 16, () => numberWindow.offsetWidth <= identity.clientWidth * (narrow ? 0.64 : 1));
  for (const arm of arms) arm.node.textContent = arm.value;
  if (figureValue) {
    const row = figureValue.closest(".figure-row");
    const unit = row.querySelector(".unit");
    const available = row.clientWidth - (unit ? unit.offsetWidth + 6 : 0);
    fitSize(figureValue, 1, () => figureValue.getBoundingClientRect().width <= available);
  }
  const figure = Boolean(figureValue);
  const maxLines = narrow ? 5 : figure ? 4 : 3;
  const upperTop = upper.getBoundingClientRect().top;
  const availableHeight = parseFloat(getComputedStyle(upper).minHeight) - (headline.getBoundingClientRect().top - upperTop) - 28;
  fitSize(headline, narrow ? 16 : figure ? 22 : 34, () => {
    const lineHeight = parseFloat(getComputedStyle(headline).lineHeight);
    const height = arms.reduce((sum, arm) => sum + arm.node.offsetHeight, 0);
    return height <= maxLines * lineHeight + 2 && (narrow || window.innerHeight < 600 || height <= availableHeight);
  });
  return arms.flatMap((arm) => wrapLines(arm.node, make));
}
export {
  typeset
};
