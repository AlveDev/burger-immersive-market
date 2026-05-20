import { dataAdapter } from "@/config/data-source";
import type { AuditEntry } from "@/data/types";

export const auditService = {
  log: (entry: Omit<AuditEntry, "id" | "at">) => dataAdapter.logAudit(entry),
  list: () => dataAdapter.listAudit(),
};
