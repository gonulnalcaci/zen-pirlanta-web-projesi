export function useSearch() {
  const q = ref(""),
    cat = useCatalog();
  const suggestions = computed(() =>
    q.value.trim()
      ? cat.db.products
          .filter((p) =>
            p.name
              .toLocaleLowerCase("tr")
              .includes(q.value.trim().toLocaleLowerCase("tr")),
          )
          .slice(0, 4)
      : [],
  );
  function submit() {
    navigateTo({ path: "/arama", query: { q: q.value } });
    q.value = "";
  }
  return { q, suggestions, submit };
}
