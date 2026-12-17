import { mockShellData } from "../mocks/shell";
import type { Role, ShellData } from "../types/shell";

import { simulateLatency } from "./latency";

/**
 * Data the app shell needs (current user, sidebar counts, notification dot).
 *
 * This is the seam for the backend: components only know this signature and the
 * ShellData type. Replace the body with a real implementation later; no UI
 * code has to change.
 */
export async function getShellData(role: Role): Promise<ShellData> {
  await simulateLatency();
  return mockShellData[role];
}
