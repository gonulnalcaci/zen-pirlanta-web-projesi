export const useAuth = defineStore("auth", () => {
  const uid = ref(""),
    data = ref(emptyData()),
    ready = ref(false);
  return { uid, data, ready };
});
