import type { Permission, Role } from "@/data/types";

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: [
    "dashboard.view", "orders.view", "orders.write",
    "menu.view", "menu.write", "kitchen.view", "kitchen.write",
    "customers.view", "drivers.view", "drivers.write",
    "settings.view", "settings.write", "audit.view",
  ],
  gerente: [
    "dashboard.view", "orders.view", "orders.write",
    "menu.view", "menu.write", "kitchen.view",
    "customers.view", "drivers.view", "drivers.write",
    "settings.view", "audit.view",
  ],
  cozinha: ["kitchen.view", "kitchen.write", "orders.view"],
  atendente: ["orders.view", "orders.write", "customers.view"],
};

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super Admin",
  gerente: "Gerente",
  cozinha: "Cozinha",
  atendente: "Atendente",
};

export function hasPermission(role: Role | undefined, perm: Permission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role].includes(perm);
}
