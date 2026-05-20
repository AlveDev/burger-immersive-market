import { dataAdapter } from "@/config/data-source";

export const adminService = {
  current: () => dataAdapter.getCurrentAdmin(),
  setCurrent: (id: string) => dataAdapter.setCurrentAdmin(id),
  list: () => dataAdapter.listAdmins(),
};
