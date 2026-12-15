function lineStrings(node) {
  const source = node.firstChild;
  if (!source) return [];
  const range = document.createRange(), lines = [];
  const threshold = parseFloat(getComputedStyle(node).lineHeight) * 0.55;
  let start = 0, offset = 0, previous;
  for (const letter of source.data) {
    range.setStart(source, offset);
    range.setEnd(source, offset + letter.length);
    const rect = range.getBoundingClientRect();
    if (rect.width > 0) {
      const middle = rect.top + rect.height / 2;
      if (previous !== void 0 && Math.abs(middle - previous) > threshold) {
        lines.push(source.data.slice(start, offset));
        start = offset;
      }
      previous = middle;
    }
    offset += letter.length;
  }
  lines.push(source.data.slice(start));
  return lines;
}
function fitHeading(heading, phrases, narrow, room, make) {
  heading.style.removeProperty("font-size");
  for (const { node, value } of phrases) node.textContent = value;
  const max = parseFloat(getComputedStyle(heading).fontSize);
  const fits = () => {
    const line = parseFloat(getComputedStyle(heading).lineHeight);
    return heading.offsetHeight <= Math.min(room, line * (narrow ? 5 : 4)) + 1 && phrases.every(({ node }) => node.scrollWidth <= node.clientWidth + 1);
  };
  if (!fits()) {
    let low = 10, high = max;
    while (high - low > 0.25) {
      const mid = (high + low) / 2;
      heading.style.fontSize = mid + "px";
      if (fits()) low = mid;
      else high = mid;
    }
    heading.style.fontSize = low + "px";
  }
  const broken = phrases.map(({ node }) => lineStrings(node)), rows = [];
  phrases.forEach(({ node }, i) => {
    const masks = broken[i].map((value) => {
      const mask = make("span", "line-mask"), ink = make("span", "line-ink", value);
      mask.append(ink);
      rows.push({ mask, ink });
      return mask;
    });
    node.replaceChildren(...masks);
  });
  return rows;
}
export {
  fitHeading
};
