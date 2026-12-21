export const OFFLINE_NAVIGATION_FALLBACK_TYPE =
  "gsi-a2:offline-navigation-fallback";

/**
 * Validate a service-worker request to retry a failed client-side navigation
 * as a full document navigation. Return only a same-origin relative URL.
 */
export function handleOfflineNavigationFallback(
  data: unknown,
  origin: string,
  navigate: (href: string) => void,
): boolean {
  if (!data || typeof data !== "object") return false;

  const message = data as { type?: unknown; href?: unknown };
  if (
    message.type !== OFFLINE_NAVIGATION_FALLBACK_TYPE ||
    typeof message.href !== "string" ||
    !message.href.startsWith("/") ||
    message.href.startsWith("//")
  ) {
    return false;
  }

  try {
    const target = new URL(message.href, origin);
    if (target.origin !== origin) return false;

    target.searchParams.delete("_rsc");
    navigate(`${target.pathname}${target.search}${target.hash}`);
    return true;
  } catch {
    return false;
  }
}
