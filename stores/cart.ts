export const useCart = defineStore("cart", () => {
  const auth = useAuth(),
    cat = useCatalog(),
    ui = useUi();
  const items = computed(() => auth.data.carts),
    total = computed(() =>
      items.value.reduce((s, x) => s + x.qty * cat.get(x.id).price, 0),
    ),
    count = computed(() => items.value.reduce((s, x) => s + x.qty, 0));
  function add(id: number, size: string) {
    const line = items.value.find((x) => x.id === id && x.size === size);
    if (line) line.qty++;
    else items.value.push({ id, size, qty: 1 });
    ui.panel = "cart";
  }
  return { items, total, count, add };
});
