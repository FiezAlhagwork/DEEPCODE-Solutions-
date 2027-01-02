import { useEffect } from "react";

/** Takes the visitor back to a section when they press its link again. Next's
 *  `Link` only scrolls when the address changes, so a second press on
 *  "/#contact" cancels the browser's own jump and then does nothing. The first
 *  press, and every link to another address, is left to `Link`. */
export function useHashLinks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // `Link` cancels exactly the presses it handles itself; a press that
      // opens a new tab, or a plain `<a>`, still belongs to the browser.
      if (!event.defaultPrevented || !(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link?.hash || link.href !== window.location.href) return;

      document
        .getElementById(decodeURIComponent(link.hash.slice(1)))
        ?.scrollIntoView();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
