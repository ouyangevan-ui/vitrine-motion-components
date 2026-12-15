const QUERY = "(prefers-reduced-motion: reduce)";
const systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
const isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
function watchReduced(scope, onChange) {
  if (typeof matchMedia !== "function") return () => {
  };
  const list = matchMedia(QUERY);
  return scope.listen(list, "change", () => onChange(list.matches));
}
export {
  isReduced,
  systemReduced,
  watchReduced
};
