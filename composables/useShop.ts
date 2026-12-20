export function useShop() {
  return {
    db: useCatalog().db,
    cat: useCatalog(),
    cart: useCart(),
    auth: useAuth(),
    fav: useFavorites(),
    ui: useUi(),
    toast: useToast(),
  };
}
