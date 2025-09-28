const isEnabled = process.env.NEXT_PUBLIC_ANALYTICS === "true";

export function track(event: string, payload?: Record<string, unknown>) {
  if (!isEnabled) return;
  console.info(`[analytics] ${event}`, payload ?? {});
}
