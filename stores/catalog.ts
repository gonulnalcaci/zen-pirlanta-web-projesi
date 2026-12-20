import type { Catalog } from "~/types";
export const useCatalog = defineStore("catalog", () => {
  const db = ref<Catalog>({
    products: [],
    categories: [],
    brands: [],
    stores: [],
    banners: [],
  });
  function get(id: number) {
    return db.value.products.find((x) => x.id === id)!;
  }
  return { db, get };
});
