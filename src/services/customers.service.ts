import { dataAdapter } from "@/config/data-source";

export const customersService = {
  list: () => dataAdapter.listCustomers(),
};
