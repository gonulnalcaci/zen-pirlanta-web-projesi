export function useToast() {
  const ui = useUi();
  return (msg: string) => {
    ui.notice = msg;
    setTimeout(() => {
      if (ui.notice === msg) ui.notice = "";
    }, 3000);
  };
}
