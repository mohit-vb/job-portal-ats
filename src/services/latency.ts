/** Mock services await this so loading states are visible during development. */
export function simulateLatency(ms = 400) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
