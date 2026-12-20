import type { Personal } from "~/types";
export function emptyData(): Personal {
  return {
    users: { email: "", name: "" },
    carts: [],
    favorites: [],
    addresses: [],
    orders: [],
    reviews: [],
  };
}
