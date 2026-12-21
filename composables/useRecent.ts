export function useRecent() {
  const ids = useState<number[]>("recent", () => []);
  function restore() {
    try {
      ids.value = JSON.parse(localStorage.getItem("zenHistory") || "[]");
    } catch {
      ids.value = [];
    }
  }
  function remember(id: number) {
    if (localStorage.getItem("zenPreference") !== "all") return;
    restore();
    ids.value = [id, ...ids.value.filter((x) => x !== id)].slice(0, 4);
    localStorage.setItem("zenHistory", JSON.stringify(ids.value));
  }
  return { ids, restore, remember };
}
