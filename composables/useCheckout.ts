import type { Address } from "~/types";
export function useCheckout() {
  return {
    address: useState<Address | undefined>("address"),
    shipping: useState("shipping", () => "Standart"),
  };
}
