export const useUi = defineStore("ui", () => {
  const panel = ref(""),
    notice = ref(""),
    preview = ref(1),
    edit = ref(-1);
  return { panel, notice, preview, edit };
});
