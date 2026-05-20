import { dataAdapter } from "@/config/data-source";
import type { Customer } from "@/data/types";

export const authService = {
  signIn: (phone: string) => dataAdapter.signIn(phone),
  signUp: (data: Omit<Customer, "id" | "createdAt">) => dataAdapter.signUp(data),
  signOut: () => dataAdapter.signOut(),
  current: () => dataAdapter.getCurrentUser(),
};
