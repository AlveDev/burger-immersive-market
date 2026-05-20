import { dataAdapter } from "@/config/data-source";
import type { StoreSettings } from "@/data/types";

export const settingsService = {
  get: () => dataAdapter.getSettings(),
  update: (patch: Partial<StoreSettings>) => dataAdapter.updateSettings(patch),
};
