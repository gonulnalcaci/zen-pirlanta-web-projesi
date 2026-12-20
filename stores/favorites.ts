export const useFavorites = defineStore("favorites", () => {
  const auth = useAuth(),
    ids = computed(() => auth.data.favorites);
  function toggle(id: number) {
    const i = ids.value.indexOf(id);
    if (i < 0) ids.value.push(id);
    else ids.value.splice(i, 1);
  }
  return { ids, toggle };
});
