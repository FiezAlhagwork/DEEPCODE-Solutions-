import { useSyncExternalStore } from "react";

// Where the navbar swaps its links for a menu, as in Navbar.module.css.
const MOBILE_BREAKPOINT = 900;
export const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT}px)`;

function subscribe(onStoreChange: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", onStoreChange);
  return () => mql.removeEventListener("change", onStoreChange);
}

/**
 * Reads the viewport directly instead of mirroring it into state, so there is
 * no extra render pass after mount. The server snapshot assumes desktop.
 */
export function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}
