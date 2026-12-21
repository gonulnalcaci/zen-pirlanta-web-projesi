import type { Filter, Product } from "~/types";
export function useFilter(list: Product[]) {
  const route = useRoute();
  const empty = (): Filter => ({
    q: "",
    min: "",
    max: "",
    styles: [],
    carats: [],
    page: 1,
    fast: false,
    brand: "",
    sort: "",
  });
  const filter = reactive(empty()),
    draft = reactive(empty());
  const styles = Array.from(new Set(list.map((p) => p.style || p.brand)));
  if (styles.includes(String(route.query.model)))
    filter.styles = [String(route.query.model)];
  filter.brand = String(route.query.marka || "");
  const ranges = ["0,00 – 0,29", "0,30 – 0,49", "0,50 – 0,74", "0,75 ve üzeri"];
  function match(x: Filter) {
    return list.filter((p) => {
      const carat = Number(p.carat.replace(",", "."));
      const bin = carat < 0.3 ? 0 : carat < 0.5 ? 1 : carat < 0.75 ? 2 : 3;
      return (
        p.price >= Number(x.min) &&
        (x.max === "" || p.price <= x.max) &&
        (!x.fast || p.fast) &&
        (!x.styles.length || x.styles.includes(p.style || p.brand)) &&
        (!x.carats.length || x.carats.includes(bin)) &&
        (!x.brand || x.brand === p.brand)
      );
    });
  }
  const result = computed(() => {
    const a = match(filter);
    if (filter.sort === "new") return a.sort((a, b) => b.id - a.id);
    if (filter.sort === "fast")
      return a.sort((a, b) => Number(b.fast) - Number(a.fast));
    return filter.sort
      ? a.sort((a, b) => (a.price - b.price) * (filter.sort === "asc" ? 1 : -1))
      : a;
  });
  const preview = computed(() => match(draft).length);
  const copy = (s: Filter) => ({
    ...s,
    styles: [...s.styles],
    carats: [...s.carats],
    page: 1,
  });
  function prepare() {
    Object.assign(draft, copy(filter));
  }
  function apply() {
    Object.assign(filter, copy(draft));
  }
  function reset() {
    Object.assign(draft, empty(), { sort: filter.sort });
  }
  watch(
    () => filter.sort,
    () => (filter.page = 1),
  );
  return {
    result,
    filter,
    draft,
    prepare,
    apply,
    preview,
    styles,
    ranges,
    reset,
  };
}
