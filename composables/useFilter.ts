import type { Filter, Product } from "~/types";
export function useFilter(list: Product[]) {
  const defaults: Filter = {
      q: "",
      brand: "",
      max: 110000,
      sort: "",
      page: 1,
      fast: false,
    },
    filter = reactive({ ...defaults });
  const result = computed(() => {
    const x = list.filter(
      (p) =>
        p.price <= filter.max &&
        (!filter.brand || filter.brand === p.brand) &&
        (!filter.fast || p.fast),
    );
    return filter.sort
      ? x.sort((a, b) => (a.price - b.price) * (filter.sort === "asc" ? 1 : -1))
      : x;
  });
  watch(
    () => [filter.brand, filter.max, filter.fast, filter.sort],
    () => (filter.page = 1),
  );
  return { filter, result, reset: () => Object.assign(filter, defaults) };
}
