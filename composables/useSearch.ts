import type { Product } from "~/types";
export function matchesProduct(p: Product, q: string) {
  const term = q.trim().toLocaleLowerCase("tr");
  if (/^z?\d+$/.test(term)) return String(p.id) === term.replace(/^z/, "");
  const text = [p.name, p.brand, p.style].join(" ").toLocaleLowerCase("tr");
  return term.split(/\s+/).every((word) => text.includes(word));
}
export function useSearch() {
  const q = ref(""),
    cat = useCatalog();
  const suggestions = computed(() =>
    q.value.trim()
      ? cat.db.products.filter((p) => matchesProduct(p, q.value)).slice(0, 4)
      : [],
  );
  function submit() {
    navigateTo({ path: "/arama", query: { q: q.value } });
    q.value = "";
  }
  return { q, suggestions, submit };
}
