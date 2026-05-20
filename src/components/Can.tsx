import type { ReactNode } from "react";
import { useStore } from "@/lib/store";
import { hasPermission } from "@/lib/permissions";
import type { Permission } from "@/data/types";

export function useCan(perm: Permission): boolean {
  const role = useStore((s) => s.currentAdmin?.role);
  return hasPermission(role, perm);
}

export function Can({ perm, children, fallback = null }: { perm: Permission; children: ReactNode; fallback?: ReactNode }) {
  const allowed = useCan(perm);
  return <>{allowed ? children : fallback}</>;
}
