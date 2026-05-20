import { dataAdapter } from "@/config/data-source";

export const menuService = {
  list: () => dataAdapter.listBurgers(),
  get: (id: string) => dataAdapter.getBurger(id),
};
